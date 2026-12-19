from fastapi.testclient import TestClient
import main

client = TestClient(main.app)


def test_legacy_shared_profile_is_disabled():
    assert client.post("/demo/progress", json={"scores": {}}).status_code == 404


def test_samples():
    for name, channel in [("general","app"), ("access","phone"), ("access","sms")]:
        response = client.post(f"/demo/assistants/{name}", json={"topic":"equal","channel": channel})
        assert response.json()["sample"] is True


def test_teaching_provider():
    for topic in ("parts", "equal", "compare"):
        texts = set()
        for level in range(3):
            for action in ("explain", "alternate"):
                res = client.post("/v1/assistants/general", json={
                    "topic": topic, "level": level, "action": action
                })
                assert res.status_code == 200
                assert res.json()["source"] == "sample"
                texts.add(res.json()["text"])
        assert len(texts) == 6


def test_teaching_contract():
    request = {"topic": "parts", "action": "explain", "level": 1}
    for invalid in [{"level": -1}, {"level": 3}, {"level": True}, {"topic": "other"},
                    {"action": "other"}, {"email": "test@example.com"}]:
        assert client.post("/v1/assistants/general", json=request | invalid).status_code == 422
