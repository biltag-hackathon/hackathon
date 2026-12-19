"""EşitAI veri v1 | Diyalogları denetler, kümelere ayırır ve SURUM.md'yi yazar (İzzet'in veri isteğine göre).

Ham diyalog dosyaları (başka bir kaynaktan gelecek) şu adlarla konur:
    veri/v1/ham/sms_diyalog.jsonl
    veri/v1/ham/ses_diyalog.jsonl
Dosya yoksa o tür atlanır ve SURUM.md'de "bekleniyor" yazar.

Yapılanlar:
  1. Denetim: zorunlu alanlar, izin verilen değerler, son mesajın asistanda olması, SMS'te 160 karakter,
     seste en fazla 2 cümle ve rakamsız yazım, emoji, kişisel veri izleri, tekrar eden diyalog,
     soru_id'nin soru bankasında olması, her durum etiketinden en az 10 örnek.
  2. Bölme: cekirdek_id'ye göre (yoksa id). Aynı çekirdekten gelen bütün kayıtlar aynı kümede kalır.
     Test kümesine yalnızca "ozgun" kayıtlar girer: test için seçilen çekirdeğin şablon kopyaları hiçbir
     kümeye konmaz (eğitime sızmasınlar diye). Her durumdan en az 2 test örneği olacak şekilde seçilir.
     Yaklaşık %80 / %10 / %10.
  3. Çıktı: veri/v1/<tür>.train.jsonl, .val.jsonl, .test.jsonl ve SURUM.md.

Kullanım (hackathon klasöründen):
    python3 veri/araclar/v1_hazirla.py                # denetle, böl, yaz
    python3 veri/araclar/v1_hazirla.py --sadece-denetle
"""

import argparse
import collections
import datetime
import hashlib
import json
import re
from pathlib import Path

KOK = Path(__file__).resolve().parents[1]
V1 = KOK / "v1"
HARITA = KOK / "7.1-7.2-kesirler-bilgi-haritasi.json"
TUZ = "esitai-v1"

KONULAR = {"parca-butun", "pay-payda", "denk-kesir", "sadelestirme", "karsilastirma", "toplama-cikarma"}
YANLIS_TURLERI = {"pay-payda-karisik", "parca-parca", "tek-tarafi-bolme", "buyuk-payda-buyuk", "pay-payda-toplama", "diger"}
ORTAK_DURUMLAR = ["dogru-cevap", "yanlis-cevap", "ikinci-yanlis", "anlamadim", "belirsiz", "serbest-soru", "konu-disi", "yeni-ornek"]
DURUMLAR = {"sms": ORTAK_DURUMLAR, "ses": ORTAK_DURUMLAR + ["sonra", "ortak-telefon"]}
YANLIS_GEREKEN = {"yanlis-cevap", "ikinci-yanlis"}
ZORUNLU = ["id", "kanal", "sinif", "kazanim", "konu", "tema", "durum", "mesajlar", "kaynak", "lisans", "kontrol_eden"]
TUR_SINIRI = {"sms": (2, 6), "ses": (4, 10)}  # mesaj sayısı; dışındakiler uyarı

EMOJI = re.compile("[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B50\u2B06\u2194-\u21FF]")
KISISEL = [
    (re.compile(r"\b0?5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b"), "telefon numarası"),
    (re.compile(r"\b[\w.+-]+@[\w-]+\.\w+"), "e-posta"),
    (re.compile(r"\b(TC|T\.C\.)?\s?\d{11}\b"), "kimlik numarası"),
    (re.compile(r"\b(mahalle|mah\.|sokak|sk\.|cadde|cd\.|ilkokulu|ortaokulu)\b", re.I), "adres veya okul"),
]


def oku(p: Path):
    kayitlar, hatalar = [], []
    for i, satir in enumerate(p.open(encoding="utf-8"), 1):
        if not satir.strip():
            continue
        try:
            kayitlar.append(json.loads(satir))
        except json.JSONDecodeError as e:
            hatalar.append((f"{p.name}:{i}", f"geçersiz JSON: {e.msg}"))
    return kayitlar, hatalar


def cumle_sayisi(s: str) -> int:
    return len([c for c in re.split(r"(?<=[.!?])\s+", s.strip()) if c])


def denetle(tur, kayitlar, kazanimlar, soru_idler):
    hata, uyari = [], []
    gorulen = {}
    for r in kayitlar:
        rid = r.get("id", "?")
        for alan in ZORUNLU:
            if r.get(alan) in (None, "", []):
                hata.append((rid, f"zorunlu alan eksik: {alan}"))
        if r.get("kanal") != tur:
            hata.append((rid, f"kanal '{tur}' olmalı"))
        if r.get("sinif") not in (3, 4, 5):
            hata.append((rid, "sinif 3, 4 veya 5 olmalı"))
        if r.get("kazanim") not in kazanimlar and r.get("kazanim") != "bilinmiyor":
            hata.append((rid, f"kazanım tanınmıyor: {r.get('kazanim')}"))
        if r.get("konu") not in KONULAR:
            hata.append((rid, f"konu tanınmıyor: {r.get('konu')}"))
        durum = r.get("durum")
        if durum not in DURUMLAR[tur]:
            hata.append((rid, f"durum bu kanalda geçersiz: {durum}"))
        yt = r.get("yanlis_turu")
        if durum in YANLIS_GEREKEN and yt not in YANLIS_TURLERI:
            hata.append((rid, "yanlış cevapta yanlis_turu işaretli olmalı"))
        if yt is not None and yt not in YANLIS_TURLERI:
            hata.append((rid, f"yanlis_turu tanınmıyor: {yt}"))
        if r.get("soru_id") and r["soru_id"] not in soru_idler:
            hata.append((rid, f"soru_id soru bankasında yok: {r['soru_id']}"))
        if not r.get("cekirdek_id"):
            uyari.append((rid, "cekirdek_id yok; kayıt kendi başına bir çekirdek sayıldı"))
        m = r.get("mesajlar") or []
        if not isinstance(m, list) or any(not isinstance(x, dict) or x.get("rol") not in ("asistan", "ogrenci") or not x.get("metin") for x in m):
            hata.append((rid, "mesajlar biçimi: her biri {rol: asistan|ogrenci, metin}"))
            continue
        if m and m[-1]["rol"] != "asistan":
            hata.append((rid, "son mesaj asistanın olmalı"))
        alt, ust = TUR_SINIRI[tur]
        if not alt <= len(m) <= ust:
            uyari.append((rid, f"mesaj sayısı {len(m)} (beklenen {alt}-{ust})"))
        for x in m:
            t = x["metin"]
            if EMOJI.search(t):
                hata.append((rid, "emoji var"))
            for desen, ad in KISISEL:
                if desen.search(t):
                    hata.append((rid, f"kişisel veri olabilir ({ad}): {t[:50]}"))
            if x["rol"] != "asistan":
                continue
            if tur == "sms" and len(t) > 160:
                hata.append((rid, f"SMS asistan mesajı {len(t)} karakter"))
            if tur == "ses":
                if cumle_sayisi(t) > 2:
                    uyari.append((rid, f"ses asistan mesajı {cumle_sayisi(t)} cümle (en fazla 2)"))
                if re.search(r"\d", t):
                    hata.append((rid, f"seste sayılar sözle yazılmalı: {t[:50]}"))
        anahtar = json.dumps([(x["rol"], x["metin"].strip().lower()) for x in m], ensure_ascii=False)
        if anahtar in gorulen:
            hata.append((rid, f"aynı diyalog tekrar ediyor ({gorulen[anahtar]})"))
        gorulen[anahtar] = rid
    ids = [r.get("id") for r in kayitlar]
    for k, v in collections.Counter(ids).items():
        if v > 1:
            hata.append((k, "id tekrar ediyor"))
    sayim = collections.Counter(r.get("durum") for r in kayitlar)
    for d in DURUMLAR[tur]:
        if sayim[d] < 10:
            uyari.append((tur, f"'{d}' durumunda {sayim[d]} örnek (en az 10 isteniyor)"))
    return hata, uyari


def ozet(s):
    return hashlib.sha256((TUZ + s).encode()).hexdigest()


def bol(kayitlar, durumlar):
    gruplar = collections.defaultdict(list)
    for r in kayitlar:
        gruplar[r.get("cekirdek_id") or r["id"]].append(r)
    anahtarlar = sorted(gruplar, key=ozet)
    n = len(kayitlar)
    hedef_test = hedef_val = max(1, round(n * 0.10))
    oz = {g: [r for r in gruplar[g] if r.get("kaynak") == "ozgun"] for g in anahtarlar}
    ozgun = [g for g in anahtarlar if oz[g]]
    test, sayim = [], collections.Counter()
    for d in durumlar:  # önce her durumdan en az 2 örnek
        for g in ozgun:
            if sayim[d] >= 2:
                break
            if g not in test and any(r["durum"] == d for r in oz[g]):
                test.append(g)
                sayim.update(r["durum"] for r in oz[g])
    for g in ozgun:  # sonra %10'a tamamla
        if sum(len(oz[x]) for x in test) >= hedef_test:
            break
        if g not in test:
            test.append(g)
            sayim.update(r["durum"] for r in oz[g])
    kalan = [g for g in anahtarlar if g not in test]
    val, vsay = [], 0
    for g in kalan:
        if vsay >= hedef_val:
            break
        val.append(g)
        vsay += len(gruplar[g])
    kume = {}
    for g in anahtarlar:
        kume[g] = "test" if g in test else "val" if g in val else "train"
    cikti = collections.defaultdict(list)
    disarida = 0
    for g, rs in gruplar.items():
        if kume[g] == "test":
            cikti["test"].extend(oz[g])
            disarida += len(rs) - len(oz[g])
        else:
            cikti[kume[g]].extend(rs)
    eksik = [d for d in durumlar if sum(r["durum"] == d for r in cikti["test"]) < 2]
    return cikti, eksik, disarida


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--sadece-denetle", action="store_true")
    ap.add_argument("--ham", default=str(V1 / "ham"))
    ap.add_argument("--cikti", default=str(V1))
    a = ap.parse_args()
    ham, cikti_dizin = Path(a.ham), Path(a.cikti)
    kazanimlar = {d["id"] for d in json.load(HARITA.open(encoding="utf-8"))["dugumler"]}
    soru_yol = V1 / "soru_bankasi.jsonl"
    sorular, s_hata = oku(soru_yol) if soru_yol.exists() else ([], [("soru_bankasi", "dosya yok")])
    soru_idler = {r["id"] for r in sorular}

    rapor, toplam_hata = {}, list(s_hata)
    for tur, ad in (("sms", "sms_diyalog"), ("ses", "ses_diyalog")):
        yol = ham / f"{ad}.jsonl"
        if not yol.exists():
            rapor[ad] = {"durum": "bekleniyor"}
            print(f"{ad}: ham dosya yok ({yol}), atlandı.")
            continue
        kayitlar, j_hata = oku(yol)
        hata, uyari = denetle(tur, kayitlar, kazanimlar, soru_idler)
        hata = j_hata + hata
        toplam_hata += hata
        print(f"{ad}: {len(kayitlar)} kayıt, {len(hata)} hata, {len(uyari)} uyarı")
        for h in hata[:30]:
            print("  HATA:", h)
        for u in uyari[:30]:
            print("  uyarı:", u)
        rapor[ad] = {"kayit": len(kayitlar), "hata": len(hata), "uyari": len(uyari),
                     "durumlar": dict(collections.Counter(r.get("durum") for r in kayitlar)),
                     "kaynak": dict(collections.Counter(r.get("kaynak") for r in kayitlar))}
        if a.sadece_denetle or hata:
            continue
        kumeler, eksik, disarida = bol(kayitlar, DURUMLAR[tur])
        for k in ("train", "val", "test"):
            p = cikti_dizin / f"{ad}.{k}.jsonl"
            with p.open("w", encoding="utf-8") as f:
                for r in sorted(kumeler[k], key=lambda x: x["id"]):
                    f.write(json.dumps(r, ensure_ascii=False) + "\n")
        rapor[ad]["kumeler"] = {k: len(kumeler[k]) for k in ("train", "val", "test")}
        rapor[ad]["testte_2den_az_durum"] = eksik
        rapor[ad]["test_cekirdeginden_disarida_kalan_sablon"] = disarida
        tr = {r.get("cekirdek_id") or r["id"] for r in kumeler["train"]}
        te = {r.get("cekirdek_id") or r["id"] for r in kumeler["test"]}
        assert not tr & te, "çekirdek sızıntısı"
        print(f"  kümeler: {rapor[ad]['kumeler']}  testte 2'den az örneği olan durum: {eksik or 'yok'}  "
              f"test çekirdeklerinden dışarıda kalan şablon kopya: {disarida}")

    if a.sadece_denetle:
        return
    surum_yaz(cikti_dizin, rapor, sorular)
    if toplam_hata:
        raise SystemExit(f"{len(toplam_hata)} hata var; hatalı dosyalar bölünmedi.")


def surum_yaz(dizin: Path, rapor, sorular):
    simdi = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    dosyalar = sorted(p for p in dizin.glob("*.jsonl"))
    satirlar = [f"| `{p.name}` | {sum(1 for _ in p.open(encoding='utf-8'))} | `{hashlib.sha256(p.read_bytes()).hexdigest()[:16]}` |" for p in dosyalar]
    sb = collections.Counter(r["konu"] for r in sorular)
    diyalog = []
    for ad in ("sms_diyalog", "ses_diyalog"):
        r = rapor.get(ad, {})
        if r.get("durum") == "bekleniyor":
            diyalog.append(f"- **{ad}:** bekleniyor (ham dosya henüz yok).")
        else:
            diyalog.append(f"- **{ad}:** {r.get('kayit')} kayıt, kümeler {r.get('kumeler', 'bölünmedi (hata var)')}, "
                           f"durumlar {r.get('durumlar')}, kaynak {r.get('kaynak')}.")
    metin = f"""# EşitAI veri v1 — sürüm notu

**Sürüm:** v1 · **Oluşturma:** {simdi} · **Hazırlayan:** Musa · **İsteyen:** İzzet (SMS ve telefon asistanı, Gemma 4 E4B + LoRA)

Bu dosya `veri/araclar/v1_hazirla.py` tarafından otomatik yazılır.

## Dosyalar

| Dosya | Kayıt | sha256 (ilk 16) |
|---|---:|---|
{chr(10).join(satirlar)}

## İçerik

- **soru_bankasi:** {len(sorular)} soru; konular {dict(sb)}.
{chr(10).join(diyalog)}
- **ses kayıtları (D):** yok. Ekip üyelerinin kendi sesiyle kaydedilmesi gerekiyor; okunacak metinler `ses_kayit_listesi.md` dosyasında.

## Bilinen eksikler

- Diyalog dosyaları (A ve B) başka bir kaynaktan gelecek; geldiğinde `ham/` klasörüne konup bu araç yeniden çalıştırılmalı.
- Soru bankası yapay zekâ desteğiyle yazıldı (`uretim: yz-destekli`); `kontrol_eden` alanı Musa gözden geçirince `musa` yapılmalı.
- 4. sınıf kazanım kodları 2026 Maarif ortaokul/ilkokul programından ve bilgi haritasından (7.1–7.2) alındı.

## Düzeltme yaparken

Bu klasörü değiştirmeyin; `v1.1` adıyla yeni klasör açın ki hangi modelin hangi veriyle eğitildiği bilinsin.
"""
    (dizin / "SURUM.md").write_text(metin, encoding="utf-8")


if __name__ == "__main__":
    main()
