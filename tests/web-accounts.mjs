import { chromium } from "playwright";
import { randomUUID } from "node:crypto";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
assert.equal(
  new URL(
    parseEnv(readFileSync("apps/web/.env.local", "utf8"))
      .NEXT_PUBLIC_SUPABASE_URL,
  ).hostname,
  "127.0.0.1",
);
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
try {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  page.setDefaultTimeout(10000);
  const tap = (name) => page.getByRole("button", { name, exact: true }).click();
  const see = (text) => page.getByText(text, { exact: true }).first().waitFor();
  const clickRole = (role) =>
    page.locator("header .accountButton").filter({ hasText: role }).click();
  const logout = async (role) => {
    await clickRole(role);
    await tap("Çıkış yap");
    await see("Giriş yap");
  };
  const password = randomUUID();
  const users = {};
  await page.goto("http://127.0.0.1:3100");
  await page.waitForFunction(() => navigator.serviceWorker?.controller);
  for (const role of ["Öğrenci", "Öğretmen"]) {
    const email = (users[role] = randomUUID() + "@example.com");
    await tap("Giriş yap");
    await tap("Kayıt ol");
    await tap(role);
    await page.getByLabel("Ad soyad").fill("Test " + role);
    await page.getByLabel("E-posta").fill(email);
    await page.getByLabel("Şifre", { exact: true }).fill(password);
    await tap("Hesap oluştur");
    await see("0 / 3 tamamlandı");
    await page
      .locator("header .accountButton")
      .filter({ hasText: role })
      .waitFor();
    if (role === "Öğrenci") {
      await tap("Derse başla");
      await tap("Teste başla");
      for (const [i, answer] of ["B 9", "A dörtte bir", "C on ikide üç"].entries()) {
        await tap(answer);
        await tap(i === 2 ? "Sonucu gör" : "Sonraki soru");
      }
      await see("Eşitlendi");
      await ctx.setOffline(true);
      await page.reload();
      await see("1 / 3 tamamlandı");
      await ctx.setOffline(false);
      const other = await browser.newPage();
      await other.goto("http://127.0.0.1:3100");
      await other.getByText("Giriş yap", { exact: true }).click();
      await other.getByLabel("E-posta").fill(email);
      await other.getByLabel("Şifre", { exact: true }).fill(password);
      await other.locator("form button.submit").click();
      await other.getByText("1 / 3 tamamlandı").waitFor({ timeout: 8000 });
      await other.close();
    } else await see("Ders materyalleri");
    await logout(role);
    await see("0 / 3 tamamlandı");
  }
  for (const role of Object.keys(users)) {
    await page.setViewportSize({ width: 375, height: 790 });
    await tap("Giriş yap");
    await page.getByLabel("E-posta").fill(users[role]);
    await page.getByLabel("Şifre", { exact: true }).fill("invalidpassword");
    await page.locator("form button.submit").click();
    await see("E-posta veya şifre hatalı.");
    await page.getByLabel("Şifre", { exact: true }).fill(password);
    await page.locator("form button.submit").click();
    await page
      .locator("header .accountButton")
      .filter({ hasText: role })
      .waitFor();
    await page.reload();
    await see(role === "Öğrenci" ? "1 / 3 tamamlandı" : "0 / 3 tamamlandı");
    await logout(role);
  }
  console.log(
    "OK: web signup, offline reload, correct role, score isolation, bad password, re-login",
  );
} finally {
  await browser.close();
}
