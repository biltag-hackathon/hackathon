"""10.3 Telefonda sesli diyalog akışı ve bağlam takibi.

Arama durumları:
  karsilama -> (evet) ders -> kapanis
            -> (sonra / müsait değil) kapanis
            -> (telefonu başkası açtı) kapanis  [ders içeriği ve kişisel bilgi söylenmez]

Bağlam: Ders bağlamı (sıradaki sorular, ipuçları, çözümler) arama başında BİR KEZ çekilir (baglam_getir);
arama boyunca model her turda yalnızca o anki soru paketi + son turlar + ön kontrol kararıyla çalışır.
Arama sonunda ozet() öğrenme kaydına yazılacak yapıyı verir (ham konuşma metni tutulmaz).

Doğru/yanlış kararı SMS'tekiyle aynı ön kontrolden (on_kontrol) gelir; seste söylenen kesirler
("on ikide üç", "üçte on iki", "dörtte bir") de tanınır.
"""
import logging
import re
import sys
import time
from dataclasses import dataclass, field
from pathlib import Path

from . import guvenlik
from .model_istemci import ModelHatasi, varsayilan_model
from .baglam import BaglamSaglayici
from .on_kontrol import degerlendir, sadele
from .sms_asistani import soru_bankasi_yukle
from .yanilgi import y_kodu

KOK = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(KOK / "degerlendirme"))
from istemler import mesajlari_hazirla  # noqa: E402

log = logging.getLogger("esitai.telefon")

SES_SINIR = 180
EN_FAZLA_SORU = 3          # bir aramada en fazla soru (yaklaşık 5-8 dk)
EN_UZUN_ARAMA_SN = 10 * 60
MAKS_DENEME = 3

KARSILAMA = "Merhaba, ben EşitAI ders asistanı. Kesir çalışmak için şimdi müsait misin?"
KARSILAMA_TEKRAR = "Kesir çalışmaya müsait misin? Evet ya da hayır diyebilirsin."
SONRA = "Tamam, sorun değil. Seni daha sonra tekrar arayacağım. Görüşmek üzere."
ORTAK = "Okulun ders destek hattından aradık. Uygun bir zamanda tekrar arayacağız. İyi günler."
DUYAMADIM = "Seni duyamadım. Tekrar söyler misin?"
HAT_KOTU = "Sesin gelmiyor galiba. Seni daha sonra tekrar arayacağım. Görüşmek üzere."
BASLIYORUZ = "Harika, başlayalım."
BITIS = "Bugünlük bu kadar, çok iyi çalıştın. Görüşmek üzere!"
VEDA = "Tamam, dersi burada bitiriyoruz. Görüşmek üzere!"

EVET = re.compile(r"\b(evet|olur|tamam|müsaitim|musaitim|hazırım|hazirim|uygun|başla|basla|tabii|tabi|hı hı|he|peki)\b")
HAYIR = re.compile(r"\b(hayır|hayir|değilim|degilim|sonra|olmaz|meşgul|mesgul|müsait değil|musait degil|yemekteyiz|derste|dışarıdayım|disaridayim)\b")
ORTAK_TEL = re.compile(r"\b(kimsiniz|kim arıyor|kim ariyor|evde yok|burada değil|burda yok|annesiyim|babasıyım|babasiyim|annesi|babası|yanlış numara|yanlis numara|ne istiyorsunuz|siz kimsiniz)\b")
KAPAT = re.compile(r"\b(kapat|kapatabilir|görüşürüz|gorusuruz|yeter|bitir|bitirelim|bırak|birak|sonra devam|şimdi gitmem|gitmem lazım|gitmem lazim)\b")
TEKRAR = re.compile(r"\b(tekrar (et|eder|söyle|söyler|oku)|soruyu tekrar|bir daha (söyle|oku)|duyamadım|duymadım)\b")


@dataclass
class SesYaniti:
    mesajlar: list
    karar: str
    kapat: bool = False
    model_kullanildi: bool = False
    yedek_nedeni: list = field(default_factory=list)
    model_sure: float | None = None


@dataclass
class Arama:
    arama_id: str
    sorular: list                          # bu arama için bir kez çekilen bağlam: soru sözlükleri, sırayla
    durum: str = "karsilama"
    sira: int = -1
    deneme: int = 0
    belirsiz_karsilama: int = 0
    duyulmayan: int = 0
    gecmis: list = field(default_factory=list)
    kayit: list = field(default_factory=list)   # [{soru_id, denemeler, sonuc, yanlis_turleri (Y kodları)}]
    odevler: list = field(default_factory=list)  # sesli ödev özetleri (Temel'in RAG'ı), "evet"ten sonra okunur
    baslangic: float = field(default_factory=time.time)
    kapanis_nedeni: str | None = None

    @property
    def soru(self):
        return self.sorular[self.sira] if 0 <= self.sira < len(self.sorular) else None

    def ekle(self, rol, metin, en_fazla=8):
        self.gecmis.append({"rol": rol, "metin": metin})
        del self.gecmis[:-en_fazla]


def ses_soru_metni(soru):
    """Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur."""
    sec = " ".join(f"{k}) {v}" for k, v in soru["secenekler"].items())
    return f"{soru['soru']} {sec}"


class TelefonAsistani:
    def __init__(self, sorular=None, model=None, baglam_getir=None, baglam=None):
        self.bank = sorular or soru_bankasi_yukle()
        self.model = model or varsayilan_model()
        self.baglam = baglam or BaglamSaglayici(self.bank)
        self.baglam_getir = baglam_getir  # eski arayüz: ogrenci_ref -> soru listesi (verilirse RAG yerine)
        self.aramalar: dict[str, Arama] = {}

    # --- arama yaşam döngüsü ---
    def basla(self, arama_id, ogrenci_ref=None, ogrenci=None):
        """Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka), ödev özetleri."""
        bilgi = self.baglam.ogrenci(ogrenci_ref, ogrenci)
        if self.baglam_getir:
            sorular = list(self.baglam_getir(ogrenci_ref))
        else:
            sorular = self.baglam.soru_plani(bilgi)[: EN_FAZLA_SORU + 3]
        a = Arama(arama_id, sorular)
        a.odevler = [o["sesli_ozet"] for o in self.baglam.odevler(bilgi)[:2] if o.get("sesli_ozet")]
        self.aramalar[arama_id] = a
        a.ekle("asistan", KARSILAMA)
        return SesYaniti([KARSILAMA], "karsilama")

    def bitir(self, arama_id, neden="kapandi"):
        a = self.aramalar.pop(arama_id, None)
        if a is None:
            return None
        a.kapanis_nedeni = a.kapanis_nedeni or neden
        return self.ozet(a)

    def ozet(self, a):
        return {"arama_id": a.arama_id, "sure_sn": round(time.time() - a.baslangic, 1),
                "kapanis_nedeni": a.kapanis_nedeni, "sorular": a.kayit,
                "dogru": sum(1 for k in a.kayit if k["sonuc"] == "dogru")}

    def _kapat(self, a, metin, neden):
        a.durum, a.kapanis_nedeni = "kapanis", neden
        a.ekle("asistan", metin)
        return SesYaniti([metin], neden, kapat=True)

    def _sonraki_soru(self, a, cikis):
        cozulen = sum(1 for k in a.kayit if k["sonuc"] in ("dogru", "cozum"))
        if cozulen >= EN_FAZLA_SORU or time.time() - a.baslangic > EN_UZUN_ARAMA_SN or a.sira + 1 >= len(a.sorular):
            a.durum, a.kapanis_nedeni = "kapanis", "tamamlandi"
            cikis.append(BITIS)
            return True
        a.sira += 1
        a.deneme = 0
        a.kayit.append({"soru_id": a.soru["id"], "denemeler": 0, "sonuc": None, "yanlis_turleri": []})
        m = ses_soru_metni(a.soru)
        a.ekle("asistan", m)
        cikis.append(m)
        return False

    # --- tur işleme ---
    def isle(self, arama_id, metin, guven=1.0):
        a = self.aramalar[arama_id]
        if a.durum == "kapanis":
            return SesYaniti([], "kapali", kapat=True)
        t = sadele(metin or "")
        if not t or guven < 0.35:
            a.duyulmayan += 1
            if a.duyulmayan >= 2:
                return self._kapat(a, HAT_KOTU, "duyulamadi")
            return SesYaniti([DUYAMADIM], "duyulamadi")
        a.duyulmayan = 0
        a.ekle("ogrenci", metin)

        if a.durum == "karsilama":
            if ORTAK_TEL.search(t):
                return self._kapat(a, ORTAK, "ortak-telefon")
            if HAYIR.search(t) and not re.search(r"\bevet\b", t):
                return self._kapat(a, SONRA, "sonra")
            if EVET.search(t):
                a.durum = "ders"
                cikis = [BASLIYORUZ]
                if a.odevler:  # yalnızca öğrenci "müsaitim" dedikten sonra (ortak telefonda okunmaz)
                    cikis.append(f"Önce ödevlerin: {' '.join(a.odevler)} Şimdi kesir çalışalım.")
                bitti = self._sonraki_soru(a, cikis)
                return SesYaniti(cikis, "basla", kapat=bitti)
            a.belirsiz_karsilama += 1
            if a.belirsiz_karsilama >= 2:
                return self._kapat(a, SONRA, "sonra")
            return SesYaniti([KARSILAMA_TEKRAR], "belirsiz")

        # ders
        if KAPAT.search(t):
            return self._kapat(a, VEDA, "ogrenci-bitirdi")
        if TEKRAR.search(t):
            m = ses_soru_metni(a.soru)
            return SesYaniti([m], "tekrar")
        soru = a.soru
        karar = degerlendir(metin, soru)
        k = a.kayit[-1]
        if karar.tur in ("komut:yeni", "yeni-ornek"):
            k["sonuc"] = "atlandi"
            cikis = []
            bitti = self._sonraki_soru(a, cikis)
            return SesYaniti(cikis, karar.tur, kapat=bitti)
        if karar.tur == "komut:dur":
            return self._kapat(a, VEDA, "ogrenci-bitirdi")
        if karar.tur == "komut:odev":
            return SesYaniti([" ".join(a.odevler) or "Şu an aktif ödevin görünmüyor."], karar.tur)
        if karar.tur == "komut:ipucu":
            ip = soru.get("ipuclari") or ["Soruyu bir daha düşün."]
            return SesYaniti([ip[min(a.deneme, len(ip) - 1)]], karar.tur)

        if karar.tur == "yanlis":
            a.deneme += 1
            k["denemeler"] += 1
            if karar.yanlis_turu:
                k["yanlis_turleri"].append(y_kodu(karar.yanlis_turu) or karar.yanlis_turu)
            if a.deneme >= MAKS_DENEME:
                k["sonuc"] = "cozum"
                cikis = [guvenlik.kisalt("Birlikte çözelim. " + soru["cozum"], SES_SINIR)]
                a.ekle("asistan", cikis[0])
                bitti = self._sonraki_soru(a, cikis)
                return SesYaniti(cikis, "cozum", kapat=bitti)

        y = SesYaniti([], karar.tur)
        try:
            kayit = {"kanal": "ses", "soru_id": soru["id"], "mesajlar": a.gecmis + [{"rol": "asistan", "metin": ""}]}
            msgs = mesajlari_hazirla(kayit, {soru["id"]: soru}, baglam=True, ek_not=karar.model_notu())
            if karar.tur == "dogru":
                msgs[0]["content"] += " Yeni soru sorma; sıradaki soruyu sistem soracak. Tek kısa cümle."
            ham, y.model_sure = self.model.uret(msgs)
            if karar.tur == "dogru":  # sıradaki soruyu sistem soracak; modelin kendi sorusunu at
                cumleler = re.findall(r"[^.!?]+[.!?]?", ham)
                ham = " ".join(c.strip() for c in cumleler if not c.strip().endswith("?")) or ham
            temiz, sorunlar = guvenlik.denetle(ham, karar.tur, soru, sinir=SES_SINIR)
            if sorunlar:
                y.yedek_nedeni = sorunlar
                log.warning("ses cevabı süzgeçten geçmedi %s: %r", sorunlar, ham)
                temiz = guvenlik.yedek(karar.tur, soru, max(a.deneme, 1), kanal="ses")
            else:
                y.model_kullanildi = True
        except ModelHatasi:
            y.yedek_nedeni = ["model-yok" if not self.model.acik else "model-hatasi"]
            temiz = guvenlik.yedek(karar.tur, soru, max(a.deneme, 1), kanal="ses")
        a.ekle("asistan", temiz)
        y.mesajlar.append(temiz)
        if karar.tur == "dogru":
            k["sonuc"] = "dogru"
            k["denemeler"] += 1
            y.kapat = self._sonraki_soru(a, y.mesajlar)
        return y
