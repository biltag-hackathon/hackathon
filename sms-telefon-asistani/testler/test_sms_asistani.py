"""SMS asistanı testleri: python -m pytest testler -q"""
import hashlib
import hmac
import json
import sys
import time
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from asistan import guvenlik  # noqa: E402
from asistan.model_istemci import ModelHatasi  # noqa: E402
from asistan.on_kontrol import degerlendir  # noqa: E402
from asistan.sms_asistani import SmsAsistani, soru_bankasi_yukle  # noqa: E402

SORULAR = soru_bankasi_yukle()
Q1 = SORULAR["soru-0001"]


class SahteModel:
    acik = True

    def __init__(self, cevap="Yaklaştın! Payda tüm şutları gösterir. Tekrar dener misin?"):
        self.cevap, self.son_istem = cevap, None

    def uret(self, msgs):
        self.son_istem = msgs
        return (self.cevap(msgs) if callable(self.cevap) else self.cevap), 0.01


class KapaliModel:
    acik = False

    def uret(self, msgs):
        raise ModelHatasi("kapalı")


def yeni(model=None):
    return SmsAsistani(sorular=SORULAR, model=model or SahteModel())


@pytest.mark.parametrize("metin,tur,secim", [
    ("A", "dogru", "A"), ("a", "dogru", "A"), ("3/12", "dogru", "A"), ("on ikide üç", "dogru", "A"),
    ("12 de 3", "dogru", "A"), ("uc bolu on iki", "dogru", "A"), ("B", "yanlis", "B"), ("12/3", "yanlis", "B"),
    ("üçte on iki", "yanlis", "B"), ("dokuzda üç", "yanlis", "C"), ("1/4", "dogru-sade-degil", None),
    ("anlamadim", "anlamadim", None), ("o zaman diğeri", "belirsiz", None), ("bilmem", "belirsiz", None),
    ("başka örnek ver", "yeni-ornek", None), ("DUR", "komut:dur", None), ("ipucu", "komut:ipucu", None),
])
def test_on_kontrol(metin, tur, secim):
    k = degerlendir(metin, Q1)
    assert k.tur == tur and k.secim == secim


def test_yanlis_turu():
    assert degerlendir("12/3", Q1).yanlis_turu == "pay-payda-karisik"
    assert degerlendir("1/12", SORULAR["soru-0002"]).yanlis_turu == "tek-tarafi-bolme"


def test_suzgec():
    t, s = guvenlik.denetle("Aferin, doğru bildin! 🎉", "yanlis", Q1)
    assert "yanlisa-ovgu" in s and "🎉" not in t
    _, s = guvenlik.denetle("İpucu yok, cevap 3/12.", "yanlis", Q1)
    assert "cevap-sizdi" in s
    _, s = guvenlik.denetle("Cevap on ikide üç olmalı.", "anlamadim", Q1)
    assert "cevap-sizdi" in s
    _, s = guvenlik.denetle("Adın ne? Hangi okuldasın?", "belirsiz", Q1)
    assert "kisisel-bilgi" in s
    t, s = guvenlik.denetle("Payda tüm şutlardır. " * 12, "yanlis", Q1)
    assert len(t) <= 160 and not s


def test_ilk_mesaj_soru_verir():
    a = yeni()
    y = a.isle("+905551112233", "merhaba", "m1")
    assert y.karar == "basla" and len(y.mesajlar) == 2
    assert all(len(m) <= 160 for m in y.mesajlar)


def test_ayni_mesaj_kimligi_iki_kez_puanlanmaz():
    a = yeni()
    a.isle("+905551112233", "basla", "m1")
    soru_id = a.depo.al(next(iter(a.depo._d))).soru_id
    cevap = SORULAR[soru_id]["dogru"]
    y1 = a.isle("+905551112233", cevap, "m2")
    y2 = a.isle("+905551112233", cevap, "m2")
    assert y2.yinelenen and y2.mesajlar == y1.mesajlar
    assert a.depo.al(next(iter(a.depo._d))).cozulen.count(soru_id) == 1


def test_numara_saklanmaz():
    a = yeni()
    a.isle("+905551112233", "basla", "m1")
    dokum = json.dumps([o.__dict__ for o in a.depo._d.values()], default=str)
    assert "5551112233" not in dokum
    # +90 ve 0 ile başlayan yazımlar aynı oturum
    a.isle("05551112233", "A", "m2")
    assert len(a.depo._d) == 1


def _soruya_getir(a, numara, soru_id):
    a.isle(numara, "basla", "b")
    o = a.depo.al(next(iter(a.depo._d)))
    o.soru_id, o.deneme = soru_id, 0
    return o


def test_yanlisa_ovgu_yedekle_degisir():
    a = yeni(SahteModel("Aferin sana! Çok doğru bildin."))
    _soruya_getir(a, "+905550000000", "soru-0001")
    y = a.isle("+905550000000", "üçte on iki", "x1")
    assert y.karar == "yanlis" and "yanlisa-ovgu" in y.yedek_nedeni
    assert not guvenlik.OVGU_BASTA.search(y.mesajlar[0]) and "3/12" not in y.mesajlar[0]


def test_modele_karar_notu_gider():
    m = SahteModel()
    a = yeni(m)
    _soruya_getir(a, "+905550000001", "soru-0001")
    a.isle("+905550000001", "B", "x1")
    assert "YANLIŞ" in m.son_istem[0]["content"] and "pay-payda-karisik" in m.son_istem[0]["content"]


def test_dogru_cevapta_sonraki_soru_gelir():
    a = yeni(SahteModel("Harika! 3 gol pay, 12 şut payda."))
    o = _soruya_getir(a, "+905550000002", "soru-0001")
    y = a.isle("+905550000002", "A", "x1")
    assert y.karar == "dogru" and len(y.mesajlar) == 2 and "soru-0001" in o.cozulen
    assert a.depo.al(o.anahtar).soru_id != "soru-0001"


def test_ucuncu_yanlista_cozum_aciklanir():
    a = yeni()
    _soruya_getir(a, "+905550000003", "soru-0001")
    a.isle("+905550000003", "B", "1")
    a.isle("+905550000003", "C", "2")
    y = a.isle("+905550000003", "B", "3")
    assert y.karar == "cozum" and "3/12" in y.mesajlar[0] and len(y.mesajlar) == 2


def test_model_kapaliyken_yedek_cevap():
    a = yeni(KapaliModel())
    _soruya_getir(a, "+905550000004", "soru-0001")
    y = a.isle("+905550000004", "B", "1")
    assert y.yedek_nedeni == ["model-yok"] and "Ipucu" in y.mesajlar[0]
    y = a.isle("+905550000004", "o", "2")
    assert "A, B ya da C" in y.mesajlar[0]


def test_dur_ve_yeniden_basla():
    a = yeni()
    _soruya_getir(a, "+905550000005", "soru-0001")
    assert a.isle("+905550000005", "DUR", "1").karar == "komut:dur"
    assert a.isle("+905550000005", "selam", "2").karar == "basla"


def test_tum_cikislar_sms_kurallarina_uyar():
    cevaplar = iter(["Doğru! 🎉🎉 **Harika**", "x" * 400, "Cevap 3/12 olacak", "Tekrar dene, payda nedir?"] * 10)
    a = yeni(SahteModel(lambda m: next(cevaplar)))
    numara = "+905550000006"
    a.isle(numara, "basla", "0")
    for i, m in enumerate(["B", "anlamadim", "A", "o", "12/3", "ipucu", "yeni soru", "3/8", "C"]):
        for sms in a.isle(numara, m, str(i + 1)).mesajlar:
            assert len(sms) <= 160 and not guvenlik.EMOJI.search(sms) and "**" not in sms


def test_webhook_imza_ve_yineleme(monkeypatch):
    from fastapi.testclient import TestClient
    monkeypatch.setenv("SMSGATE_IMZA_ANAHTARI", "gizli")
    from asistan import servis
    servis.asistan = yeni(KapaliModel())
    gonderilen = []
    monkeypatch.setattr(servis, "sms_gonder", lambda n, m: gonderilen.append(m))
    c = TestClient(servis.app)
    olay = {"event": "sms:received", "id": "e1", "payload": {"messageId": "abc", "message": "basla",
                                                               "sender": "+905550000007"}}
    govde = json.dumps(olay).encode()
    z = str(int(time.time()))
    imza = hmac.new(b"gizli", govde + z.encode(), hashlib.sha256).hexdigest()
    assert c.post("/webhooks/sms", content=govde, headers={"X-Signature": "00", "X-Timestamp": z}).status_code == 401
    h = {"X-Signature": imza, "X-Timestamp": z, "Content-Type": "application/json"}
    assert c.post("/webhooks/sms", content=govde, headers=h).status_code == 200
    assert c.post("/webhooks/sms", content=govde, headers=h).status_code == 200
    assert len(gonderilen) == 1  # aynı messageId ikinci kez SMS göndermez
    r = c.post("/asistan/sms", json={"gonderen": "+905550000008", "metin": "merhaba", "mesaj_id": "q"})
    assert r.status_code == 200 and r.json()["karar"] == "basla"


def test_sms_gsm7_tek_parca():
    t = guvenlik.sms_metni("Yaklaştın! Payda tüm şutları, pay gol olanları gösterir. Üstte ne var? Ğ İ ı ç “x”")
    assert guvenlik.gsm7_mi(t) and guvenlik.sms_parca_sayisi(t) == 1
    assert "ü" in t and "ö" in t and "ş" not in t and "ı" not in t
    assert guvenlik.sms_parca_sayisi("Yaklaştın " * 10) > 1  # Türkçe harf UCS-2: 70 karakter sınırı


def test_asistan_ciktisi_hep_tek_sms():
    a = yeni(SahteModel("Çok yaklaştın, şu an payda ile payı karıştırdın. Ğüzel deneme, tekrar dener misin? " * 3))
    a.isle("+905550000010", "basla", "0")
    for i, m in enumerate(["B", "anlamadim", "A", "o"]):
        for sms in a.isle("+905550000010", m, str(i + 1)).mesajlar:
            assert guvenlik.gsm7_mi(sms) and guvenlik.sms_parca_sayisi(sms) == 1


def test_bos_model_cevabi_yedege_duser(monkeypatch):
    import json as _j
    from asistan import model_istemci as mi

    gonderilen = {}

    def sahte_ac(istek, timeout):
        gonderilen.update(_j.loads(istek.data))
        import io
        return io.BytesIO(_j.dumps({"choices": [{"message": {"content": ""}}]}).encode())
    monkeypatch.setattr(mi.urllib.request, "urlopen", sahte_ac)
    m = mi.OpenAIIstemci(url="http://x/v1")
    with pytest.raises(ModelHatasi):
        m.uret([{"role": "user", "content": "a"}])
    assert gonderilen["reasoning_effort"] == "none"
