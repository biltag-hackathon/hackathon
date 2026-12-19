import assert from "node:assert/strict";
import { account, client } from "./local-accounts.mjs";
const [a, b, t, u] = await Promise.all([
  account("student", "Ada"),
  account("student", "Ece"),
  account("teacher", "Deniz"),
  account("teacher", "Ali"),
]);
async function ok(call) {
  const { data, error } = await call;
  assert.ifError(error);
  return data;
}
const room = await ok(t.create("5B"));
const { code } = (await ok(t.list()))[0];
await ok(a.join(code));
await ok(b.join(code));
const settings = {
  grade: 5,
  goal: "learn",
  minutes: 10,
  interests: [],
  devices: ["phone"],
  network: "regular",
  reading: [],
};
const save = (base_revision, share_with) =>
  a.call("learning_profile", { changes: settings, base_revision, share_with });
const args = { room, learner: a.id };
const marks = {
  parts: "shown",
  division: "unknown",
  factor: "checking",
  simplify: "support",
  equal: "shown",
  compare: "unknown",
};
const run = (who, operation = "read", extra = {}) =>
  who.call("skill_map", { ...args, operation, ...extra });
assert.ok((await run(a, "share", { marks })).error);
await ok(save(0, room));
assert.equal(await ok(run(t)), null);
assert.ok((await run(t, "review", { marks })).error);
for (const bad of [
  { ...marks, extra: "text" },
  { ...marks, parts: null },
  { ...marks, parts: "ok" },
  {},
])
  assert.ok((await run(a, "share", { marks: bad })).error);
const shared = await ok(run(a, "share", { marks }));
assert.deepEqual(shared.snapshot, marks);
assert.deepEqual(await ok(run(t)), shared);
assert.ok((await run(u)).error);
assert.ok((await run(b)).error);
assert.ok((await run(b, "read", { expected_user: a.id })).error);
assert.ok(
  (await client().rpc("skill_map", { ...args, expected_user: a.id })).error,
);
assert.ok((await a.db.from("skill_maps").select()).error);
const edit = {
  marks: { ...marks, parts: "support" },
  base_version: shared.version,
};
for (const [user, op] of [
  [a, "review"],
  [t, "share"],
  [t, "remove"],
  [u, "review"],
])
  assert.ok((await run(user, op, edit)).error);
const corrected = await ok(run(t, "review", edit));
assert.deepEqual((await ok(run(a))).reviewed, edit.marks);
assert.deepEqual(corrected.snapshot, marks);
assert.ok((await run(t, "review", edit)).error);
await ok(run(a, "remove", { base_version: corrected.version }));
assert.equal(await ok(run(t)), null);
await ok(run(a, "share", { marks }));
await ok(save(1, null));
assert.ok((await run(t)).error);
await ok(save(2, room));
assert.equal(await ok(run(t)), null);
console.log(
  "OK: voluntary map sharing, teacher correction, access limits, validation, version check and revocation",
);
