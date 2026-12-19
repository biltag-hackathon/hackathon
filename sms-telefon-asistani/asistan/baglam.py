"""Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı.

1. Öğrenci bilgisi (sınıf kimliği, sınıf düzeyi, ilgi alanı) TK'nin veritabanından gelir. Asistan numara
   saklamadığı için üç yol var:
   a. TK'nin sunucusu `/asistan/sms` isteğine `ogrenci` alanını koyar (önerilen; canlı sistem).
   b. Telefonda TK, TwiML adresine `ogrenci_ref` koyar; Twilio akışına `sinif_id`, `sinif_duzeyi`,
      `ilgi_alani` parametreleri de eklenebilir.
   c. Pilot/deneme: ESITAI_OGRENCI_ESLEME dosyası (JSON): {"<numara özeti ya da ogrenci_ref>": {...}}.
2. Ödevler: Temel'in `GET /odevler?sinif_id=` ucundaki hazır `sms_ozet` / `sesli_ozet`.
3. Ders bağlamı: Temel'in `POST /rag/baglam` ucundaki çözümlü örnek sorular (öğrencinin sınıfına ve ilgi
   alanına göre), yerel soru bankasıyla tamamlanır. Bağlam oturum/arama başında BİR KEZ çekilir.

RAG kapalıysa ya da yanıt vermezse asistan durmaz: yerel soru bankasıyla devam eder, ödev söylenmez.

Ortam değişkenleri: ESITAI_RAG_URL (ör. http://localhost:8001), ESITAI_RAG_ZAMAN_ASIMI (sn, varsayılan 5),
ESITAI_OGRENCI_ESLEME (JSON dosya yolu).
"""
import json
import logging
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import asdict, dataclass

log = logging.getLogger("esitai.baglam")


@dataclass
class OgrenciBilgisi:
    sinif_id: str | None = None      # ör. "5A" (ödevler için)
    sinif_duzeyi: int | None = None  # ör. 5 (üst sınıf içeriği gelmesin)
    ilgi_alani: str | None = None    # ör. "futbol"

    @classmethod
    def sozlukten(cls, d):
        if not d:
            return None
        duzey = d.get("sinif_duzeyi")
        return cls(d.get("sinif_id") or None, int(duzey) if duzey not in (None, "") else None, d.get("ilgi_alani") or None)

    def sozluk(self):
        return asdict(self)


class DosyaEslemesi:
    """Pilot için: anahtar (numara özeti ya da ogrenci_ref) -> öğrenci bilgisi. Canlıda TK sağlar."""

    def __init__(self, yol=None):
        yol = yol or os.environ.get("ESITAI_OGRENCI_ESLEME")
        self.veri = {}
        if yol and os.path.exists(yol):
            with open(yol, encoding="utf-8") as f:
                self.veri = json.load(f)

    def bul(self, anahtar):
        return OgrenciBilgisi.sozlukten(self.veri.get(anahtar)) if anahtar else None


class RagIstemci:
    def __init__(self, url=None, zaman_asimi=None):
        self.url = (url if url is not None else os.environ.get("ESITAI_RAG_URL", "")).rstrip("/")
        self.zaman_asimi = float(zaman_asimi or os.environ.get("ESITAI_RAG_ZAMAN_ASIMI", 5))

    @property
    def acik(self):
        return bool(self.url)

    def _istek(self, yol, govde=None):
        veri = json.dumps(govde).encode() if govde is not None else None
        istek = urllib.request.Request(self.url + yol, veri, {"Content-Type": "application/json"} if veri else {})
        with urllib.request.urlopen(istek, timeout=self.zaman_asimi) as y:
            return json.load(y)

    def odevler(self, sinif_id, sadece_aktif=True):
        if not (self.acik and sinif_id):
            return []
        q = urllib.parse.urlencode({"sinif_id": sinif_id, "sadece_aktif": str(sadece_aktif).lower()})
        try:
            return self._istek(f"/odevler?{q}")
        except (urllib.error.URLError, OSError, ValueError) as e:
            log.warning("RAG /odevler yanıt vermedi: %s", e)
            return []

    def baglam(self, soru, bilgi: OgrenciBilgisi | None):
        if not self.acik:
            return None
        b = bilgi or OgrenciBilgisi()
        govde = {"soru": soru, "ogrenci_sinifi": b.sinif_duzeyi, "ilgi_alani": b.ilgi_alani, "sinif_id": b.sinif_id}
        try:
            return self._istek("/rag/baglam", govde)
        except (urllib.error.URLError, OSError, ValueError) as e:
            log.warning("RAG /rag/baglam yanıt vermedi: %s", e)
            return None


def rag_sorusunu_cevir(belge):
    """Temel'in /rag/baglam ornek_sorular öğesi (Musa 1.9 biçimi) -> asistanın soru biçimi. Uygun değilse None."""
    m = (belge or {}).get("meta") or {}
    if m.get("gorsel_gerekli") or m.get("bicim", "coktan_secmeli") != "coktan_secmeli":
        return None
    sec = m.get("secenekler")
    if isinstance(sec, list):  # ["A) 10", "B) 9"]
        sec = dict(re.match(r"\s*([A-E])\)\s*(.*)", s).groups() for s in sec if re.match(r"\s*([A-E])\)", s))
    dogru = m.get("dogru_secenek") or m.get("dogru")
    if not sec or dogru not in sec or not m.get("soru"):
        return None
    yanlislar = {}
    for y in m.get("yanlis_secenekler") or m.get("yanlislar") or []:
        if isinstance(y, dict) and y.get("secenek"):
            yanlislar[y["secenek"]] = y.get("yanilgi_kodu") or "Y00"
    ipuclari = m.get("ipuclari") or ([m["ipucu"]] if m.get("ipucu") else [])
    if m.get("cozum") and len(ipuclari) < 2:
        ipuclari = ipuclari + ["Çözümü adım adım düşün: önce bütünü, sonra parçayı bul."]
    soru = {
        "id": belge.get("id") or m.get("id"), "sinif": m.get("sinif"), "kazanim": m.get("kazanim") or belge.get("kazanim"),
        "konu": m.get("konu", "bilinmiyor"), "zorluk": m.get("zorluk", 1), "soru": m["soru"], "secenekler": sec,
        "dogru": dogru, "cozum": m.get("cozum", ""), "ipuclari": ipuclari, "yanlislar": yanlislar,
        "kaynak": "rag",
    }
    if m.get("soru_sms"):
        soru["soru_sms"] = m["soru_sms"]
    return soru if kisa_mi(soru) else None


SMS_SINIRI = 160
SES_SINIRI = 250  # telefonda soru + şıklar ~15 sn konuşma; daha uzunu akılda tutulamaz


def kisa_mi(soru):
    """SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?
    Sığmayan uzun sorular (çoğu Matematik.ai sınav tipi) uygulamada Temel'in tarafında kullanılır."""
    sec = " ".join(f"{k}) {v}" for k, v in soru["secenekler"].items())
    tam = len(soru["soru"]) + 1 + len(sec)
    kisa = len(soru.get("soru_sms") or soru["soru"]) + 1 + len(sec)
    return min(tam, kisa) <= SMS_SINIRI and tam <= SES_SINIRI


class BaglamSaglayici:
    """SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında soru planı."""

    def __init__(self, yerel_sorular, rag=None, esleme=None):
        self.yerel = yerel_sorular
        self.rag = rag or RagIstemci()
        self.esleme = esleme or DosyaEslemesi()

    def ogrenci(self, anahtar=None, gelen=None):
        """Öncelik: istekte gelen bilgi (TK) > eşleme dosyası."""
        return OgrenciBilgisi.sozlukten(gelen) if gelen else self.esleme.bul(anahtar)

    def odevler(self, bilgi):
        return self.rag.odevler(bilgi.sinif_id) if bilgi and bilgi.sinif_id else []

    def soru_plani(self, bilgi=None):
        """RAG'dan öğrenciye uygun sorular + yerel bankadan tamamlama (sınıf düzeyini aşmayan, kolaydan zora)."""
        plan, goruldu = [], set()
        if self.rag.acik:
            konu = " ".join(x for x in [(bilgi and bilgi.ilgi_alani) or "", "kesirler parça bütün pay payda"] if x)
            pkt = self.rag.baglam(konu, bilgi) or {}
            for b in pkt.get("ornek_sorular", []):
                s = rag_sorusunu_cevir(b)
                if s and s["id"] not in goruldu:
                    plan.append(s)
                    goruldu.add(s["id"])
        duzey = bilgi.sinif_duzeyi if bilgi else None
        yerel = [s for s in self.yerel.values() if s["id"] not in goruldu and (duzey is None or (s.get("sinif") or 0) <= duzey)]
        ilgi = bilgi.ilgi_alani if bilgi else None
        # Önce öğrencinin kendi sınıfının soruları, sonra bir alt sınıflar; her grupta kolaydan zora.
        yerel.sort(key=lambda s: (duzey - (s.get("sinif") or 0) if duzey else 0,
                                  s.get("zorluk", 1), s.get("tema") != ilgi, s["id"]))
        return plan + yerel
