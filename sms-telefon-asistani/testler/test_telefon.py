"""Telefon asistanı testleri (model, STT ve TTS sahte)."""
import base64
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from asistan import telefon_asistani as ta  # noqa: E402
from asistan.ses_araclari import CERCEVE, mulaw_kodla  # noqa: E402
from asistan.sms_asistani import soru_bankasi_yukle  # noqa: E402
from asistan.stt import Cozum  # noqa: E402
from asistan.tts import SessizTTS, konusma_metni  # noqa: E402
from testler.test_sms_asistani import KapaliModel, SahteModel  # noqa: E402

BANK = soru_bankasi_yukle()


def asistan(model=None):
    return ta.TelefonAsistani(sorular=BANK, model=model or SahteModel("Yaklaştın, payda tüm şutlar. Tekrar dener misin?"))


def test_karsilama_evet_soru_sorar():
    a = asistan()
    assert "müsait" in a.basla("c1").mesajlar[0]
    y = a.isle("c1", "evet müsaitim")
    assert y.karar == "basla" and "şut" in y.mesajlar[1] and not y.kapat


def test_ortak_telefonda_icerik_ve_kisisel_bilgi_yok():
    a = asistan()
    a.basla("c2")
    y = a.isle("c2", "kimsiniz, o evde yok")
    assert y.kapat and y.karar == "ortak-telefon"
    import re
    assert not re.search(r"\b(kesir|şut|öğrenci|adı|isim)", y.mesajlar[0].lower())


def test_sonra_kapatir():
    a = asistan()
    a.basla("c3")
    y = a.isle("c3", "şimdi olmaz yemekteyiz")
    assert y.kapat and y.karar == "sonra"


def test_duyulamayinca_iki_denemede_kapatir():
    a = asistan()
    a.basla("c4")
    assert not a.isle("c4", "", 0.0).kapat
    assert a.isle("c4", "hmm", 0.1).kapat


def test_sesli_kesir_ve_ozet():
    a = asistan(SahteModel("Aferin, doğru bildin. Sıradaki soruya geçelim mi?"))
    a.basla("c5")
    a.isle("c5", "evet")
    y = a.isle("c5", "on ikide üç")
    assert y.karar == "dogru" and len(y.mesajlar) == 2 and "?" not in y.mesajlar[0]
    oz = a.bitir("c5")
    assert oz["dogru"] == 1 and oz["sorular"][0]["soru_id"] == "soru-0001"
    assert "on ikide" not in str(oz)  # ham konuşma metni tutulmaz


def test_yanlisa_ovgu_seste_de_engellenir():
    a = asistan(SahteModel("Aferin sana! Çok doğru bildin."))
    a.basla("c6")
    a.isle("c6", "evet")
    y = a.isle("c6", "üçte on iki")
    assert y.karar == "yanlis" and "yanlisa-ovgu" in y.yedek_nedeni
    assert len(y.mesajlar[0]) <= ta.SES_SINIR


def test_ucuncu_yanlis_cozum_ve_soru_limiti():
    a = asistan(KapaliModel())
    a.basla("c7")
    a.isle("c7", "evet")
    for _ in range(ta.EN_FAZLA_SORU):
        for m in ("12/3", "3/9", "100/1"):
            y = a.isle("c7", m)
            if y.karar == "cozum":
                break
    assert y.kapat and ta.BITIS in y.mesajlar


def test_konusma_metni():
    assert konusma_metni("A) 3/12") == "A şıkkı: on ikide üç"
    assert "dörtte bir" in konusma_metni("1/4 mü?")


class SahteSTT:
    def __init__(self, metinler):
        self.metinler = list(metinler)

    def coz(self, ses, hz):
        return Cozum(self.metinler.pop(0) if self.metinler else "", 0.95, 0.01, len(ses) / hz)


def _konusma_cerceveleri(sn=0.6, sessizlik_sn=1.0):
    rng = np.random.default_rng(0)
    x = np.concatenate([rng.normal(0, 0.2, int(8000 * sn)), np.zeros(int(8000 * sessizlik_sn))]).astype(np.float32)
    b = mulaw_kodla(x)
    return [b[i:i + CERCEVE] for i in range(0, len(b), CERCEVE)]


def _konusmayi_al(ws):
    """Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür."""
    medya = 0
    while True:
        m = ws.receive_json()
        if m["event"] == "media":
            medya += 1
        elif m["event"] == "mark":
            return m["mark"]["name"], medya


def test_twilio_medya_akisi():
    from fastapi.testclient import TestClient
    from asistan import servis, telefon_servis
    B = telefon_servis.Bilesenler
    B.asistan = asistan(SahteModel("Aferin, doğru."))
    B.stt, B.tts = SahteSTT(["evet", "A", "yeter kapat"]), SessizTTS()
    c = TestClient(servis.app)
    with c.websocket_connect("/telefon/medya") as ws:
        ws.send_json({"event": "connected"})
        ws.send_json({"event": "start", "streamSid": "MZ1", "start": {"streamSid": "MZ1", "callSid": "CA1", "customParameters": {}}})
        isaret, medya = _konusmayi_al(ws)
        assert medya > 0
        ws.send_json({"event": "mark", "streamSid": "MZ1", "mark": {"name": isaret}})
        for _ in range(3):  # evet -> soru, A -> tebrik + soru, kapat -> veda
            for p in _konusma_cerceveleri():
                ws.send_json({"event": "media", "streamSid": "MZ1", "media": {"payload": base64.b64encode(p).decode()}})
            isaret, medya = _konusmayi_al(ws)
            assert medya > 0
            ws.send_json({"event": "mark", "streamSid": "MZ1", "mark": {"name": isaret}})
        # veda sonrası sunucu kapatır
        try:
            ws.receive_json()
            kapandi = False
        except Exception:  # noqa: BLE001
            kapandi = True
        assert kapandi
    B.asistan = B.stt = B.tts = None


def test_twiml():
    from fastapi.testclient import TestClient
    from asistan import servis
    r = TestClient(servis.app).post("/telefon/twiml?ogrenci_ref=r1", data={"CallSid": "CA1"})
    assert r.status_code == 200 and "<Stream url=" in r.text and "/telefon/medya" in r.text and 'value="r1"' in r.text
