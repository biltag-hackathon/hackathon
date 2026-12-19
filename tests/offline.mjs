import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
try {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(5500);
  p.on("pageerror", (e) => console.error(e));
  const tap = (name) => p.getByRole("button", { name, exact: true }).click();
  await p.goto("http://127.0.0.1:3100");
  await p.getByText("Kesirlerin dünyası").waitFor();
  await p.waitForFunction(() => navigator.serviceWorker?.controller);

  await ctx.setOffline(true);
  await tap("Derse başla");
  await tap("Teste başla");
  await tap("B 9");
  await tap("Sonraki soru");
  await p.reload();
  await tap("Devam et");
  await tap("Teste devam et");
  await tap("A dörtte bir");
  await tap("Sonraki soru");
  await tap("C on ikide üç");
  await tap("Sonucu gör");
  await p.getByText("3 / 3 doğru").waitFor();
  await p.reload();
  await p.getByText("1 / 3 tamamlandı").waitFor();
  await p.setViewportSize({ width: 320, height: 720 });
  await tap("Büyük yazı");
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  await ctx.setOffline(false);
  console.log("OK: offline lesson, draft, reload, score, large type");
} finally {
  await browser.close();
}
