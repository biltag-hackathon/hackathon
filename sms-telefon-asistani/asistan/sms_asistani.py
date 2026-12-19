"""10.2 SMS üzerinden yapay zekâ iletişimi: tek giriş noktası SmsAsistani.isle().

Akış (her gelen SMS için):
1. Aynı mesaj kimliği daha önce işlendiyse aynı yanıt döner, yeniden puanlanmaz.
2. Komutlar (BASLA, DUR, YARDIM, IPUCU, YENI SORU) modelsiz, sabit cevaplarla işlenir.
3. Cevap kural tabanlı ön kontrolden geçer (on_kontrol): doğru / yanlış / belirsiz / anlamadım ...
4. Model bu kararı sistem notu olarak alır ve kısa SMS'i yazar.
5. Çıktı süzgeci (guvenlik) kuralları uygular; bozulursa yedek cevap gider.
6. Doğru cevaptan sonra sıradaki soru ayrı SMS olarak eklenir. 3. yanlıştan sonra çözüm açıklanır.

Öğrenciye giden yanıt bir SMS listesidir; her biri GSM-7 kodlu tek SMS'tir (≤ 160 karakter, emojisiz;
ç, ğ, ı, ş sadeleştirilir, ö ve ü kalır). Bkz. guvenlik.sms_metni.
"""
import json
import logging
import sys
from dataclasses import dataclass, field
from pathlib import Path

from . import guvenlik
from .model_istemci import ModelHatasi, varsayilan_model
from .baglam import BaglamSaglayici
from .on_kontrol import degerlendir
from .oturum import BellekDeposu, numara_ozeti
from .yanilgi import y_kodu

KOK = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(KOK / "degerlendirme"))
from istemler import mesajlari_hazirla  # noqa: E402

log = logging.getLogger("esitai.sms")

YARDIM = "EşitAI kesir dersi. Cevap: A, B, C ya da 3/12. IPUCU: ipucu. YENI: başka soru. ODEV: ödevlerin. DUR: bitir."
ODEV_YOK = "Şu an aktif ödevin görünmüyor. Kesir çalışmaya devam etmek için soruya cevap verebilirsin."
SINIF_YOK = "Sınıf bilgin henüz tanımlı değil, ödevlerini öğretmenine sorabilirsin."
EN_FAZLA_ODEV_SMS = 3
KARSILAMA = "Merhaba, ben EşitAI. Kısa kesir soruları soracağım. İlk soru geliyor:"
VEDA = "Tamam, ders durdu. İstediğin zaman BASLA yazarak devam edebilirsin. Görüşmek üzere!"
BITTI = "Bugünlük sorular bitti, çok iyi çalıştın! Yarın yeni sorularla görüşürüz."
MAKS_DENEME = 3


@dataclass
class Yanit:
    mesajlar: list
    karar: str
    yinelenen: bool = False
    model_kullanildi: bool = False
    yedek_nedeni: list = field(default_factory=list)
    model_sure: float | None = None

    def sozluk(self):
        return {"mesajlar": self.mesajlar, "karar": self.karar, "yinelenen": self.yinelenen,
                "model_kullanildi": self.model_kullanildi, "yedek_nedeni": self.yedek_nedeni,
                "model_sure": round(self.model_sure, 2) if self.model_sure else None}


def soru_bankasi_yukle(yol=None):
    import os
    yol = Path(yol or os.environ.get("ESITAI_SORU_BANKASI") or KOK / "veri" / "ornek" / "soru_bankasi.jsonl")
    sorular = [json.loads(s) for s in yol.read_text(encoding="utf-8").splitlines() if s.strip()]
    return {s["id"]: s for s in sorular if s.get("sms_uygun", True)}


class SmsAsistani:
    def __init__(self, sorular=None, model=None, depo=None, baglam=None):
        self.sorular = sorular or soru_bankasi_yukle()
        self.baglam = baglam or BaglamSaglayici(self.sorular)
        self.model = model or varsayilan_model()
        self.depo = depo or BellekDeposu()

    # --- soru seçimi ---
    def _sonraki_soru(self, o):
        """Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası değişecek."""
        plan = o.plan or list(self.sorular.values())
        adaylar = [s for s in plan if s["id"] not in o.cozulen and s["id"] != o.soru_id]
        return adaylar[0] if adaylar else None

    def _soru(self, o):
        if not o.soru_id:
            return None
        return next((s for s in o.plan if s["id"] == o.soru_id), None) or self.sorular.get(o.soru_id)

    def _plan_hazirla(self, o, ogrenci):
        """Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel banka."""
        bilgi = self.baglam.ogrenci(o.anahtar, ogrenci)
        o.ogrenci = bilgi.sozluk() if bilgi else None
        o.plan = self.baglam.soru_plani(bilgi)

    def _odevler(self, o, ogrenci):
        bilgi = self.baglam.ogrenci(o.anahtar, ogrenci) or self.baglam.ogrenci(gelen=o.ogrenci)
        if not bilgi or not bilgi.sinif_id:
            return [SINIF_YOK]
        odevler = self.baglam.odevler(bilgi)
        if not odevler:
            return [ODEV_YOK]
        return [o_["sms_ozet"] for o_ in odevler[:EN_FAZLA_ODEV_SMS] if o_.get("sms_ozet")] or [ODEV_YOK]

    def _soru_ver(self, o, cikis):
        s = self._sonraki_soru(o)
        if s is None:
            o.soru_id = None
            cikis.append(BITTI)
            return
        o.soru_id, o.deneme = s["id"], 0
        metin = guvenlik.soru_metni(s)
        o.ekle("asistan", metin)
        cikis.append(metin)

    # --- model ---
    def _model_cevabi(self, o, karar, soru):
        kayit = {"kanal": "sms", "soru_id": o.soru_id,
                 "mesajlar": o.gecmis + [{"rol": "asistan", "metin": ""}]}
        msgs = mesajlari_hazirla(kayit, {o.soru_id: soru} if soru else {}, baglam=True, ek_not=karar.model_notu())
        if karar.tur == "dogru":
            msgs[0]["content"] += " Yeni soru sorma; sıradaki soruyu sistem gönderecek. En fazla 100 karakter."
        metin, sure = self.model.uret(msgs)
        return metin, sure

    def isle(self, gonderen, metin, mesaj_id=None, ogrenci=None):
        """ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)."""
        anahtar = numara_ozeti(gonderen)
        with self.depo.kilit():
            o = self.depo.al(anahtar)
            if mesaj_id and mesaj_id in o.islenen:
                return Yanit(list(o.islenen[mesaj_id]), "yinelenen", yinelenen=True)
            y = self._isle(o, metin or "", ogrenci)
            y.mesajlar = [guvenlik.sms_metni(m) for m in y.mesajlar]  # tek SMS, GSM-7
            o.islendi(mesaj_id, y.mesajlar)
            self.depo.kaydet(o)
        log.info("sms %s karar=%s model=%s yedek=%s", anahtar[:8], y.karar, y.model_kullanildi, y.yedek_nedeni)
        return y

    def _isle(self, o, metin, ogrenci=None):
        soru = self._soru(o)
        karar = degerlendir(metin, soru)
        cikis = []

        # Komutlar ve oturum başlangıcı: modelsiz
        if karar.tur == "komut:dur":
            o.aktif, o.soru_id = False, None
            return Yanit([VEDA], karar.tur)
        if karar.tur == "komut:yardim":
            return Yanit([YARDIM], karar.tur)
        if karar.tur == "komut:odev":
            return Yanit(self._odevler(o, ogrenci), karar.tur)
        if not o.aktif or soru is None:
            o.aktif = True
            o.gecmis.clear()
            self._plan_hazirla(o, ogrenci)
            cikis.append(KARSILAMA)
            self._soru_ver(o, cikis)
            return Yanit(cikis, "basla")
        o.ekle("ogrenci", metin)
        if karar.tur in ("komut:yeni", "yeni-ornek"):
            self._soru_ver(o, cikis)
            return Yanit(cikis, karar.tur)
        if karar.tur == "komut:ipucu":
            ip = soru.get("ipuclari") or ["Soruyu bir daha oku."]
            m = guvenlik.kisalt("İpucu: " + ip[min(o.deneme, len(ip) - 1)])
            o.ekle("asistan", m)
            return Yanit([m], karar.tur)
        if karar.tur == "komut:basla":
            return Yanit([guvenlik.soru_metni(soru)], karar.tur)

        if karar.tur == "yanlis":
            o.deneme += 1
            if karar.yanlis_turu:
                o.yanilgilar.append({"soru_id": soru["id"], "yanilgi": y_kodu(karar.yanlis_turu)})
            if o.deneme >= MAKS_DENEME:  # cevap en erken 3. yanlıştan sonra açıklanır
                cikis.append(guvenlik.cozum_acikla(soru))
                o.ekle("asistan", cikis[-1])
                o.cozulen.append(soru["id"])
                self._soru_ver(o, cikis)
                return Yanit(cikis, "cozum")

        # Model + süzgeç, olmazsa yedek
        y = Yanit([], karar.tur)
        try:
            ham, y.model_sure = self._model_cevabi(o, karar, soru)
            temiz, sorunlar = guvenlik.denetle(ham, karar.tur, soru)
            if karar.tur == "dogru" and len(temiz) > 100:
                temiz = guvenlik.kisalt(temiz, 100)
            if sorunlar:
                y.yedek_nedeni = sorunlar
                log.warning("model cevabı süzgeçten geçmedi %s: %r", sorunlar, ham)
                temiz = guvenlik.yedek(karar.tur, soru, max(o.deneme, 1))
            else:
                y.model_kullanildi = True
        except ModelHatasi as e:
            y.yedek_nedeni = ["model-yok" if not self.model.acik else "model-hatasi"]
            if self.model.acik:
                log.error("model hatası: %s", e)
            temiz = guvenlik.yedek(karar.tur, soru, max(o.deneme, 1))
        o.ekle("asistan", temiz)
        y.mesajlar.append(temiz)

        if karar.tur == "dogru":
            o.cozulen.append(soru["id"])
            self._soru_ver(o, y.mesajlar)
        return y
