import test from "node:test";
import assert from "node:assert/strict";
import {
  type Report,
  details,
  methodPairs,
  matches,
  rate,
  summarize,
  suggestedTopic,
  teachingExample,
} from "./src/radar";
import { begin, item } from "./src/evaluation";
import { exercises } from "./src/booklets";

const pupil = (id: string, summary: Report["summary"] = null): Report => ({
  id,
  name: "Ada" + id,
  paper: false,
  books: [],
  marks: null,
  at: null,
  summary,
});
const room = (...pupils: Report[]) =>
  summarize({ id: "room", name: "5A", pupils, courses: 2 });
test("Radar separates missing information, zero, overlapping constraints and anonymous offline data", () => {
  const a = pupil("student-secret", {
    scores: { parts: 0 },
    access: { network: "limited", devices: ["shared"] },
    reading: ["focus"],
  });
  const b = pupil("second", { scores: { equal: 2 }, reading: [] });
  const d = room(a, b, pupil("unshared"), { ...pupil("paper"), paper: true });
  assert.equal(d.size, 4);
  assert.equal(d.shared, 2);
  assert.equal(d.paper, 1);
  assert.equal(d.risks, 1);
  assert.equal(d.access, 1);
  assert.equal(d.reading, 2);
  assert.equal(d.needs.filter((row) => row.count === 1).length, 2);
  assert.equal(rate(d.scores[0].count, d.scores[0].total), "%0");
  assert.equal(rate(d.scores[2].count, d.scores[2].total), "Veri yok");
  assert.equal(suggestedTopic(d), "parts");
  assert.equal(matches(a, "ADA", 2), true);
  assert.equal(matches(b, "", 2), false);
  assert.doesNotMatch(JSON.stringify(d), /Ada|student-secret|unshared/);
});
test("Only compare the same shared lesson with at least three observations on each side", () => {
  const students = Array.from({ length: 6 }, (_, i) =>
    pupil(String(i), {
      scores: { parts: i < 3 ? 1 : 3 },
      access: { network: i < 3 ? "school" : "regular", devices: ["phone"] },
    }),
  );
  assert.match(room(...students).comparisons[0].text, /67 puan fark/);
  assert.match(room(...students.slice(1)).comparisons[0].text, /yetersiz/);
  assert.match(room(...students).comparisons[1].text, /yetersiz/);
});
test("Method summaries count only complete, matched checks and omit prompts", () => {
  const trial = begin([], "parts", 0, 1)[0];
  trial.presentations = [
    { method: "explain", source: "local", text: "private", read: true },
  ];
  trial.answers = Array.from({ length: 4 }, (_, i) => ({
    choice: (item(trial, i)[2] + Number(i < 2)) % 3,
    time: i + 1,
  }));
  const pairs = methodPairs([
    trial,
    { ...trial, answers: trial.answers.slice(0, 3) },
  ]);
  assert.deepEqual(pairs, [
    [1, 0, 2],
    [0, 0, 0],
  ]);
  const summary = room(pupil("Ada", { methods: pairs }));
  assert.equal(summary.contributors, 1);
  assert.equal(summary.pairs[0].count, 2);
  assert.doesNotMatch(JSON.stringify(summary), /private/);
});
test("Class gaps prioritize an explicit map, otherwise verified paper responses. Draft advice works offline", async () => {
  const book = {
    id: "one",
    week: 1,
    topics: ["parts", "equal", "compare"] as Report["books"][0]["topics"],
    time: 3,
    answers: [-1, -1, -1, -1, -1, -1],
  };
  const learner = pupil("1", {
    scores: { parts: 3 },
    prior: { scores: { parts: 0 }, at: "2026-01-03T12:00:00Z" },
  });
  learner.books = [book];
  assert.equal(room(learner).gaps.filter((row) => row.total).length, 0);
  book.answers[1] = (exercises(book)[1].correct + 1) % 3;
  assert.equal(suggestedTopic(room(learner)), "equal");
  learner.marks = {
    parts: "unknown",
    equal: "shown",
    compare: "support",
    division: "unknown",
    factor: "unknown",
    simplify: "unknown",
  };
  const d = room(learner);
  assert.equal(d.gaps[0].id, "compare");
  assert.equal(d.gaps[0].count, 1);
  assert.match(details(learner).rows.join(" "), /0\/3 → 3\/3/);
  const draft = await teachingExample(d, suggestedTopic(d));
  assert.equal(draft.source, "local");
  assert.match(draft.body, /Şimdi sen dene/);
});
