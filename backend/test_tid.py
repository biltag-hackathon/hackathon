from fastapi.testclient import TestClient

import main
import tid

client = TestClient(main.app)


def test_video_is_proxied_and_cached(monkeypatch):
    calls = []

    def fake(url):
        calls.append(url)
        return b"\x00\x00\x00\x18ftypmp42"

    monkeypatch.setattr(tid, "_fetch", fake)
    tid._cache.clear()
    for _ in range(2):
        r = client.get("/v1/tid/video/0039/39-01")
        assert r.status_code == 200
        assert r.headers["content-type"] == "video/mp4"
    assert calls == ["https://tidsozluk.aile.gov.tr/vidz_proc/0039/degiske/39-01_cr_0.5.mp4"]


def test_only_dictionary_clips_are_allowed():
    for path in ["/v1/tid/video/..%2F..%2Fetc/39-01", "/v1/tid/video/0039/x", "/v1/tid/video/abc/1-1"]:
        assert client.get(path).status_code == 404


def test_cors_allows_the_web_app():
    r = client.get("/v1/tid/video/abc/1-1", headers={"Origin": "http://localhost:3000"})
    assert r.headers.get("access-control-allow-origin") == "http://localhost:3000"
