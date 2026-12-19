import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
const context = await browser.newContext({
  viewport: { width: 1340, height: 850 },
});
const base = "http://127.0.0.1:3100/",
  errors = [];
context.on("page", (p) => {
  p.setDefaultTimeout(28000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 150));
  });
});
const press = (p, name) => p.getByRole("button", { name, exact: true }).click();
async function shot(p, name) {
  if (process.env.CAPTURE)
    await p.screenshot({
      path: process.env.CAPTURE + "/" + name + ".png",
      fullPage: true,
    });
}
const teacher = await context.newPage();
try {
  await teacher.goto(base);
  await teacher.waitForFunction(() => navigator.serviceWorker.controller);
  await context.setOffline(true);
  await teacher.reload();
  await press(teacher, "QR aktar");
  await teacher.getByRole("button", { name: "Kamerayı aç" }).waitFor();
  await teacher.evaluate(() => document.fonts.ready);
  await shot(teacher, "enter");
  const file = "packages/shared/scenes/books.jpg";
  await teacher.locator("input[type=file]").setInputFiles(file);
  await press(teacher, "Orijinal");
  await press(teacher, "Akıllı tahta");
  assert.equal(await teacher.locator("input[type=range]").inputValue(), "15");
  assert.equal(
    await teacher
      .getByRole("button", { name: "4 QR" })
      .getAttribute("aria-pressed"),
    "true",
  );
  await press(teacher, "Telefon");
  await press(teacher, "4 QR");
  if (process.env.QR_BINARY) await press(teacher, "Hızlı · +%33 veri");
  await press(teacher, "Yayını başlat");
  await teacher.waitForFunction(
    () => document.querySelector(".oqBoard canvas")?.width > 100,
  );
  await shot(teacher, "send");
  async function pqr(page) {
    const download = page.waitForEvent("download");
    await press(page, "PQR indir");
    const saved = await download;
    assert.match(saved.suggestedFilename(), /\.pqr$/);
    const data = await readFile(await saved.path());
    assert.equal(data.subarray(0, 4).toString(), "PQR1");
    assert.ok(data.subarray(64).equals(await readFile(file)));
    return data;
  }
  const saved = await pqr(teacher);
  assert.equal(saved[4], 4);
  assert.equal(saved[6], Number(!!process.env.QR_BINARY));
  await press(teacher, "Tahta görünümü");
  await teacher.locator(".oqWide").waitFor();
  await press(teacher, "Küçült");
  async function student() {
    const waiting = context.waitForEvent("page");
    await teacher.evaluate((url) => {
      window.open(url);
    }, base);
    const p = await waiting;
    await p.addInitScript(() => {
      // Two independent cameras read only the sender's rasterised QR pixels.
      navigator.mediaDevices.getUserMedia = async () => {
        const c = document.createElement("canvas");
        c.width = c.height = 1200;
        const ctx = c.getContext("2d");
        ctx.imageSmoothingEnabled = false;
        const loop = () => {
          const qr = window.opener.document.querySelector(".oqBoard canvas");
          if (qr) ctx.drawImage(qr, 0, 0, 1200, 1200);
          requestAnimationFrame(loop);
        };
        loop();
        return c.captureStream(30);
      };
    });
    await p.reload();
    await press(p, "QR aktar");
    await press(p, "Kamerayı aç");
    return p;
  }
  const p = await student();
  if (process.env.QR_RESUME) {
    await p
      .getByText(/paket/)
      .filter({ hasText: /\d+ \/ \d+ paket/ })
      .first()
      .waitFor();
    await p.reload();
    await press(p, "QR aktar");
    await press(p, "Kamerayı aç");
    await p.getByText(/paket geri yüklendi/).waitFor();
  }
  const second = await student();
  await shot(p, "scan");
  for (const receiver of [p, second]) {
    await receiver.getByText("Dosya doğrulandı").waitFor();
    const bytes = await receiver
      .locator(".oqPreview img")
      .evaluate(async (img) =>
        Array.from(new Uint8Array(await (await fetch(img.src)).arrayBuffer())),
      );
    assert.ok(Buffer.from(bytes).equals(await readFile(file)));
  }
  await second.close();
  await shot(p, "received");
  await pqr(p);
  await press(p, "Yeniden yayınla");
  await p.locator(".oqBoard canvas").waitFor();
  await p.close();
  await press(teacher, "Duraklat");
  await press(teacher, "Yayını sürdür");
  for (const width of [320, 390, 768, 1050, 1280]) {
    await teacher.setViewportSize({ width, height: 830 });
    assert(
      await teacher.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "width " + width,
    );
  }
  await press(teacher, "Yayını bitir");
  const loadPqr = (buffer) =>
    teacher
      .locator("input[type=file]")
      .setInputFiles({
        name: "Ders.PQR",
        mimeType: "application/octet-stream",
        buffer,
      });
  const corrupted = Buffer.from(saved);
  corrupted[corrupted.length - 1] ^= 1;
  await loadPqr(corrupted);
  await teacher.getByText(/PQR doğrulanamadı/).waitFor();
  assert.equal(await teacher.locator(".oqBoard canvas,.oqPreview").count(), 0);
  await loadPqr(saved);
  await teacher.getByText("Dosya doğrulandı").waitFor();
  await press(teacher, "Yayını başlat");
  await teacher.locator(".oqBoard canvas").waitFor();
  assert.ok((await pqr(teacher)).equals(saved));
  await press(teacher, "Yayını bitir");
  if (process.env.VIDEO) {
    await teacher.locator("input[type=file]").setInputFiles(process.env.VIDEO);
    await press(
      teacher,
      process.env.ORIGINAL
        ? "Orijinal"
        : process.env.QR_COMPACT
          ? "En küçük"
          : "Sıkıştır",
    );
    await teacher.locator(".oqSettings select").selectOption("810");
    await press(teacher, "Yayını başlat");
    await teacher.locator(".oqBoard canvas").waitFor();
    const studentVideo = await student();
    await studentVideo
      .getByText("Dosya doğrulandı")
      .waitFor({ timeout: 360000 });
    const dl = studentVideo.waitForEvent("download");
    await studentVideo.getByText("Dosyayı kaydet").click();
    const path = process.env.QR_OUTPUT || "/tmp/oq-received.mp4";
    await (await dl).saveAs(path);
    if (process.env.ORIGINAL)
      assert.ok(
        (await readFile(process.env.VIDEO)).equals(await readFile(path)),
      );
    await studentVideo.close();
  }
  assert.deepEqual(errors, []);
  console.log(
    "OK: offline four-code sender, two cameras, byte-for-byte file recovery, rebroadcast, 5 widths",
  );
} finally {
  await browser.close();
}
