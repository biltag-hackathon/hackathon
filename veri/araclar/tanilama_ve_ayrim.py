"""Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.

kesir_veri_uret.py bu modülü soru dosyasını yazmadan hemen önce çağırır; ayrıca çalıştırmak gerekmez.

Tanılama testleri (veri/1.9/tanilama-testleri.json)
  Her sınıf (2–8) için iki paralel form: A ve B. Ön testte biri, son testte diğeri kullanılır.
  - Paralel: A ve B'deki her soru çifti aynı şablondan ve aynı zorluktadır, yalnızca sayılar farklıdır.
  - Hedef bölüm: o sınıfın kesir kazanımları. Ön koşul bölümü: alt sınıflardaki doğrudan ön koşullar.
  - Yalnızca SMS ve telefonla da sorulabilen (görselsiz, açık uçlu sorulabilen) şablon soruları seçilir.

Ayrım (her soru kaydında `ayrim` alanı)
  tanilama : tanılama testlerinde kullanılan sorular. Model eğitimine ve testine katılmaz.
  egitim / dogrulama / test : kalan sorular, kazanım ve kaynak bazında %80 / %10 / %10.
  Atama sorunun kimliğinden türetilen sabit bir sıraya göre yapılır; araç her çalıştığında aynı sonuç çıkar.
"""
import hashlib
import json
import math
from collections import defaultdict
from pathlib import Path

KOK = Path(__file__).resolve().parents[1]
TANILAMA = KOK / "1.9" / "tanilama-testleri.json"
HEDEF_SORU = 8  # bir formun hedef bölümündeki yaklaşık soru sayısı
ON_KOSUL_SORU = 3  # bir formun ön koşul bölümündeki en fazla soru sayısı


def _sira(x: str) -> str:
    return hashlib.sha256(x.encode()).hexdigest()


def _kod_sira(k: str):
    return [int(p) for p in k.split(".")[1:]]


def _uygun(k) -> bool:
    return k["id"].startswith("esitai-") and k.get("metin_kanali_uygun") and k.get("acik_uclu_uygun") and len(k.get("secenekler", [])) == 4


def _ciftler(sorular, kazanim, adet, kullanilan):
    """Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer. Şablonları sırayla dolaşır."""
    gruplar = defaultdict(list)
    for k in sorular:
        if k["kazanim"] == kazanim and _uygun(k) and k["id"] not in kullanilan:
            gruplar[(k["sablon"], k["zorluk"])].append(k)
    for L in gruplar.values():
        L.sort(key=lambda k: _sira(k["id"]))
    # Önce orta zorluk, sonra kolay, sonra zor; aynı zorlukta şablon adına göre
    anahtarlar = sorted((a for a in gruplar if len(gruplar[a]) >= 2), key=lambda a: ({2: 0, 1: 1, 3: 2}.get(a[1], 3), a[0]))
    ciftler, i = [], 0
    while len(ciftler) < adet and anahtarlar:
        a = anahtarlar[i % len(anahtarlar)]
        if len(gruplar[a]) >= 2:
            x, y = gruplar[a].pop(0), gruplar[a].pop(0)
            ciftler.append((x, y))
            kullanilan.update((x["id"], y["id"]))
        else:
            anahtarlar.remove(a)
            continue
        i += 1
    return ciftler


def _madde(k, rol):
    return {
        "id": k["id"], "rol": rol, "kazanim": k["kazanim"], "sablon": k["sablon"], "zorluk": k["zorluk"],
        "soru": k["soru"], "soru_sms": k["soru_sms"], "secenekler": k["secenekler"], "dogru_secenek": k["dogru_secenek"],
        "dogru_cevap": k["dogru_cevap"], "cevap_bicimi": k["cevap_bicimi"], "kabul_edilen_cevaplar": k["kabul_edilen_cevaplar"],
        "yanlis_secenekler": [{"secenek": y["secenek"], "cevap": y["cevap"], "yanilgi_kodu": y["yanilgi_kodu"]} for y in k["yanlis_secenekler"]],
    }


def tanilama_uret(sorular, harita, surum):
    dugum = {d["id"]: d for d in harita["dugumler"]}
    on = defaultdict(set)
    for e in harita["kenarlar"]:
        on[e["konu"]].add(e["on_kosul"])
    kullanilan, testler = set(), []
    for sinif in sorted({d["sinif"] for d in harita["dugumler"]}):
        hedef = sorted((d["id"] for d in harita["dugumler"] if d["sinif"] == sinif and d["kapsam"] in ("kesir", "uygulama")), key=_kod_sira)
        if not hedef:
            continue
        adet = max(1, math.ceil(HEDEF_SORU / len(hedef)))
        A, B = [], []
        for kod in hedef:
            for x, y in _ciftler(sorular, kod, adet, kullanilan):
                A.append(_madde(x, "hedef"))
                B.append(_madde(y, "hedef"))
        # Doğrudan ön koşullar: alt sınıftaki, en çok konuya ön koşul olanlar önce
        aday = defaultdict(int)
        for kod in hedef:
            for o in on[kod]:
                if dugum[o]["sinif"] < sinif:
                    aday[o] += 1
        secilen = sorted(aday, key=lambda o: (-aday[o], _kod_sira(o)))
        n = 0
        for o in secilen:
            if n >= ON_KOSUL_SORU:
                break
            c = _ciftler(sorular, o, 1, kullanilan)
            if c:
                A.append(_madde(c[0][0], "on_kosul"))
                B.append(_madde(c[0][1], "on_kosul"))
                n += 1
        testler.append({
            "sinif": sinif, "hedef_kazanimlar": hedef, "on_kosul_kazanimlar": sorted({m["kazanim"] for m in A if m["rol"] == "on_kosul"}, key=_kod_sira),
            "soru_sayisi": len(A), "form_A": A, "form_B": B,
        })
    belge = {
        "surum": surum,
        "aciklama": ("Her sınıf için iki paralel tanılama formu. Ön testte A, son testte B kullanılır (ya da tersi). "
                     "Çiftler aynı şablon ve zorluktadır; puanlar karşılaştırılabilir. Sorular SMS ve telefonla da sorulabilir: "
                     "seçenekli sorulursa dogru_secenek, açık uçlu sorulursa kabul_edilen_cevaplar ve cevap_bicimi kullanılır "
                     "(veri/araclar/cevap_kontrol.py esdeger_mi)."),
        "puanlama": {
            "kazanim_durumu": "Bir kazanımın hedef sorularının hepsi doğruysa 'kazanıldı', yarısı ya da daha fazlası doğruysa 'gelişiyor', daha azıysa 'destek gerekli'.",
            "on_kosul": "Ön koşul sorusu yanlışsa, o ön koşuldan bağlı hedef kazanımlara geçmeden önce ön koşul tekrar edilmelidir.",
            "yanilgi": "Yanlış cevap bir yanlis_secenekler kaydıyla eşleşiyorsa yanılgı kodu sayılır. Aynı kod iki ya da daha fazla soruda çıkıyorsa yanılgı yerleşik kabul edilir.",
            "ilerleme": "Son test puanı ile ön test puanı arasındaki fark, kazanım bazında raporlanır.",
        },
        "testler": testler,
    }
    return belge, kullanilan


def ayrim_uygula(sorular, tanilama_idleri):
    """Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10; tanılama soruları ayrı tutulur."""
    gruplar = defaultdict(list)
    for k in sorular:
        if k["id"] in tanilama_idleri:
            k["ayrim"] = "tanilama"
        else:
            gruplar[(k["kazanim"], k["id"][:4])].append(k)
    for L in gruplar.values():
        L.sort(key=lambda k: _sira(k["id"]))
        n = len(L)
        n_test = round(n * 0.1) if n >= 10 else (1 if n >= 3 else 0)
        n_dog = round(n * 0.1) if n >= 10 else (1 if n >= 5 else 0)
        for i, k in enumerate(L):
            k["ayrim"] = "test" if i < n_test else ("dogrulama" if i < n_test + n_dog else "egitim")
    return sorular


def uygula(sorular, harita, surum):
    belge, idler = tanilama_uret(sorular, harita, surum)
    ayrim_uygula(sorular, idler)
    TANILAMA.write_text(json.dumps(belge, ensure_ascii=False, indent=1), encoding="utf-8")
    return belge
