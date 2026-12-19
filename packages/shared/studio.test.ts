import assert from "node:assert/strict";
import test from "node:test";
import {
  blankPractice,
  catalogue,
  learningOverview,
  respond,
  restorePractice,
  topics,
} from "./src/library";
import { move, puzzle, rounds } from "./src/games";
test("Every topic has two or more answerable questions, stable ids and meaningful feedback", () => {
  assert.equal(new Set(catalogue.map((t) => t.id)).size, catalogue.length);
  for (const t of topics) {
    let p = blankPractice();
    assert.ok(t.questions.length >= 2);
    for (const q of t.questions) {
      assert.ok(q.why && q.options[q.correct]);
      assert.equal(new Set(q.options).size, q.options.length);
      assert.equal(respond(p, t, -1), p);
      p = respond(p, t, q.correct);
    }
    assert.equal(restorePractice(p).best[t.id], t.questions.length);
    assert.equal(respond(p, t, 0), p);
    const next = learningOverview(p, { parts: 2 }, 1);
    assert.equal(next.count, 2);
    assert.equal(next.questions, t.questions.length + 3);
  }
});
test("Damaged device progress is filtered and a partial lesson can be resumed", () => {
  const t = topics[1],
    p = respond(blankPractice(), t, 1);
  assert.equal(learningOverview(restorePractice(p), {}, 0).pending?.id, t.id);
  assert.deepEqual(
    restorePractice({
      drafts: { area: [-1] },
      games: { cubes: 999 },
      best: { water: 22 },
      bookmarks: ["missing"],
      recent: "missing",
    }),
    blankPractice(),
  );
});
test("Each of the 5 levels has a solvable route, a unique correct gate and reachable towers", () => {
  for (let level = 0; level < rounds; level++)
    for (let seed = 0; seed < 997; seed++) {
      const b = puzzle(level, seed);
      assert.equal(new Set(b.choices).size, 3);
      assert.equal(b.choices[b.gate], b.answer);
      assert.ok(b.target.every((n) => n > 0 && n <= 4));
      let position = b.start;
      for (const d of b.path) {
        const next = move(position, d, b.rocks);
        assert.notEqual(next, position);
        position = next;
      }
      assert.equal(position, b.goal);
    }
  assert.equal(move(3, 1, []), 3);
  assert.equal(move(4, 3, []), 4);
  assert.equal(move(5, 0, [1]), 5);
});
