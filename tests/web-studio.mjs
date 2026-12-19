import { account, browser, tap, see } from "./browser-accounts.mjs";
import assert from "node:assert/strict";

const context = await browser.newContext({
  viewport: { width: 1280, height: 820 },
});
const p = await context.newPage();
p.setDefaultTimeout(8500);
const errors = [];
p.on("pageerror", (err) => errors.push(err.message));
const nav = (name) => tap(p.locator("header nav"), name);
const button = (name) => p.getByRole("button", { name, exact: true });
async function fit() {
  for (const width of [1360, 1024, 768, 390, 320]) {
    await p.setViewportSize({ width, height: 800 });
    assert.ok(
      await p.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          [...document.querySelectorAll("main button")].every(
            (b) => !b.clientWidth || b.scrollWidth <= b.clientWidth + 2,
          ),
      ),
      "layout " + width,
    );
  }
  await p.setViewportSize({ width: 1280, height: 820 });
}
try {
  await p.goto("http://127.0.0.1:3100");
  await p.waitForFunction(() => !!navigator.serviceWorker.controller);
  await context.setOffline(true);
  await p.reload();
  await nav("Kütüphane");
  assert.equal(await p.locator(".topicCard").count(), 27);
  await p.getByLabel("Konu ara").fill("donguler");
  assert.equal(await p.locator(".topicCard").count(), 1);
  await tap(p, "Döngüler kaydet");
  await p.getByLabel("Konu ara").fill("");
  await tap(p, "Kaydettiklerim");
  await p.locator(".topicCard").click();
  await tap(p, "Teste başla");
  await fit();
  await p.locator(".option").filter({ hasText: "15" }).click();
  await tap(p, "Sonraki soru");
  await p.reload();
  await tap(p, "Devam et");
  await tap(p, "Teste devam et");
  await p.locator(".option").filter({ hasText: "12" }).click();
  await tap(p, "Sonucu gör");
  await see(p, "2 / 2 doğru");
  await nav("İlerlemem");
  await see(p, "1 / 27 konu");
  await nav("Oyunlar");
  for (const name of ["Yörünge Pilotu", "Ada Robotu", "Küp Atölyesi"]) {
    await p.getByRole("button", { name: new RegExp(name) }).click();
    await p.locator(".gameStage canvas").waitFor();
    await fit();
    for (let i = 0; i < 5; i++) {
      const choices = p.locator("[data-choice]");
      if (name === "Yörünge Pilotu") {
        const [x, op, y] = (
          await p.locator(".gameControls h2").innerText()
        ).split(" ");
        const answer = {
          "+": Number(x) + Number(y),
          "−": x - y,
          "×": x * y,
          "÷": x / y,
        }[op];
        await tap(p, String(answer));
      } else if (name === "Ada Robotu") {
        await tap(p, "Çözümü gör");
        const moves = (await p.locator(".gameHint").innerText()).split(" ");
        for (const move of moves)
          await choices.nth(["↑", "→", "↓", "←"].indexOf(move)).click();
        await tap(p, "Çalıştır");
      } else {
        const plan = (await p.locator(".gameControls h2").innerText())
          .split("·")
          .map(Number);
        for (const [j, h] of plan.entries())
          for (let n = 0; n < h; n++) await choices.nth(j).click();
        await tap(p, "Kontrol et");
      }
      if (i < 4) await tap(p, "Sonraki tur");
      else await button("Yeniden oyna").waitFor();
    }
    await p.locator(".gameHeader button").click();
  }
  await p.reload();
  await nav("İlerlemem");
  await see(p, "15 / 15 tur");
  await context.setOffline(false);
  const s = await account("student", "Ada", 1210, context);
  await s.login();
  await see(s.page, "0 / 27 konu");
  await tap(s.page.locator("nav"), "Kütüphane");
  await tap(s.page, "Kaydettiklerim");
  await see(s.page, "Bu seçimde kayıtlı konu yok");
  assert.deepEqual(errors, []);
  console.log(
    "OK: offline library, search, bookmarks, resume, three 3D games × five rounds, 5 widths, account isolation",
  );
} finally {
  await browser.close();
}
