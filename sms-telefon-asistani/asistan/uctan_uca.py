"""Uçtan uca deneme: model sunucusu açıkken SMS ve telefon senaryolarını baştan sona çalıştırır, süreleri ölçer.

  python -m asistan.uctan_uca sms                 # SMS senaryoları (servis süreç içinde)
  python -m asistan.uctan_uca sms --url http://localhost:8000   # çalışan servise HTTP ile
  python -m asistan.uctan_uca ogrenci-sesleri ciktilar/ogrenci  # telefon için öğrenci WAV'ları (EMA TTS)

Telefon denemesi ayrıca: python -m asistan.telefon_deneme ciktilar/ogrenci/*.wav --kaydet arama.wav
Model ESITAI_MODEL_URL (ya da ESITAI_GGUF) ile seçilir; ikisi de yoksa yalnızca yedek cevaplar gider.
"""
import argparse
import json
import os
import time
import urllib.request

# (öğrenci, mesaj). Her öğrencinin ayrı oturumu var.
SMS_SENARYOLARI = {
    "dogru-giden": ["merhaba", "A", "1/4", "DUR"],
    "yanlis-ipucu": ["selam", "B", "IPUCU", "3 bolu 12", "DUR"],
    "serbest-soru": ["basla", "payda ne demek?", "on ikide üç", "ODEV", "DUR"],
    "ortak-telefon": ["merhaba", "ben annesiyim, kimsiniz?", "DUR"],
}
OGRENCI_SESLERI = {
    "1_evet": "Evet, müsaitim.",
    "2_yanlis": "On iki bölü üç.",
    "3_dogru": "On ikide üç.",
    "4_kapat": "Yeter, kapatalım.",
}


def _gonder_http(url, govde):
    r = urllib.request.Request(url.rstrip("/") + "/asistan/sms", data=json.dumps(govde).encode(),
                               headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(r, timeout=120) as y:
        return json.load(y)


def sms(a):
    if a.url:
        gonder = lambda g: _gonder_http(a.url, g)  # noqa: E731
    else:
        from fastapi.testclient import TestClient

        from . import servis
        c = TestClient(servis.app)
        print("servis:", c.get("/saglik").json())
        gonder = lambda g: c.post("/asistan/sms", json=g).json()  # noqa: E731

    sureler, model_sayisi, yedek_sayisi, n = [], 0, 0, 0
    for i, (ad, mesajlar) in enumerate(SMS_SENARYOLARI.items()):
        print(f"\n=== {ad} ===")
        for j, m in enumerate(mesajlar):
            t = time.time()
            y = gonder({"gonderen": f"+90555000{i:04d}", "metin": m, "mesaj_id": f"{ad}-{j}",
                        "ogrenci": {"sinif_duzeyi": 5, "ilgi_alani": "futbol"}})
            s = time.time() - t
            n += 1
            sureler.append(s)
            model_sayisi += y["model_kullanildi"]
            yedek_sayisi += bool(y["yedek_nedeni"]) and y["yedek_nedeni"] != ["model-yok"]
            print(f"> {m}")
            for cvp in y["mesajlar"]:
                print(f"< {cvp}  [{len(cvp)} kr]")
            print(f"  ({y['karar']}, {s:.1f} sn, model={'evet' if y['model_kullanildi'] else 'hayır'}"
                  + (f", yedek: {','.join(y['yedek_nedeni'])}" if y["yedek_nedeni"] else "") + ")")
    print(f"\nÖZET: {n} mesaj, ortalama {sum(sureler) / n:.1f} sn, en uzun {max(sureler):.1f} sn, "
          f"modelin yazdığı {model_sayisi}, süzgecin yedeğe çevirdiği {yedek_sayisi}")


def ogrenci_sesleri(a):
    from .ses_araclari import wav_yaz
    from .tts import EmaTTS
    import numpy as np
    os.makedirs(a.klasor, exist_ok=True)
    tts = EmaTTS()
    for ad, metin in OGRENCI_SESLERI.items():
        x = np.concatenate(list(tts.parcalar(metin)))
        open(os.path.join(a.klasor, ad + ".wav"), "wb").write(wav_yaz(x, tts.hz))
        print(ad, metin)


def main():
    p = argparse.ArgumentParser()
    alt = p.add_subparsers(dest="komut", required=True)
    s = alt.add_parser("sms")
    s.add_argument("--url", default="")
    o = alt.add_parser("ogrenci-sesleri")
    o.add_argument("klasor")
    a = p.parse_args()
    {"sms": sms, "ogrenci-sesleri": ogrenci_sesleri}[a.komut](a)


if __name__ == "__main__":
    main()
