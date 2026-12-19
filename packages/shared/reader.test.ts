import { test } from "node:test";
import assert from "node:assert/strict";
import { createLearningApp, lessons, view } from "./src/index";
import {
  defaults,
  description,
  restoreReader,
  spoken,
  studyLesson,
} from "./src/reader";

test("offline translations preserve all question identifiers, options and correct choices", () => {
  for (const [index, base] of lessons.entries()) {
    const translated = studyLesson(index, { ...defaults, language: "en" });
    assert.equal(translated.id, base.id);
    assert.notEqual(translated.title, base.title);
    assert.equal(translated.questions.length, 3);
    for (const [i, q] of translated.questions.entries()) {
      const [question, options, answer, why] = base.questions[i];
      assert.notEqual(q[0], question);
      assert.notEqual(q[3], why);
      assert.deepEqual(
        q[1],
        options.map((v) => (v === "Eşitler" ? "They are equal" : v)),
      );
      assert.equal(q[2], answer);
    }
    assert.match(description(base, false), new RegExp(base.filled + " parça"));
    assert.match(description(base, true), new RegExp(base.parts + " equal"));
    assert.notEqual(
      studyLesson(index, { ...defaults, readable: true }).intro,
      base.intro,
    );
  }
  assert.equal(spoken("2/3 < 5/6", true), "2 over 3 is less than 5 over 6");
  assert.equal(spoken("3/8", false), "3 bölü 8");
});
test("local reader settings validate values and migrate old large type without changing answers", async () => {
  const legacy = restoreReader(
    { language: "es", focus: 1, contrast: "yes" },
    true,
  );
  assert.deepEqual(legacy, { ...defaults, large: true });
  const app = createLearningApp();
  let record: unknown = { large: true, answers: { parts: [1] } };
  const storage = {
    read: async () => record,
    write: async (data: unknown) => {
      record = data;
    },
  };
  const stop = app.connect(storage);
  await new Promise((r) => setTimeout(r, 0));
  const state = app.useApp.getState();
  assert.ok(state.reader.large);
  state.setReader({ ...state.reader, language: "en", focus: true, slow: true });
  await new Promise((r) => setTimeout(r, 0));
  stop();
  const other = createLearningApp();
  const end = other.connect(storage);
  await new Promise((r) => setTimeout(r, 0));
  const restored = other.useApp.getState();
  assert.equal(restored.reader.language, "en");
  assert.ok(restored.reader.focus && restored.reader.slow);
  assert.equal(view(restored).questionIndex, 1);
  assert.deepEqual(restored.answers.parts, [1]);
  end();
});
