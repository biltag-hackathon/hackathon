"""Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi."""

from __future__ import annotations

import re
from dataclasses import dataclass
from datetime import date

from .depo import Belge, Depo, OgretmenSorusu, Parca
from .embedding import Embedder
from .metin import kokler, kucult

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


@dataclass(frozen=True)
class BelgeSonucu:
    belge: Belge
    puan: float


def belge_ara(
    depo: Depo,
    embedder: Embedder,
    soru: str,
    azami_sinif: int | None = None,
    turler: tuple[str, ...] | None = None,
    k: int = 20,
    soru_vektoru=None,
) -> list[BelgeSonucu]:
    """Müfredat bilgi tabanında hibrit arama. `azami_sinif` verilirse üst sınıfların içeriği gelmez."""
    belgeler, vektorler = depo.belgeler(turler=turler, azami_sinif=azami_sinif)
    if not belgeler:
        return []
    if soru_vektoru is None:
        soru_vektoru = embedder.kodla([soru])[0]
    anlamsal = vektorler @ soru_vektoru
    soru_kokleri = set(kokler(soru))
    sonuclar = [
        BelgeSonucu(b, ANLAMSAL_AGIRLIK * float(a) + KELIME_AGIRLIGI * kelime_puani(soru_kokleri, b.metin))
        for b, a in zip(belgeler, anlamsal)
    ]
    sonuclar.sort(key=lambda s: s.puan, reverse=True)
    return sonuclar[:k]


def en_iyi_odevler(sonuclar: list[Sonuc]) -> list[str]:
    """Sonuçlardaki ödev kimliklerini puan sırasına göre tekrarsız döndürür."""
    gorulen: list[str] = []
    for s in sonuclar:
        if s.parca.odev.odev_id not in gorulen:
            gorulen.append(s.parca.odev.odev_id)
    return gorulen


@dataclass(frozen=True)
class SoruSonucu:
    soru: OgretmenSorusu
    puan: float


# "2. soru", "2.soruyu", "ikinci soru" gibi açık soru numaraları.
_SAYI_SOZCUKLERI = {
    "birinci": 1, "ilk": 1, "ikinci": 2, "üçüncü": 3, "dördüncü": 4, "beşinci": 5,
    "altıncı": 6, "yedinci": 7, "sekizinci": 8, "dokuzuncu": 9, "onuncu": 10,
}
_SORU_NO = re.compile(r"(\d{1,2})\s*\.?\s*(?:-?\s*(?:nc[iıuü]|[iıuü]nc[iıuü]))?\s*soru", re.IGNORECASE)
_SORU_NO_SOZ = re.compile(r"(" + "|".join(_SAYI_SOZCUKLERI) + r")\s+soru", re.IGNORECASE)


def soru_numarasi(metin: str) -> int | None:
    kucuk = kucult(metin)
    if m := _SORU_NO.search(kucuk):
        return int(m.group(1))
    if m := _SORU_NO_SOZ.search(kucuk):
        return _SAYI_SOZCUKLERI[m.group(1)]
    return None


def soru_ara(
    depo: Depo,
    embedder: Embedder,
    sinif_id: str,
    soru: str,
    k: int = 2,
    sadece_aktif: bool = True,
    oncelikli_odevler: list[str] | None = None,
    soru_vektoru=None,
    bugun: date | None = None,
) -> list[SoruSonucu]:
    """Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o sınıfta).

    Öğrenci "2. soru" gibi numara verirse o numaralı sorular öne çıkar; birden çok kaynakta
    aynı numara varsa öğrencinin sorusuna en çok benzeyen kaynağınki (`oncelikli_odevler`) seçilir.
    """
    if not sinif_id:
        raise ValueError("sinif_id zorunlu")
    sorular, vektorler = depo.sorular(sinif_id, sadece_aktif=sadece_aktif, bugun=bugun)
    if not sorular:
        return []
    if soru_vektoru is None:
        soru_vektoru = embedder.kodla([soru])[0]
    anlamsal = vektorler @ soru_vektoru
    soru_kokleri = set(kokler(soru))
    sonuclar = [
        SoruSonucu(s, ANLAMSAL_AGIRLIK * float(a)
                   + KELIME_AGIRLIGI * kelime_puani(soru_kokleri, f"{s.odev.ders} {s.odev.baslik} {s.soru}"))
        for s, a in zip(sorular, anlamsal)
    ]
    numara = soru_numarasi(soru)
    if numara is not None:
        oncelik = {kimlik: i for i, kimlik in enumerate(oncelikli_odevler or [])}
        numarali = [s for s in sonuclar if s.soru.sira == numara]
        # Öğrenci ödev kimliğini yazdıysa (ör. "4CWS 2. soru") doğrudan o kaynak seçilir.
        acik = [s for s in numarali if s.soru.odev.odev_id.lower() in soru.lower().split()]
        numarali = acik or sorted(numarali, key=lambda s: (oncelik.get(s.soru.odev.odev_id, len(oncelik)), -s.puan))
        if numarali:
            return [SoruSonucu(numarali[0].soru, 1.0)]
    sonuclar.sort(key=lambda s: s.puan, reverse=True)
    return sonuclar[:k]
