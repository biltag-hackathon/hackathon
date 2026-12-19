// Türk İşaret Dili: seçilen metin gerçek sözlük videolarıyla oynar, cihaza
// kaydedilen videolar internetsiz de oynar. İnternet ve yerel arka uç (8100) gerekir.
import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 } });
  const p = await ctx.newPage();
  p.setDefaultTimeout(15000);
  p.on("pageerror", (e) => console.error(e));
  const tap = (name) => p.getByRole("button", { name, exact: true }).click();
  await p.goto("http://127.0.0.1:3100");
  await tap("Derse başla");

  const select = () =>
    p.evaluate(() => {
      const el = [...document.querySelectorAll("#icerik article p")].find(
        (x) => x.textContent.length > 40,
      );
      const r = document.createRange();
      r.selectNodeContents(el);
      getSelection().removeAllRanges();
      getSelection().addRange(r);
    });
  const video = () =>
    p.locator(".tidStage video:not(.tidPreload)").evaluate(async (v) => {
      for (let i = 0; i < 60 && v.readyState < 2; i++) await new Promise((r) => setTimeout(r, 250));
      return { src: v.currentSrc, ready: v.readyState };
    });

  // Gerçek sözlük videosu oynar ve kelimeler ilerler
  await select();
  await tap("İşaretle anlat");
  await p.getByRole("heading", { name: "Erişim asistanı" }).waitFor();
  const online = await video();
  assert.match(online.src, /^https:\/\/tidsozluk\.aile\.gov\.tr\/vidz_proc\/\d+\/degiske\//);
  assert.ok(online.ready >= 2, "video yüklenmedi");
  await p.waitForFunction(() => !document.querySelector(".tidCount")?.textContent.startsWith("1 /"));

  // Cihaza kaydet, interneti kes, yeniden aç: kayıtlı video oynar
  await p.getByRole("button", { name: /cihaza kaydet/ }).click();
  await p.getByText("Bu metnin işaretleri cihazda, internetsiz de oynar.").waitFor({ timeout: 60000 });
  await tap("Paneli kapat");
  await ctx.setOffline(true);
  await select();
  await tap("İşaretle anlat");
  const offline = await video();
  assert.match(offline.src, /^blob:/);
  assert.ok(offline.ready >= 2, "kayıtlı video internetsiz oynamadı");
  await ctx.setOffline(false);
  console.log("OK: TİD video, sırayla oynatma, cihaza kaydet, internetsiz oynatma");
} finally {
  await browser.close();
}
