import test from "node:test";
import assert from "node:assert/strict";
import {
  propose,
  exercises,
  results,
  type Pupil,
  type Book,
} from "./src/booklets";
import { analyze } from "./src/knowledge";
import { bookletPDF } from "./src/book-pdf";
import { PDFDocument } from "pdf-lib";
const p: Pupil = {
  id: "abc",
  paper: false,
  name: "Ada",
  marks: {
    parts: "shown",
    factor: "unknown",
    division: "checking",
    simplify: "support",
    compare: "unknown",
    equal: "shown",
  },
  books: [],
};
const b: Book = { ...propose(p), id: "abcdef12", answers: null, time: null };
test("The shared map prioritizes dependencies and the approved sheet has two A4 pages", async () => {
  assert.deepEqual(b.topics, ["factor", "division", "simplify"]);
  assert.deepEqual(results(b), []);
  const doc = await PDFDocument.load(await bookletPDF(b));
  assert.equal(doc.getPageCount(), 2);
  assert.equal(doc.getPage(1).getWidth(), 595);
  assert.deepEqual(exercises(b), exercises(JSON.parse(JSON.stringify(b))));
});
test("Verified answers adapt the next week and leave skipped questions out of the map", () => {
  const answers = exercises(b).map((q) => q.correct);
  answers[1] = (answers[1] + 1) % 3;
  answers[4] = -1;
  const marked = { ...b, time: 1, answers };
  const next = propose({ ...p, books: [marked] });
  assert.equal(next.week, 2);
  assert.equal(next.topics[0], "division");
  const evidence = results(marked);
  assert.equal(evidence.length, 5);
  const map = analyze(
    { answers: {}, answerTimes: {}, checks: [], scores: {} },
    [],
    [],
    [],
    evidence,
  );
  assert.equal(map.status.factor, "shown");
  assert.equal(map.status.division, "support");
  assert.equal(map.status.simplify, "shown");
  assert.equal(map.status.parts, "unknown");
});
test("Paper-only records adapt without a device or identity", () => {
  const pupil: Pupil = { ...p, marks: null, paper: true, books: [] };
  for (let i = 1; i <= 12; i++) {
    const draft = propose(pupil);
    assert.equal(draft.week, i);
    assert.equal(new Set(draft.topics).size, 3);
    const questions = exercises(draft);
    assert.equal(questions.length, 6);
    pupil.books.push({
      ...draft,
      id: "paper",
      answers: questions.map((q) => q.correct),
      time: i,
    });
  }
});
