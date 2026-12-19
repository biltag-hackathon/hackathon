"""Telefonsuz uçtan uca arama denemesi: WAV dosyaları öğrenci konuşması olarak Twilio akışı biçiminde gönderilir.

Ses 8 kHz μ-law'a çevrilir (telefon kalitesi), VAD ile bölütlenir, Whisper ile yazıya dökülür,
diyalogdan geçer ve TTS ile seslendirilir. Her turun süreleri yazdırılır.

  ESITAI_GGUF=modeller/gemma-4-E4B-it-Q4_K_M.gguf ESITAI_WHISPER=modeller/whisper-turbo \
  python -m asistan.telefon_deneme evet.wav cevap.wav [--tts sessiz] [--kaydet arama.wav]
"""
import argparse
import base64
import logging
import time

import numpy as np

from .ses_araclari import CERCEVE, TEL_HZ, mulaw_coz, mulaw_kodla, wav_oku, wav_yaz, yeniden_ornekle


def main():
    p = argparse.ArgumentParser()
    p.add_argument("wavlar", nargs="+")
    p.add_argument("--tts", default=None, help="ema | sessiz")
    p.add_argument("--kaydet", default="", help="Asistanın konuşmalarını WAV olarak kaydet (8 kHz)")
    a = p.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(message)s")
    for ad in ("httpx", "esitai.sms"):
        logging.getLogger(ad).setLevel(logging.WARNING)

    from fastapi.testclient import TestClient

    from . import servis, telefon_servis
    from .tts import tts_yukle
    B = telefon_servis.Bilesenler
    if a.tts:
        B.tts = tts_yukle(a.tts)
    t0 = time.time()
    B.hazirla()
    print(f"bileşenler yüklendi: {time.time() - t0:.1f} sn")

    giden = []

    def dinle(ws):
        t = time.time()
        while True:
            m = ws.receive_json()
            if m["event"] == "media":
                giden.append(mulaw_coz(base64.b64decode(m["media"]["payload"])))
            elif m["event"] == "mark":
                ws.send_json({"event": "mark", "streamSid": "MZ", "mark": m["mark"]})
                return time.time() - t

    with TestClient(servis.app).websocket_connect("/telefon/medya") as ws:
        ws.send_json({"event": "start", "streamSid": "MZ", "start": {"streamSid": "MZ", "callSid": "CA-deneme", "customParameters": {}}})
        print(f"karşılama sesi: {dinle(ws):.2f} sn")
        for w in a.wavlar:
            x, hz = wav_oku(w)
            tel = mulaw_kodla(np.concatenate([yeniden_ornekle(x, hz, TEL_HZ), np.zeros(TEL_HZ, np.float32)]))
            for i in range(0, len(tel), CERCEVE):
                ws.send_json({"event": "media", "streamSid": "MZ", "media": {"payload": base64.b64encode(tel[i:i + CERCEVE]).decode()}})
            print(f"[{w}] konuşma bitişinden asistanın sesinin bitmesine: {dinle(ws):.2f} sn")
    if a.kaydet and giden:
        open(a.kaydet, "wb").write(wav_yaz(np.concatenate(giden), TEL_HZ))
        print("kaydedildi:", a.kaydet)


if __name__ == "__main__":
    main()
