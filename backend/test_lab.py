from fastapi.testclient import TestClient

import main

client = TestClient(main.app)


def test_extra_lab_pack_and_guides():
    cards = client.get("/v1/lab/pack").json()
    assert set(cards) == {"fall", "solution", "leaf", "circuit"}
    for lab, card in cards.items():
        assert card["title"]
        for key in ("before", "after"):
            q = card[key]
            assert q["prompt"] and q["why"]
            assert len(set(q["choices"])) == 3 and q["correct"] in range(3)
        hints = set()
        for axis in (0, 1):
            data = client.post("/v1/lab/guide", json={"lab": lab, "axis": axis}).json()
            assert data["source"] == "sample"
            assert 0 < len(data["text"]) <= 600
            hints.add(data["text"])
        assert len(hints) == 2


def test_lab_guide_only_accepts_task_identifiers():
    for extra in ({"lab": "unknown"}, {"axis": 2}, {"name": "Ada"}, {"scores": {}}):
        payload = {"lab": "leaf", "axis": 0, **extra}
        assert client.post("/v1/lab/guide", json=payload).status_code == 422
