import assert from "node:assert/strict";
import { account, client } from "./local-accounts.mjs";
const [t, other, a, b] = await Promise.all([
  account("teacher", "Deniz"),
  account("teacher", "Ece"),
  account("student", "Ada"),
  account("student", "Bora"),
]);
assert.ok((await a.create("Yetkisiz")).error);
assert.ok((await t.create("  ")).error);
assert.ok((await t.create("a".repeat(65))).error);
const created = await t.create("  5-A   Matematik  ");
assert.ifError(created.error);
const initial = await t.list();
assert.ifError(initial.error);
const [room] = initial.data;
assert.equal(room.name, "5-A Matematik");
assert.equal(room.id, created.data);
assert.match(room.code, /^[A-HJ-NP-Z2-9]{8}$/);
assert.deepEqual(room.members, []);
assert.ok((await t.join(room.code)).error);
assert.ok((await a.join("00000000")).error);
assert.ok((await client().rpc("my_classrooms", { expected_user: t.id })).error);
assert.ok((await other.db.rpc("my_classrooms", { expected_user: t.id })).error);
assert.deepEqual((await other.list()).data, []);
assert.deepEqual((await a.list()).data, []);
const formatted =
  room.code.slice(0, 4).toLowerCase() + "-" + room.code.slice(4);
const duplicate = await Promise.all([a.join(formatted), a.join(room.code)]);
assert.deepEqual(duplicate.map((r) => r.data?.joined).sort(), [false, true]);
assert.deepEqual((await b.list()).data, []);
assert.ifError((await b.join(room.code)).error);
assert.deepEqual((await a.list()).data, [
  { id: room.id, name: room.name, teacher: "Deniz" },
]);
assert.deepEqual((await t.list()).data[0].members, ["Ada", "Bora"]);
assert.ifError((await t.create("5-B")).error);
assert.notEqual((await t.list()).data[0].code, room.code);
assert.equal((await a.list()).data.length, 1);
for (const table of ["classrooms", "class_members"]) {
  assert.ok((await a.db.from(table).select()).error);
  assert.ok((await other.db.from(table).select()).error);
}
console.log(
  "OK: role checks, unique codes, roster privacy, concurrent duplicate joins, membership scope",
);
