"""10.5 Metni konuşmaya çevirme: EMA Lightning (Apache 2.0, Türkçe, 8,6M parametre, CPU'da da hızlı).

https://huggingface.co/canberkkkkkk/ema-lightning  —  pip install ema-lightning
Çıktı 48 kHz; telefon için 8 kHz μ-law'a çevrilir. Akış (stream) desteklediği için ilk ses parçası
cümlenin tamamı üretilmeden gönderilebilir.

Ortam değişkeni: ESITAI_TTS = ema (varsayılan) | sessiz (test: konuşma süresi kadar sessizlik üretir)
"""
import os
import re

import numpy as np

from .ses_araclari import TEL_HZ, AkisSeyreltici, mulaw_kodla, yeniden_ornekle

TEL_KAZANC = 2.0  # EMA çıktısı ~-27 dBFS; telefonda μ-law nicemleme gürültüsünün üstüne çıkmak için

BIRLER = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
ONLAR = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"]


def sayi_soz(n: int) -> str:
    if n == 0:
        return "sıfır"
    if n >= 1000:
        return str(n)
    yuz, kalan = divmod(n, 100)
    parca = []
    if yuz:
        parca.append("yüz" if yuz == 1 else BIRLER[yuz] + " yüz")
    if kalan // 10:
        parca.append(ONLAR[kalan // 10])
    if kalan % 10:
        parca.append(BIRLER[kalan % 10])
    return " ".join(parca)


_EK = {"bir": "de", "iki": "de", "üç": "te", "dört": "te", "beş": "te", "altı": "da", "yedi": "de",
       "sekiz": "de", "dokuz": "da", "on": "da", "yirmi": "de", "otuz": "da", "kırk": "ta", "elli": "de",
       "altmış": "ta", "yetmiş": "te", "seksen": "de", "doksan": "da", "yüz": "de"}


def kesir_soz(p: int, q: int) -> str:
    """3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur)."""
    sq = sayi_soz(q)
    return f"{sq}{_EK.get(sq.split()[-1], 'de')} {sayi_soz(p)}"


def konusma_metni(metin: str) -> str:
    """Telefonda okunacak metin: kesirler ve sayılar sözle, şık harfleri ve işaretler okunabilir."""
    t = re.sub(r"Eşit\s?AI|Esit\s?AI", "Eşit Eyay", metin)  # İzzet'in istediği okunuş
    t = re.sub(r"(\d+)\s*/\s*(\d+)", lambda m: kesir_soz(int(m[1]), int(m[2])), t)
    t = re.sub(r"\s*\b([A-E])\)\s*", r". \1 şıkkı: ", t)
    t = re.sub(r"([.?!])\s*\.", r"\1", t).replace("+", " artı ").replace("=", " eşittir ")
    # "3'ü" -> "üçü", "3'e" -> "üçe": kesme işareti sözle yazınca kalkar (okumada gereksiz duraklama yapmasın)
    t = re.sub(r"(\d+)['’](\w+)", lambda m: sayi_soz(int(m[1])) + m[2], t)
    t = re.sub(r"\d+", lambda m: sayi_soz(int(m[0])), t)
    t = t.replace("(", ", ").replace(")", ", ").replace("/", " bölü ")
    return re.sub(r"\s+", " ", t).strip().lstrip(".,: ")


class EmaTTS:
    def __init__(self):
        from ema_lightning import EMA
        self.tts = EMA()
        try:  # NVIDIA GPU varsa derlenmiş hızlı yol
            import torch
            if torch.cuda.is_available():
                self.tts = self.tts.lightning()
        except Exception:  # noqa: BLE001
            pass
        self.hz = 48000
        for _ in self.tts.stream("Merhaba."):  # ilk çağrı ~18 sn ısınma; aramadan önce burada ödensin
            pass

    def parcalar(self, metin):
        """48 kHz float32 parçalar üretir (ilk parça ~1 sn)."""
        for p in self.tts.stream(konusma_metni(metin)):
            yield np.asarray(p, dtype=np.float32)


class SessizTTS:
    """Testler için: okunacak metnin yaklaşık süresi kadar sessizlik (saniyede ~14 harf)."""
    hz = 16000

    def parcalar(self, metin):
        yield np.zeros(int(self.hz * max(0.5, len(konusma_metni(metin)) / 14)), dtype=np.float32)


def tts_yukle(ad=None):
    ad = ad or os.environ.get("ESITAI_TTS", "ema")
    return SessizTTS() if ad == "sessiz" else EmaTTS()


def _seviye(x):
    # sabit kazanç + yumuşak sınırlayıcı (parça başına normalize etmek ses seviyesini dalgalandırır)
    return np.tanh(x * TEL_KAZANC * 1.1) / 1.1


def telefon_parcalari(tts, metin):
    """Twilio'ya gidecek 8 kHz μ-law bayt parçaları (örtüşmesiz, parça sınırında tık yok)."""
    if tts.hz % TEL_HZ == 0:
        s = AkisSeyreltici(tts.hz, TEL_HZ)
        for p in tts.parcalar(metin):
            y = s.besle(p)
            if len(y):
                yield mulaw_kodla(_seviye(y))
        y = s.besle(np.zeros(0, np.float32), son=True)
        if len(y):
            yield mulaw_kodla(_seviye(y))
    else:
        for p in tts.parcalar(metin):
            yield mulaw_kodla(_seviye(yeniden_ornekle(p, tts.hz, TEL_HZ)))
