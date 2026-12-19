"""SMS asistanı HTTP servisi (FastAPI).

Uç noktalar:
  POST /asistan/sms     TK'nin ortak sunucusunun çağıracağı iç uç nokta.
                        Girdi: {"gonderen": "+90...", "metin": "A", "mesaj_id": "abc123"}
                        Çıktı: {"mesajlar": ["...", "..."], "karar": "dogru", ...}
  POST /webhooks/sms    SMS Gateway for Android "sms:received" olayını doğrudan alır (pilot/deneme için).
                        İmzayı doğrular, 200'ü hemen döner, cevabı arka planda geçit API'siyle gönderir.
  GET  /saglik          Durum.

Çalıştırma:
  ESITAI_MODEL_URL=http://localhost:8080/v1 uvicorn asistan.servis:app --port 8000

Ortam değişkenleri (gizli değerler yalnızca sunucuda):
  ESITAI_NUMARA_TUZU       numara özeti için gizli tuz
  ESITAI_SORU_BANKASI      soru_bankasi.jsonl yolu (varsayılan: veri/ornek)
  ESITAI_IC_ANAHTAR        /asistan/sms için "X-Esitai-Anahtar" başlığı (boşsa kontrol yok; yalnızca geliştirme)
  SMSGATE_IMZA_ANAHTARI    webhook imza anahtarı (HMAC-SHA256)
  SMSGATE_URL              varsayılan https://api.sms-gate.app/3rdparty/v1
  SMSGATE_KULLANICI, SMSGATE_SIFRE   geçit API kimlik bilgileri (boşsa SMS gönderilmez, yalnızca loglanır)
"""
import base64
import hashlib
import hmac
import json
import logging
import os
import time
import urllib.request

from fastapi import BackgroundTasks, FastAPI, Header, HTTPException, Request
from pydantic import BaseModel

from .sms_asistani import SmsAsistani, soru_bankasi_yukle

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s %(message)s")
log = logging.getLogger("esitai.servis")

asistan = SmsAsistani(sorular=soru_bankasi_yukle())
app = FastAPI(title="EşitAI SMS ve telefon asistanı", version="0.2")

from .telefon_servis import router as telefon_router  # noqa: E402

app.include_router(telefon_router)


class OgrenciGirdi(BaseModel):
    sinif_id: str | None = None
    sinif_duzeyi: int | None = None
    ilgi_alani: str | None = None


class SmsGirdi(BaseModel):
    gonderen: str
    metin: str
    mesaj_id: str | None = None
    ogrenci: OgrenciGirdi | None = None  # TK'nin veritabanından; numara asistanda saklanmaz


@app.get("/saglik")
def saglik():
    return {"durum": "ok", "model": asistan.model.acik, "rag": asistan.baglam.rag.acik, "soru_sayisi": len(asistan.sorular)}


@app.post("/asistan/sms")
def asistan_sms(g: SmsGirdi, x_esitai_anahtar: str | None = Header(default=None)):
    beklenen = os.environ.get("ESITAI_IC_ANAHTAR")
    if beklenen and not hmac.compare_digest(beklenen, x_esitai_anahtar or ""):
        raise HTTPException(401, "yetkisiz")
    ogr = g.ogrenci.model_dump() if g.ogrenci else None
    return asistan.isle(g.gonderen, g.metin, g.mesaj_id, ogr).sozluk()


# --- SMS Gateway for Android (https://docs.sms-gate.app) ---

def imza_dogru(govde: bytes, imza: str | None, zaman: str | None):
    anahtar = os.environ.get("SMSGATE_IMZA_ANAHTARI")
    if not anahtar:
        return True  # geliştirme
    if not imza or not zaman or abs(time.time() - int(zaman)) > 300:
        return False
    beklenen = hmac.new(anahtar.encode(), govde + zaman.encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(beklenen, imza.lower())


def sms_gonder(numara, metinler):
    url = os.environ.get("SMSGATE_URL", "https://api.sms-gate.app/3rdparty/v1").rstrip("/")
    kul, sif = os.environ.get("SMSGATE_KULLANICI"), os.environ.get("SMSGATE_SIFRE")
    if not (kul and sif):
        log.info("SMS gönderimi kapalı (kimlik yok): %d mesaj", len(metinler))
        return
    yetki = base64.b64encode(f"{kul}:{sif}".encode()).decode()
    for m in metinler:  # sırayla: önce geri bildirim, sonra yeni soru
        govde = json.dumps({"textMessage": {"text": m}, "phoneNumbers": [numara]}).encode()
        istek = urllib.request.Request(url + "/messages", govde, {"Content-Type": "application/json",
                                                                 "Authorization": f"Basic {yetki}"})
        try:
            with urllib.request.urlopen(istek, timeout=20) as y:
                log.info("SMS kuyruğa alındı: %s", y.status)
        except Exception as e:  # noqa: BLE001
            log.error("SMS gönderilemedi: %s", e)


def _isle_ve_gonder(numara, metin, mesaj_id):
    y = asistan.isle(numara, metin, mesaj_id)
    if not y.yinelenen:  # geçit aynı olayı yeniden denerse ikinci kez SMS atma
        sms_gonder(numara, y.mesajlar)


@app.post("/webhooks/sms")
async def webhook_sms(istek: Request, arka: BackgroundTasks,
                      x_signature: str | None = Header(default=None), x_timestamp: str | None = Header(default=None)):
    govde = await istek.body()
    if not imza_dogru(govde, x_signature, x_timestamp):
        raise HTTPException(401, "imza geçersiz")
    olay = json.loads(govde)
    if olay.get("event") != "sms:received":
        return {"tamam": True, "yoksayildi": olay.get("event")}
    p = olay.get("payload") or {}
    mesaj_id = p.get("messageId") or olay.get("id")
    # Geçit 30 sn içinde 2xx bekler; model yavaş olabilir, bu yüzden arka planda işlenir.
    arka.add_task(_isle_ve_gonder, p.get("sender") or p.get("phoneNumber"), p.get("message", ""), mesaj_id)
    return {"tamam": True}
