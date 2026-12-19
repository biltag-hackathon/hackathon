import json
from datetime import date, timedelta

import httpx
import pytest
from fastapi.testclient import TestClient

from esitai_rag.api import uygulama_olustur
from esitai_rag.depo import Depo
from esitai_rag.embedding import KokHashEmbedder
from esitai_rag.llm import OpenAIUyumluLLM
from esitai_rag.metin import ascii_yap, kisalt, kokler, parcala, sade_metin
from esitai_rag.servis import SMS_CEVAP_SINIRI, SMS_SINIRI, Kanal, RagServisi

BUGUN = date.today()
KESIR_ODEVI = (
    "S1) 12 şutun 3'ü gol oldu. Gol olan şutları kesirle yazınız.\n\n"
    "S2) 3/12 kesrini sadeleştiriniz.\n\n"
    "S3) Pastanın 2/8'i yendi. Kalan kısmı kesirle gösteriniz."
)
FOTOSENTEZ_ODEVI = "Fotosentez için gerekli üç şeyi yazınız. Bitkiler besinlerini nasıl üretir?"


class SahteLLM:
    def __init__(self, cevap: str = "Önce paydaki ve paydadaki ortak böleni bul.") -> None:
        self.cevap = cevap
        self.istekler: list[list[dict]] = []

    def sohbet(self, mesajlar, azami_token=400):
        self.istekler.append(mesajlar)
        if "SMS:" in mesajlar[-1]["content"] and "SESLI:" in mesajlar[-1]["content"]:
            return "SMS: Matematik: kesirler, 3 soru, son gün yarın.\nSESLI: Matematikten kesirler ödevin var."
        return self.cevap


class BozukLLM:
    def sohbet(self, mesajlar, azami_token=400):
        raise ConnectionError("Colab koptu")


@pytest.fixture
def servis():
    s = RagServisi(Depo(), KokHashEmbedder())
    s.odev_ekle(sinif_id="5A", ders="Matematik", baslik="Kesirler", metin=KESIR_ODEVI,
                son_tarih=BUGUN + timedelta(days=3))
    s.odev_ekle(sinif_id="5A", ders="Fen", baslik="Fotosentez", metin=FOTOSENTEZ_ODEVI,
                son_tarih=BUGUN + timedelta(days=5))
    s.odev_ekle(sinif_id="6B", ders="Matematik", baslik="Kesirlerde toplama", metin="Gizli 6B ödevi: 1/2 + 1/3",
                son_tarih=BUGUN + timedelta(days=3))
    return s


# --- metin yardımcıları ---------------------------------------------------

def test_turkce_kucuk_harf_ve_kokler():
    assert kokler("KESİRLER ile Işık") == ["kesir", "ışık"]


def test_ascii_yap_sms_icin():
    assert ascii_yap("Ödevin şu: çğış") == "Odevin su: cgis"


def test_kisalt_cumle_sinirindan_keser():
    metin = "Birinci cümle burada bitiyor. İkinci cümle çok daha uzun ve sınırı aşıyor."
    assert kisalt(metin, 40) == "Birinci cümle burada bitiyor."


def test_parcala_paragraflari_korur_ve_uzunu_boler():
    parcalar = parcala("a" * 50 + "\n\n" + "b" * 50, hedef=80)
    assert parcalar == ["a" * 50, "b" * 50]
    assert all(len(p) <= 80 for p in parcala("x" * 300, hedef=80))


# --- arama ----------------------------------------------------------------

def test_arama_dogru_odevi_bulur(servis):
    sonuclar = servis.ara("5A", "kesirler ödevim ne?")
    assert sonuclar[0].parca.odev.baslik == "Kesirler"


def test_arama_baska_sinifin_odevini_asla_dondurmez(servis):
    for soru in ["kesirlerde toplama", "Gizli 6B ödevi", "1/2 + 1/3"]:
        assert all(s.parca.odev.sinif_id == "5A" for s in servis.ara("5A", soru, k=10))


def test_suresi_gecen_odev_aktif_aramada_cikmaz():
    s = RagServisi(Depo(), KokHashEmbedder())
    s.odev_ekle(sinif_id="5A", ders="Türkçe", baslik="Eski ödev", metin="Şiir ezberle",
                son_tarih=BUGUN - timedelta(days=1))
    assert s.ara("5A", "şiir") == []
    assert len(s.ara("5A", "şiir", sadece_aktif=False)) == 1


def test_sinif_id_zorunlu(servis):
    with pytest.raises(ValueError):
        servis.ara("", "kesir")


# --- cevaplama --------------------------------------------------------------

def test_llmsiz_sms_hazir_ozeti_doner(servis):
    cevap = servis.cevapla("5A", "matematik kesir ödevi ne", Kanal.SMS)
    assert not cevap.llm_kullanildi
    assert cevap.metin.startswith("Matematik odevi: Kesirler")
    assert len(cevap.metin) <= SMS_SINIRI


def test_llm_ile_ipucu_kurali_ve_kanal_kurali_gonderilir(servis):
    llm = SahteLLM()
    servis.llm = llm
    cevap = servis.cevapla("5A", "3/12 nasıl sadeleşir", Kanal.SESLI)
    sistem = llm.istekler[-1][0]["content"]
    assert cevap.llm_kullanildi
    assert "cevabını doğrudan verme" in sistem
    assert "sesli okunacak" in sistem
    assert "Gizli 6B" not in llm.istekler[-1][1]["content"]


def test_sms_cevabi_sinirlanir_ve_sadelesir(servis):
    servis.llm = SahteLLM("Çok uzun bir açıklama. " * 40)
    cevap = servis.cevapla("5A", "kesir", Kanal.SMS)
    assert len(cevap.metin) <= SMS_CEVAP_SINIRI
    assert "ç" not in cevap.metin.lower()


def test_llm_kopunca_hazir_ozete_doner(servis):
    servis.llm = BozukLLM()
    cevap = servis.cevapla("5A", "kesir ödevi", Kanal.SESLI)
    assert not cevap.llm_kullanildi
    assert "Kesirler" in cevap.metin


def test_odev_yoksa_kibar_cevap():
    s = RagServisi(Depo(), KokHashEmbedder())
    assert "bulamadım" in s.cevapla("9Z", "ödevim ne").metin


def test_llm_varsa_ozetler_llmden_gelir():
    s = RagServisi(Depo(), KokHashEmbedder(), SahteLLM())
    odev = s.odev_ekle(sinif_id="5A", ders="Matematik", baslik="Kesirler", metin=KESIR_ODEVI)
    assert odev.sms_ozet == "Matematik: kesirler, 3 soru, son gun yarin."
    assert odev.sesli_ozet == "Matematikten kesirler ödevin var."


def test_sade_metin_markdown_ve_latex_temizler():
    assert sade_metin("**Cevap:** $\\frac{3}{12}$ olur.\n- ipucu") == "Cevap: 3/12 olur. ipucu"


def test_sesli_cevapta_markdown_kalmaz(servis):
    servis.llm = SahteLLM("**İpucu:** $\\frac{3}{12}$ kesrinde ortak böleni düşün.")
    cevap = servis.cevapla("5A", "3/12 nasıl sadeleşir", Kanal.SESLI)
    assert cevap.metin == "İpucu: 3/12 kesrinde ortak böleni düşün."


def _llm_sunucusu(icerik):
    gelenler = []

    def isle(istek: httpx.Request) -> httpx.Response:
        gelenler.append(json.loads(istek.content))
        return httpx.Response(200, json={"choices": [{"message": {"content": icerik}}]})

    llm = OpenAIUyumluLLM("http://llm.test/v1", "gemma4:e4b")
    llm._istemci = httpx.Client(base_url="http://llm.test/v1", transport=httpx.MockTransport(isle))
    return llm, gelenler


def test_llm_istemcisi_dusunmeyi_kapatir():
    llm, gelenler = _llm_sunucusu("Merhaba")
    assert llm.sohbet([{"role": "user", "content": "x"}]) == "Merhaba"
    assert gelenler[0]["reasoning_effort"] == "none"


def test_bos_llm_cevabi_hazir_ozete_doner(servis):
    llm, _ = _llm_sunucusu("")  # düşünme bütçeyi yiyince içerik boş gelir
    with pytest.raises(ValueError):
        llm.sohbet([{"role": "user", "content": "x"}])
    servis.llm = llm
    cevap = servis.cevapla("5A", "kesir ödevi", Kanal.SMS)
    assert not cevap.llm_kullanildi
    assert cevap.metin.startswith("Matematik odevi")


# --- API ------------------------------------------------------------------

@pytest.fixture
def istemci(servis):
    return TestClient(uygulama_olustur(lambda: servis))


def test_api_odev_yukle_ve_sor(istemci):
    yanit = istemci.post(
        "/odevler",
        data={"sinif_id": "7C", "ders": "Tarih", "baslik": "Osmanlı kuruluşu", "son_tarih": str(BUGUN)},
        files={"dosya": ("odev.txt", "Osman Bey ve kuruluş dönemi hakkında bir paragraf yazınız.".encode())},
    )
    assert yanit.status_code == 201, yanit.text
    odev_id = yanit.json()["odev_id"]
    assert len(odev_id) == 4

    soru = istemci.post("/rag/ask", json={"sinif_id": "7C", "soru": "Osmanlı ödevi ne?", "kanal": "sms"})
    assert soru.status_code == 200
    assert soru.json()["kaynaklar"][0]["odev_id"] == odev_id

    assert [o["odev_id"] for o in istemci.get("/odevler", params={"sinif_id": "7C"}).json()] == [odev_id]
    assert istemci.delete(f"/odevler/{odev_id}", params={"sinif_id": "6B"}).status_code == 404
    assert istemci.delete(f"/odevler/{odev_id}", params={"sinif_id": "7C"}).status_code == 204


def test_api_fotograf_ve_bos_istek_reddedilir(istemci):
    form = {"sinif_id": "5A", "ders": "Fen", "baslik": "x"}
    assert istemci.post("/odevler", data=form, files={"dosya": ("a.jpg", b"\xff")}).status_code == 415
    assert istemci.post("/odevler", data=form).status_code == 422


def test_api_arama_sinif_filtresi(istemci):
    sonuc = istemci.post("/rag/search", json={"sinif_id": "6B", "soru": "kesir", "k": 10}).json()
    assert {s["baslik"] for s in sonuc} == {"Kesirlerde toplama"}
