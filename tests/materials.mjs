import assert from "node:assert/strict";
import { account, client } from "./local-accounts.mjs";
const [teacher, foreign, student, other] = await Promise.all([
  account("teacher", "Ada"),
  account("teacher", "Can"),
  account("student", "Ece"),
  account("student", "Bora"),
]);
const ok = async (query) => {
  const { data, error } = await query;
  assert.ifError(error);
  return data;
};
const room = await ok(teacher.create("5M"));
const outside = await ok(foreign.create("5N"));
const material = {
  goal: "Kesirleri oku",
  refs: ["Sayfa 1"],
  notes: ["Parçaları say", "", "Denk kesirleri bul"],
};
const args = {
  lesson_title: "Kesirler",
  room_ids: [room],
  topics: [{ title: "Kesirler", body: "Payda parça sayısını belirtir." }],
  material,
};
const name = "create_material_course";
const read = async (who) => (await ok(who.call("my_courses"))).courses;
for (const who of [student, foreign])
  assert.ok((await who.call(name, args)).error);
assert.ok(
  (await teacher.call(name, { ...args, room_ids: [room, outside] })).error,
);
for (const m of [
  { ...material, goal: " " },
  { ...material, refs: [] },
  { ...material, notes: [true, "", ""] },
  { ...material, raw: "file" },
])
  assert.ok((await teacher.call(name, { ...args, material: m })).error);
assert.deepEqual(await read(teacher), []);
const id = await ok(teacher.call(name, args));
assert.deepEqual(await read(student), []);
await ok(student.join((await ok(teacher.list()))[0].code));
assert.equal((await read(student))[0].id, id);
assert.deepEqual((await read(student))[0].material, material);
assert.deepEqual((await read(teacher))[0].material, material);
assert.deepEqual(await read(other), []);
assert.deepEqual(await read(foreign), []);
assert.ok(
  (await other.call("my_courses", { expected_user: student.id })).error,
);
assert.ok((await teacher.call("visible_course_library")).error);
assert.ok(
  (await client().rpc(name, { ...args, expected_user: teacher.id })).error,
);
console.log(
  "OK: material creation, validation, assignment, membership and access limits",
);
