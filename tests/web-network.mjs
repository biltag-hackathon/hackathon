import assert from "node:assert/strict";
import { chromium } from "playwright";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
try {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  const p = await context.newPage();
  const session = await context.newCDPSession(p);
  await session.send("Network.enable");
  const throttle = async (latency, downloadThroughput) =>
    session.send("Network.emulateNetworkConditions", {
      offline: false,
      latency,
      downloadThroughput,
      uploadThroughput: 125000,
    });
  await throttle(150, 250000);
  const time = Date.now();
  const tap = (name) => p.getByRole("button", { name, exact: true }).click();
  await p.goto("http://127.0.0.1:3100", {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  await p.getByRole("button", { name: "Derse başla", exact: true }).waitFor();
  const startup = Date.now() - time;
  const js = await p.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .filter((r) => r.name.endsWith(".js"))
      .reduce((n, r) => n + r.decodedBodySize, 0),
  );
  await p.waitForFunction(() => navigator.serviceWorker.controller, null, {
    timeout: 60000,
  });
  assert.ok(
    js > 0 && js < 954590,
    "First-load JS size exceeded the pre-optimization baseline",
  );
  const cached = await p.evaluate(async () => {
    const key = (await caches.keys()).find((k) => k.startsWith("esitai-"));
    const cache = await caches.open(key);
    const urls = await cache.keys();
    return urls.map((r) => new URL(r.url).pathname);
  });
  assert.ok(cached.includes("/"));
  assert.ok(cached.every((u) => u === "/" || u.startsWith("/_next/static/")));
  console.log({ startup, js, assets: cached.length });
  await throttle(5000, 40000);
  const warm = Date.now();
  await p.reload({ waitUntil: "domcontentloaded" });
  await tap("Derse başla");
  await p.getByRole("button", { name: "Teste başla", exact: true }).waitFor();
  console.log("warm", Date.now() - warm);
  await context.setOffline(true);
  await tap("Lab");
  await p.getByRole("button", { name: /Serbest düşüş/ }).click();

  await p.locator(".labScene canvas").waitFor();
  console.log("Offline lab ready");
} finally {
  await browser.close();
}
