"""Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi."""

from __future__ import annotations

from dataclasses import dataclass
from datetime import date

from .depo import Depo, Parca
from .embedding import Embedder
from .metin import kokler

ANLAMSAL_AGIRLIK = 0.7
KELIME_AGIRLIGI = 0.3


@dataclass(frozen=True)
class Sonuc:
    parca: Parca
    puan: float
    anlamsal: float
    kelime: float


def kelime_puani(soru_kokleri: set[str], metin: str) -> float:
    """Sorudaki köklerin ne kadarı parçada geçiyor (0-1)."""
    if not soru_kokleri:
        return 0.0
    return len(soru_kokleri & set(kokler(metin))) / len(soru_kokleri)


def ara(
    depo: Depo,
    embedder: Embedder,
    sinif_id: str,
    soru: str,
    k: int = 4,
    sadece_aktif: bool = True,
    bugun: date | None = None,
) -> list[Sonuc]:
    """`sinif_id` zorunludur: arama yalnızca o sınıfın ödevleri içinde yapılır."""
    if not sinif_id:
        raise ValueError("sinif_id zorunlu")
    parcalar, vektorler = depo.parcalar(sinif_id, sadece_aktif=sadece_aktif, bugun=bugun)
    if not parcalar:
        return []
    soru_vektoru = embedder.kodla([soru])[0]
    anlamsal = vektorler @ soru_vektoru
    soru_kokleri = set(kokler(soru))
    sonuclar = []
    for parca, a in zip(parcalar, anlamsal):
        kel = kelime_puani(soru_kokleri, f"{parca.odev.ders} {parca.odev.baslik} {parca.metin}")
        sonuclar.append(
            Sonuc(
                parca=parca,
                puan=ANLAMSAL_AGIRLIK * float(a) + KELIME_AGIRLIGI * kel,
                anlamsal=float(a),
                kelime=kel,
            )
        )
    sonuclar.sort(key=lambda s: s.puan, reverse=True)
    return sonuclar[:k]


def en_iyi_odevler(sonuclar: list[Sonuc]) -> list[str]:
    """Sonuçlardaki ödev kimliklerini puan sırasına göre tekrarsız döndürür."""
    gorulen: list[str] = []
    for s in sonuclar:
        if s.parca.odev.odev_id not in gorulen:
            gorulen.append(s.parca.odev.odev_id)
    return gorulen
