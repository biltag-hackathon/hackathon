"""Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın SMS'lerini yazdırır.

  ESITAI_GGUF=modeller/gemma-4-E4B-it-Q4_K_M.gguf python -m asistan.deneme_sohbeti
  ESITAI_MODEL_URL=http://localhost:8080/v1 python -m asistan.deneme_sohbeti
  python -m asistan.deneme_sohbeti          # model yok: yalnızca yedek cevaplar
"""
import logging
import sys

from .sms_asistani import SmsAsistani

SENARYO = ["merhaba", "B", "anlamadim", "3/12", "o", "1/12", "dortte bir", "mac kimin bu aksam",
           "A", "başka örnek ver", "12/3", "ipucu", "DUR"]


def main(mesajlar):
    logging.basicConfig(level=logging.WARNING)
    a = SmsAsistani()
    for i, m in enumerate(mesajlar, 1):
        y = a.isle("+905550000000", m, f"deneme-{i}")
        sure = f" {y.model_sure:.1f}s" if y.model_sure else ""
        yedek = f" yedek={y.yedek_nedeni}" if y.yedek_nedeni else ""
        print(f"\nÖĞRENCİ: {m}   [{y.karar}{sure}{yedek}]")
        for s in y.mesajlar:
            print(f"  EŞİTAI ({len(s)}): {s}")


if __name__ == "__main__":
    main(sys.argv[1:] or SENARYO)
