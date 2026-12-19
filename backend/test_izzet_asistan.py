"""Bridge to İzzet's SMS assistant: plain SMS gets plain answers; app SMS and fallback stay unchanged."""
import httpx

import channels
import izzet_asistan
from test_channels import send, setup, sync  # noqa: F401  (setup is the shared autouse fixture)


class Reply:
    def __init__(self, data):
        self.data = data

    def raise_for_status(self):
        pass

    def json(self):
        return self.data


def deliveries(monkeypatch):
    sent = []
    monkeypatch.setattr(channels.httpx, "post", lambda url, **kw: (sent.append(kw["json"]), Reply({"id": "x"}))[1])
    while channels.run_one():
        pass
    return [s["textMessage"]["text"] for s in sent]


def test_plain_sms_goes_to_assistant_as_plain_text(monkeypatch):
    monkeypatch.setenv("ESITAI_SMS_ASISTANI_URL", "http://asistan.invalid")
    asked = []

    def assistant(url, json, headers, timeout):
        asked.append((url, json))
        return Reply({"mesajlar": ["Merhaba, ben EsitAI.", "12 sutun 3'ü gol oldu... A) 3/12 B) 12/3"], "karar": "basla"})

    monkeypatch.setattr(izzet_asistan.httpx, "post", assistant)
    assert send("merhaba", "10").json()["accepted"]
    assert send("merhaba", "10").json()["duplicate"]
    assert asked == [("http://asistan.invalid/asistan/sms",
                      {"gonderen": "ada", "metin": "merhaba", "mesaj_id": asked[0][1]["mesaj_id"]})]
    assert "+90" not in str(asked)  # the phone number never leaves the backend
    texts = deliveries(monkeypatch)
    assert texts == ["Merhaba, ben EsitAI.", "12 sutun 3'ü gol oldu... A) 3/12 B) 12/3"]
    assert [e.get("assistant") for e in sync()["events"]] == ["izzet"]


def test_app_sms_keeps_cards_and_unreachable_assistant_falls_back(monkeypatch):
    monkeypatch.setenv("ESITAI_SMS_ASISTANI_URL", "http://asistan.invalid")

    def down(*a, **kw):
        raise httpx.ConnectError("down")

    monkeypatch.setattr(izzet_asistan.httpx, "post", down)
    assert send("EAI abcdef1234 parts SORU", "20").json()["accepted"]
    assert send("SORU", "21").json()["accepted"]
    texts = deliveries(monkeypatch)
    assert len(texts) == 2 and all(t.startswith("EAI1 ") for t in texts)
