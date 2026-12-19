"""Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).

    python demo.py <veri_klasoru> [--db demo.db]

LLM bağlamak için (örn. yerel Ollama ya da Colab'daki büyük Gemma):
    $env:ESITAI_LLM_URL = "http://localhost:11434/v1"
    $env:ESITAI_LLM_MODEL = "gemma4:e4b"
"""

import argparse
import time
from datetime import date, timedelta
from pathlib import Path

from esitai_rag import Depo, RagServisi, veri_klasorunu_oku
from esitai_rag.embedding import BgeM3Embedder
from esitai_rag.llm import ortamdan_llm
from esitai_rag.veri import bilgi_tabanini_yukle

ayr = argparse.ArgumentParser()
ayr.add_argument("veri_klasoru", type=Path)
ayr.add_argument("--db", default="demo.db")
arg = ayr.parse_args()

t = time.perf_counter()
veri = veri_klasorunu_oku(arg.veri_klasoru)
servis = RagServisi(Depo(arg.db), BgeM3Embedder(), ortamdan_llm(), veri.harita)
print(f"Model yüklendi: {time.perf_counter() - t:.1f} sn | LLM: {'var' if servis.llm else 'yok'}")

t = time.perf_counter()
yazilan = bilgi_tabanini_yukle(servis.depo, servis.embedder, veri)
print(f"Bilgi tabanı: {servis.depo.belge_sayilari()} | yeni yazılan {yazilan} ({time.perf_counter() - t:.0f} sn)\n")

if not servis.depo.odevler("5A"):
    servis.odev_ekle(sinif_id="5A", ders="Matematik", baslik="Kesirler", son_tarih=date.today() + timedelta(days=3),
                     metin="S1) 12 şutun 3'ü gol oldu. Gol olan şutları kesirle yazınız.\n\n"
                           "S2) 3/12 kesrini sadeleştiriniz.")

SORULAR = [
    ("3/12 kesrini nasıl sadeleştiririm", 5, "futbol", "5A"),
    ("paydası büyük olan kesir daha mı büyük", 4, None, None),
    ("7/4 kesrini tam sayılı kesir olarak nasıl yazarım", 4, "futbol", None),
    ("pay ve payda ne demek", 3, None, None),
    ("0,45 ile 0,5 sayılarından hangisi büyük", 5, None, None),  # 6. sınıf konusu: 5'e gelmemeli
]

for soru, sinif, ilgi, sinif_id in SORULAR:
    t = time.perf_counter()
    cevap = servis.cevapla(soru, ogrenci_sinifi=sinif, ilgi_alani=ilgi, sinif_id=sinif_id)
    b = cevap.baglam
    print(f"[{sinif}. sınıf{', ' + ilgi if ilgi else ''}{', ' + sinif_id if sinif_id else ''}] {soru}")
    for k in b.kazanimlar:
        print(f"    kazanım: {k.kod} {k.baslik} | ön koşul: {[o for o, _ in k.on_kosullar]}")
    print(f"    anlatım: {[a.belge_id for a in b.anlatimlar]} | örnek: {[s.belge_id for s in b.ornek_sorular]}"
          f" | yanılgı: {[y.belge_id for y in b.yanilgilar]} | ödev: {[s.parca.odev.odev_id for s in b.odevler]}")
    print(f"    cevap ({'LLM' if cevap.llm_kullanildi else 'kaynak'}, {time.perf_counter() - t:.1f} sn): {cevap.metin[:400]!r}\n")
