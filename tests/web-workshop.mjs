import { browser, tap, see } from "./browser-accounts.mjs";
import assert from "node:assert/strict";
const p = await browser.newPage({
  viewport: { width: 1280, height: 900 },
  reducedMotion: "reduce",
});
p.setDefaultTimeout(9000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const click = async (...names) => {
  for (const name of names) await tap(p, name);
};
const open = async () => {
  await click("Lab");
  await p.getByRole("button", { name: /Karışım atölyesi/ }).click();
};
async function check(state) {
  for (const width of [1280, 1050, 901, 881, 768, 540, 390, 320]) {
    await p.setViewportSize({ width, height: 760 });
    const clipped = await p.evaluate(() =>
      [
        ...document.querySelectorAll(
          ".mixDesk button,.mixDesk div,.mixDesk strong,.mixEntry,.mixDesk span,.mixDesk p",
        ),
      ]
        .filter(
          (e) =>
            e.clientWidth &&
            (e.scrollWidth > e.clientWidth + 2 ||
              e.getBoundingClientRect().right > innerWidth + 1 ||
              (e.tagName === "BUTTON" && e.offsetHeight < 44)),
        )
        .map((e) => e.className + " " + e.textContent.slice(0, 25)),
    );
    if (clipped.length)
      errors.push({ state, width, clipped: clipped.slice(0, 3) });
  }
  const violations = await p.evaluate(async () =>
    (
      await window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        },
      })
    ).violations.map((v) => [v.id, v.nodes.slice(0, 2).map((n) => n.target)]),
  );
  if (violations.length) errors.push({ state, violations });
  await p.setViewportSize({ width: 1280, height: 900 });
}
try {
  await p.goto("http://127.0.0.1:3100");
  await p.waitForFunction(() => !!navigator.serviceWorker.controller);
  await p.context().setOffline(true);
  await p.reload();
  await open();
  await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  await check("empty");
  await click("Görevler", "Köpük sürprizi", "Cevabı gör");
  await p
    .locator(".mixKey")
    .getByText(/Ay iksiri/)
    .waitFor();
  await click(
    "Hayal",
    "Yıldız tozu ekle",
    "Ay iksiri",
    "Ay iksiri ekle",
    "Karıştır",
  );
  await p
    .locator(".mixResult")
    .getByText(/Görev tamamlandı! Pof/)
    .waitFor();
  await p.locator(".mixStage canvas").waitFor();
  await click("2D", "3D");
  await p.locator(".mixStage canvas").waitFor();
  await click("Sağa çevir", "Sola çevir", "Büyük yazı");
  await check("3d");
  await click("2D", "Deftere ekle", "Tekrar dene");
  await see(p, "82,40 g");
  await click("Deney defterim");
  const saved = p.getByRole("button", { name: /Karışım .*Yıldız tozu/ });
  await saved.click();
  await see(p, "103,40 g");
  await click(
    "Görevler",
    "İki katman",
    "Sıvılar",
    "Su ekle",
    "Zeytinyağı",
    "Zeytinyağı ekle",
    "Karıştır",
    "Araçlar",
    "10 sn beklet",
  );
  await p
    .locator(".mixResult")
    .getByText(/Görev tamamlandı/)
    .waitFor();
  await check("tools");
  await click(
    "Görevler",
    "Hassas ölçüm",
    "Araçlar",
    "Dara al",
    "Malzemeler",
    "Tozlar",
    "Tuz ekle",
    "0,25 g",
    "Tuz ekle",
  );
  await see(p, "1,25 g");
  await click("Geri al");
  await see(p, "1,00 g");
  await click("Tuz ekle", "Kap (1)");
  await check("contents");
  await see(p, "Bu cihazda kayıtlı");
  await p.reload();
  await open();
  await see(p, "1,25 g");
  await click(
    "Görevler",
    "Kumu ayır",
    "Taneler",
    "Kum ekle",
    "Demir tanesi",
    "Demir tanesi ekle",
    "Araçlar",
    "Mıknatıs",
  );
  await p
    .locator(".mixResult")
    .getByText(/Görev tamamlandı/)
    .waitFor();
  await click(
    "Görevler",
    "Renk dedektifi",
    "Doğa",
    "Mor lahana suyu ekle",
    "Sıvılar",
    "Limon suyu",
    "Limon suyu ekle",
    "Karıştır",
    "Araçlar",
    "pH kâğıdı",
  );
  await p
    .locator(".mixResult")
    .getByText(/Asidik/)
    .waitFor();
  await click(
    "Görevler",
    "Yeşili yakala",
    "Renkler",
    "Sarı boya",
    "Sarı boya ekle",
    "Mavi boya",
    "Mavi boya ekle",
    "Karıştır",
  );
  await p
    .locator(".mixResult")
    .getByText(/Görev tamamlandı/)
    .waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "OK: offline 2D and 3D, six missions, saved mixtures, undo, tare, 32 layouts and axe",
  );
} finally {
  if (errors.length) console.log(JSON.stringify(errors).slice(0, 1250));
  await browser.close();
}
