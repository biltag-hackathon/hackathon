"""Türkçe metin yardımcıları: parçalama, normalleştirme, SMS uyumu."""

from __future__ import annotations

import re

_ASCII = str.maketrans("çğıöşüÇĞİÖŞÜâîûÂÎÛ", "cgiosuCGIOSUaiuAIU")

DURAK_KELIMELER = {
    "bir", "bu", "şu", "ve", "ile", "için", "ama", "veya", "da", "de", "ki",
    "mi", "mı", "mu", "mü", "ne", "nedir", "olan", "gibi", "daha", "çok",
    "en", "her", "hangi", "nasıl", "neden",
}


def kucult(metin: str) -> str:
    """Türkçe kurallarına göre küçük harfe çevirir (I→ı, İ→i)."""
    return metin.replace("I", "ı").replace("İ", "i").lower()


def kokler(metin: str, uzunluk: int = 5) -> list[str]:
    """Kaba Türkçe kök çıkarımı: kelimenin ilk `uzunluk` harfi.

    Türkçe sondan eklemeli olduğu için "kesirler", "kesirlerle", "kesri"
    gibi biçimler çoğunlukla aynı öneke düşer. Anlamsal aramanın
    kaçırdığı birebir terim eşleşmelerini yakalamak için yeterlidir.
    """
    kelimeler = re.findall(r"\w+", kucult(metin))
    return [k[:uzunluk] for k in kelimeler if len(k) > 2 and k not in DURAK_KELIMELER]


def ascii_yap(metin: str) -> str:
    """SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir."""
    return metin.translate(_ASCII)


def sade_metin(metin: str) -> str:
    """SMS ve sesli okuma için Markdown ve LaTeX işaretlerini temizler.

    Örn. "**Cevap** $\\frac{3}{12}$" → "Cevap 3/12".
    """
    metin = re.sub(r"\\d?frac\{([^{}]*)\}\{([^{}]*)\}", r"\1/\2", metin)
    metin = re.sub(r"\\(cdot|times)", "x", metin)
    metin = metin.replace("$", "")
    metin = re.sub(r"(\*\*|__|`|~~)", "", metin)
    metin = re.sub(r"^\s*(#+|[-*•]|\d+[.)])\s+", "", metin, flags=re.MULTILINE)
    return " ".join(metin.split())


def kisalt(metin: str, sinir: int) -> str:
    """Metni cümle sınırından keserek `sinir` karaktere indirir."""
    metin = " ".join(metin.split())
    if len(metin) <= sinir:
        return metin
    kesik = metin[:sinir]
    son = max(kesik.rfind(". "), kesik.rfind("? "), kesik.rfind("! "))
    if son >= sinir // 2:
        return kesik[: son + 1]
    return kesik[: sinir - 3].rstrip() + "..."


def parcala(metin: str, hedef: int = 700) -> list[str]:
    """Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara böler."""
    paragraflar = [p.strip() for p in re.split(r"\n\s*\n", metin) if p.strip()]
    parcalar: list[str] = []
    mevcut = ""

    def ekle(birim: str) -> None:
        nonlocal mevcut
        if mevcut and len(mevcut) + len(birim) + 1 > hedef:
            parcalar.append(mevcut)
            mevcut = birim
        else:
            mevcut = f"{mevcut}\n{birim}" if mevcut else birim

    for paragraf in paragraflar:
        if len(paragraf) <= hedef:
            ekle(paragraf)
            continue
        for cumle in re.split(r"(?<=[.!?])\s+", paragraf):
            while len(cumle) > hedef:  # tek cümle bile çok uzunsa sert kes
                ekle(cumle[:hedef])
                cumle = cumle[hedef:]
            if cumle:
                ekle(cumle)
    if mevcut:
        parcalar.append(mevcut)
    return parcalar
