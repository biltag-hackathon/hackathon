import { account, browser, tap, see } from "./browser-accounts.mjs";
import assert from "node:assert/strict";
try {
  const context = await browser.newContext();
  const a = await account("student", "Ada", 390, context);
  const b = await account("student", "Ece", 390, context);
  const access = async (p) => {
    await tap(p, "Asistan");
    await tap(p, "SMS ve telefon");
    await see(p, "Eğitim erişim asistanı");
  };
  const logout = async (p) => {
    await p.locator("header .accountButton").click();
    await tap(p, "Çıkış yap");
    await see(p, "Giriş yap");
  };
  const experiment = async (p) => {
    await tap(p, "Lab");
    await p.getByRole("button", { name: /Serbest düşüş/ }).click();
  };
  const p = a.page;
  await a.login();
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  await access(p);
  await see(p, "Geçmiş eşitlendi.");
  await tap(p, "SMS");
  await tap(p, "Soru sor");
  await p.getByText(/Operatör ücreti/).waitFor();
  await context.setOffline(true);
  await experiment(p);
  await p.locator(".labChoice").first().click();
  await tap(p, "İlk ölçümü al");
  await see(p, "Bu cihazda kayıtlı");
  await p.reload();
  await experiment(p);
  await see(p, "Düşme süresi · 1,01 s");
  await context.setOffline(false);
  await logout(p);
  await experiment(p);
  await p.locator(".labChoice").first().waitFor();
  assert.equal(await p.getByText(/1,01 s/).count(), 0);
  await b.login();
  await experiment(b.page);
  await b.page.locator(".labChoice").first().waitFor();
  assert.equal(await b.page.getByText(/1,01 s/).count(), 0);
  await access(b.page);
  await see(b.page, "Geçmiş eşitlendi.");
  await tap(b.page, "SMS");
  assert.equal(await b.page.getByText(/Operatör ücreti/).count(), 0);
  await logout(b.page);
  await a.login();
  await access(p);
  await p.getByText(/Operatör ücreti/).waitFor();
  await experiment(p);
  await see(p, "Düşme süresi · 1,01 s");
  console.log(
    "OK: lab & SMS drafts persist across reconnect and account changes. Guest and second student isolated.",
  );
} finally {
  await browser.close();
}
