import test from "node:test";
import assert from "node:assert/strict";
import nacl from "tweetnacl";
import { fromByteArray } from "base64-js";
import { segments, parseCard, mergeEvents, outgoing } from "./src/access";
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
