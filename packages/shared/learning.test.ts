import { test } from "node:test";
import assert from "node:assert/strict";
import {
  steps,
  select,
  defaults,
  levelFor,
  exampleFor,
  studyPlan,
} from "./src/learning";

test("No device is exclusive, choices can be changed", () => {
  const devices = steps[1].fields[1];
  const base = select(defaults, devices, "phone");
  const none = select(base, devices, "none");
  assert.deepEqual(none.devices, ["none"]);
  assert.deepEqual(select(none, devices, "shared").devices, ["shared"]);
  assert.deepEqual(base.devices, ["phone"]);
});
test("Fraction level only includes completed tests, including zero", () => {
  assert.equal(levelFor({}).total, 0);
  assert.equal(levelFor({ parts: 0 }).title, "Temel tekrar");
  assert.equal(levelFor({ parts: 2, equal: 3 }).total, 6);
  assert.equal(levelFor({ parts: 3, equal: 1 }).next, 1);
  assert.equal(
    levelFor({ parts: 3, equal: 3, compare: 3 }).title,
    "İyi ilerliyorsun",
  );
});
test("Time budget and personal examples", () => {
  assert.equal(studyPlan({ ...defaults, minutes: 20 }), "2 × 10 dakika");
  assert.match(exampleFor(0, { ...defaults, interests: ["sports"] }), /şut/);
  assert.match(exampleFor(1), /Altı/);
});
