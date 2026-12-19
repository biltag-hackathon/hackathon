import test from "node:test";
import assert from "node:assert/strict";
import {
  begin,
  delay,
  item,
  outcome,
  readLesson,
  respondToCheck,
  recommend,
  evaluationView,
  validTrials,
  type Trial,
} from "./src/evaluation";
import { topics } from "./src/assistant";
import { defaults } from "./src/learning";
import { analyze } from "./src/knowledge";

const prefs = { ...defaults, interests: ["sports"] };
const fresh = () => begin([], "parts", 0, 1)[0];
const mark = (t: Trial, right: boolean, now = 10 + t.answers.length) =>
  respondToCheck(
    t,
    (item(t, t.answers.length)[2] + Number(!right)) % 3,
    prefs,
    now,
  );
const pair = async (t: Trial, one: boolean, two: boolean) =>
  mark(await mark(t, one), two);

test("distinct matched questions, persisted teaching and delayed recall window", async () => {
  for (const topic of topics)
    for (const level of [0, 1, 2]) {
      let t = begin([], topic, level, 1)[0];
      const questions = Array.from({ length: 7 }, (_, i) => item(t, i));
      assert.equal(
        new Set(questions.map((q) => JSON.stringify(q.slice(0, 2)))).size,
        7,
      );
      for (const [, options, correct] of questions) {
        assert.equal(new Set(options).size, 3);
        assert.ok(options[correct]);
      }
      t = await pair(t, false, true);
      assert.equal(outcome(t, 20).phase, "lesson");
      assert.equal(await mark(t, true), t);
      assert.equal(t.presentations[0].source, "local");
      if (topic === "parts") assert.match(t.presentations[0].text, /şut/);
      t = await pair(readLesson(t), true, true);
      assert.deepEqual(validTrials(JSON.parse(JSON.stringify([t]))), [t]);
      const due = delay + 13;
      const o = outcome(t, due - 1);
      assert.equal(o.phase, "waiting");
      assert.equal(o.results[0].before, 1);
      assert.equal(o.results[0].after, 2);
      assert.equal(await mark(t, true, due - 1), t);
      assert.equal(outcome(t, due).phase, "recall");
      t = await mark(t, true, due);
      assert.equal(outcome(t, due).recall, true);
      assert.equal(await mark(t, false, due + 1), t);
    }
});
test("alternate method is evaluated against the previous pair and selected again after improvement", async () => {
  let t = await pair(fresh(), false, false);
  t = await pair(readLesson(t), true, false);
  assert.equal(outcome(t, 20).phase, "lesson");
  assert.equal(t.presentations[1].method, "alternate");
  assert.notEqual(t.presentations[0].text, t.presentations[1].text);
  t = await pair(readLesson(t), true, true);
  const o = outcome(t, 30);
  assert.equal(o.results[1].before, 1);
  assert.equal(o.results[1].after, 2);
  assert.equal(o.phase, "waiting");
  assert.equal(begin([t], "parts", 0, 40).length, 1);
  assert.equal(recommend([t], "parts", 0), "alternate");
  assert.equal(recommend([t], "compare", 0), "explain");
  assert.equal(recommend([t], "parts", 1), "explain");
  t = await mark(t, false, delay + 30);
  assert.equal(outcome(t, delay + 30).recall, false);
  assert.equal(begin([t], "parts", 0, delay + 50).at(-1)?.first, "explain");
});
test("two unsuccessful methods suggest support and map only counts post-test evidence", async () => {
  const p = { scores: {}, checks: [], answers: {}, answerTimes: {} };
  let t = await pair(fresh(), true, true);
  assert.equal(analyze(p, [], [t]).status.parts, "unknown");
  t = await pair(readLesson(t), false, true);
  t = await pair(readLesson(t), false, false);
  const v = evaluationView(t, 30);
  assert.equal(v.phase, "support");
  assert.equal(v.due, undefined);
  assert.equal(v.results.length, 2);
  assert.equal(v.solutions.length, 3);
  assert.equal(analyze(p, [], [t]).status.parts, "support");
  assert.equal(begin([t], "parts", 0, 40).length, 2);
  assert.deepEqual(validTrials([{ ...t, answers: [null] }, null, {}]), []);
});
test("provider receives only the method, skill and difficulty", async (t) => {
  let request;
  t.mock.method(globalThis, "fetch", async (_: string, init: RequestInit) => {
    request = JSON.parse(String(init.body));
    return new Response(
      JSON.stringify({ source: "model", text: "Kontrollü test yanıtı." }),
    );
  });
  const before = await mark(fresh(), false);
  const lesson = await respondToCheck(before, 1, prefs, 12, "http://localhost");
  assert.deepEqual(request, { action: "explain", topic: "parts", level: 0 });
  assert.equal(lesson.presentations[0].source, "model");
});
