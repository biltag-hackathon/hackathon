import assert from "node:assert/strict";
import { account, client } from "./local-accounts.mjs";
const [t, other, a, b] = await Promise.all([
  account("teacher", "Deniz"),
  account("teacher", "Mine"),
  account("student", "Ada"),
  account("student", "Mert"),
]);
async function ok(query) {
  const { data, error } = await query;
  assert.ifError(error);
  return data;
}
const classroom = await ok(t.create("5A")),
  second = await ok(t.create("5B")),
  foreign = await ok(other.create("6A"));
const [room] = (await ok(t.list())).filter((r) => r.id === classroom);
const list = (who) => ok(who.call("my_courses"));
const topics = [
  { title: "Buharlaşma", body: "Su ısı alır." },
  { title: "Yoğuşma", body: "Su buharı ısı verir." },
];
const args = { lesson_title: "Fen", topics, room_ids: [classroom] };
assert.ok((await a.call("create_course", args)).error);
assert.ok((await other.call("create_course", args)).error);
assert.ok(
  (await t.call("create_course", { ...args, room_ids: [classroom, foreign] }))
    .error,
);
assert.ok((await t.call("create_course", { ...args, topics: [] })).error);
assert.ok(
  (
    await t.call("create_course", {
      ...args,
      topics: [{ title: "X", body: " \n " }],
    })
  ).error,
);
assert.equal((await list(t)).courses.length, 0);
const lesson_id = await ok(t.call("create_course", args));
assert.deepEqual(await list(a), { courses: [], rooms: [] });
await ok(a.join(room.code));
assert.deepEqual((await list(a)).courses[0].topics, topics);
const assign = (who, room_ids) =>
  who.call("assign_course", { lesson_id, room_ids });
assert.ok((await assign(other, [foreign])).error);
assert.ok((await assign(t, [second, foreign])).error);
assert.ok((await assign(a, [second])).error);
assert.equal((await list(t)).courses[0].rooms.length, 1);
await ok(assign(t, [second, second, classroom]));
assert.equal((await list(t)).courses[0].rooms.length, 2);
assert.deepEqual((await list(a)).courses[0].rooms, [
  { id: classroom, name: "5A" },
]);
assert.deepEqual((await list(other)).courses, []);
assert.deepEqual((await list(b)).courses, []);
const draft = await ok(
  t.call("create_course", { ...args, lesson_title: "Taslak", room_ids: [] }),
);
assert.equal((await list(a)).courses.length, 1);
await ok(t.call("assign_course", { lesson_id: draft, room_ids: [classroom] }));
assert.equal((await list(a)).courses.length, 2);
assert.ok((await a.call("my_courses", { expected_user: t.id })).error);
assert.ok((await client().rpc("my_courses", { expected_user: a.id })).error);
for (const table of ["courses", "course_assignments", "course_topics"])
  assert.ok((await b.db.from(table).select()).error);
console.log(
  "OK: ordered topics, atomic assignment, unassigned courses, late membership, roles and privacy",
);

const homework = {
  room: classroom,
  recipient: a.id,
  title: "Su döngüsü",
  body: "Bir örnek yaz.",
};
const personal = (who, fields = {}) =>
  who.call("assign_student_homework", { ...homework, ...fields });
assert.ok((await personal(other)).error);
assert.ok((await personal(a)).error);
assert.ok((await personal(t, { recipient: b.id })).error);
assert.ok((await personal(t, { recipient: null })).error);
await ok(b.join(room.code));
const first = await ok(personal(t));
const secondTask = await ok(personal(t, { recipient: b.id, title: "Yağmur" }));
const [studentA, studentB, teacher] = await Promise.all([
  list(a),
  list(b),
  list(t),
]);
for (const [user, own, hidden] of [
  [studentA, first, secondTask],
  [studentB, secondTask, first],
]) {
  assert.ok(user.courses.some((c) => c.id === lesson_id));
  assert.equal(
    user.courses.find((c) => c.id === own).topics[0].body,
    homework.body,
  );
  assert.ok(!user.courses.some((c) => c.id === hidden));
}
assert.equal(
  teacher.courses.filter((c) => [first, secondTask].includes(c.id)).length,
  2,
);
console.log("OK: individual homework is scoped to each class member");
