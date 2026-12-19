"""Twilio Voice + Media Streams bağlantısı: telefon sesi -> VAD -> Whisper -> diyalog -> EMA Lightning -> telefon.

Uç noktalar (servis.py'deki uygulamaya eklenir):
  POST /telefon/twiml   Twilio'nun arama başladığında çağırdığı adres. Sesi WebSocket'e bağlayan TwiML döner.
  WS   /telefon/medya   Twilio Media Streams (8 kHz μ-law, 20 ms). Arama bitince WebSocket kapanır, Twilio kapatır.

Yarı çift yönlü: asistan konuşurken gelen ses yok sayılır (öğrenci sözünü kesemez); konuşma bitince
Twilio'nun geri yolladığı "mark" ile dinlemeye dönülür. Ağır işler (STT, model, TTS) iş parçacığında çalışır.

Ortam değişkenleri:
  ESITAI_GENEL_ADRES     ör. esitai.ornek.com (wss://<adres>/telefon/medya)
  ESITAI_TELEFON_ANAHTARI  akışın bizim TwiML'imizden geldiğini doğrulayan gizli değer (Stream Parameter)
  TWILIO_AUTH_TOKEN      TwiML isteğinin X-Twilio-Signature imzasını doğrulamak için
"""
import asyncio
import base64
import hashlib
import hmac
import json
import logging
import os
import time
from xml.sax.saxutils import quoteattr

from fastapi import APIRouter, HTTPException, Request, Response, WebSocket, WebSocketDisconnect

from .ses_araclari import CERCEVE, TEL_HZ, Bolutleyici, mulaw_coz
from .telefon_asistani import TelefonAsistani
from .tts import telefon_parcalari, tts_yukle

log = logging.getLogger("esitai.telefon")
router = APIRouter()


class Bilesenler:
    """STT/TTS/asistan ağır nesneleri ilk aramada bir kez yüklenir; testlerde değiştirilebilir."""
    stt = None
    tts = None
    asistan = None

    @classmethod
    def hazirla(cls):
        if cls.asistan is None:
            cls.asistan = TelefonAsistani()
        if cls.stt is None:
            from .stt import WhisperSTT
            cls.stt = WhisperSTT()
        if cls.tts is None:
            cls.tts = tts_yukle()
        return cls


def twilio_imza_dogru(url, parametreler, imza):
    token = os.environ.get("TWILIO_AUTH_TOKEN")
    if not token:
        return True  # geliştirme
    veri = url + "".join(k + parametreler[k] for k in sorted(parametreler))
    beklenen = base64.b64encode(hmac.new(token.encode(), veri.encode(), hashlib.sha1).digest()).decode()
    return hmac.compare_digest(beklenen, imza or "")


@router.post("/telefon/twiml")
async def twiml(istek: Request):
    form = dict((await istek.form()).items())
    if not twilio_imza_dogru(str(istek.url), form, istek.headers.get("X-Twilio-Signature")):
        raise HTTPException(403, "imza geçersiz")
    adres = os.environ.get("ESITAI_GENEL_ADRES") or istek.url.hostname
    anahtar = os.environ.get("ESITAI_TELEFON_ANAHTARI", "")
    # Öğrenci kimliği numara değil; TK'nin arama planlayıcısı arama URL'sine opak bir referans koyar.
    ogrenci_ref = istek.query_params.get("ogrenci_ref", "")
    # Sınıf bilgisi (TK'nin planlayıcısı URL'ye ekler): ödev ve soru seçimi için. Kişisel veri değil.
    ek = "".join(
        f'<Parameter name="{k}" value={quoteattr(istek.query_params[k])}/>'
        for k in ("sinif_id", "sinif_duzeyi", "ilgi_alani") if istek.query_params.get(k)
    )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?><Response><Connect>'
        f'<Stream url={quoteattr(f"wss://{adres}/telefon/medya")}>'
        f'<Parameter name="anahtar" value={quoteattr(anahtar)}/>'
        f'<Parameter name="ogrenci_ref" value={quoteattr(ogrenci_ref)}/>'
        + ek
        + "</Stream></Connect></Response>"
    )
    return Response(xml, media_type="application/xml")


class AramaOturumu:
    def __init__(self, ws: WebSocket, b: Bilesenler):
        self.ws, self.b = ws, b
        self.sid = self.arama_id = None
        self.vad = Bolutleyici()
        self.konusuyor = False
        self.bekleyen_isaret = None
        self.kapat_sonra = False
        self.isleniyor = False
        self.olcum = []  # tur süreleri (STT, yanıt, TTS) — 15.15 raporu için

    async def gonder_ses(self, metinler):
        """Metinleri sırayla seslendirir; sonunda bir işaret (mark) yollar."""
        self.konusuyor = True
        for m in metinler:
            parcalar = await asyncio.to_thread(lambda: list(telefon_parcalari(self.b.tts, m)))
            for p in parcalar:
                for i in range(0, len(p), CERCEVE * 50):  # ~1 sn'lik paketler
                    await self.ws.send_json({"event": "media", "streamSid": self.sid,
                                             "media": {"payload": base64.b64encode(p[i:i + CERCEVE * 50]).decode()}})
        self.bekleyen_isaret = f"bitti-{time.time():.3f}"
        await self.ws.send_json({"event": "mark", "streamSid": self.sid, "mark": {"name": self.bekleyen_isaret}})

    async def tur(self, konusma):
        self.isleniyor = True
        try:
            t0 = time.time()
            c = await asyncio.to_thread(self.b.stt.coz, konusma, TEL_HZ)
            t1 = time.time()
            y = await asyncio.to_thread(self.b.asistan.isle, self.arama_id, c.metin, c.guven)
            t2 = time.time()
            log.info("tur stt=%.2fs yanit=%.2fs karar=%s guven=%.2f", t1 - t0, t2 - t1, y.karar, c.guven)
            self.olcum.append({"stt_sn": round(t1 - t0, 2), "yanit_sn": round(t2 - t1, 2), "karar": y.karar})
            self.kapat_sonra = y.kapat
            if y.mesajlar:
                await self.gonder_ses(y.mesajlar)
            elif y.kapat:
                await self.ws.close()
        finally:
            self.isleniyor = False

    async def calis(self):
        await self.ws.accept()
        try:
            while True:
                olay = json.loads(await self.ws.receive_text())
                e = olay.get("event")
                if e == "start":
                    st = olay["start"]
                    prm = st.get("customParameters") or {}
                    beklenen = os.environ.get("ESITAI_TELEFON_ANAHTARI", "")
                    if beklenen and not hmac.compare_digest(beklenen, prm.get("anahtar", "")):
                        log.warning("telefon akışı anahtarı geçersiz")
                        await self.ws.close(code=1008)
                        return
                    self.sid, self.arama_id = st.get("streamSid") or olay.get("streamSid"), st.get("callSid")
                    ogr = {k: prm[k] for k in ("sinif_id", "sinif_duzeyi", "ilgi_alani") if prm.get(k)} or None
                    y = await asyncio.to_thread(self.b.asistan.basla, self.arama_id, prm.get("ogrenci_ref") or None, ogr)
                    await self.gonder_ses(y.mesajlar)
                elif e == "media":
                    if self.konusuyor or self.isleniyor:
                        continue  # yarı çift yönlü
                    cer = mulaw_coz(base64.b64decode(olay["media"]["payload"]))
                    for i in range(0, len(cer) - CERCEVE + 1, CERCEVE):
                        konusma = self.vad.besle(cer[i:i + CERCEVE])
                        if konusma is not None:
                            asyncio.create_task(self.tur(konusma))
                            break
                elif e == "mark":
                    if olay.get("mark", {}).get("name") == self.bekleyen_isaret:
                        self.konusuyor = False
                        self.vad.sifirla()
                        if self.kapat_sonra:
                            await self.ws.close()
                            return
                elif e == "stop":
                    return
        except WebSocketDisconnect:
            pass
        finally:
            if self.arama_id:
                ozet = self.b.asistan.bitir(self.arama_id, "telefon-kapandi")
                if ozet:
                    ozet["turlar"] = self.olcum
                    log.info("arama özeti %s", json.dumps(ozet, ensure_ascii=False))


@router.websocket("/telefon/medya")
async def medya(ws: WebSocket):
    await AramaOturumu(ws, Bilesenler.hazirla()).calis()

