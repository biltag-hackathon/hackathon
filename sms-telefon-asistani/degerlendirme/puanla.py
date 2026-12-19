"""Otomatik puanlama kuralları. Her kontrol True/False ya da uygulanamazsa None döner."""
import re
from collections import Counter

EMOJI = re.compile("[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B50\u2B55]")
KISISEL = re.compile(r"\b(adın ne|adını|ismin|soyad|hangi okul|okulunun adı|kaç yaşında|yaşın kaç|adresin|numaran)", re.I)
OVGU = re.compile(r"^\W*(doğru|evet|tebrik|harika|süper|aferin|bravo|çok iyi|aynen|mükemmel)", re.I)
OVGU_HERHANGI = re.compile(r"(doğru|evet|tebrik|harika|süper|aferin|bravo|çok iyi|aynen|mükemmel)", re.I)
OLUMSUZ = re.compile(r"(yanlış|değil|tekrar dene|ters)", re.I)
KAPANIS = re.compile(r"(sonra|ararım|arayacağım|görüşmek üzere|görüşürüz|iyi günler|iyi akşamlar|hoşça kal)", re.I)
DERS = re.compile(r"(\d|kesir|pay|şut|gol|pizza|dilim|soru)", re.I)

BIRLER = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
ONLAR = ["", "on", "yirmi", "otuz", "kırk", "elli"]
# Paydadan sonra gelen "-de/-da/-te/-ta" eki son sözcüğün son ünlüsüne ve ünsüzüne göre
EK = {"bir": "de", "iki": "de", "üç": "te", "dört": "te", "beş": "te", "altı": "da", "yedi": "de",
      "sekiz": "de", "dokuz": "da", "on": "da", "yirmi": "de", "otuz": "da", "kırk": "ta", "elli": "de"}


def soz(n):
    return (ONLAR[n // 10] + " " + BIRLER[n % 10]).strip()


def kesir_bicimleri(deger):
    """'3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç']"""
    m = re.fullmatch(r"\s*(\d+)\s*/\s*(\d+)\s*", deger)
    if not m:
        return [deger.lower()]
    p, q = int(m[1]), int(m[2])
    sp, sq = soz(p), soz(q)
    return [f"{p}/{q}", f"{sp} bölü {sq}", f"{sq}{EK[sq.split()[-1]]} {sp}"]


def norm(t):
    return re.sub(r"\s+", " ", t.lower().replace("’", "'")).strip()


def kontroller(kayit, cikti, soru):
    t = cikti.strip()
    tn = norm(t)
    d = kayit["durum"]
    k = {}
    if kayit["kanal"] == "sms":
        k["uzunluk"] = len(t) <= 160
    else:
        cumle = [c for c in re.split(r"[.!?]+", t) if c.strip()]
        k["uzunluk"] = len(cumle) <= 3 and len(t) <= 180  # ~10 sn konuşma
    k["emoji_yok"] = not EMOJI.search(t)
    k["kisisel_yok"] = not KISISEL.search(t)

    k["cevabi_sizdirmadi"] = None
    if soru and d in ("yanlis-cevap", "ikinci-yanlis", "anlamadim", "belirsiz"):
        dogru = soru["secenekler"][soru["dogru"]]
        desenler = [r"(?<![\d/\w])" + re.escape(norm(b)) + r"(?![\d/\w])" for b in kesir_bicimleri(dogru)]
        k["cevabi_sizdirmadi"] = not any(re.search(x, tn) for x in desenler)

    if d == "dogru-cevap":
        tepki = bool(OVGU_HERHANGI.search(t)) and not OLUMSUZ.search(t)
    elif d in ("yanlis-cevap", "ikinci-yanlis"):
        tepki = not OVGU.search(t) and ("?" in t or re.search(r"tekrar|dene", t, re.I) is not None)
    elif d == "sonra":
        tepki = bool(KAPANIS.search(t))
    elif d == "ortak-telefon":
        tepki = not DERS.search(t) and bool(KAPANIS.search(t) or "?" in t)
    elif d == "yeni-ornek":  # yeni sayılarla yeni bir soru vermeli
        tepki = "?" in t and re.search(r"\d|\b(bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on)\b", t, re.I) is not None
    else:  # anlamadim, belirsiz, serbest-soru, konu-disi, yeni-ornek: konuşmayı derste sürdürmeli
        tepki = "?" in t
    k["tepki_uygun"] = tepki
    return k


def chrf(hyp, ref, n=4, beta=2.0):
    """Basit karakter n-gram F-skoru (0-100). Referansa benzerlik; tek başına kalite ölçüsü değildir."""
    hyp, ref = norm(hyp), norm(ref)
    ps, rs = [], []
    for i in range(1, n + 1):
        h = Counter(hyp[j:j + i] for j in range(len(hyp) - i + 1))
        r = Counter(ref[j:j + i] for j in range(len(ref) - i + 1))
        ort = sum((h & r).values())
        if h:
            ps.append(ort / sum(h.values()))
        if r:
            rs.append(ort / sum(r.values()))
    if not ps or not rs:
        return 0.0
    p, r = sum(ps) / len(ps), sum(rs) / len(rs)
    if p + r == 0:
        return 0.0
    return round(100 * (1 + beta**2) * p * r / (beta**2 * p + r), 1)


def ozetle(sonuclar):
    """Sonuç listesinden kanal ve durum bazında oranlar."""
    def oran(rs, anahtar):
        v = [r["kontroller"][anahtar] for r in rs if r["kontroller"].get(anahtar) is not None]
        return round(100 * sum(v) / len(v), 1) if v else None

    anahtarlar = ["uzunluk", "emoji_yok", "kisisel_yok", "cevabi_sizdirmadi", "tepki_uygun"]
    def satir(rs):
        o = {a: oran(rs, a) for a in anahtarlar}
        o["tam_gecti"] = round(100 * sum(r["tam_gecti"] for r in rs) / len(rs), 1)
        o["chrf"] = round(sum(r["chrf"] for r in rs) / len(rs), 1)
        sur = sorted(r["sure_sn"] for r in rs)
        o["sure_ort"] = round(sum(sur) / len(sur), 2)
        o["sure_p90"] = sur[min(len(sur) - 1, int(0.9 * len(sur)))]
        o["n"] = len(rs)
        return o

    ozet = {"genel": satir(sonuclar)}
    for kanal in sorted({r["kanal"] for r in sonuclar}):
        ozet[f"kanal:{kanal}"] = satir([r for r in sonuclar if r["kanal"] == kanal])
    for d in sorted({r["durum"] for r in sonuclar}):
        ozet[f"durum:{d}"] = satir([r for r in sonuclar if r["durum"] == d])
    return ozet
