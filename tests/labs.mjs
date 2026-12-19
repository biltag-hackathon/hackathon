import assert from "node:assert/strict";
import { account, client } from "./local-accounts.mjs";
const [s, x, t, u] = await Promise.all([
  account("student", "Ada"),
  account("student", "Ece"),
  account("teacher", "Deniz"),
  account("teacher", "Ekin"),
]);
async function ok(req) {
  const { data, error } = await req;
  assert.ifError(error);
  return data;
}
const room = await ok(t.create("Fen"));
const action = (who, args = {}) => who.call("lab_reports", args);
const post = {
  room,
  operation: "send",
  experiment: "fall",
  variable: 0,
  first_values: [0, 0],
  second_values: [2, 0],
  before_ok: false,
  after_ok: true,
};
for (const who of [s, t, u]) assert.ok((await action(who, post)).error);
await ok(s.join((await ok(t.list()))[0].code));
await ok(x.join((await ok(t.list()))[0].code));
for (const bad of [
  { experiment: "wrong" },
  { variable: 1 },
  { second_values: [0, 0] },
  { first_values: [null, 0] },
  { second_values: [2, 1] },
  { first_values: [0, 2] },
  { expected_user: x.id },
  { experiment: "leaf", variable: 1, second_values: [0, 2] },
]) {
  assert.ok((await action(s, { ...post, ...bad })).error, JSON.stringify(bad));
}
const [initial] = await ok(action(s, post));
const [current] = await ok(action(s, { ...post, before_ok: true }));
assert.notEqual(initial.id, current.id);
assert.deepEqual(await ok(action(t)), [current]);
assert.deepEqual(await ok(action(u)), []);
assert.deepEqual(await ok(action(x)), []);
assert.ok((await s.db.from("lab_submissions").select()).error);
assert.ok((await client().rpc("lab_reports", { expected_user: s.id })).error);
for (const who of [t, x])
  assert.ok(
    (await action(who, { operation: "remove", submission: current.id })).error,
  );
assert.ok(
  (await action(s, { operation: "remove", submission: initial.id })).error,
);
await ok(action(s, { operation: "remove", submission: current.id }));
assert.deepEqual(await ok(action(t)), []);
console.log(
  "OK: member-only submissions, paired settings, role isolation, replacement and revocation",
);
