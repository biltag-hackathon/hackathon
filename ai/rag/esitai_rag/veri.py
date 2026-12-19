"""Musa'nın veri dosyalarını (veri/ klasörü) RAG bilgi tabanına çevirir.

Okunan dosyalar (hangisi varsa):
    7.1-7.2-kesirler-bilgi-haritasi.json   kazanımlar ve ön koşullar
    1.9/kesirler-anlatimlar.jsonl          konu anlatımları (yalnızca uygulama kanalı)
    1.9/kesirler-sorular.jsonl             çözümlü sorular ve yanlış seçeneklerin yanılgıları
    1.9/yanilgilar.json                    kavram yanılgısı kodları
    v1/soru_bankasi.jsonl                  İzzet biçimindeki soru bankası

Kullanım (ai/rag klasöründe):
    python -m esitai_rag.veri ../../veri --db esitai_rag.db
"""

from __future__ import annotations

import argparse
import json
import logging
import time
from collections.abc import Iterator
from dataclasses import dataclass, field
from pathlib import Path

from .depo import Belge, Depo
from .embedding import Embedder

log = logging.getLogger(__name__)

HARITA_DOSYASI = "7.1-7.2-kesirler-bilgi-haritasi.json"


def _jsonl(yol: Path) -> Iterator[dict]:
    with yol.open(encoding="utf-8") as f:
        for satir in f:
            if satir.strip():
                yield json.loads(satir)


@dataclass
class BilgiHaritasi:
    """Kazanım düğümleri ve 'ön koşul → konu' kenarları."""

    dugumler: dict[str, dict] = field(default_factory=dict)
    on_kosul: dict[str, list[str]] = field(default_factory=dict)  # konu -> ön koşulları

    @classmethod
    def dosyadan(cls, yol: Path) -> "BilgiHaritasi":
        veri = json.loads(yol.read_text(encoding="utf-8"))
        harita = cls({d["id"]: d for d in veri["dugumler"]})
        for kenar in veri.get("kenarlar", []):
            harita.on_kosul.setdefault(kenar["konu"], []).append(kenar["on_kosul"])
        return harita

    def on_kosullar(self, kazanim: str, derinlik: int = 2) -> list[str]:
        """Kazanımın ön koşullarını yakından uzağa doğru, tekrarsız döndürür."""
        sonuc: list[str] = []
        katman = [kazanim]
        for _ in range(derinlik):
            sonraki = []
            for k in katman:
                for o in self.on_kosul.get(k, []):
                    if o not in sonuc and o != kazanim:
                        sonuc.append(o)
                        sonraki.append(o)
            katman = sonraki
        return sonuc

    def baslik(self, kazanim: str) -> str:
        return self.dugumler.get(kazanim, {}).get("baslik", kazanim)


def harita_belgeleri(harita: BilgiHaritasi) -> list[Belge]:
    return [
        Belge(
            belge_id=f"kazanim:{d['id']}",
            tur="kazanim",
            kazanim=d["id"],
            sinif=d.get("sinif"),
            metin=f"{d['baslik']}. Örnek soru: {d.get('tanilama_sorusu', '')}",
            meta={"baslik": d["baslik"], "tanilama_sorusu": d.get("tanilama_sorusu"), "cevap": d.get("cevap")},
        )
        for d in harita.dugumler.values()
    ]


def anlatim_belgeleri(yol: Path) -> list[Belge]:
    belgeler = []
    for k in _jsonl(yol):
        if k.get("kanal", "uygulama") != "uygulama":
            continue  # SMS ve telefon anlatımları İzzet'in modelinin işi
        belgeler.append(Belge(
            belge_id=f"anlatim:{k['id']}",
            tur="anlatim",
            kazanim=k.get("kazanim"),
            sinif=k.get("sinif"),
            metin=k["metin"],
            meta={"bicim": k.get("bicim"), "ilgi_alani": k.get("ilgi_alani"),
                  "on_kosul": k.get("on_kosul", []), "kaynak": k.get("kaynak")},
        ))
    return belgeler


def _secenekler(ham) -> dict[str, str]:
    """İki biçimi birleştirir: ["A) 10", ...] ya da {"A": "10", ...}."""
    if isinstance(ham, dict):
        return {str(k): str(v) for k, v in ham.items()}
    sonuc = {}
    for s in ham or []:
        harf, _, deger = str(s).partition(")")
        sonuc[harf.strip()] = deger.strip()
    return sonuc


def soru_belgeleri(yol: Path, yanilgilar: dict[str, str] | None = None) -> list[Belge]:
    """1.9 biçimi (dogru_secenek, yanlis_secenekler) ve v1 biçimi (dogru, yanlislar) okunur."""
    yanilgilar = yanilgilar or {}
    belgeler = []
    atlanan = 0
    for k in _jsonl(yol):
        if k.get("gorsel_gerekli"):
            atlanan += 1  # görseli olmadan soru eksik kalır
            continue
        secenekler = _secenekler(k.get("secenekler"))
        if "yanlis_secenekler" in k:
            yanlislar = [
                {"secenek": y["secenek"], "kod": y.get("yanilgi_kodu"), "aciklama": y.get("yanilgi")}
                for y in k["yanlis_secenekler"]
            ]
            dogru = k.get("dogru_secenek")
            ipuclari = [k["ipucu"]] if k.get("ipucu") else []
        else:
            yanlislar = [
                {"secenek": s, "kod": kod, "aciklama": yanilgilar.get(kod)}
                for s, kod in (k.get("yanlislar") or {}).items()
            ]
            dogru = k.get("dogru")
            ipuclari = k.get("ipuclari", [])
        secenek_metni = " ".join(f"{h}) {v}" for h, v in secenekler.items())
        belgeler.append(Belge(
            belge_id=f"soru:{k['id']}",
            tur="soru",
            kazanim=k.get("kazanim"),
            sinif=k.get("sinif"),
            metin=f"{k['soru']} {secenek_metni}".strip(),
            meta={
                "soru": k["soru"], "secenekler": secenekler, "dogru": dogru,
                "cozum": k.get("cozum"), "ipuclari": ipuclari, "yanlislar": yanlislar,
                "zorluk": k.get("zorluk"), "tema": k.get("tema"), "kaynak": k.get("kaynak"),
            },
        ))
    if atlanan:
        log.info("%s: görsel gerektiren %d soru atlandı", yol.name, atlanan)
    return belgeler


def yanilgi_belgeleri(yanilgilar: dict[str, str]) -> list[Belge]:
    return [
        Belge(belge_id=f"yanilgi:{kod}", tur="yanilgi", kazanim=None, sinif=None,
              metin=aciklama, meta={"kod": kod})
        for kod, aciklama in yanilgilar.items()
    ]


@dataclass
class VeriSeti:
    harita: BilgiHaritasi
    belgeler: list[Belge]


def veri_klasorunu_oku(kok: Path) -> VeriSeti:
    kok = Path(kok)
    if not kok.is_dir():
        raise FileNotFoundError(f"Veri klasörü bulunamadı: {kok}")
    harita_yolu = kok / HARITA_DOSYASI
    harita = BilgiHaritasi.dosyadan(harita_yolu) if harita_yolu.exists() else BilgiHaritasi()
    yanilgi_yolu = kok / "1.9" / "yanilgilar.json"
    yanilgilar = json.loads(yanilgi_yolu.read_text(encoding="utf-8")) if yanilgi_yolu.exists() else {}

    belgeler = harita_belgeleri(harita) + yanilgi_belgeleri(yanilgilar)
    if (yol := kok / "1.9" / "kesirler-anlatimlar.jsonl").exists():
        belgeler += anlatim_belgeleri(yol)
    for yol in (kok / "1.9" / "kesirler-sorular.jsonl", kok / "v1" / "soru_bankasi.jsonl"):
        if yol.exists():
            belgeler += soru_belgeleri(yol, yanilgilar)
    return VeriSeti(harita, belgeler)


def bilgi_tabanini_yukle(depo: Depo, embedder: Embedder, veri: VeriSeti, grup: int = 32) -> int:
    """Yalnızca yeni ya da değişmiş belgelerin embedding'ini hesaplar. Yazılan belge sayısını döndürür."""
    yeniler = depo.degismis_belgeler(veri.belgeler)
    for i in range(0, len(yeniler), grup):
        dilim = yeniler[i : i + grup]
        depo.belgeleri_yaz(dilim, embedder.kodla([b.metin for b in dilim]))
    return len(yeniler)


def main() -> None:
    from .embedding import BgeM3Embedder

    ayr = argparse.ArgumentParser(description="Musa'nın veri klasörünü RAG bilgi tabanına yükler")
    ayr.add_argument("veri_klasoru", type=Path)
    ayr.add_argument("--db", default="esitai_rag.db")
    arg = ayr.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(message)s")

    veri = veri_klasorunu_oku(arg.veri_klasoru)
    depo = Depo(arg.db)
    t = time.perf_counter()
    yazilan = bilgi_tabanini_yukle(depo, BgeM3Embedder(), veri)
    print(f"{len(veri.belgeler)} belge okundu, {yazilan} tanesi yazıldı ({time.perf_counter() - t:.0f} sn)")
    print("Bilgi tabanı:", depo.belge_sayilari())


if __name__ == "__main__":
    main()
