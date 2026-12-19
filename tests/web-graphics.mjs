import assert from "node:assert/strict";
import { chromium } from "playwright";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
const errors = [];
const out = process.env.CAPTURE;
async function checkpoint(p, name) {
  await p.waitForTimeout(350);
  if (out) await p.screenshot({ path: out + "/" + name + ".png" });
}
async function open(fallback) {
  const p = await browser.newPage({
    viewport: { width: 1400, height: 960 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(7500);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error" && /THREE|WebGL|Shader Error/i.test(e.text()))
      errors.push(e.text().slice(0, 300));
  });
  if (fallback)
    await p.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
        return kind === "webgl2" ? null : original.call(this, kind, ...args);
      };
    });
  await p.goto("http://127.0.0.1:3100/");
  await p.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await p.context().setOffline(true);
  await p.reload();
  const click = (name) =>
    p.getByRole("button", { name, exact: typeof name === "string" }).click();
  if (!fallback) await checkpoint(p, "home");
  await click("Oyunlar");
  if (!fallback) await checkpoint(p, "games");
  await click(/Yörünge Pilotu/);
  const scene = p.locator(".gameStage " + (fallback ? "img" : "canvas"));
  await scene.waitFor();
  if (fallback) {
    await p.locator("[data-choice]").first().click();
    await p.locator(".gameControls [role=status]").waitFor();
  } else {
    await checkpoint(p, "pilot");
    const [x, , y] = (await p.locator(".gameControls h2").innerText()).split(
      " ",
    );
    const i = (await p.locator("[data-choice]").allTextContents()).findIndex(
      (t) => Number(t) === Number(x) + Number(y),
    );
    const hit = async (x, y) => {
      const box = await scene.boundingBox();
      await scene.click({ position: { x: box.width * x, y: box.height * y } });
    };
    await hit(0.5 + 0.26 * (i - 1), 0.446);
    await p.getByRole("button", { name: "Sonraki tur" }).waitFor();
    await click("2D görünüm");
    await p.locator(".gameStage img").waitFor();
    await click("3D görünüm");
    await scene.waitFor();
    await click("Oyunlara dön");
    await click(/Ada Robotu/);
    await scene.waitFor();
    await checkpoint(p, "robot");
    const left = (await p.locator(".boardDesc").innerText()).includes(
      "1. sütunda",
    );
    await hit(left ? 0.46 : 0.54, 0.72);
    await p.getByText(/1\/12/).waitFor();
    await click("Oyunlara dön");
    await click(/Küp Atölyesi/);
    await scene.waitFor();
    await checkpoint(p, "blocks");
    await hit(0.425, 0.72);
    await p.locator("[data-choice][aria-pressed=true]").waitFor();
  }
  await click("Lab");
  if (!fallback) await checkpoint(p, "lab");
  await click(/Karışım atölyesi/);
  const bench = p.locator(".mixStage");
  if (fallback) {
    await bench.locator("img").waitFor();
    assert.equal(await p.locator("canvas").count(), 0);
    assert(
      await p.getByRole("button", { name: "3D", exact: true }).isDisabled(),
    );
  } else {
    await bench.locator("canvas").waitFor();
    await checkpoint(p, "workshop");
    const before = await bench.screenshot();
    const box = await bench.boundingBox();
    await p.mouse.move(box.x + 50, box.y + 60);
    await p.mouse.down();
    await p.mouse.move(box.x + 240, box.y + 60, { steps: 10 });
    await p.mouse.up();
    await p.waitForTimeout(180);
    assert(
      !(await bench.screenshot()).equals(before),
      "Orbit drag must change view",
    );
  }
  await p.close();
}
try {
  await open(false);
  await open(true);
  assert.deepEqual(errors, []);
  console.log(
    "OK: direct 3D controls, mode switch, rotation, offline without WebGL",
  );
} finally {
  await browser.close();
}
