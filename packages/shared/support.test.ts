import { test } from "node:test";
import assert from "node:assert/strict";
import { defaults as readerDefaults } from "./src/reader";
import {
  applySupportNeeds,
  describeNeeds,
  parseContext,
  toggleSupportNeed,
} from "./src/support";
import {
  signLibrary,
  signsForLesson,
  signsForQuiz,
  signsForText,
} from "./src/sign-language";

test("support profile presets activate accurate UI flags and compose cleanly", () => {
  const deaf = applySupportNeeds(["deaf"], readerDefaults);
  assert.equal(deaf.sign, true);
  assert.equal(deaf.captions, true);
  assert.equal(deaf.contrast, false);

  const combined = applySupportNeeds(["deaf", "dyslexia"], {
    ...readerDefaults,
    language: "en",
  });
  assert.equal(combined.sign, true);
  assert.equal(combined.readable, true);
  assert.equal(combined.spacing, true);
  assert.equal(combined.slow, true);
  assert.equal(combined.language, "en");

  const switched = applySupportNeeds(["low_vision"], combined);
  assert.equal(switched.sign, false);
  assert.equal(switched.contrast, true);
  assert.equal(switched.descriptions, true);
  assert.equal(switched.large, true);

  const reset = applySupportNeeds(["none"], switched);
  assert.deepEqual(reset, { ...readerDefaults, language: "en" });
});

test("toggleSupportNeed keeps none exclusive and describes active needs", () => {
  const a = toggleSupportNeed([], "deaf");
  assert.deepEqual(a, ["deaf"]);
  const b = toggleSupportNeed(a, "motor");
  assert.deepEqual(b, ["deaf", "motor"]);
  assert.match(describeNeeds(b), /İşitme desteği/);
  assert.match(describeNeeds(b), /Hareket kolaylığı/);
  const none = toggleSupportNeed(b, "none");
  assert.deepEqual(none, ["none"]);
  assert.equal(describeNeeds(none), "Standart görünüm");
  assert.deepEqual(toggleSupportNeed(none, "adhd"), ["adhd"]);
});

test("parseContext validates malformed stored values safely", () => {
  const parsed = parseContext(
    JSON.stringify({
      needs: ["deaf", "invalid"],
      interests: ["sports", 42],
      customHobby: "  Satranç  ",
      grade: 6,
      minutes: 30,
      goal: "exam",
      completed: true,
    }),
  );
  assert.deepEqual(parsed.needs, ["deaf"]);
  assert.deepEqual(parsed.interests, ["sports"]);
  assert.equal(parsed.grade, 6);
  assert.equal(parsed.minutes, 30);
  assert.equal(parsed.goal, "exam");
  assert.equal(parsed.completed, true);
});

test("sign language cues return valid SVG illustrations for lessons, quizzes, and text", () => {
  assert.ok(signLibrary.length >= 14);
  for (const cue of signLibrary) {
    assert.match(cue.svg, /^<svg /);
    assert.ok(cue.motion.length > 10);
  }
  assert.equal(signsForLesson(0)[0].id, "kesir");
  assert.equal(signsForLesson(1)[0].id, "esit");
  assert.equal(signsForLesson(2)[0].id, "buyuk");
  assert.equal(signsForQuiz(false, false).length, 4);
  assert.equal(signsForQuiz(true, true)[0].id, "dogru");
  assert.equal(signsForQuiz(true, false)[0].id, "tekrar");
  assert.ok(signsForText("Pay ve payda büyük mü eşit mi?").some((s) => s.id === "pay"));
});
