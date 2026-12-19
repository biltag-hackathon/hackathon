import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const status = JSON.parse(
  execFileSync("supabase", ["status", "-o", "json"], { encoding: "utf8" }),
);
const key = status.PUBLISHABLE_KEY || status.ANON_KEY;
const url = status.API_URL;
if (!key || !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(url))
  throw Error("Yerel Supabase adresi veya istemci anahtarı bulunamadı.");
const marker = "# EşitAI local Supabase";
for (const [app, prefix] of [
  ["web", "NEXT_PUBLIC"],
  ["mobile", "EXPO_PUBLIC"],
]) {
  const path = "apps/" + app + "/.env.local";
  if (existsSync(path) && !readFileSync(path, "utf8").startsWith(marker))
    throw Error(path + " zaten var. Elle yapılan ayarlar korundu.");
  writeFileSync(
    path,
    [
      marker,
      prefix + "_SUPABASE_URL=" + url,
      prefix + "_SUPABASE_PUBLISHABLE_KEY=" + key,
      "",
    ].join("\n"),
    { mode: 0o600 },
  );
}
console.log("Web ve mobil için yerel Supabase ayarları hazır.");
