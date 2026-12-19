"""Türk İşaret Dili videoları için köprü.

Güncel TİD Sözlüğü (Aile ve Sosyal Hizmetler Bakanlığı) videolarını tarayıcının
cihaza kaydedebilmesi için aynı adresi uygulamanın izin verdiği bir yoldan sunar.
Yalnızca sözlüğün işaret videoları istenebilir; başka adrese istek atılamaz.
"""

import re
from collections import OrderedDict

import httpx
from fastapi import APIRouter, HTTPException, Response

router = APIRouter()

SITE = "https://tidsozluk.aile.gov.tr/vidz_proc"
_cache: "OrderedDict[str, bytes]" = OrderedDict()
_LIMIT = 400  # ~70 KB x 400 ≈ 28 MB bellek


def _fetch(url: str) -> bytes:
    with httpx.Client(timeout=20, follow_redirects=True) as client:
        r = client.get(url, headers={"User-Agent": "EsitAI-prototip/1.0"})
    if r.status_code != 200 or not r.headers.get("content-type", "").startswith("video/"):
        raise HTTPException(502, "Video sözlükten alınamadı")
    return r.content


@router.get("/v1/tid/video/{sign_id}/{clip}")
def video(sign_id: str, clip: str):
    if not re.fullmatch(r"\d{1,5}", sign_id) or not re.fullmatch(r"\d{1,5}-\d{1,3}", clip):
        raise HTTPException(404, "Geçersiz video")
    url = f"{SITE}/{sign_id}/degiske/{clip}_cr_0.5.mp4"
    data = _cache.get(url)
    if data is None:
        data = _fetch(url)
        _cache[url] = data
        if len(_cache) > _LIMIT:
            _cache.popitem(last=False)
    else:
        _cache.move_to_end(url)
    return Response(
        data,
        media_type="video/mp4",
        headers={"Cache-Control": "public, max-age=604800"},
    )
