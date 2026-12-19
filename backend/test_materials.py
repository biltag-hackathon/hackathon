from io import BytesIO
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from pypdf import PdfWriter

from main import app
from materials import LIMIT

client = TestClient(app)
fixtures = Path(__file__).resolve().parents[1] / "tests/fixtures"


def send(kind, data):
    return client.post(f"/v1/materials/{kind}", content=data,
                       headers={"Content-Type": "application/octet-stream"})


@pytest.mark.parametrize("kind,ref", [("pdf", "Sayfa 1"), ("pptx", "Slayt 1"), ("docx", "Belge")])
def test_convert(kind, ref):
    result = send(kind, (fixtures / f"kesirler.{kind}").read_bytes())
    assert result.status_code == 200
    rows = result.json()["sections"]
    assert rows[0]["ref"] == ref
    assert "Kesirler" in rows[0]["text"]
    assert "Denk kesirler" in rows[-1]["text"]
    if kind != "pdf":
        assert "3/8" in rows[0]["text"]
    assert len(rows) == (1 if kind == "docx" else 2)


def test_invalid():
    for kind in ("docx", "pptx", "pdf", "ppt"):
        assert send(kind, b"wrong").status_code == 422
    assert send("pdf", b"x" * (LIMIT + 1)).status_code == 413
    assert send("pptx", (fixtures / "kesirler.docx").read_bytes()).status_code == 422
    assert client.post("/v1/materials/pdf", json={}).status_code == 415


def test_scanned_and_encrypted():
    pdf = PdfWriter()
    pdf.add_blank_page(width=80, height=80)
    for locked in (False, True):
        if locked:
            pdf.encrypt("test")
        file = BytesIO()
        pdf.write(file)
        result = send("pdf", file.getvalue())
        assert result.status_code == 422
        assert ("Parolalı" if locked else "Metin bulunamadı") in result.json()["detail"]
