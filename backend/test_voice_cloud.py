"""Run only against an empty, disposable local voice_test_* database."""

import json
import os
import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import psycopg
import pytest
from cryptography.fernet import Fernet
from fastapi.testclient import TestClient
from psycopg.conninfo import conninfo_to_dict

import channel_assistant
import channels
import team_calls
import test_team_calls as trial
import trial_gemini
import voice_gateway
import voice_store
from test_team_calls import panel as mock_panel  # noqa: F401

pytestmark = pytest.mark.skipif(
    not os.getenv("VOICE_TEST_ADMIN"), reason="local voice_test_* database required"
)


@pytest.fixture
def cloud(mock_panel, tmp_path, monkeypatch):  # noqa: F811
    admin, app = os.environ["VOICE_TEST_ADMIN"], os.environ["VOICE_TEST_APP"]
    for uri in (admin, app):
        info = conninfo_to_dict(uri)
        assert info["host"] == "127.0.0.1" and info["dbname"].startswith("voice_test_")
    monkeypatch.setenv("ESITAI_VOICE_DSN", app)
    monkeypatch.setenv("ESITAI_VOICE_KEY", Fernet.generate_key().decode())
    monkeypatch.setenv("ESITAI_ADULT_DEMO", "1")
    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    monkeypatch.setenv("ESITAI_ALLOW_DIAL", "1")
    monkeypatch.setattr(
        trial_gemini.AdultDemo,
        "uret",
        lambda *_: ("Güneş çekirdeğinde enerji üretir.", 0.1),
    )
    data = {
        "pilots": json.loads((tmp_path / "pilots.json").read_text()),
        "test-ogrencileri.json": [
            {"id": "test", "ad": "Test", "aramaPIN": "4321", "telefonSonDort": "0101"}
        ],
        "arama-ekibi.json": json.loads((tmp_path / "arama-ekibi.json").read_text()),
        "homework": {
            "test": "Ödevin kesirleri karşılaştırmak.\nİpucu\nDilimleri düşün."
        },
    }
    with psycopg.connect(admin) as db:
        db.execute(Path(__file__).with_name("voice_cloud.sql").read_text())
        db.execute("set search_path=esitai_voice")
        db.execute(
            "truncate registry,jobs,blocked,callbacks,conversations,events,trial_turns"
        )
        db.execute(
            "insert into registry(id,sealed) values(1,%s)", (voice_store.seal(data),)
        )
    monkeypatch.setattr(
        trial, "client", TestClient(voice_gateway.create_app(tmp_path / "missing.key"))
    )
    monkeypatch.setattr(team_calls, "PRIVATE", tmp_path / "unavailable")
    monkeypatch.delenv("ACCESS_PILOTS")
    return mock_panel


def test_distributed_call(cloud):
    assert trial.action("list").status_code == 200
    assert trial.action("pin", target=channels.digest("test")).json() == {"pin": "4321"}
    _, url = trial.trial_start(cloud)
    first = trial.proxy(url)
    assert trial.proxy(url).status_code == 403
    pin = trial.proxy(trial.next_url(first), Digits="1")
    res = trial.proxy(trial.next_url(pin), Digits="4321")
    assert "Gemini" in res.text
    for answer, expected in [
        ("Güneş neden sıcak?", "enerji"),
        ("Tekrar et", "enerji"),
        ("Ödevim var mı?", "kesirleri"),
        ("İpucu", "Dilimleri"),
        ("Teste geç", "Yanıtını söyle"),
        ("İpucu", "Gather"),
    ]:
        channel_assistant.engines.cache_clear()
        res = trial.proxy(trial.next_url(res), SpeechResult=answer)
        assert expected in res.text
    with voice_store.transaction() as db:
        assert "Güneş" not in str(db.execute("select * from callbacks").fetchall())
        assert "kesirleri" not in str(
            db.execute("select * from conversations").fetchall()
        )
    with (
        pytest.raises(psycopg.errors.InsufficientPrivilege),
        voice_store.transaction() as db,
    ):
        db.execute("delete from registry")


def test_block_and_duplicate(cloud, monkeypatch):
    params = {"target": channels.digest("test"), "request_id": str(uuid.uuid4())}
    monkeypatch.delenv("ESITAI_ALLOW_DIAL")
    assert trial.action("call", **params).status_code == 503
    monkeypatch.setenv("ESITAI_ALLOW_DIAL", "1")
    with ThreadPoolExecutor(2) as pool:
        results = list(pool.map(lambda _: trial.action("call", **params), range(2)))
    assert all(r.status_code == 200 for r in results)
    assert len(cloud) == 1
    start = trial.proxy(cloud[0]["Url"])
    assert "kapatıldı" in trial.proxy(trial.next_url(start), Digits="9").text
    assert trial.action("list").json()["lines"][0]["disabled"] is True


def test_invalid_pin(cloud):
    trial.test_trial_proxy_wrong_pin(cloud)


def test_distributed_stop(cloud, monkeypatch):
    from xml.etree import ElementTree

    _, url = trial.trial_start(cloud)
    pin = trial.proxy(trial.next_url(trial.proxy(url)), Digits="1")
    res = trial.proxy(trial.next_url(pin), Digits="4321")
    question = trial.proxy(trial.next_url(res), SpeechResult="Güneş neden sıcak?")
    status = (
        ElementTree.fromstring(question.text)
        .find("Start/Transcription")
        .get("statusCallbackUrl")
    )
    event = {
        "TranscriptionEvent": "transcription-content",
        "CallSid": trial.sid,
        "AccountSid": "ACtest",
        "Final": "true",
        "Track": "inbound_track",
        "TranscriptionData": json.dumps({"transcript": "dur"}),
    }
    with ThreadPoolExecutor(2) as pool:
        responses = list(pool.map(lambda _: trial.proxy(status, **event), range(2)))
    assert all(r.status_code == 200 for r in responses)
    assert len(cloud) == 2 and "Twiml" in cloud[1]
    channel_assistant.engines.cache_clear()
    resumed = trial.proxy(trial.next_url(question), SpeechResult="devam et")
    assert "enerji" in resumed.text
