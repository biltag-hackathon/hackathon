"""Tanılama testi puanlama: örnek (referans) uygulama.

Öğretmen paneli ya da kâğıt okuma servisi aynı kuralları kendi dilinde yazabilir; bu dosya kuralların
tam tanımı ve demo verisindeki beklenen sonuçların kaynağıdır.

Girdi: tanilama-testleri.json'daki bir form ve her soru için öğrencinin son cevabı
       (öğretmen onayından sonra). Cevap ya şık harfidir (`yazim: sik`) ya da öğrencinin yazdığı ifadedir (`yazim: acik`).
Çıktı: doğru sayısı, kazanım durumları, ön koşul eksikleri, yanılgılar ve öğretmene sorulanlar.

Kurallar (tanilama-testleri.json `puanlama` alanıyla aynı):
- Kazanım: hedef sorularının hepsi doğruysa `kazanildi`, yarısı ya da fazlası doğruysa `gelisiyor`, azsa `destek_gerekli`.
- Ön koşul: ön koşul sorusu yanlışsa o ön koşula bağlı hedef kazanımlar listelenir; önce ön koşul tekrar edilir.
- Yanılgı: yanlış cevap bir yanlış seçenekle eşleşirse o seçeneğin kodu sayılır. Aynı kod 2 ya da daha fazla soruda
  çıkarsa `yerlesik`, 1 soruda çıkarsa `olasi`. Y36 (hesap hatası) ve Y00 (tahmin) yanılgı sayılmaz, ayrı raporlanır.
- Boş, geçersiz (iki şık) ya da okunamayan cevap yanlış sayılır, yanılgı çıkarılmaz.
"""
import sys
from collections import Counter, defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from cevap_kontrol import esdeger_mi  # noqa: E402

YANILGI_DISI = {"Y36": "hesap_hatasi", "Y00": "tahmin"}


def soru_degerlendir(madde, yazim, cevap):
    """(dogru_mu, yanilgi_kodu) döndürür. cevap None ise boş ya da geçersiz."""
    if cevap is None or str(cevap).strip() == "":
        return False, None
    if yazim == "sik":
        harf = str(cevap).strip().upper()[:1]
        if harf == madde["dogru_secenek"]:
            return True, None
        for y in madde["yanlis_secenekler"]:
            if y["secenek"] == harf:
                return False, y["yanilgi_kodu"]
        return False, None
    bicim = madde["cevap_bicimi"]
    if esdeger_mi(cevap, madde["dogru_cevap"], bicim):
        return True, None
    for y in madde["yanlis_secenekler"]:
        if esdeger_mi(cevap, y["cevap"], "metin" if bicim == "metin" else "serbest"):
            return False, y["yanilgi_kodu"]
    return False, None


def durum(dogru, toplam):
    if dogru == toplam:
        return "kazanildi"
    return "gelisiyor" if 2 * dogru >= toplam else "destek_gerekli"


def puanla(form, test, cevaplar, harita, yanilgilar):
    """form: test['form_A'] ya da test['form_B']. cevaplar: [{'yazim': 'sik'|'acik', 'cevap': str|None}, ...]"""
    assert len(form) == len(cevaplar)
    kaz = defaultdict(lambda: [0, 0])
    on_kosul_yanlis, kodlar, disi, ayrinti = [], Counter(), Counter(), []
    for no, (m, c) in enumerate(zip(form, cevaplar), 1):
        dogru, kod = soru_degerlendir(m, c["yazim"], c["cevap"])
        ayrinti.append({"no": no, "kazanim": m["kazanim"], "rol": m["rol"], "dogru": dogru, "yanilgi_kodu": kod})
        if m["rol"] == "hedef":
            kaz[m["kazanim"]][1] += 1
            kaz[m["kazanim"]][0] += dogru
        elif not dogru:
            on_kosul_yanlis.append(m["kazanim"])
        if kod in YANILGI_DISI:
            disi[YANILGI_DISI[kod]] += 1
        elif kod:
            kodlar[kod] += 1
    bagli = defaultdict(set)
    for e in harita["kenarlar"]:
        bagli[e["on_kosul"]].add(e["konu"])
    hedefler = set(test["hedef_kazanimlar"])
    dogru_sayisi = sum(a["dogru"] for a in ayrinti)
    return {
        "dogru": dogru_sayisi,
        "soru": len(form),
        "yuzde": round(100 * dogru_sayisi / len(form)),
        "kazanimlar": {k: {"dogru": d, "soru": t, "durum": durum(d, t)} for k, (d, t) in kaz.items()},
        "on_kosul_eksikleri": [{"kazanim": k, "etkiledigi": sorted(bagli[k] & hedefler)} for k in dict.fromkeys(on_kosul_yanlis)],
        "yanilgilar": [{"kod": k, "aciklama": yanilgilar[k], "soru_sayisi": n, "durum": "yerlesik" if n >= 2 else "olasi"}
                       for k, n in sorted(kodlar.items(), key=lambda x: (-x[1], x[0]))],
        "hesap_hatasi": disi["hesap_hatasi"],
        "tahmin": disi["tahmin"],
        "sorular": ayrinti,
    }
