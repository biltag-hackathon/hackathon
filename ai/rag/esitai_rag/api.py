"""FastAPI uç noktaları.

Çalıştırma (ai/rag klasöründe):
    uvicorn esitai_rag.api:app --reload

Not: Prototipte sinif_id istekte açıkça gönderiliyor. Canlı sistemde bu
bilgi oturumdan / telefon numarası eşleşmesinden gelmeli, istemciye
bırakılmamalı (TK, 4.7 yetkilendirme).
"""

from __future__ import annotations

import io
import json
import os
from typing import Literal
from datetime import date
from functools import lru_cache
from pathlib import Path

from fastapi import Depends, FastAPI, File, Form, HTTPException, Response, UploadFile
from pydantic import BaseModel, Field

from .depo import Depo, Odev, OgretmenSorusu
from .embedding import BgeM3Embedder
from .llm import ortamdan_llm
from .servis import Baglam, RagServisi
from .veri import HARITA_DOSYASI, BilgiHaritasi

DESTEKLENEN_METIN = {".txt", ".md"}
GORSEL = {".jpg", ".jpeg", ".png", ".heic", ".webp"}


Yardim = Literal["cevap", "ipucu", "yok"]


class OdevCikti(BaseModel):
    """Öğrenciye de gösterilebilir: cevaplar burada yok."""

    odev_id: str
    sinif_id: str
    tur: str
    ders: str
    baslik: str
    son_tarih: date | None
    yardim: str
    soru_sayisi: int = 0
    sms_ozet: str
    sesli_ozet: str

    @classmethod
    def from_odev(cls, odev: Odev, soru_sayisi: int = 0) -> "OdevCikti":
        return cls(**odev.__dict__, soru_sayisi=soru_sayisi)


class SoruGirdisi(BaseModel):
    soru: str = Field(min_length=1)
    cevap: str | None = None
    cozum: str | None = Field(default=None, description="Çözüm yöntemi")
    ipucu: str | None = None
    yardim: Yardim | None = Field(default=None, description="Boşsa kaynağın yardım düzeyi kullanılır")


class OgretmenSorusuCikti(BaseModel):
    """Yalnızca öğretmen ekranı için: cevapları içerir."""

    sira: int
    soru: str
    cevap: str | None
    cozum: str | None
    ipucu: str | None
    yardim: str


class EslesenSoruCikti(BaseModel):
    """Bağlam paketinde: cevap ve çözüm yalnızca yardım düzeyi "cevap" ise gelir."""

    odev_id: str
    baslik: str
    sira: int
    soru: str
    yardim: str
    ipucu: str | None
    cevap: str | None
    cozum: str | None

    @classmethod
    def from_soru(cls, s: OgretmenSorusu) -> "EslesenSoruCikti":
        acik = s.yardim == "cevap"
        return cls(odev_id=s.odev.odev_id, baslik=s.odev.baslik, sira=s.sira, soru=s.soru, yardim=s.yardim,
                   ipucu=s.ipucu if s.yardim != "yok" else None,
                   cevap=s.cevap if acik else None, cozum=s.cozum if acik else None)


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
    soru: str = Field(min_length=1)
    ogrenci_sinifi: int | None = Field(default=None, ge=1, le=12, description="Örn. 5; üst sınıf içeriği gelmez")
    ilgi_alani: str | None = Field(default=None, description="Örn. futbol, muzik")
    sinif_id: str | None = Field(default=None, description="Örn. 5A; verilirse o sınıfın ödevleri de aranır")


class KazanimCikti(BaseModel):
    kod: str
    baslik: str
    sinif: int | None
    on_kosullar: list[str]


class BelgeCikti(BaseModel):
    id: str
    tur: str
    kazanim: str | None
    metin: str
    meta: dict


class BaglamCikti(BaseModel):
    kazanimlar: list[KazanimCikti]
    anlatimlar: list[BelgeCikti]
    ornek_sorular: list[BelgeCikti]
    yanilgilar: list[BelgeCikti]
    odevler: list[KaynakCikti]
    ogretmen_konulari: list[KaynakCikti]
    ogretmen_sorulari: list[EslesenSoruCikti]
    gizli_cevaplar: list[str] = Field(description="Öğrenciye söylenmemesi gereken cevaplar; çıktı süzgeci için")
    metin: str

    @classmethod
    def from_baglam(cls, b: Baglam) -> "BaglamCikti":
        belge = lambda x: BelgeCikti(id=x.belge_id, tur=x.tur, kazanim=x.kazanim, metin=x.metin, meta=x.meta)
        return cls(
            kazanimlar=[KazanimCikti(kod=k.kod, baslik=k.baslik, sinif=k.sinif,
                                     on_kosullar=[f"{kod} {bas}" for kod, bas in k.on_kosullar])
                        for k in b.kazanimlar],
            anlatimlar=[belge(x) for x in b.anlatimlar],
            ornek_sorular=[belge(x) for x in b.ornek_sorular],
            yanilgilar=[belge(x) for x in b.yanilgilar],
            odevler=[_kaynak(s) for s in b.odevler],
            ogretmen_konulari=[_kaynak(s) for s in b.ogretmen_konulari],
            ogretmen_sorulari=[EslesenSoruCikti.from_soru(s) for s in b.ogretmen_sorulari],
            gizli_cevaplar=b.gizli_cevaplar,
            metin=b.metin(),
        )


class CevapCikti(BaseModel):
    cevap: str
    llm_kullanildi: bool
    baglam: BaglamCikti


def _kaynak(s) -> KaynakCikti:
    return KaynakCikti(
        odev_id=s.parca.odev.odev_id, ders=s.parca.odev.ders, baslik=s.parca.odev.baslik,
        metin=s.parca.metin, puan=round(s.puan, 4),
    )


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
    """ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının kendisi
    `python -m esitai_rag.veri <klasör>` ile önceden ESITAI_RAG_DB'ye yüklenir."""
    veri = os.environ.get("ESITAI_VERI")
    harita_yolu = Path(veri) / HARITA_DOSYASI if veri else None
    return RagServisi(
        Depo(os.environ.get("ESITAI_RAG_DB", "esitai_rag.db")),
        BgeM3Embedder(),
        ortamdan_llm(),
        BilgiHaritasi.dosyadan(harita_yolu) if harita_yolu and harita_yolu.exists() else None,
    )


def uygulama_olustur(servis_saglayici=varsayilan_servis) -> FastAPI:
    app = FastAPI(title="EşitAI RAG", version="0.1.0")

    @app.post("/odevler", response_model=OdevCikti, status_code=201)
    async def odev_yukle(
        sinif_id: str = Form(...),
        ders: str = Form(...),
        baslik: str = Form(..., description="Ödevin ya da konunun başlığı"),
        tur: Literal["odev", "konu"] = Form("odev", description="odev ya da özel konu anlatımı"),
        son_tarih: date | None = Form(None),
        yardim: Yardim = Form("ipucu", description="Sorularda varsayılan: cevap | ipucu | yok"),
        metin: str | None = Form(None),
        sorular: str | None = Form(None, description='JSON liste: [{"soru","cevap","cozum","ipucu","yardim"}]'),
        dosya: UploadFile | None = File(None),
        servis: RagServisi = Depends(servis_saglayici),
    ) -> OdevCikti:
        """Öğretmen ödev ya da konu anlatımı yükler; isterse soruları cevap, çözüm yöntemi ve
        yardım düzeyiyle birlikte verir. Cevaplar öğrenciye yalnızca yardım düzeyi "cevap" ise ulaşır."""
        parcalar = []
        if metin and metin.strip():
            parcalar.append(metin.strip())
        if dosya is not None and dosya.filename:
            parcalar.append(dosyadan_metin(dosya.filename, await dosya.read()))
        try:
            soru_listesi = [SoruGirdisi.model_validate(x).model_dump() for x in json.loads(sorular)] if sorular else []
        except (ValueError, TypeError) as hata:
            raise HTTPException(422, f"sorular geçerli bir JSON listesi olmalı: {hata}") from hata
        if not parcalar and not soru_listesi:
            raise HTTPException(422, "Metin, dosya ya da soru gönderilmeli.")
        try:
            odev = servis.kaynak_ekle(
                sinif_id=sinif_id, ders=ders, baslik=baslik, metin="\n\n".join(parcalar), tur=tur,
                sorular=soru_listesi, yardim=yardim, son_tarih=son_tarih,
            )
        except ValueError as hata:
            raise HTTPException(422, str(hata)) from hata
        return OdevCikti.from_odev(odev, soru_sayisi=len(soru_listesi))

    @app.get("/odevler", response_model=list[OdevCikti])
    def odev_listesi(
        sinif_id: str, sadece_aktif: bool = False, servis: RagServisi = Depends(servis_saglayici)
    ) -> list[OdevCikti]:
        sayilar = servis.depo.soru_sayilari(sinif_id)
        return [OdevCikti.from_odev(o, sayilar.get(o.odev_id, 0)) for o in servis.depo.odevler(sinif_id, sadece_aktif)]

    @app.get("/odevler/{odev_id}/sorular", response_model=list[OgretmenSorusuCikti])
    def odev_sorulari(odev_id: str, sinif_id: str, servis: RagServisi = Depends(servis_saglayici)):
        """Öğretmen ekranı için cevaplı soru listesi. Canlıda yalnızca öğretmen yetkisiyle açılmalı (TK)."""
        sorular, _ = servis.depo.sorular(sinif_id, odev_id=odev_id)
        return [OgretmenSorusuCikti(sira=s.sira, soru=s.soru, cevap=s.cevap, cozum=s.cozum, ipucu=s.ipucu,
                                    yardim=s.yardim) for s in sorular]

    @app.delete("/odevler/{odev_id}", status_code=204, response_class=Response)
    def odev_sil(odev_id: str, sinif_id: str, servis: RagServisi = Depends(servis_saglayici)) -> Response:
        if not servis.depo.odev_sil(sinif_id, odev_id):
            raise HTTPException(404, "Ödev bulunamadı")
        return Response(status_code=204)

    @app.post("/rag/search", response_model=list[KaynakCikti])
    def arama(istek: AramaIstegi, servis: RagServisi = Depends(servis_saglayici)) -> list[KaynakCikti]:
        """Yalnızca bir sınıfın ödevlerinde arama."""
        return [_kaynak(s) for s in servis.ara(istek.sinif_id, istek.soru, k=istek.k, sadece_aktif=istek.sadece_aktif)]

    @app.post("/rag/baglam", response_model=BaglamCikti)
    def baglam(istek: CevapIstegi, servis: RagServisi = Depends(servis_saglayici)) -> BaglamCikti:
        """Modele verilecek bilgi paketi: kazanım, ön koşullar, anlatım, çözümlü örnekler, yanılgılar, ödevler."""
        return BaglamCikti.from_baglam(servis.baglam(
            istek.soru, ogrenci_sinifi=istek.ogrenci_sinifi, ilgi_alani=istek.ilgi_alani, sinif_id=istek.sinif_id
        ))

    @app.post("/rag/ask", response_model=CevapCikti)
    def soru_sor(istek: CevapIstegi, servis: RagServisi = Depends(servis_saglayici)) -> CevapCikti:
        """Uygulama ve web asistanının cevabı. SMS ve telefon cevapları İzzet'in servisindedir."""
        cevap = servis.cevapla(
            istek.soru, ogrenci_sinifi=istek.ogrenci_sinifi, ilgi_alani=istek.ilgi_alani, sinif_id=istek.sinif_id
        )
        return CevapCikti(cevap=cevap.metin, llm_kullanildi=cevap.llm_kullanildi,
                          baglam=BaglamCikti.from_baglam(cevap.baglam))

    return app


app = uygulama_olustur()
