"""Gerçek bge-m3 ile uçtan uca deneme.

    python demo.py

LLM bağlamak için (örn. yerel Ollama):
    set ESITAI_LLM_URL=http://localhost:11434/v1
    set ESITAI_LLM_MODEL=gemma4:e4b
"""

import time
from datetime import date, timedelta

from esitai_rag import Depo, Kanal, RagServisi
from esitai_rag.embedding import BgeM3Embedder
from esitai_rag.llm import ortamdan_llm

bugun = date.today()
t0 = time.perf_counter()
servis = RagServisi(Depo(), BgeM3Embedder(), ortamdan_llm())
print(f"Model yüklendi: {time.perf_counter() - t0:.1f} sn | LLM: {'var' if servis.llm else 'yok (hazır özet modu)'}\n")

ODEVLER = [
    ("5A", "Matematik", "Kesirler", 3,
     "S1) Bir maçta 12 şut atıldı, 3'ü gol oldu. Gol olan şutları kesirle yazınız.\n\n"
     "S2) 3/12 kesrini sadeleştiriniz.\n\n"
     "S3) Bir pastanın 2/8'i yendi. Kalan kısmı kesirle gösteriniz."),
    ("5A", "Fen Bilimleri", "Fotosentez", 5,
     "Bitkiler besinlerini nasıl üretir? Fotosentez için gerekli üç şeyi yazınız. "
     "Evdeki bir saksı bitkisini 3 gün gözlemleyip yapraklarının rengini not ediniz."),
    ("5A", "Türkçe", "Okuma günlüğü", 7,
     "Bu hafta okuduğunuz kitaptan en sevdiğiniz karakteri anlatan 5 cümle yazınız."),
    ("6B", "Matematik", "Kesirlerde toplama", 3,
     "1/2 ile 1/3 kesirlerini toplayınız. Paydaları eşitlemeyi unutmayınız."),
]

for sinif, ders, baslik, gun, metin in ODEVLER:
    t = time.perf_counter()
    odev = servis.odev_ekle(sinif_id=sinif, ders=ders, baslik=baslik, metin=metin,
                            son_tarih=bugun + timedelta(days=gun))
    print(f"[{sinif}] {odev.odev_id} {ders}/{baslik} eklendi ({time.perf_counter() - t:.2f} sn) | SMS: {odev.sms_ozet}")

SORULAR = [
    ("5A", "Bu haftaki matematik ödevim ne?", Kanal.SMS),
    ("5A", "bitkilerle ilgili ödev neydi", Kanal.SESLI),
    ("5A", "kitap karakteri ödevi ne zaman bitiyor", Kanal.SMS),
    ("5A", "3/12 nasıl sadeleşir", Kanal.UYGULAMA),
    ("6B", "ödevim ne", Kanal.SMS),
]

print()
for sinif, soru, kanal in SORULAR:
    t = time.perf_counter()
    sonuclar = servis.ara(sinif, soru, k=3)
    cevap = servis.cevapla(sinif, soru, kanal, k=3)
    print(f"[{sinif}] ({kanal.value}) {soru}")
    for s in sonuclar:
        print(f"    {s.puan:.2f} (anlamsal {s.anlamsal:.2f}, kelime {s.kelime:.2f}) {s.parca.odev.ders}/{s.parca.odev.baslik}")
    print(f"    -> {cevap.metin!r} ({time.perf_counter() - t:.2f} sn)\n")
