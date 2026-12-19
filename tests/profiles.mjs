import assert from "node:assert/strict";
import { account, client } from "./local-accounts.mjs";
const [a, b, t, other] = await Promise.all([
  account("student", "Ada"),
  account("student", "Bora"),
  account("teacher", "Deniz"),
  account("teacher", "Ece"),
]);
async function ok(result) {
  const { data, error } = await result;
  assert.ifError(error);
  return data;
}
const room = await ok(t.create("5A"));
const settings = {
  grade: 5,
  goal: "review",
  minutes: 20,
  interests: ["sports", "music"],
  devices: ["phone"],
  network: "limited",
  reading: ["large"],
};
const read = () => ok(a.call("learning_profile"));
const save = (base_revision, changes, share_with = null) =>
  a.call("learning_profile", { base_revision, changes, share_with });
assert.equal((await read()).revision, 0);
assert.ok((await save(0, settings, room)).error);
await ok(a.join((await ok(t.list()))[0].code));
for (const invalid of [
  { grade: 18 },
  { minutes: 0 },
  { reading: ["other"] },
  { role: "teacher" },
  { goal: null },
  { devices: ["none", "phone"] },
  { network: "fast" },
]) {
  assert.ok((await save(0, { ...settings, ...invalid })).error);
}
assert.equal((await ok(save(0, settings))).revision, 1);
assert.equal((await ok(save(0, settings))).revision, 1);
assert.deepEqual(await ok(t.call("shared_plans")), []);
assert.ok((await b.call("learning_profile", { expected_user: a.id })).error);
assert.ok((await t.call("learning_profile")).error);
assert.ok((await a.call("shared_plans")).error);
assert.ok(
  (await client().rpc("learning_profile", { expected_user: a.id })).error,
);
assert.ok((await b.db.from("learning_profiles").select()).error);
assert.equal((await ok(save(1, settings, room))).revision, 2);
const plan = {
  learner: a.id,
  room,
  base_revision: 2,
  grade: 6,
  goal: "learn",
  minutes: 30,
};
assert.deepEqual(await ok(t.call("shared_plans")), [
  {
    id: a.id,
    name: "Ada",
    classId: room,
    revision: 2,
    grade: 5,
    goal: "review",
    minutes: 20,
  },
]);
assert.deepEqual(await ok(other.call("shared_plans")), []);
assert.ok((await other.call("update_shared_plan", plan)).error);
await ok(t.call("update_shared_plan", plan));
assert.ok((await t.call("update_shared_plan", plan)).error);
const stale = await ok(save(2, { ...settings, minutes: 10 }, room));
assert.equal(stale.conflict, true);
assert.deepEqual(stale.settings, {
  ...settings,
  grade: 6,
  minutes: 30,
  goal: "learn",
});
assert.equal((await ok(save(3, stale.settings))).revision, 4);
assert.deepEqual(await ok(t.call("shared_plans")), []);
assert.ok(
  (await t.call("update_shared_plan", { ...plan, base_revision: 4 })).error,
);
console.log(
  "OK: student isolation, validation, optional teacher access, revocation, stale edits and safe retry",
);
