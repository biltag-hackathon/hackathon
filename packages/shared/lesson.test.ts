import test from "node:test";
import assert from "node:assert/strict";
import { createLearningApp, lessons, mergeScores, view } from "./src";
import { setImmediate } from "node:timers/promises";

test("progress merges offline, even for zero scores", () => {
  assert.deepEqual(
    mergeScores({ parts: 0, equal: 3 }, { equal: 1, compare: 2, x: 3 }),
    { parts: 0, equal: 3, compare: 2 },
  );
});
test("each lesson persists a draft, scores once, and keeps the best result", async () => {
  for (const [i, l] of lessons.entries()) {
    let disk: unknown;
    function boot() {
      const { useApp, connect } = createLearningApp();
      connect({
        read: async () => disk,
        write: async (data) => {
          disk = data;
        },
      });
      return useApp.getState;
    }
    let get = boot();
    await setImmediate();
    get().open(i);
    view(get()).start();
    get().answer(l.questions[0][2]);
    get().answer(0);
    assert.equal(get().answers[l.id].length, 1);
    await setImmediate();
    get = boot();
    await setImmediate();
    get().open(i);
    view(get()).start();
    for (const q of l.questions.slice(1)) {
      get().answer(q[2]);
      get().next();
    }
    assert.equal(get().screen, "result");
    assert.equal(get().scores[l.id], 3);
    get().retry();
    for (const q of l.questions) {
      get().answer((q[2] + 1) % 3);
      get().next();
    }
    assert.equal(view(get()).result, 0);
    assert.equal(get().scores[l.id], 3);
  }
});

test("continue resumes the started lesson even when an earlier one is untouched", async () => {
  const { useApp, connect } = createLearningApp();
  const stop = connect({
    read: async () => ({ answers: { equal: [1] } }),
    write: async () => {},
  });
  await setImmediate();
  assert.equal(view(useApp.getState()).nextIndex, 1);
  stop();
});

test("a score completed during a slow sync is sent once without waiting for polling", async () => {
  const { useApp, connect } = createLearningApp();
  const sent: Record<string, number>[] = [];
  let resume!: () => void;
  const pending = new Promise<void>((r) => {
    resume = r;
  });
  const stop = connect(
    { read: async () => null, write: async () => {} },
    async (scores) => {
      sent.push(scores);
      await pending;
      return { ...scores, equal: 1 };
    },
  );
  try {
    await setImmediate();
    const get = useApp.getState;
    get().open(0);
    view(get()).start();
    for (const q of lessons[0].questions) {
      get().answer(q[2]);
      get().next();
    }
    assert.equal(get().sync, "waiting");
    resume();
    await setImmediate();
    assert.deepEqual(sent, [{}, { parts: 3, equal: 1 }]);
    assert.equal(get().sync, "done");
  } finally {
    stop();
  }
});
