"""Temel'in RAG'ına (ödevler, /rag/baglam) ve öğrenci eşlemesine bağlantı testleri (sahte RAG)."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from asistan import guvenlik  # noqa: E402
from asistan.baglam import BaglamSaglayici, DosyaEslemesi, RagIstemci, rag_sorusunu_cevir  # noqa: E402
from asistan.sms_asistani import SmsAsistani, soru_bankasi_yukle  # noqa: E402
from asistan.telefon_asistani import TelefonAsistani  # noqa: E402
from asistan.yanilgi import aciklama, y_kodu  # noqa: E402
from testler.test_sms_asistani import KapaliModel, SahteModel  # noqa: E402

BANK = soru_bankasi_yukle()

# Temel'in /rag/baglam yanıtındaki örnek soru (Musa 1.9 biçimi)
RAG_SORU = {"id": "esitai-kesir-0042", "tur": "soru", "kazanim": "MAT.5.1.3", "metin": "...", "meta": {
    "sinif": 5, "bicim": "coktan_secmeli", "soru": "10 golün 4'ü kafayla atıldı. Kafa golleri kaçta kaçı?",
    "secenekler": ["A) 4/10", "B) 10/4", "C) 4/6"], "dogru_secenek": "A", "cozum": "Pay 4, payda 10.",
    "ipucu": "Tüm goller paydaya yazılır.", "gorsel_gerekli": False,
    "yanlis_secenekler": [{"secenek": "B", "yanilgi_kodu": "Y03"}, {"secenek": "C", "yanilgi_kodu": "Y04"}]}}


class SahteRag(RagIstemci):
    def __init__(self, odevler=None, baglam=None, hata=False):
        super().__init__(url="http://rag")
        self._odevler, self._baglam, self.hata, self.istekler = odevler or [], baglam, hata, []

    def _istek(self, yol, govde=None):
        self.istekler.append((yol, govde))
        if self.hata:
            raise OSError("bağlantı yok")
        return self._odevler if yol.startswith("/odevler") else self._baglam


ODEV = {"odev_id": "4CWS", "sinif_id": "5A", "ders": "Matematik", "baslik": "Kesirler", "son_tarih": "2026-12-22",
        "ipucu_modu": True, "sms_ozet": "Matematik ödevi: Kesirler, 10 soru. Son gün 22.12.",
        "sesli_ozet": "Matematikten kesirler ödevin var, son gün yirmi iki Aralık."}
OGR = {"sinif_id": "5A", "sinif_duzeyi": 5, "ilgi_alani": "futbol"}


def test_rag_sorusu_cevrilir():
    s = rag_sorusunu_cevir(RAG_SORU)
    assert s["secenekler"] == {"A": "4/10", "B": "10/4", "C": "4/6"} and s["dogru"] == "A"
    assert s["yanlislar"] == {"B": "Y03", "C": "Y04"} and len(s["ipuclari"]) == 2
    gorselli = {**RAG_SORU, "meta": {**RAG_SORU["meta"], "gorsel_gerekli": True}}
    assert rag_sorusunu_cevir(gorselli) is None


def test_uzun_soru_kisa_sms_metniyle_alinir_cok_uzun_atlanir():
    from asistan import guvenlik
    uzun = "Bir yazıcı 3 dakikada 9 sayfa, 8 dakikada 24 sayfa basıyor. Sayfa sayısı süre ile orantılı olduğuna göre yazıcı 1 dakikada kaç sayfa basar?"
    meta = {**RAG_SORU["meta"], "soru": uzun, "secenekler": ["A) 6", "B) 2", "C) 3", "D) 3/9"], "dogru_secenek": "C",
            "soru_sms": "3 dakikada 9, 8 dakikada 24 sayfa. 1 dakikada kac sayfa?", "yanlis_secenekler": []}
    s = rag_sorusunu_cevir({**RAG_SORU, "meta": meta})
    assert s is not None
    sms = guvenlik.soru_metni(s)
    assert sms.startswith("3 dakikada 9") and len(sms) <= 160
    # kısa metni olmayan sınav tipi uzun soru SMS ve telefonda kullanılmaz (uygulamada kalır)
    cok_uzun = {**meta, "soru": uzun + " " + uzun, "soru_sms": None}
    assert rag_sorusunu_cevir({**RAG_SORU, "meta": cok_uzun}) is None


def test_yanilgi_eslemesi():
    assert y_kodu("pay-payda-karisik") == "Y03" and y_kodu("parca-parca") == "Y04" and y_kodu("Y12") == "Y12"
    assert "Y03" in aciklama("pay-payda-karisik") and "Y03" in aciklama("Y03")


def test_sms_odev_komutu_rag_ozetini_gonderir():
    rag = SahteRag(odevler=[ODEV], baglam={"ornek_sorular": []})
    a = SmsAsistani(sorular=BANK, model=KapaliModel(), baglam=BaglamSaglayici(BANK, rag=rag))
    y = a.isle("+905550000020", "ODEV", "1", ogrenci=OGR)
    assert y.karar == "komut:odev" and "Kesirler" in y.mesajlar[0]
    assert guvenlik.gsm7_mi(y.mesajlar[0]) and ("/odevler?sinif_id=5A&sadece_aktif=true", None) in rag.istekler


def test_sms_sinif_yoksa_ve_rag_kapaliysa_durmaz():
    a = SmsAsistani(sorular=BANK, model=KapaliModel(), baglam=BaglamSaglayici(BANK, rag=SahteRag(hata=True)))
    assert "Sinif bilgin" in a.isle("+905550000021", "odev", "1").mesajlar[0]
    y = a.isle("+905550000021", "odev", "2", ogrenci=OGR)
    assert "aktif ödevin" in y.mesajlar[0]
    y = a.isle("+905550000021", "basla", "3", ogrenci=OGR)  # RAG kapalı: yerel bankayla devam
    assert y.karar == "basla" and len(y.mesajlar) == 2


def test_sms_plan_rag_sorusuyla_baslar_ve_yanilgi_kaydedilir():
    rag = SahteRag(baglam={"ornek_sorular": [RAG_SORU]})
    a = SmsAsistani(sorular=BANK, model=KapaliModel(), baglam=BaglamSaglayici(BANK, rag=rag))
    y = a.isle("+905550000022", "merhaba", "1", ogrenci=OGR)
    assert "kafayla" in y.mesajlar[1]
    _, govde = rag.istekler[-1]
    assert govde["ogrenci_sinifi"] == 5 and govde["ilgi_alani"] == "futbol" and govde["sinif_id"] == "5A"
    a.isle("+905550000022", "10/4", "2")
    o = next(iter(a.depo._d.values()))
    assert o.yanilgilar == [{"soru_id": "esitai-kesir-0042", "yanilgi": "Y03"}]
    assert a.isle("+905550000022", "A", "3").karar == "dogru"


def test_sinif_duzeyi_ustu_yerel_soru_gelmez():
    s = BaglamSaglayici(BANK, rag=SahteRag(hata=True))
    from asistan.baglam import OgrenciBilgisi
    plan = s.soru_plani(OgrenciBilgisi(sinif_duzeyi=3))
    assert plan and all(q.get("sinif", 0) <= 3 for q in plan)


def test_dosya_eslemesi(tmp_path):
    p = tmp_path / "esleme.json"
    p.write_text(json.dumps({"ref-1": OGR}), encoding="utf-8")
    assert DosyaEslemesi(str(p)).bul("ref-1").sinif_id == "5A"


def test_telefon_odev_evetten_sonra_okunur_ve_rag_sorusu_sorulur(tmp_path):
    p = tmp_path / "esleme.json"
    p.write_text(json.dumps({"ref-7": OGR}), encoding="utf-8")
    rag = SahteRag(odevler=[ODEV], baglam={"ornek_sorular": [RAG_SORU]})
    t = TelefonAsistani(sorular=BANK, model=SahteModel("Yaklaştın, tekrar dener misin?"),
                        baglam=BaglamSaglayici(BANK, rag=rag, esleme=DosyaEslemesi(str(p))))
    y = t.basla("c1", ogrenci_ref="ref-7")
    assert "ödev" not in " ".join(y.mesajlar).lower()  # karşılamada ödev/ders bilgisi yok
    y = t.isle("c1", "evet")
    assert "kesirler ödevin" in y.mesajlar[1] and "kafayla" in y.mesajlar[2]
    t.isle("c1", "on dörtte")  # belirsiz
    t.isle("c1", "dörtte on")   # 10/4 -> Y03
    oz = t.bitir("c1")
    assert oz["sorular"][0]["yanlis_turleri"] == ["Y03"]


def test_telefonda_ortak_telefona_odev_okunmaz():
    rag = SahteRag(odevler=[ODEV], baglam={"ornek_sorular": []})
    t = TelefonAsistani(sorular=BANK, model=KapaliModel(), baglam=BaglamSaglayici(BANK, rag=rag))
    t.basla("c2", ogrenci=OGR)
    y = t.isle("c2", "o evde yok kimsiniz")
    assert y.kapat and "ödev" not in y.mesajlar[0].lower()
