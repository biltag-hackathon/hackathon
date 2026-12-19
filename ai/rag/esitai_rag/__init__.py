"""EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen ödevleri."""

from .depo import Belge, Depo, Odev
from .servis import Baglam, Cevap, RagServisi
from .veri import BilgiHaritasi, veri_klasorunu_oku

__all__ = ["Baglam", "Belge", "BilgiHaritasi", "Cevap", "Depo", "Odev", "RagServisi", "veri_klasorunu_oku"]
