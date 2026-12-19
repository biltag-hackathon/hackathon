"""FastAPI uç noktaları.

Çalıştırma (ai/rag klasöründe):
    uvicorn esitai_rag.api:app --reload

Not: Prototipte sinif_id istekte açıkça gönderiliyor. Canlı sistemde bu
bilgi oturumdan / telefon numarası eşleşmesinden gelmeli, istemciye
bırakılmamalı (TK, 4.7 yetkilendirme).
"""

from __future__ import annotations

import io
import os
from datetime import date
from functools import lru_cache

from fastapi import Depends, FastAPI, File, Form, HTTPException, Response, UploadFile
from pydantic import BaseModel, Field

from .depo import Depo, Odev
from .embedding import BgeM3Embedder
from .llm import ortamdan_llm
from .servis import Kanal, RagServisi

DESTEKLENEN_METIN = {".txt", ".md"}
GORSEL = {".jpg", ".jpeg", ".png", ".heic", ".webp"}


class OdevCikti(BaseModel):
    odev_id: str
    sinif_id: str
    ders: str
    baslik: str
    son_tarih: date | None
    ipucu_modu: bool
    sms_ozet: str
    sesli_ozet: str

    @classmethod
    def from_odev(cls, odev: Odev) -> "OdevCikti":
        return cls(**odev.__dict__)


class AramaIstegi(BaseModel):
    sinif_id: str = Field(min_length=1)
    soru: str = Field(min_length=1)
    k: int = Field(default=4, ge=1, le=10)
    sadece_aktif: bool = True


class KaynakCikti(BaseModel):
    odev_id: str
    ders: str
    baslik: str
    metin: str
    puan: float


class CevapIstegi(BaseModel):
    sinif_id: str = Field(min_length=1)
    soru: str = Field(min_length=1)
    kanal: Kanal = Kanal.UYGULAMA


class CevapCikti(BaseModel):
    cevap: str
    kanal: Kanal
    llm_kullanildi: bool
    kaynaklar: list[KaynakCikti]


def dosyadan_metin(ad: str, icerik: bytes) -> str:
    uzanti = os.path.splitext(ad.lower())[1]
    if uzanti == ".pdf":
        from pypdf import PdfReader

        okuyucu = PdfReader(io.BytesIO(icerik))
        metin = "\n\n".join(sayfa.extract_text() or "" for sayfa in okuyucu.pages).strip()
        if not metin:
            raise HTTPException(422, "PDF'ten metin çıkmadı; taranmış belge olabilir, metin tanıma (OCR) henüz yok.")
        return metin
    if uzanti in DESTEKLENEN_METIN:
        return icerik.decode("utf-8", errors="replace")
    if uzanti in GORSEL:
        raise HTTPException(415, "Fotoğraf ödevler için metin tanıma (OCR) henüz eklenmedi.")
    raise HTTPException(415, f"Desteklenmeyen dosya türü: {uzanti or 'uzantısız'}")


@lru_cache
def varsayilan_servis() -> RagServisi:
    return RagServisi(
        Depo(os.environ.get("ESITAI_RAG_DB", "esitai_rag.db")),
        BgeM3Embedder(),
        ortamdan_llm(),
    )


def uygulama_olustur(servis_saglayici=varsayilan_servis) -> FastAPI:
    app = FastAPI(title="EşitAI RAG", version="0.1.0")

    @app.post("/odevler", response_model=OdevCikti, status_code=201)
    async def odev_yukle(
        sinif_id: str = Form(...),
        ders: str = Form(...),
        baslik: str = Form(...),
        son_tarih: date | None = Form(None),
        ipucu_modu: bool = Form(True),
        metin: str | None = Form(None),
        dosya: UploadFile | None = File(None),
        servis: RagServisi = Depends(servis_saglayici),
    ) -> OdevCikti:
        parcalar = []
        if metin and metin.strip():
            parcalar.append(metin.strip())
        if dosya is not None and dosya.filename:
            parcalar.append(dosyadan_metin(dosya.filename, await dosya.read()))
        if not parcalar:
            raise HTTPException(422, "Metin veya dosya gönderilmeli.")
        odev = servis.odev_ekle(
            sinif_id=sinif_id, ders=ders, baslik=baslik, metin="\n\n".join(parcalar),
            son_tarih=son_tarih, ipucu_modu=ipucu_modu,
        )
        return OdevCikti.from_odev(odev)

    @app.get("/odevler", response_model=list[OdevCikti])
    def odev_listesi(
        sinif_id: str, sadece_aktif: bool = False, servis: RagServisi = Depends(servis_saglayici)
    ) -> list[OdevCikti]:
        return [OdevCikti.from_odev(o) for o in servis.depo.odevler(sinif_id, sadece_aktif)]

    @app.delete("/odevler/{odev_id}", status_code=204, response_class=Response)
    def odev_sil(odev_id: str, sinif_id: str, servis: RagServisi = Depends(servis_saglayici)) -> Response:
        if not servis.depo.odev_sil(sinif_id, odev_id):
            raise HTTPException(404, "Ödev bulunamadı")
        return Response(status_code=204)

    @app.post("/rag/search", response_model=list[KaynakCikti])
    def arama(istek: AramaIstegi, servis: RagServisi = Depends(servis_saglayici)) -> list[KaynakCikti]:
        return [
            KaynakCikti(
                odev_id=s.parca.odev.odev_id, ders=s.parca.odev.ders, baslik=s.parca.odev.baslik,
                metin=s.parca.metin, puan=round(s.puan, 4),
            )
            for s in servis.ara(istek.sinif_id, istek.soru, k=istek.k, sadece_aktif=istek.sadece_aktif)
        ]

    @app.post("/rag/ask", response_model=CevapCikti)
    def soru_sor(istek: CevapIstegi, servis: RagServisi = Depends(servis_saglayici)) -> CevapCikti:
        cevap = servis.cevapla(istek.sinif_id, istek.soru, istek.kanal)
        return CevapCikti(
            cevap=cevap.metin,
            kanal=cevap.kanal,
            llm_kullanildi=cevap.llm_kullanildi,
            kaynaklar=[
                KaynakCikti(
                    odev_id=s.parca.odev.odev_id, ders=s.parca.odev.ders, baslik=s.parca.odev.baslik,
                    metin=s.parca.metin, puan=round(s.puan, 4),
                )
                for s in cevap.kaynaklar
            ],
        )

    return app


app = uygulama_olustur()
