"""Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen sonuçlar.

    python3 veri/araclar/demo_uret.py

Çıktılar (veri/demo/):
  ogrenciler.json         Hayalî öğrenciler. Gerçek kişi yok; yalnızca kod kullanılır.
  cozulmus-testler.json   Öğrencilerin ön test (A formu) ve son test (B formu) kâğıtları, kâğıt okuma çıktısı gibi.
  beklenen-sonuclar.json  Her kâğıt için sistemin vermesi gereken sonuç ve ön testten sonra önerilen çalışma.

Cevaplar öğrencinin profilindeki yanılgıya göre sabit tohumlu rastgelelikle üretilir; araç her çalıştığında aynı
dosyaları verir. Beklenen sonuçlar tanilama_puanla.py ile hesaplanır.
"""
import hashlib
import json
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from cevap_kontrol import esdeger_mi  # noqa: E402
from tanilama_puanla import puanla  # noqa: E402

KOK = Path(__file__).resolve().parents[1]
CIKTI = KOK / "demo"
GUVEN_ESIGI = 0.8  # okuma güveni bunun altındaysa cevap öğretmene sorulur

# Her öğrenci: sınıf, cihaz ve kanal, ilgi alanı, cevaplama biçimi ve iki aşamadaki davranış.
# yanilgi: ön testte etkin olan yanılgı kodları; oran: bu kodlu seçenek varken o seçeneği seçme olasılığı.
# basari: yanılgı devreye girmediğinde doğru cevap verme olasılığı.
OGRENCILER = [
    {"kod": "OGR-01", "sinif": 3, "ilgi": "ciftlik", "cihaz": "yok", "kanal": "kitapcik", "yazim": "acik",
     "aciklama": "Evinde cihaz yok, basılı kitapçıkla çalışıyor. Pay ile paydayı karıştırıyor.",
     "on": {"yanilgi": ["Y03"], "oran": 0.9, "basari": 0.7}, "son": {"yanilgi": ["Y03"], "oran": 0.0, "basari": 0.95},
     "zor_durumlar": {"on": {4: "sozle"}}},
    {"kod": "OGR-02", "sinif": 4, "ilgi": "futbol", "cihaz": "tuslu_telefon", "kanal": "sms", "yazim": "acik",
     "aciklama": "Tuşlu telefonu var, yalnızca SMS. Kesirleri toplarken payları ve paydaları ayrı topluyor.",
     "on": {"yanilgi": ["Y02"], "oran": 0.9, "basari": 0.8}, "son": {"yanilgi": ["Y02"], "oran": 0.2, "basari": 0.9},
     "zor_durumlar": {"on": {12: "okunaksiz"}}},
    {"kod": "OGR-03", "sinif": 5, "ilgi": "muzik", "cihaz": "akilli_telefon_internetsiz", "kanal": "uygulama", "yazim": "sik",
     "aciklama": "Akıllı telefonu var ama internet yok; uygulama ve SMS ile çalışıyor. Genişletmeyi yalnızca paya uyguluyor.",
     "on": {"yanilgi": ["Y06"], "oran": 1.0, "basari": 0.75}, "son": {"yanilgi": ["Y06"], "oran": 0.0, "basari": 0.9},
     "zor_durumlar": {"on": {3: "silinmis"}}},
    {"kod": "OGR-04", "sinif": 5, "ilgi": "pazar", "cihaz": "akilli_telefon_internetsiz", "kanal": "uygulama", "yazim": "sik",
     "aciklama": "Konuyu kavramış öğrenci. Sistem ileri seviye çalışma önermeli.",
     "on": {"yanilgi": [], "oran": 0.0, "basari": 0.97}, "son": {"yanilgi": [], "oran": 0.0, "basari": 0.99}},
    {"kod": "OGR-05", "sinif": 6, "ilgi": "ciftlik", "cihaz": "sabit_telefon", "kanal": "telefon", "yazim": "acik",
     "aciklama": "Evde yalnızca telefon hattı var; sesli görüşmeyle çalışıyor. Ondalık basamakları karıştırıyor, denk kesirde eksiği var. Son testte ilerliyor ama basamak yanılgısı sürüyor: sistem çalışmaya devam önermeli.",
     "on": {"yanilgi": ["Y21", "Y06"], "oran": 0.85, "basari": 0.6}, "son": {"yanilgi": ["Y21"], "oran": 0.25, "basari": 0.85}},
    {"kod": "OGR-06", "sinif": 7, "ilgi": "pazar", "cihaz": "akilli_telefon_internetsiz", "kanal": "uygulama", "yazim": "acik",
     "aciklama": "Oranı farka bakarak kuruyor ve işaret kuralında hata yapıyor.",
     "on": {"yanilgi": ["Y28", "Y27"], "oran": 0.9, "basari": 0.75}, "son": {"yanilgi": ["Y28", "Y27"], "oran": 0.2, "basari": 0.9}},
    {"kod": "OGR-07", "sinif": 4, "ilgi": "muzik", "cihaz": "yok", "kanal": "kitapcik", "yazim": "sik",
     "aciklama": "Genel olarak zorlanıyor, ön koşullarda eksik var. Kâğıdında okuma sorunları var: boş soru, iki şık işaretleme.",
     "on": {"yanilgi": ["Y03", "Y01"], "oran": 0.7, "basari": 0.35}, "son": {"yanilgi": ["Y03"], "oran": 0.3, "basari": 0.6},
     "zor_durumlar": {"on": {5: "iki_isaret", 9: "bos"}, "son": {16: "bos"}}},
    {"kod": "OGR-08", "sinif": 8, "ilgi": "futbol", "cihaz": "akilli_telefon_internetsiz", "kanal": "uygulama", "yazim": "sik",
     "aciklama": "Kökün içindeki her sayıyı irrasyonel sanıyor.",
     "on": {"yanilgi": ["Y34"], "oran": 0.8, "basari": 0.8}, "son": {"yanilgi": ["Y34"], "oran": 0.05, "basari": 0.9}},
]

CIHAZ = {"yok": "Cihaz yok", "tuslu_telefon": "Tuşlu telefon", "akilli_telefon_internetsiz": "Akıllı telefon, internet yok",
         "sabit_telefon": "Yalnızca telefon hattı"}


def rng_for(*parcalar):
    return random.Random(int(hashlib.sha256("|".join(map(str, parcalar)).encode()).hexdigest()[:12], 16))


def cevapla(ogr, faz, madde, r):
    """Öğrencinin bu soruya verdiği cevap: (secenek_harfi, deger). Profildeki davranışa göre."""
    p = ogr[faz]
    for kod in p["yanilgi"]:
        aday = [y for y in madde["yanlis_secenekler"] if y["yanilgi_kodu"] == kod]
        if aday and r.random() < p["oran"]:
            y = aday[0]
            return y["secenek"], y["cevap"]
    if r.random() < p["basari"]:
        return madde["dogru_secenek"], madde["dogru_cevap"]
    ys = madde["yanlis_secenekler"]
    kayma = [y for y in ys if y["yanilgi_kodu"] == "Y36"]
    y = kayma[0] if kayma and r.random() < 0.5 else r.choice(ys)
    return y["secenek"], y["cevap"]


def yaz(ogr, madde, harf, deger, r):
    """Kâğıda yazılan ifade. Açık uçlu yazan öğrenci doğru cevabı farklı geçerli biçimlerde yazabilir."""
    if ogr["yazim"] == "sik":
        return harf
    if harf == madde["dogru_secenek"]:
        kabul = madde["kabul_edilen_cevaplar"] or [madde["dogru_cevap"]]
        return kabul[0] if r.random() < 0.6 else r.choice(kabul)
    return deger


def zor_durum(tur, madde, ogr, harf, deger, yazilan):
    """Kâğıt okuma çıktısını zor duruma göre değiştirir. (okunan, guven, not, ogretmen_onayi, son_cevap)"""
    if tur == "bos":
        return "", 1.0, "Soru boş bırakılmış.", None, None
    if tur == "iki_isaret":
        diger = next(s for s in "ABCD" if s != harf)
        return f"{min(harf, diger)} ve {max(harf, diger)}", 0.95, "İki şık işaretlenmiş.", "gecersiz", None
    if tur == "silinmis":
        onceki = next(s for s in "ABCD" if s != harf)
        return harf, 0.7, f"{onceki} şıkkı silinip {harf} işaretlenmiş.", harf, harf
    if tur == "okunaksiz":
        benzer = deger.replace("/", "/1", 1) if "/" in deger else deger + "1"
        return f"{yazilan} ya da {benzer}", 0.45, "El yazısı tam okunamadı; iki olasılık var.", yazilan, yazilan
    if tur == "sozle":
        soz = next((k for k in madde["kabul_edilen_cevaplar"] if any(ch.isalpha() for ch in k)), None)
        assert soz, madde["id"]
        return soz, 0.92, "Cevap sözle yazılmış.", None, soz
    raise ValueError(tur)


def kagit(ogr, test, faz):
    form = test["form_A" if faz == "on" else "form_B"]
    zor = ogr.get("zor_durumlar", {}).get(faz, {})
    cevaplar, okuma = [], []
    for no, m in enumerate(form, 1):
        r = rng_for(ogr["kod"], faz, m["id"])
        harf, deger = cevapla(ogr, faz, m, r)
        if zor.get(no) == "sozle":  # sözle yazılan cevap doğru olmalı
            harf, deger = m["dogru_secenek"], m["dogru_cevap"]
        yazilan = yaz(ogr, m, harf, deger, r)
        if no in zor:
            okunan, guven, notu, onay, son = zor_durum(zor[no], m, ogr, harf, deger, yazilan)
        else:
            okunan, guven, notu, onay, son = yazilan, 0.98, None, None, yazilan
        islem = "bos_say" if okunan == "" else ("ogretmene_sor" if guven < GUVEN_ESIGI or onay == "gecersiz" else "otomatik_puanla")
        okuma.append({"no": no, "soru_id": m["id"], "yazim": ogr["yazim"], "okunan": okunan, "okuma_guveni": guven,
                      "not": notu, "beklenen_islem": islem, "ogretmen_onayi": onay, "son_cevap": son})
        cevaplar.append({"yazim": ogr["yazim"], "cevap": son})
    return form, okuma, cevaplar


def oneriler(ogr, test, sonuc, sorular, anlatimlar):
    """Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken, sonra gelişen kazanımlar."""
    yerlesik = {y["kod"] for y in sonuc["yanilgilar"] if y["durum"] == "yerlesik"}
    # Her kazanımda yerleşik yanılgıdan kaynaklanan hata sayısı: aynı gruptaki kazanımlar buna göre sıralanır
    yhata = {}
    for q in sonuc["sorular"]:
        if q["yanilgi_kodu"] in yerlesik:
            yhata.setdefault(q["kazanim"], set()).add(q["yanilgi_kodu"])
    agirlik = lambda k: -len(yhata.get(k, ()))  # noqa: E731
    sira = [(o["kazanim"], "on_kosul") for o in sonuc["on_kosul_eksikleri"]]
    sira += sorted(((k, v["durum"]) for k, v in sonuc["kazanimlar"].items() if v["durum"] == "destek_gerekli"), key=lambda x: agirlik(x[0]))
    sira += sorted(((k, v["durum"]) for k, v in sonuc["kazanimlar"].items() if v["durum"] == "gelisiyor"), key=lambda x: agirlik(x[0]))
    if not sira:  # her şey kazanıldıysa ileri seviye
        sira = [(k, "ileri") for k in test["hedef_kazanimlar"]]
    # En fazla 3 kazanım; ama her yerleşik yanılgı en az bir öneride ele alınsın (gerekirse 4. ve 5. öneri)
    secim = []
    for kod, neden in sira:
        if len(secim) < 3 and kod not in [x[0] for x in secim]:
            secim.append((kod, neden))
    for y in sorted(yerlesik):
        if not any(y in yhata.get(k, ()) for k, _ in secim):
            ek = next(((k, n) for k, n in sira if y in yhata.get(k, ()) and k not in [x[0] for x in secim]), None)
            if ek:
                secim.append(ek)
    sira = secim
    metin_kanali = ogr["kanal"] in ("sms", "telefon")
    cikti, gorulen = [], set()
    for kod, neden in sira:
        if kod in gorulen:
            continue
        gorulen.add(kod)
        if ogr["kanal"] in ("sms", "telefon"):
            bicim = ogr["kanal"]
        elif neden == "ileri":
            bicim = "seviye_ileri"
        elif neden in ("on_kosul", "destek_gerekli"):
            bicim = "seviye_destek"
        else:
            bicim = f"ilgi_{ogr['ilgi']}"
        anl = next((a for a in anlatimlar if a["kazanim"] == kod and a["bicim"] == bicim), None)
        zorluk = {"on_kosul": (1, 2), "destek_gerekli": (1, 2), "gelisiyor": (2, 3), "ileri": (3,)}[neden]
        uygun = [s for s in sorular if s["kazanim"] == kod and s["ayrim"] == "egitim" and s["id"].startswith("esitai")
                 and (s["metin_kanali_uygun"] or not metin_kanali)]
        # İstenen zorlukta soru yoksa en yakın zorluktakiler alınır
        aday = [s for s in uygun if s["zorluk"] in zorluk] or \
            [s for s in uygun if s["zorluk"] == min({x["zorluk"] for x in uygun}, key=lambda z: min(abs(z - t) for t in zorluk))]
        hedefli = [s for s in aday if yerlesik & {y["yanilgi_kodu"] for y in s["yanlis_secenekler"]}]
        aday.sort(key=lambda s: hashlib.sha256((ogr["kod"] + s["id"]).encode()).hexdigest())
        hedefli.sort(key=lambda s: hashlib.sha256((ogr["kod"] + s["id"]).encode()).hexdigest())
        secilen = (hedefli + [s for s in aday if s not in hedefli])[:3]
        cikti.append({
            "kazanim": kod, "neden": neden,
            "anlatim": {"id": anl["id"], "bicim": bicim} if anl else None,
            "alistirmalar": [s["id"] for s in secilen],
            "hedeflenen_yanilgilar": sorted(yerlesik & {y["yanilgi_kodu"] for s in secilen for y in s["yanlis_secenekler"]}),
        })
    return cikti


def main():
    harita = json.loads((KOK / "7.1-7.2-kesirler-bilgi-haritasi.json").read_text(encoding="utf-8"))
    tan = json.loads((KOK / "1.9" / "tanilama-testleri.json").read_text(encoding="utf-8"))
    yan = json.loads((KOK / "1.9" / "yanilgilar.json").read_text(encoding="utf-8"))
    sorular = [json.loads(l) for l in (KOK / "1.9" / "kesirler-sorular.jsonl").open(encoding="utf-8")]
    anlatimlar = [json.loads(l) for l in (KOK / "1.9" / "kesirler-anlatimlar.jsonl").open(encoding="utf-8")]
    testler = {t["sinif"]: t for t in tan["testler"]}
    CIKTI.mkdir(exist_ok=True)

    ogr_cikti, kagitlar, sonuclar = [], [], []
    for o in OGRENCILER:
        t = testler[o["sinif"]]
        ogr_cikti.append({"kod": o["kod"], "sinif": o["sinif"], "ilgi_alani": o["ilgi"], "cihaz": CIHAZ[o["cihaz"]],
                          "kanal": o["kanal"], "cevap_yazimi": "şık işaretler" if o["yazim"] == "sik" else "cevabı yazar",
                          "aciklama": o["aciklama"], "profildeki_yanilgilar": o["on"]["yanilgi"]})
        sonuc_o = {"ogrenci": o["kod"], "sinif": o["sinif"]}
        for faz, form_adi in (("on", "A"), ("son", "B")):
            form, okuma, cevaplar = kagit(o, t, faz)
            kagitlar.append({"kagit_id": f"{o['kod']}-{faz}-{form_adi}", "ogrenci": o["kod"], "sinif": o["sinif"],
                             "test": "on_test" if faz == "on" else "son_test", "form": form_adi, "cevaplar": okuma})
            s = puanla(form, t, cevaplar, harita, yan)
            s["ogretmene_sorulan"] = [c["no"] for c in okuma if c["beklenen_islem"] == "ogretmene_sor"]
            s["bos"] = [c["no"] for c in okuma if c["beklenen_islem"] == "bos_say"]
            sonuc_o["on_test" if faz == "on" else "son_test"] = s
        sonuc_o["oneriler"] = oneriler(o, t, sonuc_o["on_test"], sorular, anlatimlar)
        on, son = sonuc_o["on_test"], sonuc_o["son_test"]
        sonuc_o["ilerleme"] = {
            "on_test_yuzde": on["yuzde"], "son_test_yuzde": son["yuzde"], "fark": son["yuzde"] - on["yuzde"],
            "kazanimlar": {k: {"on": on["kazanimlar"][k]["durum"], "son": son["kazanimlar"][k]["durum"]} for k in on["kazanimlar"]},
            "giderilen_yanilgilar": sorted({y["kod"] for y in on["yanilgilar"] if y["durum"] == "yerlesik"}
                                           - {y["kod"] for y in son["yanilgilar"] if y["durum"] == "yerlesik"}),
        }
        sonuclar.append(sonuc_o)

    ortak = {"surum": "0.1", "uretim": "Sentetik demo verisi; gerçek öğrenci yok.", "arac": "veri/araclar/demo_uret.py"}
    (CIKTI / "ogrenciler.json").write_text(json.dumps({**ortak, "ogrenciler": ogr_cikti}, ensure_ascii=False, indent=1), encoding="utf-8")
    (CIKTI / "cozulmus-testler.json").write_text(json.dumps({**ortak, "guven_esigi": GUVEN_ESIGI,
        "aciklama": "Kâğıt okuma servisinin çıkarması gereken sonuç. okunan: kâğıtta görülen; son_cevap: öğretmen onayından sonra puanlanan cevap (None: boş ya da geçersiz).",
        "kagitlar": kagitlar}, ensure_ascii=False, indent=1), encoding="utf-8")
    (CIKTI / "beklenen-sonuclar.json").write_text(json.dumps({**ortak,
        "aciklama": "Her öğrenci için ön test ve son test sonucu, ön testten sonra önerilen çalışma ve ilerleme. Puanlama: veri/araclar/tanilama_puanla.py.",
        "sonuclar": sonuclar}, ensure_ascii=False, indent=1), encoding="utf-8")
    for s in sonuclar:
        on, son = s["on_test"], s["son_test"]
        print(f"{s['ogrenci']} ({s['sinif']}): ön {on['dogru']}/{on['soru']} → son {son['dogru']}/{son['soru']} | "
              f"ön yanılgı {[(y['kod'], y['durum']) for y in on['yanilgilar']]} | son yanılgı {[(y['kod'], y['durum']) for y in son['yanilgilar']]} | "
              f"ön koşul eksik {[x['kazanim'] for x in on['on_kosul_eksikleri']]} | sor {on['ogretmene_sorulan']} boş {on['bos']}")


if __name__ == "__main__":
    main()
