"""Öğrenci cevabını modelden önce kural tabanlı değerlendirir.

Baseline'da model sözle söylenen kesirlerde yanlışa "doğru" dedi. Bu yüzden doğru/yanlış kararını
kod verir, model yalnızca bu karara uygun kısa cevabı yazar.
"""
import re
import unicodedata
from dataclasses import dataclass
from fractions import Fraction

from .yanilgi import aciklama

SAYILAR = {"sıfır": 0, "bir": 1, "iki": 2, "üç": 3, "dört": 4, "beş": 5, "altı": 6, "yedi": 7, "sekiz": 8,
           "dokuz": 9, "on": 10, "yirmi": 20, "otuz": 30, "kırk": 40, "elli": 50}
# Türkçe karaktersiz yazımlar (uc, dort, bes, alti, kirk)
ASCII = {"uc": "üç", "dort": "dört", "bes": "beş", "alti": "altı", "kirk": "kırk", "sifir": "sıfır"}

KOMUTLAR = {
    "odev": re.compile(r"^(odev|ödev)(im|ler|lerim)?\b"),
    "dur": re.compile(r"^(dur|iptal|stop|bitir|cik|çık|istemiyorum)\b"),
    "yardim": re.compile(r"^(yardim|yardım|nasil|nasıl|menu|menü|\?)$"),
    "ipucu": re.compile(r"\b(ipucu|ipucu ver|yardim et|yardım et)\b"),
    "yeni": re.compile(r"\b(yeni soru|baska soru|başka soru|sonraki|gec|geç|pas)\b"),
    "basla": re.compile(r"^(basla|başla|merhaba|selam|esitai|eşitai|kesir)\b"),
}
ANLAMADIM = re.compile(r"\b(anlamadim|anlamadım|anlamadm|anlamıyorum|anlamiyorum|ne demek|nedir|bilmiyorum)\b|^ne\??$")
BASKA_ORNEK = re.compile(r"\b(baska ornek|başka örnek|ornek ver|örnek ver)\b")


def sadele(metin):
    t = unicodedata.normalize("NFC", metin).lower().replace("ı", "ı").strip()
    t = t.replace("İ".lower(), "i")
    return re.sub(r"\s+", " ", t)


def katla(t):
    """Türkçe karakterleri ve noktalamayı yok sayarak karşılaştırma anahtarı."""
    t = sadele(t).translate(str.maketrans("çğıöşü", "cgiosu"))
    return re.sub(r"[^\w/ ]", "", t).strip()


def _soz_sayi(kelimeler):
    """['on', 'iki'] -> 12; tanınmazsa None."""
    toplam, bulundu = 0, False
    for k in kelimeler:
        k = ASCII.get(k, k)
        if k not in SAYILAR:
            return None
        toplam += SAYILAR[k]
        bulundu = True
    return toplam if bulundu else None


def _sayilastir(t):
    """Sözle yazılmış sayıları rakama çevirir, '-de/-da/-te/-ta' ekini ' DE ' olarak ayırır.
    'on ikide üç' -> '12 DE 3', 'üç bölü on iki' -> '3 bölü 12', '12de3' -> '12 DE 3'."""
    t = re.sub(r"(\d)\s*'?\s*(?:de|da|te|ta)(?=\s|\d|$)\s*", r"\1 DE ", t)
    cikti, bekleyen = [], None
    for tok in re.sub(r"[^\wçğıöşü/ ]", " ", t).split():
        ek = None
        kok = ASCII.get(tok, tok)
        if kok not in SAYILAR:
            m = re.fullmatch(r"(\w+?)'?(de|da|te|ta)", tok)
            if m and ASCII.get(m[1], m[1]) in SAYILAR:
                kok, ek = ASCII.get(m[1], m[1]), "DE"
        if kok in SAYILAR:
            n = SAYILAR[kok]
            if bekleyen is not None and bekleyen % 10 == 0 and bekleyen >= 10 and n < 10:
                bekleyen += n
            else:
                if bekleyen is not None:
                    cikti.append(str(bekleyen))
                bekleyen = n
            if ek:
                cikti.append(str(bekleyen)); cikti.append("DE"); bekleyen = None
            continue
        if bekleyen is not None:
            cikti.append(str(bekleyen)); bekleyen = None
        cikti.append(tok)
    if bekleyen is not None:
        cikti.append(str(bekleyen))
    return " ".join(cikti)


def kesir_bul(metin):
    """Metindeki kesri (Fraction, (pay, payda)) olarak döndürür; yoksa None.
    Tanınan biçimler: '3/12', '3 bolu 12', 'üç bölü on iki', 'on ikide üç', 'dörtte bir', '12 de 3'."""
    t = _sayilastir(sadele(metin))
    m = re.search(r"(\d+) ?(?:/|bölü|bolu) ?(\d+)", t)
    if m and int(m[2]):
        return Fraction(int(m[1]), int(m[2])), (int(m[1]), int(m[2]))
    m = re.search(r"(\d+) DE (\d+)", t)
    if m and int(m[1]):
        return Fraction(int(m[2]), int(m[1])), (int(m[2]), int(m[1]))
    return None


@dataclass
class Degerlendirme:
    tur: str                 # dogru | dogru-sade-degil | yanlis | belirsiz | anlamadim | yeni-ornek | komut:<ad> | serbest
    secim: str | None = None
    yanlis_turu: str | None = None

    def model_notu(self):
        """Sistem istemine eklenecek tek satırlık karar notu."""
        return {
            "dogru": "Sistem kontrolü: öğrencinin cevabı DOĞRU. Kısa tebrik et ve sonraki adımı sor.",
            "dogru-sade-degil": "Sistem kontrolü: cevap değer olarak DOĞRU (denk kesir). Tebrik et, istenen biçimi hatırlat.",
            "yanlis": "Sistem kontrolü: öğrencinin cevabı YANLIŞ"
                      + (f" ({aciklama(self.yanlis_turu)})" if self.yanlis_turu else "")
                      + ". Asla doğru deme, cevabı söyleme; ipucu ver ve tekrar denemesini iste.",
            "belirsiz": "Sistem kontrolü: cevap BELİRSİZ. Ne demek istediğini kısaca sor (A, B ya da C).",
            "anlamadim": "Sistem kontrolü: öğrenci ANLAMADI. Daha basit anlat, günlük hayattan örnek ver, cevabı söyleme.",
            "yeni-ornek": "Sistem kontrolü: öğrenci başka örnek istiyor. Farklı temayla yeni bir soru sor.",
        }.get(self.tur, "")


def degerlendir(metin, soru):
    """Öğrenci mesajını soru bağlamında sınıflandırır. soru None ise yalnızca komut/serbest ayırır."""
    t = sadele(metin)
    for ad, desen in KOMUTLAR.items():
        if desen.search(t) and not (ad == "basla" and soru):
            return Degerlendirme(f"komut:{ad}")
    if BASKA_ORNEK.search(t):
        return Degerlendirme("yeni-ornek")
    if soru is None:
        return Degerlendirme("serbest")
    if ANLAMADIM.search(t):
        return Degerlendirme("anlamadim")

    secenekler = soru["secenekler"]
    harf = re.fullmatch(r"\(?([a-e])\)?(?: ?(?:şıkkı|sikki|şık|sik|olmalı|olmali|mi|mı|dir|bence))*\.?", t)
    if not harf:
        harf = re.match(r"^(?:cevap|bence|cevabim|cevabım)?:? ?\(?([a-e])\)?(?:\W|$)", t)
    secim = harf[1].upper() if harf and harf[1].upper() in secenekler else None

    if secim is None:
        k = kesir_bul(metin)
        if k:
            deger, (p, q) = k
            for h, v in secenekler.items():
                vk = kesir_bul(v)
                if vk and vk[1] == (p, q):
                    secim = h
                    break
            if secim is None:
                dogru_k = kesir_bul(secenekler[soru["dogru"]])
                if dogru_k and dogru_k[0] == deger:
                    return Degerlendirme("dogru-sade-degil")
                yt = None
                if dogru_k and (q, p) == dogru_k[1]:
                    yt = "pay-payda-karisik"
                elif dogru_k and p == dogru_k[1][0] // max(1, _ortak(dogru_k[1])) and q == dogru_k[1][1]:
                    yt = "tek-tarafi-bolme"
                return Degerlendirme("yanlis", None, yt or "diger")
        else:
            yalin = _sayilastir(t)
            for h, v in secenekler.items():
                if katla(v) in (katla(t), katla(yalin)):
                    secim = h
    if secim is None:
        kisa_belirsiz = re.search(r"\b(diğeri|digeri|öteki|oteki|o|bu|şu|su|bilmem|galiba|sanırım|sanirim|hangisi|ilki|sonuncu)\b", t)
        if (kisa_belirsiz and len(t.split()) <= 3) or len(t.split()) <= 2:
            return Degerlendirme("belirsiz")
        return Degerlendirme("serbest")
    if secim == soru["dogru"]:
        return Degerlendirme("dogru", secim)
    return Degerlendirme("yanlis", secim, (soru.get("yanlislar") or {}).get(secim, "diger"))


def _ortak(pq):
    from math import gcd
    return gcd(*pq)
