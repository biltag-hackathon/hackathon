import assert from "node:assert/strict";
import test from "node:test";
import { curriculum, grades } from "./src/curriculum";
import { gradeContent } from "./src/content";
import { topics } from "./src/library";

test("Every unit of every grade has at least one topic", () => {
  const empty = grades.flatMap((g) =>
    curriculum[g].flatMap((c) =>
      c.units
        .filter((u) => !u.items.length)
        .map((u) => `${g}/${c.subject}/${u.title}`),
    ),
  );
  assert.deepEqual(empty, []);
});

test("Topic ids are unique", () => {
  const ids = topics.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("Added topics sit in an existing unit of their own grade and subject", () => {
  for (const [grade, rows] of gradeContent)
    for (const [id, subject, unit] of rows) {
      const course = curriculum[grade].find((c) => c.subject === subject);
      assert.ok(course, `${id}: no course ${subject} in grade ${grade}`);
      assert.ok(
        course.units.some(
          (u) => u.title === unit && u.items.some((i) => i.id === id),
        ),
        `${id}: unit "${unit}" not found`,
      );
    }
});

test("Added questions are complete and their options differ", () => {
  for (const [grade, rows] of gradeContent)
    for (const [id, , , title, intro, example, ...cards] of rows) {
      assert.ok(id.startsWith(`g${grade}-`), id);
      assert.ok(title && intro && example, id);
      assert.ok(cards.length >= 3, `${id}: at least 3 questions`);
      for (const card of cards) {
        assert.ok(
          card.every((s) => s.trim().length > 0),
          `${id}: empty field`,
        );
        const options = card.slice(1, 4).map((s) => s.trim());
        assert.equal(
          new Set(options).size,
          3,
          `${id}: same option twice in "${card[0]}"`,
        );
      }
    }
});
