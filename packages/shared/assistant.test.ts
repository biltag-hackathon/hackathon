import test from "node:test";
import assert from "node:assert/strict";
import {
  actions,
  difficulty,
  exercise,
  interpret,
  makePlan,
  respond,
  restore,
  topics,
  teach,
  type Journal,
} from "./src/assistant";
import { defaults } from "./src/learning";

test("each shortcut and subject resolves in Turkish", () => {
  for (const [intent, text] of Object.entries(actions))
    assert.equal(interpret(text, "equal").action, intent);
  assert.deepEqual(interpret("Denk kesirlerden soru sor", "parts"), {
    topic: "equal",
    action: "question",
  });
  assert.equal(interpret("PAYDA NEDİR?", "compare").topic, "parts");
  assert.equal(interpret("Anlamadım", "parts").action, "alternate");
  assert.equal(interpret("Hava nasıl?", "equal").action, undefined);
});
test("three distinct choices, one solution, for every exercise", () => {
  for (const topic of topics)
    for (let level = 0; level < 3; level++)
      for (let i = 0; i < 30; i++) {
        const [, answers, index, why] = exercise(topic, level, i);
        assert.equal(new Set(answers).size, 3);
        assert.ok(answers[index] && why);
        const n = 2 + (i % 5),
          d = n + 3,
          k = 2 + (i % 3);
        const correct = {
          parts: [String(d), n + "/" + d, "4/" + d],
          equal: ["2/" + 2 * d, String(n * (k + 1)), String(d)],
          compare: [n + "/" + d, n + "/" + d, 2 * n + 1 + "/" + 2 * d],
        };
        assert.equal(answers[index], correct[topic][level]);
      }
});
test("offline examples, plan, difficulty, topic isolation and recovery", async () => {
  const prefs = {
    ...defaults,
    interests: ["sports"],
    minutes: 20,
    goal: "exam",
  };
  const j: Journal = restore(null, { parts: 3 });
  assert.equal(j.topic, "equal");
  const example = await respond(j, prefs, {}, "Payda nedir?");
  assert.match(example.text, /şut/);
  const t = await respond(j, prefs, {}, "Soru sor");
  const solved = { ...t, answer: t.question![2] };
  assert.equal(difficulty("equal", {}, [solved]), 1);
  assert.equal(difficulty("parts", { parts: 3 }, [solved]), 2);
  const wrong = { ...solved, level: 1, answer: (solved.answer + 1) % 3 };
  assert.equal(difficulty("equal", {}, [solved, wrong]), 0);
  assert.match(
    makePlan("parts", prefs, {}, [wrong], true),
    /20 dk\n1. gün · Denk kesirler/,
  );
  assert.match(makePlan("parts", prefs, {}, [wrong], false), /süre tutarak/);
  assert.deepEqual(restore(JSON.stringify({ ...j, turns: [t] }), {}).turns, [
    t,
  ]);
  assert.throws(() => restore('{"topic":"other","turns":[]}', {}));
});
test("failed provider falls back to identical local explanation", async (t) => {
  const request = { topic: "compare", action: "alternate", level: 2 } as const;
  const local = await teach(request);
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response('{"source":"model","text":""}'),
  );
  assert.deepEqual(await teach(request, "http://localhost"), local);
});

test("numeric questions stay on device and reject invalid denominators", async () => {
  const solve = async (input: string) =>
    (await respond(restore(null, {}), defaults, {}, input)).text;
  assert.match(await solve("2/3 mü 3/4 mü büyük?"), /2\/3 < 3\/4/);
  assert.match(await solve("2/6 ve 1/3 denk mi?"), /2\/6 = 1\/3/);
  assert.match(await solve("15/25 sadeleştir"), /3\/5/);
  assert.match(await solve("4/9 kesrinin payı kaçtır?"), /pay 4, payda 9/);
  assert.match(await solve("1/0"), /Payda 0 olamaz/);
  assert.match(await solve("2/3 + 1/2"), /Örneğin/);
});
