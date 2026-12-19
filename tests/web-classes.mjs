import { chromium } from "playwright";
import { randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import assert from "node:assert/strict";

const env = parseEnv(readFileSync("apps/web/.env.local", "utf8"));
assert.equal(new URL(env.NEXT_PUBLIC_SUPABASE_URL).hostname, "127.0.0.1");
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
const id = randomUUID().slice(0, 8);
const password = randomUUID().slice(0, 13);
const mobile = process.env.IOS_DEVICE;
const url = "http://127.0.0.1:3100";
const tap = (page, name) =>
  page.getByRole("button", { name, exact: true }).click();
const see = (page, text) =>
  page.getByText(text, { exact: true }).first().waitFor();
async function register(role, name, width) {
  const page = await browser.newPage({
    viewport: { width, height: 830 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  page.setDefaultTimeout(8000);
  await page.goto(url);
  await tap(page, "Giriş yap");
  await tap(page, "Kayıt ol");
  await tap(page, role === "teacher" ? "Öğretmen" : "Öğrenci");
  await page.getByLabel("Ad soyad").fill(name);
  await page.getByLabel("E-posta").fill(role + id + "@example.com");
  await page.getByLabel("Şifre", { exact: true }).fill(password);
  await tap(page, "Hesap oluştur");
  await tap(page, "Sınıflarım");
  return page;
}
function ios(role, value, room) {
  console.log("iOS", role);
  execFileSync(
    "maestro",
    [
      "--device",
      mobile,
      "test",
      "-e",
      "ROLE=" + role,
      "-e",
      "EMAIL=" + role + id + "@example.com",
      "-e",
      "PASSWORD=" + password,
      "-e",
      "VALUE=" + value,
      "-e",
      "CLASS_NAME=" + room,
      "tests/ios-classes.yaml",
    ],
    { stdio: "inherit", timeout: 150000 },
  );
}
try {
  const t = await register("teacher", "Deniz", 1200);
  const s = await register("student", "Ada", 375);
  await t.getByLabel("Sınıf adı").fill("5-A Matematik");
  await tap(t, "Sınıf oluştur");
  await see(t, "5-A Matematik");
  const code = await t.locator(".roomCode strong").innerText();
  await tap(t, "Kopyala");
  assert.equal(
    await t.evaluate(() => navigator.clipboard.readText()),
    code.replace("-", ""),
  );
  await s.getByLabel("Sınıf kodu").fill("00000000");
  await tap(s, "Sınıfa katıl");
  await s.locator(".classError").waitFor();
  if (mobile) {
    ios("student", code.replace("-", ""), "5-A Matematik");
    await tap(s, "Yenile");
  } else {
    await s.getByLabel("Sınıf kodu").fill(code.toLowerCase());
    await tap(s, "Sınıfa katıl");
  }
  await see(s, "5-A Matematik");
  await s.getByLabel("Sınıf kodu").fill(code);
  await tap(s, "Sınıfa katıl");
  await see(s, "Bu sınıfa zaten üyesin.");
  assert.equal(await s.locator(".roomCode").count(), 0);
  await tap(t, "Yenile");
  await tap(t, "1 öğrenci");
  await see(t, "Ada");
  if (mobile) {
    ios("teacher", "Fen 5B", "Fen 5B");
    await tap(t, "Yenile");
    await see(t, "Fen 5B");
    const second = await t
      .locator(".room")
      .filter({ hasText: "Fen 5B" })
      .locator("strong")
      .innerText();
    await s.getByLabel("Sınıf kodu").fill(second);
    await tap(s, "Sınıfa katıl");
    await see(s, "Fen 5B");
  }
  await s.reload();
  await tap(s, "Sınıflarım");
  await see(s, "Öğretmen · Deniz");
  for (const page of [s, t]) {
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (process.env.CAPTURE)
      await page.screenshot({
        path:
          "/tmp/esit-class-" + (page === t ? "teacher" : "student") + ".png",
      });
  }
  await s.context().setOffline(true);
  await s.reload();
  await tap(s, "Sınıflarım");
  await see(s, "5-A Matematik");
  console.log(
    "OK: class creation, clipboard, join, duplicate, roster, reload, offline class names",
  );
} finally {
  await browser.close();
}
