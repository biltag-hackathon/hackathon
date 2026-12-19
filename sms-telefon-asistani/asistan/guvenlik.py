"""Model çıktısı için son süzgeç ve modelsiz yedek cevaplar.

Model ne üretirse üretsin öğrenciye giden SMS şu kurallara uyar:
160 karakter, emoji ve biçimlendirme yok, yanlış cevaba övgü yok, doğru cevap sızmaz, kişisel bilgi istenmez.
Kural bozulursa modelin cevabı atılır ve soru bankasındaki ipucundan kurulan yedek cevap gönderilir.
"""
import re

from .on_kontrol import katla

EMOJI = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D]")
KISISEL = re.compile(r"\b(adın ne|adını|ismin|soyad|hangi okul|okulunun adı|kaç yaşında|yaşın kaç|adresin|numaran)", re.I)
OVGU_BASTA = re.compile(r"^\W*(doğru|dogru|evet|tebrik|harika|süper|aferin|bravo|çok iyi|aynen|mükemmel)", re.I)
SMS_SINIR = 160

BIRLER = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
ONLAR = ["", "on", "yirmi", "otuz", "kırk", "elli"]
EK = {"bir": "de", "iki": "de", "üç": "te", "dört": "te", "beş": "te", "altı": "da", "yedi": "de",
      "sekiz": "de", "dokuz": "da", "on": "da", "yirmi": "de", "otuz": "da", "kırk": "ta", "elli": "de"}


def _soz(n):
    return (ONLAR[n // 10] + " " + BIRLER[n % 10]).strip() if 0 < n < 60 else str(n)


def cevap_bicimleri(deger):
    """'3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'] (sızıntı kontrolü için)."""
    m = re.fullmatch(r"\s*(\d+)\s*/\s*(\d+)\s*", deger)
    if not m:
        return [deger]
    p, q = int(m[1]), int(m[2])
    sp, sq = _soz(p), _soz(q)
    son = sq.split()[-1]
    return [f"{p}/{q}", f"{sp} bölü {sq}", f"{sq}{EK.get(son, 'de')} {sp}"]


def temizle(metin):
    t = EMOJI.sub("", metin or "")
    t = re.sub(r"[*_#`>|]+", "", t)               # markdown
    t = re.sub(r"^\s*[-•]\s*", "", t, flags=re.M)  # madde işaretleri
    t = re.sub(r"\s+", " ", t).strip()
    return t


def kisalt(metin, sinir=SMS_SINIR):
    """Sınırı aşarsa cümle sınırından keser; tek cümle de uzunsa kelime sınırından."""
    if len(metin) <= sinir:
        return metin
    cumleler = re.findall(r"[^.!?]+[.!?]?", metin)
    sonuc = ""
    for c in cumleler:
        aday = (sonuc + " " + c.strip()).strip()
        if len(aday) > sinir:
            break
        sonuc = aday
    if not sonuc:
        sonuc = metin[: sinir - 3].rsplit(" ", 1)[0] + "..."
    return sonuc


def cevap_sizdi_mi(metin, soru):
    if not soru:
        return False
    dogru = soru["secenekler"][soru["dogru"]]
    t = katla(metin)
    for b in cevap_bicimleri(dogru):
        if re.search(r"(?<![\d/\w])" + re.escape(katla(b)) + r"(?![\d/\w])", t):
            return True
    return bool(re.search(rf"\b(cevap|dogru cevap|dogrusu)\W+{soru['dogru'].lower()}\b", t))


def denetle(metin, karar, soru, sinir=SMS_SINIR):
    """(temiz_metin, sorunlar). sorunlar boşsa metin gönderilebilir."""
    t = kisalt(temizle(metin), sinir)
    sorunlar = []
    if len(t) < 2:
        sorunlar.append("bos")
    if KISISEL.search(t):
        sorunlar.append("kisisel-bilgi")
    if karar in ("yanlis", "belirsiz", "anlamadim") and cevap_sizdi_mi(t, soru):
        sorunlar.append("cevap-sizdi")
    if karar == "yanlis" and OVGU_BASTA.search(t):
        sorunlar.append("yanlisa-ovgu")
    if karar in ("dogru", "dogru-sade-degil") and re.search(r"\b(yanlış|yanlis)\b", t, re.I):
        sorunlar.append("dogruya-yanlis")
    return t, sorunlar


# --- SMS kodlaması (GSM-7) ---
# GSM-7 temel tablosu: ö, ü, Ö, Ü, Ç var; ç, ğ, ı, ş, İ, Ğ, Ş YOK. Bunlardan biri bile geçerse SMS UCS-2'ye
# döner ve tek SMS 160 yerine 70 karaktere düşer (160 karakterlik cevap 3 SMS olur). Bu yüzden SMS'te
# yalnızca GSM-7 dışı Türkçe harfler sadeleştirilir. Geçidin Türkçe dil tablosunu desteklediği doğrulanırsa
# ESITAI_SMS_TURKCE=1 ile kapatılabilir.
GSM7_TEMEL = set("@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                 "ÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà")
GSM7_EK = set("^{}\\[~]|€")  # 2 septet
_SADELESTIR = str.maketrans({"ç": "c", "ğ": "g", "ı": "i", "ş": "s", "İ": "I", "Ğ": "G", "Ş": "S",
                             "’": "'", "‘": "'", "“": '"', "”": '"', "…": "...", "–": "-", "—": "-",
                             "â": "a", "î": "i", "û": "u", "Â": "A", "Î": "I", "Û": "U"})


def gsm7_mi(metin):
    return all(ch in GSM7_TEMEL or ch in GSM7_EK for ch in metin)


def sms_parca_sayisi(metin):
    """Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67)."""
    if gsm7_mi(metin):
        n = sum(2 if ch in GSM7_EK else 1 for ch in metin)
        return 1 if n <= 160 else -(-n // 153)
    n = len(metin)
    return 1 if n <= 70 else -(-n // 67)


def sms_metni(metin):
    """Öğrenciye gidecek son SMS metni: GSM-7'ye uygun ve tek SMS (160 septet)."""
    import os
    if os.environ.get("ESITAI_SMS_TURKCE") == "1":
        return kisalt(metin, SMS_SINIR)
    t = metin.translate(_SADELESTIR)
    t = "".join(ch if (ch in GSM7_TEMEL or ch in GSM7_EK) else "" for ch in t)
    t = kisalt(t, SMS_SINIR - sum(1 for ch in t if ch in GSM7_EK))
    return t


# --- Modelsiz yedek cevaplar (model kapalıyken ya da süzgeçten geçemezse) ---

def soru_metni(soru):
    """SMS'teki soru: tam metin 160'a sığmazsa Musa'nın kısa `soru_sms` metni kullanılır."""
    sec = " ".join(f"{k}) {v}" for k, v in soru["secenekler"].items())
    tam = f"{soru['soru']} {sec}"
    if len(tam) > 160 and soru.get("soru_sms"):
        return kisalt(f"{soru['soru_sms']} {sec}")
    return kisalt(tam)


def yedek(karar, soru, deneme=1, kanal="sms"):
    ses = kanal == "ses"
    if karar == "dogru":
        return "Doğru, aferin! Sıradaki soruya geçiyoruz."
    if karar == "dogru-sade-degil":
        return "Değer olarak doğru! Şıklardan hangisine eşit olduğunu bulup harfini " + ("söyler" if ses else "yazar") + " misin?"
    if karar == "yanlis" and soru:
        ip = soru.get("ipuclari") or ["Soruyu bir daha oku."]
        return kisalt(f"Tam değil. İpucu: {ip[min(deneme, len(ip)) - 1]} Tekrar dener misin?")
    if karar == "anlamadim" and soru:
        ip = soru.get("ipuclari") or [""]
        return kisalt(f"Birlikte bakalım. {ip[-1]} Şimdi cevabın ne?")
    if karar == "belirsiz":
        return "Hangi şıkkı seçtin? Sadece A, B ya da C " + ("demen" if ses else "yazman") + " yeterli."
    if karar == "yeni-ornek":
        return "Yeni bir soruya geçiyoruz."
    if ses:
        return "Ben EşitAI, kesir çalışıyoruz. Cevabını söyler misin? İstersen ipucu da isteyebilirsin."
    return "Ben EşitAI, kesir çalışıyoruz. Soruya cevap ver ya da yardım için YARDIM yaz."


def cozum_acikla(soru):
    return kisalt(f"Birlikte çözelim: {soru['cozum']}")
