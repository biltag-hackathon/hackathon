import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { parseEnv } from "node:util";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const config = parseEnv(readFileSync("apps/web/.env.local", "utf8"));
const url = config.NEXT_PUBLIC_SUPABASE_URL;
assert.equal(new URL(url).hostname, "127.0.0.1");
const client = () =>
  createClient(url, config.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
async function signup(role) {
  const db = client();
  const credentials = {
    email: randomUUID() + "@example.com",
    password: randomUUID(),
  };
  const { data, error } = await db.auth.signUp({
    ...credentials,
    options: { data: { role, display_name: "Test " + role } },
  });
  assert.ifError(error);
  const id = data.user.id;
  assert.ok(data.session);
  const profile = await db.from("profiles").select().single();
  assert.ifError(profile.error);
  assert.equal(profile.data.role, role);
  assert.equal(profile.data.id, id);
  return { db, id, credentials };
}
const student = await signup("student");
const teacher = await signup("teacher");
const rpc = (db, id, scores) =>
  db.rpc("sync_scores", { expected_user: id, scores });
assert.deepEqual((await rpc(student.db, student.id, { equal: 3 })).data, {
  equal: 3,
});
assert.deepEqual(
  (await rpc(student.db, student.id, { equal: 1, compare: 0 })).data,
  { equal: 3, compare: 0 },
);
assert.ok((await rpc(student.db, student.id, { equal: 5 })).error);
assert.ok((await rpc(teacher.db, student.id, { parts: 3 })).error);
assert.ok((await rpc(teacher.db, teacher.id, { parts: 3 })).error);
assert.ok((await rpc(student.db, teacher.id, {})).error);
assert.ok((await rpc(client(), student.id, {})).error);
for (const table of ["lesson_scores", "profiles"]) {
  const result = await teacher.db
    .from(table)
    .select()
    .eq(table === "profiles" ? "id" : "owner_id", student.id);
  assert.ifError(result.error);
  assert.deepEqual(result.data, []);
}
assert.ok(
  (
    await student.db
      .from("profiles")
      .update({ role: "teacher" })
      .eq("id", student.id)
  ).error,
);
assert.ifError(
  (await student.db.auth.updateUser({ data: { role: "teacher" } })).error,
);
assert.equal(
  (await student.db.from("profiles").select().single()).data.role,
  "student",
);
assert.ifError((await student.db.auth.signOut({ scope: "local" })).error);
assert.ok(
  (
    await student.db.auth.signInWithPassword({
      ...student.credentials,
      password: "incorrect",
    })
  ).error,
);
assert.ifError(
  (await student.db.auth.signInWithPassword(student.credentials)).error,
);
assert.deepEqual((await rpc(student.db, student.id, {})).data, {
  equal: 3,
  compare: 0,
});
console.log(
  "OK: student, teacher, profile isolation, immutable roles, score policy, logout and login",
);
