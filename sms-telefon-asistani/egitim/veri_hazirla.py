"""Diyalog JSONL kayıtlarını ince ayar için sohbet (conversations) biçimine çevirir.

Eğitimde kullanılan sistem istemi ve bağlam paketi, değerlendirme ve üretimdekiyle birebir aynıdır
(degerlendirme/istemler.py). Böylece model, sahada göreceği girdiyle eğitilir.

Kullanım (kontrol için):
    python egitim/veri_hazirla.py veri/ornek            # bölünmemiş klasör
    python egitim/veri_hazirla.py ../veri/v1 train      # Musa'nın bölünmüş verisi
"""
import json
import sys
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(KOK / "degerlendirme"))
from baseline import veri_yukle  # noqa: E402
from istemler import mesajlari_hazirla  # noqa: E402


def bolum_var(klasor, bolum):
    return bool(bolum) and (Path(klasor) / f"sms_diyalog.{bolum}.jsonl").exists()


def kayitlari_yukle(klasor, bolum=""):
    """Bölünmüş dosya yoksa bölünmemiş dosyalara düşer."""
    return veri_yukle(klasor, bolum if bolum_var(klasor, bolum) else "")


def egitim_konusmalari(kayitlar, sorular, baglam=True):
    """Her diyalog tek bir eğitim örneği olur; train_on_responses_only tüm asistan turlarından öğrenir."""
    return [{"id": r["id"], "kanal": r["kanal"], "durum": r["durum"],
             "conversations": mesajlari_hazirla(r, sorular, baglam=baglam, son_dahil=True)}
            for r in kayitlar]


if __name__ == "__main__":
    klasor = sys.argv[1] if len(sys.argv) > 1 else str(KOK / "veri" / "ornek")
    bolum = sys.argv[2] if len(sys.argv) > 2 else "train"
    kayitlar, sorular = kayitlari_yukle(klasor, bolum)
    ornekler = egitim_konusmalari(kayitlar, sorular)
    print(f"{len(ornekler)} eğitim örneği ({'bölüm: ' + bolum if bolum_var(klasor, bolum) else 'bölünmemiş veri'})")
    print(json.dumps(ornekler[0], ensure_ascii=False, indent=1)[:1500])
