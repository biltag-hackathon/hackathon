import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { parseEnv } from "node:util";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const env = parseEnv(readFileSync("apps/web/.env.local", "utf8"));
const url = env.NEXT_PUBLIC_SUPABASE_URL;
assert.equal(new URL(url).hostname, "127.0.0.1");
export const client = () =>
  createClient(url, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
export async function account(role, display_name) {
  const db = client();
  const { data, error } = await db.auth.signUp({
    email: randomUUID() + "@example.com",
    password: randomUUID(),
    options: { data: { role, display_name } },
  });
  assert.ifError(error);
  const id = data.user.id;
  const call = (fn, params = {}) =>
    db.rpc(fn, { expected_user: id, ...params });
  return {
    id,
    db,
    call,
    create: (class_name) => call("create_classroom", { class_name }),
    join: (class_code) => call("join_classroom", { class_code }),
    list: () => call("my_classrooms"),
  };
}
