import assert from "node:assert/strict";
import { account, client } from "./local-accounts.mjs";
const [t, u, s, x] = await Promise.all([
  account("teacher", "Can"),
  account("teacher", "Ali"),
  account("student", "Ada"),
  account("student", "Ece"),
]);
async function ok(request) {
  const { data, error } = await request;
  assert.ifError(error);
  return data;
}
const room = await ok(t.create("5-A"));
await ok(s.join((await ok(t.list()))[0].code));
const desk = (operation = "read", extra = {}, who = t) =>
  who.call("book_desk", { room, operation, ...extra });
const mine = () => ok(s.call("my_booklets"));
for (const who of [u, s, x]) assert.ok((await desk("read", {}, who)).error);
assert.ok(
  (await client().rpc("book_desk", { room, expected_user: t.id })).error,
);
assert.ok((await t.db.from("booklets").select()).error);
const roster = await ok(desk("add", { nickname: "Kuş" }));
const paper = roster.find((row) => row.paper);
assert.ok(paper && roster.length === 2);
assert.equal(roster[0].marks, null);
const args = { learner: s.id, focus: ["parts", "factor", "equal"], week: 1 };
for (const bad of [
  { learner: x.id },
  { focus: ["parts", "parts", "equal"] },
  { week: 2 },
  { focus: null },
  { focus: ["parts", "other", "equal"] },
]) {
  assert.ok((await desk("approve", { ...args, ...bad })).error);
}
await ok(desk("approve", { ...args, learner: paper.id }));
const approved = await ok(desk("approve", args));
const id = approved.find((row) => !row.paper).books[0].id;
assert.ok((await desk("approve", { ...args, week: 2 })).error);
assert.deepEqual(await mine(), []);
const answers = { learner: s.id, book: id, choices: [0, 1, 2, 0, -1, 1] };
for (const bad of [
  { learner: paper.id },
  { choices: [0, 1, 2, 0, 0, null] },
  { choices: [3, 2, 1, 2, 1, 2] },
  { choices: [] },
  { book: null },
])
  assert.ok((await desk("verify", { ...answers, ...bad })).error);
const submissions = await Promise.all([
  desk("verify", answers),
  desk("verify", answers),
]);
assert.equal(submissions.filter((r) => !r.error).length, 1);
assert.deepEqual((await mine())[0].answers, answers.choices);
assert.ok((await x.call("my_booklets", { expected_user: s.id })).error);
assert.deepEqual(await ok(x.call("my_booklets")), []);
await ok(desk("approve", { ...args, week: 2 }));
console.log(
  "OK: roster, paper-only learner, scope, approval, blank answers, concurrent verification and profile",
);
