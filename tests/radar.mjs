import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { account, client } from "./local-accounts.mjs";
const [t, u, s, x] = await Promise.all([
  account("teacher", "Deniz"),
  account("teacher", "Yunus"),
  account("student", "Ada"),
  account("student", "Ece"),
]);
async function ok(task) {
  const r = await task;
  assert.ifError(r.error);
  return r.data;
}
async function deny(task) {
  assert.ok((await task).error);
}
const room = await ok(t.create("5A")),
  other = await ok(u.create("5B"));
const join = async (a, owner) => ok(a.join((await ok(owner.list()))[0].code));
await join(s, t);
await join(x, t);
await join(s, u);
const read = async (owner = t) =>
  (await ok(owner.call("teacher_radar"))).rooms[0];
const first = async () => (await read()).pupils.find((v) => v.id === s.id);
const share = (operation = "read", extra = {}) =>
  s.call("radar_share", { operation, room, ...extra });
await deny(client().rpc("teacher_radar", { expected_user: t.id }));
await deny(s.call("teacher_radar"));
await deny(u.call("teacher_radar", { expected_user: t.id }));
await deny(t.db.from("radar_shares").select());
await deny(share());
const settings = {
  grade: 5,
  minutes: 10,
  goal: "learn",
  reading: ["focus"],
  devices: ["shared"],
  network: "school",
  interests: ["sports"],
};
const change = (base_revision, share_with, minutes = 10) =>
  ok(
    s.call("learning_profile", {
      base_revision,
      share_with,
      changes: { ...settings, minutes },
    }),
  );
await change(0, room);
await ok(s.call("sync_scores", { scores: { parts: 0, compare: 3 } }));
assert.equal((await first()).summary, null);
const args = {
  fields: ["scores", "methods"],
  revision: 1,
  pairs: [
    [2, 1, 3],
    [0, 0, 0],
  ],
};
for (const bad of [
  { room: other },
  { expected_user: x.id },
  { fields: ["interests"] },
  { revision: 2 },
  {
    pairs: [
      [2, 1, 5],
      [0, 0, 0],
    ],
  },
  {
    pairs: [
      ["x", 0, 0],
      [0, 0, 0],
    ],
  },
  {
    pairs: [
      [0, 0, null],
      [0, 0, 0],
    ],
  },
])
  await deny(share("share", { ...args, ...bad }));
const a = await ok(share("share", args));
assert.deepEqual((await first()).summary, {
  scores: { parts: 0, compare: 3 },
  methods: args.pairs,
});
assert.equal((await read(u)).pupils[0].summary, null);
await ok(s.call("sync_scores", { scores: { parts: 2 } }));
const refreshed = await ok(
  share("share", { ...args, base_version: a.version }),
);
assert.deepEqual(refreshed.summary.prior.scores, { parts: 0, compare: 3 });
assert.equal((await first()).summary.scores.parts, 2);
await change(1, room, 15);
assert.equal((await ok(share())).version, refreshed.version);
const b = await ok(
  share("share", {
    fields: ["reading", "access"],
    revision: 2,
    base_version: refreshed.version,
  }),
);
assert.deepEqual((await first()).summary, {
  reading: ["focus"],
  access: { devices: ["shared"], network: "school" },
});
await deny(share("remove", { base_version: a.version }));
await ok(share("remove", { base_version: b.version }));
assert.equal((await first()).summary, null);
await ok(share("share", { ...args, revision: 2 }));
await change(2, other);
assert.equal((await first()).summary, null);
await ok(t.call("book_desk", { room, operation: "add", nickname: "Kuş" }));
assert.equal((await read()).pupils.filter((r) => r.paper).length, 1);
const post = {
  room,
  token: randomUUID(),
  title: "Yarım ve çeyrek",
  body: "Bir bütün çiz.",
};
for (const a of [u, s]) await deny(a.call("radar_homework", post));
const [id, again] = await Promise.all([
  ok(t.call("radar_homework", post)),
  ok(t.call("radar_homework", post)),
]);
assert.equal(id, again);
await deny(t.call("radar_homework", { ...post, title: "Farklı ödev" }));
assert.equal((await read()).courses, 1);
assert.equal((await ok(s.call("my_courses"))).courses[0].id, id);
console.log(
  "OK: separate consent, revocation, class isolation, validated method totals, paper roster and idempotent homework",
);
