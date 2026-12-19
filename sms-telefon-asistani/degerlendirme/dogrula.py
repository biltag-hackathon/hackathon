"""Veri biçimi denetleyicisi (Musa'nın veri isteğindeki kurallar).

Kullanım:
    python dogrula.py veri/ornek            # klasördeki tüm *.jsonl dosyaları
    python dogrula.py veri/v1/sms_diyalog.train.jsonl

Hata varsa çıkış kodu 1 olur. Uyarılar (ör. durum etiketi az) çıkışı bozmaz.
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

DURUMLAR = {"dogru-cevap", "yanlis-cevap", "ikinci-yanlis", "anlamadim", "belirsiz",
            "serbest-soru", "konu-disi", "yeni-ornek", "sonra", "ortak-telefon"}
YALNIZ_SES = {"sonra", "ortak-telefon"}
KONULAR = {"parca-butun", "pay-payda", "denk-kesir", "sadelestirme", "karsilastirma", "toplama-cikarma"}
YANLIS_TURLERI = {"pay-payda-karisik", "parca-parca", "tek-tarafi-bolme", "buyuk-payda-buyuk",
                  "pay-payda-toplama", "diger"}
DIYALOG_ALANLARI = ["id", "kanal", "sinif", "kazanim", "konu", "tema", "durum", "mesajlar",
                    "kaynak", "lisans", "kontrol_eden"]
SORU_ALANLARI = ["id", "sinif", "konu", "zorluk", "soru", "secenekler", "dogru", "cozum", "ipuclari",
                 "kaynak", "lisans", "kontrol_eden"]
EMOJI = re.compile("[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B50\u2B55]")
KISISEL = re.compile(r"\b(adın ne|adını|ismin|soyad|hangi okul|okulunun adı|kaç yaşında|yaşın kaç|adresin|numaran)", re.I)


def diyalog_denetle(r, hatalar, uyarilar):
    rid = r.get("id", "?")
    for a in DIYALOG_ALANLARI:
        if a not in r:
            hatalar.append(f"{rid}: '{a}' alanı eksik")
    kanal = r.get("kanal")
    if kanal not in ("sms", "ses"):
        hatalar.append(f"{rid}: kanal sms/ses olmalı")
    if r.get("sinif") not in (3, 4, 5):
        hatalar.append(f"{rid}: sinif 3/4/5 olmalı")
    if r.get("konu") not in KONULAR:
        hatalar.append(f"{rid}: bilinmeyen konu {r.get('konu')!r}")
    d = r.get("durum")
    if d not in DURUMLAR:
        hatalar.append(f"{rid}: bilinmeyen durum {d!r}")
    elif d in YALNIZ_SES and kanal != "ses":
        hatalar.append(f"{rid}: '{d}' yalnızca ses kanalında olur")
    yt = r.get("yanlis_turu")
    if yt is not None and yt not in YANLIS_TURLERI:
        hatalar.append(f"{rid}: bilinmeyen yanlis_turu {yt!r}")
    if d in ("yanlis-cevap", "ikinci-yanlis") and yt is None:
        uyarilar.append(f"{rid}: yanlış cevap örneğinde yanlis_turu boş")
    ms = r.get("mesajlar") or []
    if not ms or ms[-1].get("rol") != "asistan":
        hatalar.append(f"{rid}: son mesaj asistanın olmalı")
    for i, m in enumerate(ms):
        if m.get("rol") not in ("asistan", "ogrenci") or not str(m.get("metin", "")).strip():
            hatalar.append(f"{rid}: mesaj {i} rol/metin hatalı")
            continue
        if m["rol"] != "asistan":
            continue
        t = m["metin"]
        if kanal == "sms" and len(t) > 160:
            hatalar.append(f"{rid}: mesaj {i} {len(t)} karakter (>160)")
        if EMOJI.search(t):
            hatalar.append(f"{rid}: mesaj {i} emoji içeriyor")
        if KISISEL.search(t):
            hatalar.append(f"{rid}: mesaj {i} kişisel bilgi istiyor olabilir")
        if kanal == "ses" and re.search(r"\d", t):
            uyarilar.append(f"{rid}: ses mesajı {i} rakam içeriyor (sayılar sözle yazılmalı)")


def soru_denetle(r, hatalar, uyarilar):
    rid = r.get("id", "?")
    for a in SORU_ALANLARI:
        if a not in r:
            hatalar.append(f"{rid}: '{a}' alanı eksik")
    if r.get("dogru") not in (r.get("secenekler") or {}):
        hatalar.append(f"{rid}: 'dogru' şıklarda yok")
    if len(r.get("ipuclari") or []) < 2:
        uyarilar.append(f"{rid}: en az 2 ipucu olmalı")
    for k, v in (r.get("yanlislar") or {}).items():
        if v not in YANLIS_TURLERI:
            hatalar.append(f"{rid}: yanlislar[{k}] bilinmeyen tür {v!r}")


def dosya_denetle(p: Path):
    hatalar, uyarilar, kayitlar = [], [], []
    for n, satir in enumerate(p.read_text(encoding="utf-8").splitlines(), 1):
        if not satir.strip():
            continue
        try:
            kayitlar.append(json.loads(satir))
        except json.JSONDecodeError as e:
            hatalar.append(f"satır {n}: geçersiz JSON ({e.msg})")
    ids = Counter(r.get("id") for r in kayitlar)
    hatalar += [f"{i}: id tekrar ediyor" for i, c in ids.items() if c > 1]
    soru_dosyasi = "soru" in p.name
    for r in kayitlar:
        (soru_denetle if soru_dosyasi else diyalog_denetle)(r, hatalar, uyarilar)
    if not soru_dosyasi and kayitlar:
        sayac = Counter(r.get("durum") for r in kayitlar)
        print(f"  durum dağılımı: {dict(sayac)}")
        if len(kayitlar) >= 100:
            for d in DURUMLAR:
                if d in YALNIZ_SES and "sms" in p.name:
                    continue
                if sayac[d] < 10:
                    uyarilar.append(f"'{d}' etiketinden {sayac[d]} örnek var (hedef ≥10)")
    return kayitlar, hatalar, uyarilar


def main(yollar):
    dosyalar = []
    for y in map(Path, yollar):
        dosyalar += sorted(y.glob("*.jsonl")) if y.is_dir() else [y]
    toplam_hata = 0
    for p in dosyalar:
        if p.name == "ses_kayitlari.jsonl":
            continue
        print(f"{p}:")
        kayitlar, hatalar, uyarilar = dosya_denetle(p)
        print(f"  {len(kayitlar)} kayıt, {len(hatalar)} hata, {len(uyarilar)} uyarı")
        for h in hatalar:
            print("  HATA  ", h)
        for u in uyarilar:
            print("  uyarı ", u)
        toplam_hata += len(hatalar)
    sys.exit(1 if toplam_hata else 0)


if __name__ == "__main__":
    main(sys.argv[1:] or ["veri/ornek"])
