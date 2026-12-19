import test from "node:test";
import assert from "node:assert/strict";
import { poll, setForeground } from "./src/polling";

test("automatic refresh pauses in the background and resumes without a burst", (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  let calls = 0;
  const timer = poll(() => calls++, 15000);
  try {
    t.mock.timers.tick(15000);
    assert.equal(calls, 1);
    setForeground(false);
    t.mock.timers.tick(90000);
    assert.equal(calls, 1);
    setForeground(true);
    t.mock.timers.tick(15000);
    assert.equal(calls, 2);
  } finally {
    clearInterval(timer);
    setForeground(true);
  }
});
