"""Embedding modelleri. Gerçek kullanımda bge-m3, testlerde hızlı ve deterministik bir sahte model."""

from __future__ import annotations

import hashlib
from typing import Protocol

import numpy as np

from .metin import kokler


class Embedder(Protocol):
    boyut: int

    def kodla(self, metinler: list[str]) -> np.ndarray:
        """Metinleri birim uzunluklu float32 vektörlere çevirir (satır başına bir metin)."""
        ...


class BgeM3Embedder:
    """BAAI/bge-m3: çok dilli, Türkçeyi destekler, 1024 boyutlu vektör üretir."""

    boyut = 1024

    def __init__(self, model_adi: str = "BAAI/bge-m3", cihaz: str = "cpu") -> None:
        from sentence_transformers import SentenceTransformer  # yavaş içe aktarma, sadece gerekince

        self._model = SentenceTransformer(model_adi, device=cihaz)

    def kodla(self, metinler: list[str]) -> np.ndarray:
        vektorler = self._model.encode(metinler, normalize_embeddings=True, batch_size=8)
        return np.asarray(vektorler, dtype=np.float32)


class KokHashEmbedder:
    """Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile dağıtır."""

    def __init__(self, boyut: int = 256) -> None:
        self.boyut = boyut

    def kodla(self, metinler: list[str]) -> np.ndarray:
        sonuc = np.zeros((len(metinler), self.boyut), dtype=np.float32)
        for i, metin in enumerate(metinler):
            for kok in kokler(metin):
                indeks = int(hashlib.md5(kok.encode()).hexdigest(), 16) % self.boyut
                sonuc[i, indeks] += 1.0
            norm = np.linalg.norm(sonuc[i])
            if norm:
                sonuc[i] /= norm
        return sonuc
