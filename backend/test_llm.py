import httpx
import pytest

import access
import llm
import main


class Fake:
    def __init__(self, text="Pay seçilen parçaları, payda bütünü gösterir.", fail=False):
        self.text, self.fail, self.calls = text, fail, []

    def __call__(self, url, json, headers, timeout):
        self.calls.append((url, json, headers))
        request = httpx.Request("POST", url)
        if self.fail:
            return httpx.Response(429, request=request)
        return httpx.Response(
            200,
            request=request,
            json={"choices": [{"message": {"content": self.text}}]},
        )


@pytest.fixture
def gemini(monkeypatch):
    fake = Fake()
    monkeypatch.setenv("GEMINI_API_KEY", "test-key")
    monkeypatch.delenv("GEMINI_MODEL", raising=False)
    monkeypatch.delenv("GEMINI_REASONING", raising=False)
    monkeypatch.setattr(llm.httpx, "post", fake)
    return fake


def test_request_targets_gemini_openai_endpoint(gemini):
    reply = main.teach(main.TeachingRequest(topic="parts", action="explain", level=0))
    assert reply.source == "model" and reply.text.startswith("Pay")
    url, body, headers = gemini.calls[0]
    assert url == llm.GEMINI_URL + "/chat/completions"
    assert headers["Authorization"] == "Bearer test-key"
    assert body["model"] == "gemini-3.5-flash-lite"
    assert body["reasoning_effort"] == "minimal"


def test_failures_and_missing_key_keep_reviewed_samples(gemini, monkeypatch):
    gemini.fail = True
    request = main.TeachingRequest(topic="equal", action="alternate", level=2)
    assert main.teach(request).source == "sample"
    monkeypatch.delenv("GEMINI_API_KEY")
    assert main.teach(request).text == main.EXPLANATIONS["equal"]["alternate"][2]
    assert access.access_reply("parts", "merhaba nasilsin", 0, 0)["text"] == access.HELP


def test_sms_answers_are_one_line_and_short(gemini):
    gemini.text = "Birinci satır.\n**İkinci** satır. " + "Uzun cümle. " * 60
    reply = access.access_reply("compare", "1/3 mu buyuk 1/4 mu", 1, 0, "1/3 mü büyük 1/4 mü?")
    assert reply["kind"] == "lesson"
    assert "\n" not in reply["text"] and "*" not in reply["text"]
    assert len(reply["text"]) <= 300
    assert "1/3 mü büyük" in gemini.calls[0][1]["messages"][1]["content"]
    # Quizzes stay deterministic so answers can be graded offline.
    assert access.access_reply("parts", "soru", 0, 0)["kind"] == "quiz"
