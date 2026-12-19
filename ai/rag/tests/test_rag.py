import json
from datetime import date, timedelta
from pathlib import Path

import httpx
import pytest
from fastapi.testclient import TestClient

from esitai_rag.api import uygulama_olustur
from esitai_rag.depo import Depo
from esitai_rag.embedding import KokHashEmbedder
from esitai_rag.llm import OpenAIUyumluLLM
from esitai_rag.metin import ascii_yap, kisalt, kokler, parcala, sade_metin
from esitai_rag.servis import SMS_OZET_SINIRI, RagServisi
from esitai_rag.veri import bilgi_tabanini_yukle, veri_klasorunu_oku

BUGUN = date.today()
KESIR_ODEVI = (
    "S1) 12 şutun 3'ü gol oldu. Gol olan şutları kesirle yazınız.\n\n"
    "S2) 3/12 kesrini sadeleştiriniz.\n\n"
    "S3) Pastanın 2/8'i yendi. Kalan kısmı kesirle gösteriniz."
)
FOTOSENTEZ_ODEVI = "Fotosentez için gerekli üç şeyi yazınız. Bitkiler besinlerini nasıl üretir?"


# --- Musa'nın biçiminde küçük bir veri klasörü --------------------------------

def _jsonl(yol: Path, kayitlar: list[dict]) -> None:
    yol.parent.mkdir(parents=True, exist_ok=True)
    yol.write_text("\n".join(json.dumps(k, ensure_ascii=False) for k in kayitlar) + "\n", encoding="utf-8")


@pytest.fixture
def veri_klasoru(tmp_path: Path) -> Path:
    (tmp_path / "7.1-7.2-kesirler-bilgi-haritasi.json").write_text(json.dumps({
        "dugumler": [
            {"id": "MAT.3.1.11", "sinif": 3, "baslik": "Bir kesrin payı ile paydası arasındaki ilişkiyi çözümleyebilme",
             "tanilama_sorusu": "3/8 kesrinde bütün kaç eş parçaya bölünmüştür?", "cevap": "8"},
            {"id": "MAT.5.1.4", "sinif": 5, "baslik": "Kesirleri sadeleştirme ve genişletme ile denk kesirler oluşturabilme",
             "tanilama_sorusu": "6/8 kesrini sadeleştirin.", "cevap": "3/4"},
            {"id": "MAT.6.1.5", "sinif": 6, "baslik": "Ondalık gösterimleri karşılaştırabilme",
             "tanilama_sorusu": "0,45 mi 0,5 mi büyük?", "cevap": "0,5"},
        ],
        "kenarlar": [{"on_kosul": "MAT.3.1.11", "konu": "MAT.5.1.4", "tur": "program"}],
    }, ensure_ascii=False), encoding="utf-8")
    (tmp_path / "1.9").mkdir()
    (tmp_path / "1.9" / "yanilgilar.json").write_text(json.dumps({
        "Y06": "Genişletme veya sadeleştirmeyi yalnızca paya ya da yalnızca paydaya uygular.",
        "Y03": "Pay ile paydanın yerini karıştırır.",
    }, ensure_ascii=False), encoding="utf-8")
    _jsonl(tmp_path / "1.9" / "kesirler-anlatimlar.jsonl", [
        {"id": "a1", "kazanim": "MAT.5.1.4", "sinif": 5, "bicim": "standart", "kanal": "uygulama", "ilgi_alani": None,
         "metin": "Bir kesri sadeleştirmek için pay ve paydayı aynı sayıya böleriz. 6/8 kesrinde ikisini de 2'ye böleriz."},
        {"id": "a2", "kazanim": "MAT.5.1.4", "sinif": 5, "bicim": "ilgi_futbol", "kanal": "uygulama", "ilgi_alani": "futbol",
         "metin": "Takım 8 maçın 6'sını kazandı: 6/8. Sadeleştirmek için pay ve paydayı 2'ye böleriz, 3/4 olur."},
        {"id": "a3", "kazanim": "MAT.5.1.4", "sinif": 5, "bicim": "sms", "kanal": "sms", "ilgi_alani": None,
         "metin": "Sadelestirme: pay ve paydayi ayni sayiya bol."},
    ])
    _jsonl(tmp_path / "1.9" / "kesirler-sorular.jsonl", [
        {"id": "s1", "kazanim": "MAT.5.1.4", "sinif": 5, "soru": "6/8 kesrini sadeleştiriniz.",
         "secenekler": ["A) 3/4", "B) 6/4", "C) 3/8"], "dogru_secenek": "A", "cozum": "Pay ve payda 2'ye bölünür: 3/4.",
         "yanlis_secenekler": [{"secenek": "B", "yanilgi_kodu": "Y06", "yanilgi": "Genişletme veya sadeleştirmeyi yalnızca paya ya da yalnızca paydaya uygular."},
                               {"secenek": "C", "yanilgi_kodu": "Y06", "yanilgi": "Genişletme veya sadeleştirmeyi yalnızca paya ya da yalnızca paydaya uygular."}],
         "ipucu": "Pay ve paydayı aynı sayıya böl.", "zorluk": 1, "gorsel_gerekli": False, "kaynak": "EşitAI şablon üretimi"},
        {"id": "s2", "kazanim": "MAT.5.1.4", "sinif": 5, "soru": "Şekildeki boyalı kısmı sadeleştiriniz.",
         "secenekler": ["A) 1/2", "B) 2/4"], "dogru_secenek": "A", "cozum": "-", "yanlis_secenekler": [],
         "gorsel_gerekli": True, "kaynak": "Matematik.ai MEB Maarif kümesi"},
        {"id": "s3", "kazanim": "MAT.6.1.5", "sinif": 6, "soru": "0,45 ile 0,5 sayılarından hangisi büyüktür?",
         "secenekler": ["A) 0,45", "B) 0,5"], "dogru_secenek": "B", "cozum": "0,50 > 0,45",
         "yanlis_secenekler": [], "gorsel_gerekli": False, "kaynak": "EşitAI şablon üretimi"},
    ])
    _jsonl(tmp_path / "v1" / "soru_bankasi.jsonl", [
        {"id": "soru-0001", "sinif": 3, "kazanim": "MAT.3.1.11", "soru": "12 şutun 3'ü gol oldu. Kaçta kaçı gol?",
         "secenekler": {"A": "3/9", "B": "3/12", "C": "12/3"}, "dogru": "B", "cozum": "Pay 3, payda 12.",
         "ipuclari": ["Tüm şutlar nereye yazılır?"], "yanlislar": {"C": "Y03"}},
    ])
    return tmp_path


@pytest.fixture
def servis(veri_klasoru):
    veri = veri_klasorunu_oku(veri_klasoru)
    s = RagServisi(Depo(), KokHashEmbedder(), harita=veri.harita)
    bilgi_tabanini_yukle(s.depo, s.embedder, veri)
    s.odev_ekle(sinif_id="5A", ders="Matematik", baslik="Kesirler", metin=KESIR_ODEVI,
                son_tarih=BUGUN + timedelta(days=3))
    s.odev_ekle(sinif_id="5A", ders="Fen", baslik="Fotosentez", metin=FOTOSENTEZ_ODEVI,
                son_tarih=BUGUN + timedelta(days=5))
    s.odev_ekle(sinif_id="6B", ders="Matematik", baslik="Kesirlerde toplama", metin="Gizli 6B ödevi: 1/2 + 1/3",
                son_tarih=BUGUN + timedelta(days=3))
    return s


class SahteLLM:
    def __init__(self, cevap: str = "Önce paydaki ve paydadaki ortak böleni bul.") -> None:
        self.cevap = cevap
        self.istekler: list[list[dict]] = []

    def sohbet(self, mesajlar, azami_token=400):
        self.istekler.append(mesajlar)
        if "SMS:" in mesajlar[-1]["content"] and "SESLI:" in mesajlar[-1]["content"]:
            return "**SMS:** Matematik: kesirler, 3 soru, son gün yarın.\nSESLI: Matematikten kesirler ödevin var."
        return self.cevap


class BozukLLM:
    def sohbet(self, mesajlar, azami_token=400):
        raise ConnectionError("Colab koptu")


# --- metin yardımcıları ---------------------------------------------------

def test_turkce_kucuk_harf_ve_kokler():
    assert kokler("KESİRLER ile Işık") == ["kesir", "ışık"]


def test_ascii_yap():
    assert ascii_yap("Ödevin şu: çğış") == "Odevin su: cgis"


def test_kisalt_cumle_sinirindan_keser():
    metin = "Birinci cümle burada bitiyor. İkinci cümle çok daha uzun ve sınırı aşıyor."
    assert kisalt(metin, 40) == "Birinci cümle burada bitiyor."


def test_parcala_paragraflari_korur_ve_uzunu_boler():
    assert parcala("a" * 50 + "\n\n" + "b" * 50, hedef=80) == ["a" * 50, "b" * 50]
    assert all(len(p) <= 80 for p in parcala("x" * 300, hedef=80))


def test_sade_metin_markdown_ve_latex_temizler():
    assert sade_metin("**Cevap:** $\\frac{3}{12}$ olur.\n- ipucu") == "Cevap: 3/12 olur. ipucu"


# --- veri yükleme ------------------------------------------------------------

def test_veri_klasoru_okunur_sms_anlatimi_ve_gorselli_soru_atlanir(veri_klasoru):
    veri = veri_klasorunu_oku(veri_klasoru)
    idler = {b.belge_id for b in veri.belgeler}
    assert "anlatim:a1" in idler and "anlatim:a3" not in idler
    assert "soru:s1" in idler and "soru:s2" not in idler
    assert {"kazanim:MAT.5.1.4", "yanilgi:Y06", "soru:soru-0001"} <= idler
    assert veri.harita.on_kosullar("MAT.5.1.4") == ["MAT.3.1.11"]


def test_iki_soru_bicimi_ayni_alanlara_cevrilir(veri_klasoru):
    sorular = {b.belge_id: b for b in veri_klasorunu_oku(veri_klasoru).belgeler if b.tur == "soru"}
    eski, yeni = sorular["soru:s1"].meta, sorular["soru:soru-0001"].meta
    assert eski["secenekler"] == {"A": "3/4", "B": "6/4", "C": "3/8"} and eski["dogru"] == "A"
    assert yeni["dogru"] == "B" and yeni["yanlislar"] == [
        {"secenek": "C", "kod": "Y03", "aciklama": "Pay ile paydanın yerini karıştırır."}]


def test_yeniden_yukleme_degismeyeni_atlar(veri_klasoru):
    veri = veri_klasorunu_oku(veri_klasoru)
    depo = Depo()
    assert bilgi_tabanini_yukle(depo, KokHashEmbedder(), veri) == len(veri.belgeler)
    assert bilgi_tabanini_yukle(depo, KokHashEmbedder(), veri) == 0


# --- bağlam paketi -------------------------------------------------------------

def test_baglam_kazanim_on_kosul_anlatim_ornek_ve_yanilgi_getirir(servis):
    b = servis.baglam("6/8 kesrini nasıl sadeleştiririm", ogrenci_sinifi=5)
    assert b.kazanimlar[0].kod == "MAT.5.1.4"
    assert b.kazanimlar[0].on_kosullar[0][0] == "MAT.3.1.11"
    assert b.anlatimlar[0].belge_id == "anlatim:a1"
    assert b.ornek_sorular[0].belge_id == "soru:s1"
    assert [y.belge_id for y in b.yanilgilar] == ["yanilgi:Y06"]
    assert "Yanlış seçeneklerin nedeni" in b.metin()


def test_soru_yanilgiyi_dile_getirirse_yanilgi_dogrudan_gelir(servis):
    b = servis.baglam("pay ile paydanın yerini karıştırıyorum", ogrenci_sinifi=5)
    assert b.yanilgilar[0].belge_id == "yanilgi:Y03"


def test_baglam_ilgi_alanina_uygun_anlatimi_secer(servis):
    b = servis.baglam("kesri sadeleştirme", ogrenci_sinifi=5, ilgi_alani="futbol")
    assert b.anlatimlar[0].belge_id == "anlatim:a2"


def test_baglam_ust_sinif_icerigini_getirmez(servis):
    b = servis.baglam("0,45 ile 0,5 hangisi büyük", ogrenci_sinifi=5)
    assert all((x.sinif or 0) <= 5 for x in b.ornek_sorular + b.anlatimlar)
    assert all((k.sinif or 0) <= 5 for k in b.kazanimlar)


def test_baglam_sadece_kendi_sinifinin_odevini_ekler(servis):
    b = servis.baglam("kesirler ödevim", ogrenci_sinifi=5, sinif_id="5A")
    assert b.odevler and all(s.parca.odev.sinif_id == "5A" for s in b.odevler)
    assert "Gizli 6B" not in b.metin()


# --- ödev arama ----------------------------------------------------------------

def test_arama_dogru_odevi_bulur(servis):
    assert servis.ara("5A", "kesirler ödevim ne?")[0].parca.odev.baslik == "Kesirler"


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


# --- özetler ve cevap ------------------------------------------------------------

def test_llmsiz_ozet_sablonu_turkce_kalir():
    s = RagServisi(Depo(), KokHashEmbedder())
    odev = s.odev_ekle(sinif_id="5A", ders="Türkçe", baslik="Okuma günlüğü", metin="5 cümle yaz")
    assert odev.sms_ozet.startswith("Türkçe ödevi: Okuma günlüğü")  # GSM-7 çevirisi İzzet'te
    assert len(odev.sms_ozet) <= SMS_OZET_SINIRI


def test_llm_varsa_ozetler_llmden_gelir():
    s = RagServisi(Depo(), KokHashEmbedder(), SahteLLM())
    odev = s.odev_ekle(sinif_id="5A", ders="Matematik", baslik="Kesirler", metin=KESIR_ODEVI)
    assert odev.sms_ozet == "Matematik: kesirler, 3 soru, son gün yarın."
    assert odev.sesli_ozet == "Matematikten kesirler ödevin var."


def test_cevap_istemine_baglam_profil_ve_odev_kurali_girer(servis):
    llm = SahteLLM()
    servis.llm = llm
    cevap = servis.cevapla("3/12 nasıl sadeleşir", ogrenci_sinifi=5, ilgi_alani="futbol", sinif_id="5A")
    sistem, kullanici = llm.istekler[-1][0]["content"], llm.istekler[-1][1]["content"]
    assert cevap.llm_kullanildi
    assert "yardım kuralına kesinlikle uy" in sistem
    assert "5. sınıf, ilgi alanı: futbol" in kullanici
    assert "## Konu anlatımı" in kullanici and "## Öğretmenin ödevleri" in kullanici
    assert "Gizli 6B" not in kullanici


def test_llm_kopunca_kaynaktan_cevap_doner(servis):
    servis.llm = BozukLLM()
    cevap = servis.cevapla("6/8 kesrini sadeleştir", ogrenci_sinifi=5)
    assert not cevap.llm_kullanildi
    assert "pay ve paydayı aynı sayıya böleriz" in cevap.metin


def test_kaynak_yoksa_kibar_cevap():
    assert "bulamadım" in RagServisi(Depo(), KokHashEmbedder()).cevapla("ödevim ne", sinif_id="9Z").metin


def _llm_sunucusu(icerik):
    gelenler = []

    def isle(istek: httpx.Request) -> httpx.Response:
        gelenler.append(json.loads(istek.content))
        return httpx.Response(200, json={"choices": [{"message": {"content": icerik}}]})

    llm = OpenAIUyumluLLM("http://llm.test/v1", "gemma4:26b")
    llm._istemci = httpx.Client(base_url="http://llm.test/v1", transport=httpx.MockTransport(isle))
    return llm, gelenler


def test_llm_istemcisi_dusunmeyi_kapatir_ve_bos_cevabi_reddeder():
    llm, gelenler = _llm_sunucusu("Merhaba")
    assert llm.sohbet([{"role": "user", "content": "x"}]) == "Merhaba"
    assert gelenler[0]["reasoning_effort"] == "none"
    bos, _ = _llm_sunucusu("")
    with pytest.raises(ValueError):
        bos.sohbet([{"role": "user", "content": "x"}])


# --- API ------------------------------------------------------------------

@pytest.fixture
def istemci(servis):
    return TestClient(uygulama_olustur(lambda: servis))


def test_api_odev_yukle_listele_sil(istemci):
    yanit = istemci.post(
        "/odevler",
        data={"sinif_id": "7C", "ders": "Tarih", "baslik": "Osmanlı kuruluşu", "son_tarih": str(BUGUN)},
        files={"dosya": ("odev.txt", "Osman Bey ve kuruluş dönemi hakkında bir paragraf yazınız.".encode())},
    )
    assert yanit.status_code == 201, yanit.text
    odev_id = yanit.json()["odev_id"]
    assert [o["odev_id"] for o in istemci.get("/odevler", params={"sinif_id": "7C"}).json()] == [odev_id]
    assert istemci.delete(f"/odevler/{odev_id}", params={"sinif_id": "6B"}).status_code == 404
    assert istemci.delete(f"/odevler/{odev_id}", params={"sinif_id": "7C"}).status_code == 204


def test_api_fotograf_ve_bos_istek_reddedilir(istemci):
    form = {"sinif_id": "5A", "ders": "Fen", "baslik": "x"}
    assert istemci.post("/odevler", data=form, files={"dosya": ("a.jpg", b"\xff")}).status_code == 415
    assert istemci.post("/odevler", data=form).status_code == 422


def test_api_baglam_ve_soru(istemci):
    istek = {"soru": "6/8 kesrini sadeleştir", "ogrenci_sinifi": 5, "sinif_id": "5A"}
    baglam = istemci.post("/rag/baglam", json=istek).json()
    assert baglam["kazanimlar"][0]["kod"] == "MAT.5.1.4"
    assert baglam["ornek_sorular"][0]["meta"]["dogru"] == "A"
    cevap = istemci.post("/rag/ask", json=istek).json()
    assert cevap["llm_kullanildi"] is False and cevap["cevap"]


def test_api_arama_sinif_filtresi(istemci):
    sonuc = istemci.post("/rag/search", json={"sinif_id": "6B", "soru": "kesir", "k": 10}).json()
    assert {s["baslik"] for s in sonuc} == {"Kesirlerde toplama"}


# --- öğretmenin konu ve soru yüklemesi -------------------------------------

KESIR_SORULARI = [
    {"soru": "3/12 kesrini sadeleştiriniz.", "cevap": "1/4", "cozum": "Pay ve paydayı 3'e böl.",
     "ipucu": "Pay ve paydayı bölen ortak bir sayı bul.", "yardim": "ipucu"},
    {"soru": "2/5 ile 3/5 kesirlerini toplayınız.", "cevap": "1", "cozum": "Paydalar eşit, payları topla: 5/5 = 1.",
     "yardim": "cevap"},
    {"soru": "Pizza dilimi problemini çözünüz: 8 dilimin 6'sı yendi, kalan kesir nedir?", "cevap": "2/8",
     "cozum": "8 - 6 = 2 dilim kaldı.", "yardim": "yok"},
]


@pytest.fixture
def ogretmenli_servis(servis):
    servis.kaynak_ekle(sinif_id="5A", ders="Matematik", baslik="Bölme ile sadeleştirme", tur="konu",
                       metin="Sınıfta öğrendiğimiz yöntem: kesri sadeleştirirken payı ve paydayı "
                             "aynı sayıya bölüyoruz, buna merdiven yöntemi diyoruz.")
    servis.odev_ekle(sinif_id="5A", ders="Matematik", baslik="Kesir ödevi 2", metin="", sorular=KESIR_SORULARI,
                     son_tarih=BUGUN + timedelta(days=2))
    return servis


def test_soru_numarasi_okunur():
    from esitai_rag.arama import soru_numarasi

    assert soru_numarasi("2. soruyu anlamadım") == 2
    assert soru_numarasi("kesir ödevinin 3.sorusu") == 3
    assert soru_numarasi("İkinci soruda takıldım") == 2
    assert soru_numarasi("kesir nedir") is None


def test_ogretmen_sorusu_numarayla_eslesir_ve_ipucu_kurali_uygulanir(ogretmenli_servis):
    b = ogretmenli_servis.baglam("kesir ödevinin 1. sorusunu yapamadım", ogrenci_sinifi=5, sinif_id="5A")
    s = b.ogretmen_sorulari[0]
    assert (s.sira, s.yardim) == (1, "ipucu")
    metin = b.metin()
    assert "yalnızca ipucu" in metin and "Kontrol cevabı (ASLA söyleme): 1/4" in metin
    assert b.gizli_cevaplar[0] == "1/4"


def test_soru_eslesmese_de_odevin_gizli_cevaplari_korunur(ogretmenli_servis):
    b = ogretmenli_servis.baglam("3/12 kesrini sadeleştiriniz", sinif_id="5A")
    assert b.ogretmen_sorulari == [] or b.ogretmen_sorulari[0].sira == 1
    assert {"1/4", "2/8"} <= set(b.gizli_cevaplar) and "1" not in b.gizli_cevaplar


def test_yardim_yok_ise_cevap_ve_cozum_modele_hic_gitmez(ogretmenli_servis):
    b = ogretmenli_servis.baglam("3. soru pizza dilimi", sinif_id="5A")
    assert b.ogretmen_sorulari[0].yardim == "yok"
    metin = b.metin().split("## Öğretmenin sorusu")[1].split("\n## ")[0]
    assert "8 - 6" not in metin and "2/8" not in metin
    assert "kendi başına çözmesini" in metin


def test_yardim_cevap_ise_cevap_ve_cozum_verilir(ogretmenli_servis):
    b = ogretmenli_servis.baglam("2. soru", sinif_id="5A")
    assert "Cevap: 1" in b.metin() and "payları topla" in b.metin()
    assert "1" not in b.gizli_cevaplar


def test_ogretmen_konusu_once_gelir(ogretmenli_servis):
    b = ogretmenli_servis.baglam("kesri nasıl sadeleştiririm merdiven yöntemi", ogrenci_sinifi=5, sinif_id="5A")
    assert b.ogretmen_konulari[0].parca.odev.baslik == "Bölme ile sadeleştirme"
    assert b.metin().startswith("## Öğretmenin konu anlatımı")


def test_cevaplar_arama_parcalarina_girmez(ogretmenli_servis):
    parcalar, _ = ogretmenli_servis.depo.parcalar("5A")
    metin = " ".join(p.metin for p in parcalar if p.odev.baslik == "Kesir ödevi 2")
    assert "3/12 kesrini sadeleştiriniz" in metin and "1/4" not in metin and "8 - 6" not in metin


def test_model_gizli_cevabi_yazarsa_cevap_atilir(ogretmenli_servis):
    ogretmenli_servis.llm = SahteLLM("Cevap 1 / 4 olur.")
    cevap = ogretmenli_servis.cevapla("1. soruyu çözer misin", sinif_id="5A")
    assert not cevap.llm_kullanildi and "1/4" not in cevap.metin
    assert "Pay ve paydayı bölen ortak bir sayı bul" in cevap.metin


def test_ogrenci_dogru_cevabi_kendisi_yazarsa_onaylanabilir(ogretmenli_servis):
    ogretmenli_servis.llm = SahteLLM("Evet, 1/4 doğru!")
    cevap = ogretmenli_servis.cevapla("1. sorunun cevabı 1/4 mü", sinif_id="5A")
    assert cevap.llm_kullanildi and cevap.metin == "Evet, 1/4 doğru!"


def test_baska_sinif_ogretmen_sorusunu_goremez(ogretmenli_servis):
    assert ogretmenli_servis.baglam("1. soru", sinif_id="6B").ogretmen_sorulari == []


def test_gecersiz_yardim_duzeyi_reddedilir(servis):
    with pytest.raises(ValueError):
        servis.odev_ekle(sinif_id="5A", ders="M", baslik="x", metin="", sorular=[{"soru": "a", "yardim": "belki"}])


def test_api_soru_yukleme_ve_cevap_gizliligi(istemci):
    yanit = istemci.post("/odevler", data={
        "sinif_id": "5A", "ders": "Matematik", "baslik": "Kesir ödevi 3", "yardim": "ipucu",
        "sorular": json.dumps(KESIR_SORULARI, ensure_ascii=False),
    })
    assert yanit.status_code == 201, yanit.text
    odev = yanit.json()
    assert odev["soru_sayisi"] == 3 and odev["tur"] == "odev" and "3 soru" in odev["sms_ozet"]
    liste = istemci.get("/odevler", params={"sinif_id": "5A"}).text
    assert "1/4" not in liste
    ogretmen = istemci.get(f"/odevler/{odev['odev_id']}/sorular", params={"sinif_id": "5A"}).json()
    assert [s["cevap"] for s in ogretmen] == ["1/4", "1", "2/8"]
    baglam = istemci.post("/rag/baglam", json={"soru": f"{odev['odev_id']} 1. soru", "sinif_id": "5A"}).json()
    eslesen = baglam["ogretmen_sorulari"][0]
    assert eslesen["cevap"] is None and eslesen["ipucu"] and baglam["gizli_cevaplar"][0] == "1/4"
    assert istemci.post("/odevler", data={"sinif_id": "5A", "ders": "M", "baslik": "x",
                                          "sorular": "bozuk"}).status_code == 422
