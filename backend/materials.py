"""Read text only. Uploaded documents are never written to a file."""
import posixpath
import re
from io import BytesIO
from typing import Literal
from zipfile import ZipFile

from defusedxml.ElementTree import fromstring
from fastapi import APIRouter, HTTPException, Request
from pypdf import PdfReader
from starlette.concurrency import run_in_threadpool

router = APIRouter()
LIMIT = 8 * 1024 * 1024
TOO_LONG = "Kaynak çok uzun. Daha küçük bir bölümü ayrı dosya olarak yükle."


def paragraphs(root, ns: str):
    for paragraph in root.iter(f"{{{ns}}}p"):
        text = "".join(node.text or "" for node in paragraph.iter(f"{{{ns}}}t"))
        if text.strip():
            yield text.strip()


def office(data: bytes, kind: str):
    with ZipFile(BytesIO(data)) as archive:
        entries = archive.infolist()
        if len(entries) > 2000 or sum(e.file_size for e in entries) > 48 * 1024 * 1024:
            raise HTTPException(413, TOO_LONG)

        def xml(path):
            if archive.getinfo(path).file_size > LIMIT:
                raise HTTPException(413, TOO_LONG)
            return fromstring(archive.read(path))

        if kind == "docx":
            doc = xml("word/document.xml")
            ns = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            yield "Belge", "\n".join(paragraphs(doc, ns))
            return

        # Presentation order is defined by slide relationships, not filenames.
        deck = xml("ppt/presentation.xml")
        rels = xml("ppt/_rels/presentation.xml.rels")
        links = {r.attrib["Id"]: r.attrib["Target"] for r in rels
                 if r.get("Type", "").endswith("/slide") and r.get("TargetMode") != "External"}
        rel_ns = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
        ns = "http://schemas.openxmlformats.org/drawingml/2006/main"
        for index, slide in enumerate(deck.findall("./{*}sldIdLst/{*}sldId"), 1):
            target = links[slide.attrib[f"{{{rel_ns}}}id"]]
            path = posixpath.normpath(posixpath.join("ppt", target)).lstrip("/")
            if not re.fullmatch(r"ppt/slides/slide[0-9]+\.xml", path):
                raise ValueError("Slide path")
            yield f"Slayt {index}", "\n".join(paragraphs(xml(path), ns))


def pdf(data: bytes):
    if not data.startswith(b"%PDF-"):
        raise ValueError("PDF header")
    reader = PdfReader(BytesIO(data))
    if reader.is_encrypted:
        raise HTTPException(422, "Parolalı PDF açılamıyor. Korumasız bir kopya seç.")
    if len(reader.pages) > 100:
        raise HTTPException(413, TOO_LONG)
    for index, page in enumerate(reader.pages, 1):
        yield f"Sayfa {index}", page.extract_text()


def extract(data: bytes, kind: str):
    sections = []
    total = 0
    skipped = 0
    try:
        for i, (ref, text) in enumerate(pdf(data) if kind == "pdf" else office(data, kind)):
            clean = re.sub(r"[\x00-\x08\x0b-\x1f]", " ", text).strip()
            total += len(clean)
            if total > 90000 or i >= 100:
                raise HTTPException(413, TOO_LONG)
            if clean:
                sections.append({"ref": ref, "text": clean})
            else:
                skipped += 1
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(422, "Dosya okunamadı. Dosya türünü ve içeriğini kontrol et.") from exc
    if not sections:
        raise HTTPException(422, "Metin bulunamadı. Görüntü taraması yerine metin içeren bir belge seç.")
    return {"sections": sections, "skipped": skipped}


@router.post("/v1/materials/{kind}")
async def convert(kind: Literal["pdf", "pptx", "docx"], request: Request):
    if request.headers.get("content-type", "").split(";")[0] != "application/octet-stream":
        raise HTTPException(415, "Dosyayı ikili veri olarak gönder.")
    data = bytearray()
    async for chunk in request.stream():
        if len(data) + len(chunk) > LIMIT:
            raise HTTPException(413, "Dosya en fazla 8 MB olabilir.")
        data.extend(chunk)
    return await run_in_threadpool(extract, bytes(data), kind)
