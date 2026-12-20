import test from "node:test";
import assert from "node:assert/strict";
import nacl from "tweetnacl";
import { fromByteArray } from "base64-js";
import {
  segments,
  parseCard,
  mergeEvents,
  outgoing,
  splitCards,
  smsScores,
  smsSummary,
} from "./src/access";
import { analyze } from "./src/knowledge";

test("SMS estimates GSM extensions, Turkish and UTF-16 surrogate pairs", () => {
  assert.equal(segments("a".repeat(160)), 1);
  assert.equal(segments("a".repeat(161)), 2);
  assert.equal(segments("€".repeat(81)), 2);
  assert.equal(segments("ş".repeat(70)), 1);
  assert.equal(segments("ı".repeat(71)), 2);
  assert.equal(segments("🤖".repeat(67)), 3);
  assert.equal(
    outgoing({ id: "12345678", topic: "equal", text: "SORU" }),
    "EAI 12345678 equal SORU",
  );
});
test("signed card only works for its owner, tolerates CRLF, rejects edits and duplicates", () => {
  const key = nacl.sign.keyPair();
  const pub = fromByteArray(key.publicKey);
  const payload =
    "EAI1 abcdef1234 parts quiz -\nBir kesir seç.\nA) 1/2 | B) 3/4 | C) 5/6";
  const raw =
    payload +
    "\n#" +
    fromByteArray(
      nacl.sign.detached(
        new TextEncoder().encode("Ada\n" + payload),
        key.secretKey,
      ),
    );
  const q = parseCard(raw.replaceAll("\n", "\r\n"), "Ada", pub);
  assert.deepEqual(q.options, ["1/2", "3/4", "5/6"]);
  assert.throws(() => parseCard(raw, "Ece", pub));
  assert.throws(() => parseCard(raw.replace("1/2", "3/8"), "Ada", pub));
  assert.throws(() => parseCard(raw.slice(0, -4), "Ada", pub));
  assert.equal(mergeEvents([q], [q]).length, 1);
  const a = { ...q, kind: "ok" as const, link: q.id, id: "response" };
  const m = analyze(
    { scores: {}, answers: {}, answerTimes: {}, checks: [] },
    [],
    [],
    mergeEvents([q, a], [a]),
  );
  assert.equal(m.status.parts, "checking");
  assert.equal(m.evidence.parts[0].source, "SMS");
});
const signer = nacl.sign.keyPair();
const signed = (payload: string, owner = "Ada") =>
  payload +
  "\n#" +
  fromByteArray(
    nacl.sign.detached(
      new TextEncoder().encode(owner + "\n" + payload),
      signer.secretKey,
    ),
  );
test("SMS assistant cards carry signed learning fields and 2-4 options", () => {
  const pub = fromByteArray(signer.publicKey);
  const quiz = parseCard(
    signed(
      "EAI1 abcdef1234-q parts quiz -\nPizza sorusu\nA) 5/8 | B) 3/8 | C) 8/3 | D) 1/8\n@ skill=parca-butun;grade=4;question=soru-0003",
    ),
    "Ada",
    pub,
  );
  assert.deepEqual(quiz.options, ["5/8", "3/8", "8/3", "1/8"]);
  assert.equal(quiz.grade, 4);
  assert.equal(quiz.question, "soru-0003");
  const raw = signed(
    "EAI1 abcdef9999-r parts retry abcdef1234-q\nTekrar dene.\n@ verdict=yanlis;attempt=1;misconception=Y03;question=soru-0003",
  );
  const result = parseCard(raw, "Ada", pub);
  assert.equal(result.verdict, "yanlis");
  assert.equal(result.misconception, "Y03");
  // The learning line is signed: editing it breaks the card.
  assert.throws(() => parseCard(raw.replace("yanlis", "dogru"), "Ada", pub));
  assert.throws(() =>
    parseCard(
      signed("EAI1 abcdef1234 parts quiz -\nTek seçenek\nA) 1/2"),
      "Ada",
      pub,
    ),
  );
});
test("several cards in one message split into whole cards", () => {
  const a = signed("EAI1 abcdef1111 parts lesson -\nBir");
  const b = signed("EAI1 abcdef2222 equal lesson -\nIki");
  const cards = splitCards(a + "\r\n" + b + "\nEAI1 abcdef3333 parts");
  assert.deepEqual(cards.slice(0, 2), [a, b]);
  assert.equal(cards[2], "EAI1 abcdef3333 parts");
});
test("SMS results count toward lesson scores only on the first attempt", () => {
  const row = (
    question: string,
    verdict: "dogru" | "yanlis",
    attempt: number,
    time: number,
    mistake?: string,
  ) => ({
    id: question + attempt,
    topic: "parts" as const,
    channel: "sms" as const,
    kind: verdict === "dogru" ? ("ok" as const) : ("retry" as const),
    text: "",
    time,
    question,
    verdict,
    attempt,
    misconception: mistake,
  });
  const events = [
    row("q1", "dogru", 1, 1),
    row("q2", "yanlis", 1, 2, "Y03"),
    row("q2", "dogru", 2, 3),
  ];
  // Two questions are fewer than the lesson's three: no score yet.
  assert.deepEqual(smsScores(events), {});
  events.push(row("q3", "dogru", 1, 4));
  assert.deepEqual(smsScores(events), { parts: 2 });
  assert.deepEqual(smsSummary(events), {
    answered: 3,
    firstTry: 2,
    mistakes: { Y03: 1 },
  });
});

test("SMS conversation: templates go as plain text, answers fit the question", async () => {
  const { outgoing, smsAnswer, smsThread, smsTemplates, empty } = await import(
    "./src/access"
  );
  assert.ok(smsTemplates.length >= 4);
  assert.equal(
    outgoing({ id: "abcdefgh", topic: "parts", text: "İpucu ver", plain: true }),
    "İpucu ver",
  );
  assert.equal(
    outgoing({ id: "abcdefgh", topic: "parts", text: "soru" }),
    "EAI abcdefgh parts soru",
  );
  const quiz = {
    id: "q1234567",
    time: 2,
    topic: "parts" as const,
    channel: "sms" as const,
    kind: "quiz" as const,
    text: "1/2 mi 1/3 mü büyük?",
    options: ["1/2", "1/3"],
  };
  // İzzet's questions take the bare letter; app cards an EAI answer command.
  assert.deepEqual(smsAnswer({ ...quiz, question: "k1" }, 1), {
    text: "B",
    plain: true,
  });
  assert.deepEqual(smsAnswer(quiz, 0), { text: "yanit q1234567 A", plain: false });
  const thread = smsThread({
    ...empty,
    events: [quiz, { ...quiz, id: "w1234567", channel: "web", time: 1 }],
    sent: [{ id: "s", text: "Bana bir soru sor", time: 1, topic: "parts" }],
  });
  assert.deepEqual(
    thread.map((t) => t.side),
    ["out", "in"],
  );
});
