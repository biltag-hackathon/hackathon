import pytest
from fastapi.testclient import TestClient

import main
import quiz_help
from access import student

client = TestClient(main.app)
QUESTION = {
    "subject": "Matematik",
    "topic": "Kesirleri karşılaştırma",
    "grade": 4,
    "intro": "Birim kesirlerde payda büyüdükçe parça küçülür.",
    "question": "1/4 ile 1/8 kesirlerinden hangisi daha büyüktür?",
    "options": ["1/8", "1/4", "Eşit"],
    "correct": 1,
    "why": "Bütün 4 parçaya bölününce parçalar 8'e bölünmekten büyük olur.",
}


@pytest.fixture
def rule(monkeypatch):
    main.app.dependency_overrides[student] = lambda: "ada"
    current = {"help": "ipucu", "hints": 2, "source": "class"}
    monkeypatch.setattr(
        quiz_help, "policy", lambda auth, owner: quiz_help.Policy(**current)
    )
    monkeypatch.setattr(quiz_help, "rag_context", lambda q, g: "")
    yield current
    main.app.dependency_overrides.clear()


def ask(**extra):
    return client.post(
        "/v1/quiz/help",
        json={**QUESTION, **extra},
        headers={"Authorization": "Bearer x"},
    ).json()


def test_teacher_can_turn_help_off(rule, monkeypatch):
    rule["help"] = "yok"
    monkeypatch.setattr(quiz_help.llm, "ask", lambda *a, **k: pytest.fail("model"))
    r = ask()
    assert r["allowed"] is False and r["remaining"] == 0
    assert ask(chosen=0)["allowed"] is False


def test_hint_count_follows_the_teacher(rule, monkeypatch):
    monkeypatch.setattr(quiz_help.llm, "ask", lambda *a, **k: "Parçaları gözünde canlandır.")
    first = ask()
    assert first["allowed"] and first["source"] == "model" and first["remaining"] == 1
    assert ask(previous=["a"])["remaining"] == 0
    assert ask(previous=["a", "b"])["allowed"] is False


@pytest.mark.parametrize(
    "text",
    ["Doğru cevap B şıkkı.", "Cevap: 1/4 olur.", "B) seçeneğine bak", "Bence doğrusu 1 / 4."],
)
def test_hints_never_give_the_answer(rule, monkeypatch, text):
    monkeypatch.setattr(quiz_help.llm, "ask", lambda *a, **k: text)
    r = ask()
    assert r["source"] == "sample" and "1/4" not in r["text"]


def test_full_solution_only_on_the_last_hint_when_allowed(rule, monkeypatch):
    rule["help"] = "cevap"
    monkeypatch.setattr(quiz_help.llm, "ask", lambda *a, **k: "Doğru cevap 1/4.")
    assert ask()["source"] == "sample"
    assert ask(previous=["a"])["text"] == "Doğru cevap 1/4."


def test_explanation_after_answering(rule, monkeypatch):
    seen = []
    monkeypatch.setattr(
        quiz_help.llm, "ask", lambda system, user, **k: seen.append(user) or "1/4 büyüktür."
    )
    r = ask(chosen=0, previous=["a", "b"])
    assert r["allowed"] and r["text"] == "1/4 büyüktür."
    assert "Öğrenci A) 1/8 seçti" in seen[0]


def test_without_a_model_the_topic_text_helps(rule, monkeypatch):
    monkeypatch.setattr(quiz_help.llm, "ask", lambda *a, **k: None)
    assert ask()["text"].startswith("Konuyu hatırla: Birim kesirlerde")
    assert ask(chosen=0)["text"].startswith("Doğru yanıt: 1/4.")


def test_question_shape_is_checked(rule):
    r = client.post(
        "/v1/quiz/help",
        json={**QUESTION, "correct": 3},
        headers={"Authorization": "Bearer x"},
    )
    assert r.status_code == 422


ALPHABET = {
    **QUESTION,
    "subject": "Türkçe",
    "topic": "Alfabe",
    "grade": 2,
    "question": "Alfabede B harfinden hemen sonra hangi harf gelir?",
    "options": ["C", "D", "A"],
    "correct": 0,
    "why": "Alfabe A, B, C diye sıralanır.",
}


@pytest.mark.parametrize(
    "text",
    ["B harfinden hemen sonra C harfi gelir.", "A, B, C diye devam ediyor."],
)
def test_short_answers_do_not_leak_before_the_last_hint(rule, monkeypatch, text):
    rule.update(help="cevap", hints=3)
    monkeypatch.setattr(quiz_help.llm, "ask", lambda *a, **k: text)
    r = client.post(
        "/v1/quiz/help", json={**ALPHABET, "previous": ["x"]},
        headers={"Authorization": "Bearer x"},
    ).json()
    assert r["source"] == "sample"


def test_answer_reaches_the_model_only_for_the_last_solution_hint(rule, monkeypatch):
    rule.update(help="cevap", hints=3)
    prompts = []
    monkeypatch.setattr(
        quiz_help.llm, "ask", lambda s, u, **k: prompts.append(s + u) or "Harfleri sırayla say."
    )
    for previous in ([], ["bir"], ["bir", "iki"]):
        client.post(
            "/v1/quiz/help", json={**ALPHABET, "previous": previous},
            headers={"Authorization": "Bearer x"},
        )
    assert ["Doğru yanıt:" in p for p in prompts] == [False, False, True]


def test_repeated_hint_is_replaced(rule, monkeypatch):
    rule.update(help="cevap", hints=3)
    same = "Alfabeyi aklından baştan say ve B'den sonrasını düşün."
    calls = []
    monkeypatch.setattr(quiz_help.llm, "ask", lambda *a, **k: calls.append(1) or same)
    r = client.post(
        "/v1/quiz/help", json={**ALPHABET, "previous": ["ilk", same]},
        headers={"Authorization": "Bearer x"},
    ).json()
    assert len(calls) == 2 and r["source"] == "sample" and r["text"] != same


def test_short_answer_in_question_is_not_a_leak():
    data = quiz_help.HelpRequest(**{**QUESTION, "question": "5 ile 3 toplamı kaçtır? 8 mi?", "options": ["8", "7"], "correct": 0})
    assert not quiz_help.leaks("Parmaklarınla say.", data)
    assert not quiz_help.leaks("Sorudaki 8 sayısına dikkat et.", data)
