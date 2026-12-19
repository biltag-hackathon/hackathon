"""Açık uçlu kesir cevaplarını kontrol eder.

Öğrencinin yazdığı ya da söylediği cevabı (SMS, uygulama, telefon dökümü) sayısal değere çevirir ve
doğru cevapla karşılaştırır. Asistanlar bu modülü doğrudan kullanabilir:

    from cevap_kontrol import esdeger_mi, deger_oku
    esdeger_mi("dörtte üç", "3/4")             # True
    esdeger_mi("0.75", "3/4")                  # True
    esdeger_mi("6/8", "3/4", bicim="sade")     # False: soru en sade biçimi istiyor
    esdeger_mi("%75", "3/4", bicim="kesir")    # False: soru kesir istiyor

Tanınan biçimler: 3/4, -3/4, 1 tam 1/2, 1 1/2, 0,75, 0.75, %75, yüzde 75, 0,666... (devirli),
0,6̅, sayı sözcükleri (dörtte üç, üç bölü dört, yarım, çeyrek, bir buçuk, iki tam üçte bir,
sıfır virgül yetmiş beş, eksi beşte iki, yüzde yirmi beş), Türkçe karaktersiz yazım (dortte uc).
"""
import re
import unicodedata
from fractions import Fraction

_BIRLER = {"sifir": 0, "bir": 1, "iki": 2, "uc": 3, "dort": 4, "bes": 5, "alti": 6, "yedi": 7, "sekiz": 8, "dokuz": 9}
_ONLAR = {"on": 10, "yirmi": 20, "otuz": 30, "kirk": 40, "elli": 50, "altmis": 60, "yetmis": 70, "seksen": 80, "doksan": 90}


def duzle(s: str) -> str:
    """Küçük harf, Türkçe karaktersiz, fazla boşluksuz."""
    s = s.replace("İ", "i").replace("I", "ı").lower()
    s = s.translate(str.maketrans("çğıöşü", "cgiosu"))
    s = unicodedata.normalize("NFKD", s)
    s = "".join(ch for ch in s if not unicodedata.combining(ch) or ch == "\u0305")
    s = re.sub(r"\s+", " ", s).strip(" !?")
    return s[:-1].rstrip() if s.endswith(".") and not s.endswith("...") else s


def _tam_sayi_sozcuk(kelimeler):
    """['yirmi', 'bes'] -> 25. Tanınmayan sözcükte None."""
    if not kelimeler:
        return None
    toplam, ara = 0, 0
    for k in kelimeler:
        if k in _BIRLER:
            ara += _BIRLER[k]
        elif k in _ONLAR:
            ara += _ONLAR[k]
        elif k == "yuz":
            ara = (ara or 1) * 100
        elif k == "bin":
            toplam += (ara or 1) * 1000
            ara = 0
        else:
            return None
    return toplam + ara


def _payda_eki(k):
    """'dortte' -> 'dort', 'onda' -> 'on'. Ek yoksa None."""
    for ek in ("de", "da", "te", "ta"):
        if k.endswith(ek) and len(k) > len(ek):
            return k[: -len(ek)]
    return None


def _sozcuk_deger(s):
    k = s.split()
    if not k:
        return None
    isaret = 1
    if k[0] == "eksi":
        isaret, k = -1, k[1:]
    if not k:
        return None
    if k == ["yarim"]:
        return isaret * Fraction(1, 2)
    if k == ["ceyrek"]:
        return isaret * Fraction(1, 4)
    if k[0] == "yuzde":
        n = _tam_sayi_sozcuk(k[1:])
        return None if n is None else isaret * Fraction(n, 100)
    if "virgul" in k:
        i = k.index("virgul")
        tam, ond = _tam_sayi_sozcuk(k[:i]), k[i + 1:]
        if tam is None or not ond:
            return None
        # "sifir virgul sifir bes" gibi baştaki sıfırlar basamak sayısını belirler
        sifir = 0
        while ond and ond[0] == "sifir":
            sifir, ond = sifir + 1, ond[1:]
        n = _tam_sayi_sozcuk(ond) if ond else 0
        if n is None:
            return None
        basamak = sifir + len(str(n)) if ond else sifir
        return isaret * (tam + Fraction(n, 10 ** basamak))
    if "bolu" in k:
        i = k.index("bolu")
        a, b = _tam_sayi_sozcuk(k[:i]), _tam_sayi_sozcuk(k[i + 1:])
        return None if a is None or not b else isaret * Fraction(a, b)
    if k[-1] == "bucuk":
        n = _tam_sayi_sozcuk(k[:-1])
        return None if n is None else isaret * (n + Fraction(1, 2))
    tam = 0
    if "tam" in k:
        i = k.index("tam")
        tam = _tam_sayi_sozcuk(k[:i])
        if tam is None:
            return None
        k = k[i + 1:]
        if k == ["yarim"]:
            return isaret * (tam + Fraction(1, 2))
    for i, w in enumerate(k):
        kok = _payda_eki(w)
        if kok is not None:
            b = _tam_sayi_sozcuk(k[:i] + [kok])
            a = _tam_sayi_sozcuk(k[i + 1:])
            if b and a is not None:
                return isaret * (tam + Fraction(a, b))
    n = _tam_sayi_sozcuk(k)
    return None if n is None else isaret * (tam + n)


def _devirli(s):
    """'0,666...' ya da '0,1̅6̅' biçimi. Devreden kısım '...' ile tekrar edilmiş ya da üst çizgiyle işaretli."""
    isaret = -1 if s.startswith("-") else 1
    s = s.lstrip("-")
    m = re.fullmatch(r"(\d+)[,.](\d*?)((?:\d\u0305)+)", s)
    if m:
        tam, sabit, devir = m.group(1), m.group(2), m.group(3).replace("\u0305", "")
    else:
        m = re.fullmatch(r"(\d+)[,.](\d+)\.\.\.", s)
        if not m:
            return None
        tam, d = m.group(1), m.group(2)
        # en kısa tekrar eden sonu bul: 1666 -> sabit 1, devir 6; 4545 -> devir 45
        en_iyi = None
        for L in range(1, len(d) // 2 + 1):
            for basla in range(0, len(d) - 2 * L + 1):
                parca = d[basla:basla + L]
                kalan = d[basla:]
                if all(kalan[j] == parca[j % L] for j in range(len(kalan))):
                    en_iyi = (d[:basla], parca)
                    break
            if en_iyi:
                break
        if not en_iyi:
            return None
        sabit, devir = en_iyi
    n_s, n_d = len(sabit), len(devir)
    deger = Fraction(int(tam)) + (Fraction(int(sabit), 10 ** n_s) if sabit else 0)
    deger += Fraction(int(devir), (10 ** n_d - 1) * 10 ** n_s)
    return isaret * deger


def deger_oku(cevap: str):
    """(değer, biçim) döner. biçim: kesir, tamli, ondalik, devirli, yuzde, tam_sayi, sozcuk. Okunamazsa (None, None)."""
    if cevap is None:
        return None, None
    s = duzle(str(cevap)).replace("−", "-").replace(" ", " ")
    s = re.sub(r"^(cevap|sonuc|yanit)\s*[:=]?\s*", "", s)
    s = re.sub(r"(?<=[\d.])\s*(tl|lira|derece|km|cm|m|kg|l|litre|°c|tane|adet)$", "", s)
    s = s.strip("() ")
    if not s:
        return None, None
    if re.fullmatch(r"-?\d+", s):
        return Fraction(int(s)), "tam_sayi"
    m = re.fullmatch(r"(-?)\s*(\d+)\s*/\s*(\d+)", s)
    if m and int(m.group(3)):
        return (-1 if m.group(1) else 1) * Fraction(int(m.group(2)), int(m.group(3))), "kesir"
    m = re.fullmatch(r"(-?)(\d+)\s*(?:tam\s*)?(\d+)\s*/\s*(\d+)", s)
    if m and int(m.group(4)):
        v = int(m.group(2)) + Fraction(int(m.group(3)), int(m.group(4)))
        return (-v if m.group(1) else v), "tamli"
    v = _devirli(s)
    if v is not None:
        return v, "devirli"
    m = re.fullmatch(r"-?\d+[,.]\d+", s)
    if m:
        return Fraction(s.replace(",", ".")), "ondalik"
    m = re.fullmatch(r"(?:%\s*|yuzde\s*)(\d+(?:[,.]\d+)?)", s) or re.fullmatch(r"(\d+(?:[,.]\d+)?)\s*%", s)
    if m:
        return Fraction(m.group(1).replace(",", ".")) / 100, "yuzde"
    v = _sozcuk_deger(s)
    if v is not None:
        return v, ("yuzde" if s.startswith("yuzde") else "sozcuk")
    return None, None


def esdeger_mi(ogrenci: str, dogru: str, bicim: str = "serbest") -> bool:
    """Öğrenci cevabı doğru cevaba eşit mi?

    bicim:
      serbest  -> değer eşitse doğru (3/4 = 6/8 = 0,75 = %75 = dörtte üç)
      kesir    -> kesir biçiminde olmalı (sözcükle okunuş da kabul), sadeleştirme şart değil
      sade     -> en sade kesir olmalı
      ondalik  -> ondalık ya da devirli gösterim olmalı
      yuzde    -> yüzde olarak verilmeli
      tamli    -> tam sayılı kesir olmalı
      bilesik  -> bileşik kesir (a/b ya da 'a bölü b') olmalı, tam sayılı yazım kabul edilmez
      metin    -> sayı değil; düzlenmiş metinler aynı olmalı (örneğin '-1 ile 0', '2, 3, 5')
    """
    if bicim == "metin":
        n = lambda t: re.sub(r"\s*([,<])\s*", r"\1 ", duzle(t)).replace("kok", "√").replace(" ve ", ", ").strip()
        return n(ogrenci) == n(dogru)
    ov, ob = deger_oku(ogrenci)
    dv, _ = deger_oku(dogru)
    if ov is None or dv is None or ov != dv:
        return False
    if bicim == "serbest":
        return True
    if bicim == "kesir":
        return ob in ("kesir", "tamli", "sozcuk", "tam_sayi")
    if bicim == "sade":
        if ob == "sozcuk":
            return True
        m = re.fullmatch(r"-?\s*(\d+)\s*/\s*(\d+)", duzle(ogrenci))
        if ob == "tam_sayi":
            return dv.denominator == 1
        return bool(m) and Fraction(int(m.group(1)), int(m.group(2))).numerator == int(m.group(1))
    if bicim == "ondalik":
        return ob in ("ondalik", "devirli", "tam_sayi", "sozcuk")
    if bicim == "yuzde":
        return ob == "yuzde"
    if bicim == "tamli":
        return ob in ("tamli", "sozcuk")
    if bicim == "bilesik":
        return ob == "kesir" or (ob == "sozcuk" and "bolu" in duzle(ogrenci))
    raise ValueError(bicim)


_SOZ_BIR = ["sıfır", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
_SOZ_ON = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"]


def sayi_soz(n: int) -> str:
    """0–9999 arası tam sayıyı Türkçe okur: 125 -> 'yüz yirmi beş'."""
    if n < 0:
        return "eksi " + sayi_soz(-n)
    if n < 10:
        return _SOZ_BIR[n]
    parca = []
    if n >= 1000:
        b = n // 1000
        parca.append("bin" if b == 1 else f"{sayi_soz(b)} bin")
        n %= 1000
    if n >= 100:
        y = n // 100
        parca.append("yüz" if y == 1 else f"{_SOZ_BIR[y]} yüz")
        n %= 100
    if n >= 10:
        parca.append(_SOZ_ON[n // 10])
        n %= 10
    if n:
        parca.append(_SOZ_BIR[n])
    return " ".join(parca)


def _bulunma(s: str) -> str:
    """Paydaya bulunma eki: 'dört' -> 'dörtte', 'on' -> 'onda'."""
    son_unlu = next(ch for ch in reversed(s) if ch in "aeıioöuü")
    sert = s[-1] in "fstkçşhp"
    unlu = "e" if son_unlu in "eiöü" else "a"
    return s + ("t" if sert else "d") + unlu


def kesir_soz(f: Fraction) -> str:
    """3/4 -> 'dörtte üç', 7/2 -> 'üç tam ikide bir', -1/2 -> 'eksi ikide bir'."""
    if f < 0:
        return "eksi " + kesir_soz(-f)
    if f.denominator == 1:
        return sayi_soz(f.numerator)
    tam, a, b = f.numerator // f.denominator, f.numerator % f.denominator, f.denominator
    kes = f"{_bulunma(sayi_soz(b))} {sayi_soz(a)}"
    return f"{sayi_soz(tam)} tam {kes}" if tam else kes


if __name__ == "__main__":
    ornek = [("dörtte üç", "3/4", "serbest", True), ("0.75", "3/4", "serbest", True), ("%75", "3/4", "serbest", True),
             ("6/8", "3/4", "sade", False), ("3/4", "3/4", "sade", True), ("%75", "3/4", "kesir", False),
             ("bir buçuk", "3/2", "serbest", True), ("1 tam 1/2", "3/2", "tamli", True), ("iki tam üçte bir", "7/3", "serbest", True),
             ("0,666...", "2/3", "serbest", True), ("0,1666...", "1/6", "serbest", True), ("0,6̅", "2/3", "serbest", True),
             ("eksi beşte iki", "-2/5", "serbest", True), ("yüzde yirmi beş", "1/4", "yuzde", True), ("sıfır virgül yetmiş beş", "3/4", "ondalik", True),
             ("dortte uc", "3/4", "serbest", True), ("-1 ile 0", "-1 ile 0", "metin", True), ("2,3,5", "2, 3, 5", "metin", True),
             ("onda yedi", "0,7", "serbest", True), ("yarım", "1/2", "serbest", True), ("üç bölü dört", "3/4", "kesir", True),
             ("26 TL", "26", "serbest", True), ("23/4", "23/4", "bilesik", True), ("5 tam 3/4", "23/4", "bilesik", False), ("12", "13", "serbest", False), ("sifir virgul sifir bes", "1/20", "serbest", True)]
    for o, d, b, beklenen in ornek:
        assert esdeger_mi(o, d, b) == beklenen, (o, d, b)
    for f, s in [(Fraction(3, 4), "dörtte üç"), (Fraction(7, 2), "üç tam ikide bir"), (Fraction(2, 5), "beşte iki"),
                 (Fraction(7, 10), "onda yedi"), (Fraction(5, 6), "altıda beş"), (Fraction(3, 100), "yüzde üç")]:
        assert kesir_soz(f) == s, (f, kesir_soz(f))
        assert deger_oku(s)[0] == f
    print(f"cevap_kontrol: {len(ornek) + 6} örnek geçti")
