import test from "node:test";
import assert from "node:assert/strict";
import {
  analyze,
  skills,
  probe,
  validChecks,
  type Progress,
  type Skill,
} from "./src/knowledge";
import { createLearningApp } from "./src";
import { setImmediate } from "node:timers/promises";
const empty = (): Progress => ({
  scores: {},
  answers: {},
  answerTimes: {},
  checks: [],
});
function add(p: Progress, skill: Skill, correct = true) {
  const sequence = p.checks.filter((c) => c.skill === skill).length;
  p.checks.push({
    skill,
    sequence,
    time: p.checks.length + 1,
    choice: (probe(skill, sequence)[2] + Number(!correct)) % 3,
  });
}
test("insufficient evidence never becomes a diagnosis, including remote totals", () => {
  const p = empty();
  p.scores = { parts: 3, compare: 0 };
  const map = analyze(p);
  assert.equal(map.route.length, 6);
  assert.equal(new Set(map.route).size, 6);
  for (const id of skills) assert.equal(map.status[id], "unknown");
});
test("a wrong simplification probes separate prerequisites and returns to fractions", () => {
  const p = empty();
  p.scores = { equal: 3 };
  p.answers = { parts: [1, 0, 2], equal: [1, 0, 0] };
  const map = analyze(p);
  assert.equal(map.status.parts, "shown");
  assert.equal(map.status.equal, "shown");
  assert.equal(map.status.simplify, "support");
  assert.match(map.evidence.simplify[0].hint, /denk/);
  assert.deepEqual(map.route.slice(0, 3), ["factor", "division", "simplify"]);
  add(p, "factor", false);
  assert.equal(analyze(p).status.factor, "support");
  add(p, "factor");
  assert.equal(analyze(p).status.factor, "checking");
  add(p, "factor");
  assert.equal(analyze(p).next, "division");
  add(p, "division");
  add(p, "division");
  assert.equal(analyze(p).next, "simplify");
  add(p, "simplify");
  add(p, "simplify");
  assert.equal(analyze(p).next, "compare");
  add(p, "compare");
  add(p, "compare");
  assert.deepEqual(analyze(p).route, []);
  add(p, "compare", false);
  assert.equal(analyze(p).next, "compare");
});
test("later quiz or assistant answers supersede earlier checks without counting prompts", () => {
  const p = empty();
  add(p, "parts");
  add(p, "parts");
  p.answers = { parts: [0] };
  p.answerTimes = { parts: [3] };
  assert.equal(analyze(p).status.parts, "support");
  const turn = {
    topic: "parts",
    time: 1,
    source: "local",
    prompt: "Soru sor",
    level: 0,
    text: "",
    question: probe("parts", 0),
  } as const;
  assert.equal(analyze(p, [turn]).status.parts, "support");
  assert.equal(
    analyze(p, [{ ...turn, answeredAt: 4, answer: turn.question[2] }]).status
      .parts,
    "checking",
  );
});
test("probes vary with one mathematically valid choice", () => {
  for (let seq = 0; seq < 15; seq++) {
    const n = 2 + (seq % 5),
      d = n + 3;
    const keys = [
      n + "/" + d,
      String(n),
      String(n + 1),
      "2/" + 2 * d,
      "1/" + (n + 1),
      2 * n + 1 + "/" + 2 * d,
    ];
    skills.forEach((skill, i) => {
      const [prompt, choices, index] = probe(skill, seq);
      assert.notEqual(prompt, probe(skill, seq + 1)[0]);
      assert.equal(new Set(choices).size, 3);
      assert.equal(choices[index], keys[i]);
    });
  }
});
test("map evidence survives reload, rejects duplicate taps and leaves scores untouched", async () => {
  let disk: unknown;
  const boot = async () => {
    const app = createLearningApp();
    app.connect({
      read: async () => disk,
      write: async (d) => {
        disk = d;
      },
    });
    await setImmediate();
    return app.useApp.getState;
  };
  const get = await boot();
  const p = empty();
  add(p, "parts");
  get().recordCheck(p.checks[0]);
  get().recordCheck(p.checks[0]);
  await setImmediate();
  const loaded = await boot();
  assert.deepEqual(loaded().checks, p.checks);
  assert.deepEqual(loaded().scores, {});
  assert.deepEqual(
    validChecks([undefined, { skill: "oops" }, { ...p.checks[0], choice: 4 }]),
    [],
  );
});
