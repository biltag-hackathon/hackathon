import assert from "node:assert/strict";
import test from "node:test";
import { curriculum, coursesFor, grades, unitOf } from "./src/curriculum";
import {
  blankPractice,
  catalogue,
  learningOverview,
  respond,
  restorePractice,
  topics,
} from "./src/library";

test("Every topic sits in exactly one unit of its own grade", () => {
  for (const item of catalogue) {
    const homes = grades.flatMap((g) =>
      curriculum[g].flatMap((c) =>
        c.units.filter((u) => u.items.some((t) => t.id === item.id)),
      ),
    );
    assert.equal(homes.length, 1, item.id);
    assert.equal(unitOf(item.id)?.grade, item.level, item.id);
    assert.equal(unitOf(item.id)?.subject, item.subject, item.id);
  }
});

test("Grades 1–8 have courses and units; 2nd grade has content in every course", () => {
  for (const g of grades) {
    assert.ok(curriculum[g].length >= 3, "grade " + g);
    for (const c of curriculum[g]) assert.ok(c.units.length >= 3);
    assert.equal(
      new Set(curriculum[g].map((c) => c.subject)).size,
      curriculum[g].length,
    );
  }
  assert.deepEqual(
    curriculum[2].map((c) => c.subject),
    [2, 0, 6, 3],
  );
  for (const c of curriculum[2])
    assert.ok(c.units.flatMap((u) => u.items).length >= 3);
  assert.equal(coursesFor(11), curriculum[8]);
});

test("A 2nd grader is pointed to 2nd grade topics and progress is counted per grade", () => {
  const first = learningOverview(blankPractice(), {}, 0, null, 2);
  assert.equal(first.next?.level, 2);
  assert.equal(first.gradeTotal, 21);
  const t = topics.find((x) => x.id === "g2-add")!;
  let p = { ...blankPractice(), grade: 2 };
  for (const q of t.questions) p = respond(p, t, q.correct);
  const after = learningOverview(restorePractice(p), {}, 0, null, 2);
  assert.equal(after.inGrade, 1);
  assert.equal(after.gradePercentage, 5);
  assert.equal(restorePractice(p).grade, 2);
  assert.equal(restorePractice({ ...p, grade: 40 }).grade, undefined);
  // Without a grade the 5th grade fraction pilot keeps its old behaviour.
  assert.equal(learningOverview(blankPractice(), {}, 0).next, undefined);
});
