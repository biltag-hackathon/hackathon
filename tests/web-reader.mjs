import { chromium } from "playwright";
import { strict as assert } from "node:assert";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
const p = await browser.newPage({ viewport: { width: 1200, height: 900 } });
const errors = [],
  violations = [];
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(5500);
const button = (name) => p.getByRole("button", { name, exact: true });
const tap = (name) => button(name).click();
const toggle = (name) => p.getByRole("switch", { name, exact: true }).click();
async function audit(screen) {
  if (!(await p.evaluate(() => !!window.axe)))
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  const issues = await p.evaluate(async () => {
    const { violations } = await window.axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      },
    });
    return violations.map((v) => [
      v.id,
      v.nodes
        .map((n) => [n.target.join(" "), n.failureSummary.slice(-135)])
        .slice(0, 2),
    ]);
  });
  if (issues.length) {
    console.log(screen, JSON.stringify(issues));
    violations.push(screen);
  }
}
async function widths() {
  for (const width of [1100, 880, 640, 390, 320]) {
    await p.setViewportSize({ width, height: 845 });
    assert.ok(
      await p.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          [...document.querySelectorAll("dialog[open]")].every(
            (d) => d.scrollWidth <= d.clientWidth + 1,
          ),
      ),
      "overflow " + width,
    );
  }
}
try {
  await p.addInitScript(() => {
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        getVoices: () => [
          { localService: true, lang: "en-US" },
          { localService: true, lang: "tr-TR" },
        ],
        speak(u) {
          window.spoken = u;
        },
        cancel() {
          window.spoken = null;
        },
      },
    });
    window.SpeechSynthesisUtterance = class {
      constructor(text) {
        this.text = text;
      }
    };
  });
  await p.goto("http://127.0.0.1:3100");
  await button("Derse başla").waitFor();
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  await audit("home");
  await tap("Erişilebilirlik");
  await audit("dialog");
  await p.keyboard.press("Escape");
  assert.ok(
    await button("Erişilebilirlik").evaluate(
      (b) => b === document.activeElement,
    ),
  );
  await tap("Erişilebilirlik");
  for (const key of [
    "Büyük yazı",
    "Kolay okuma",
    "Yüksek kontrast",
    "Sade görünüm",
    "Büyük düğmeler",
    "Görsel betimleme",
    "Yavaş anlatım",
  ])
    await toggle(key);
  await tap("English");
  await widths();
  await audit("large dialog");
  await tap("Done");
  await p.context().setOffline(true);
  await p.reload();
  await p.getByText("Numerator and denominator", { exact: true }).waitFor();
  await widths();
  await tap("Derse başla");
  await p.getByText("Step 1 / 3").waitFor();
  await audit("lesson");
  await p.keyboard.press("Alt+Enter");
  await p.getByRole("img", { name: /A strip has 8/ }).waitFor();
  await p.keyboard.press("Alt+l");
  await button("Stop").waitFor();
  assert.equal(await p.evaluate(() => window.spoken.lang), "en-US");
  assert.equal(await p.evaluate(() => window.spoken.rate), 0.72);
  await p.evaluate(() => window.spoken.onend());
  await p
    .locator(".readerCaption")
    .getByText(/strip has 8/)
    .waitFor();
  await tap("Next sentence");
  assert.equal(await p.evaluate(() => window.spoken.text), "3 over 8");
  await widths();
  await tap("Stop");
  await tap("Next step");
  await tap("Start quiz");
  await p.keyboard.press("Alt+2");
  await p.getByText("Correct!", { exact: true }).waitFor();
  await audit("feedback");
  await widths();
  await p.keyboard.press("Alt+Enter");
  await tap("Erişilebilirlik");
  await tap("Türkçe");
  await tap("Tamam");
  await p.getByText(/^Bir elmayı/).waitFor();
  await p.keyboard.press("Alt+1");
  await p.keyboard.press("Alt+Enter");
  await p.keyboard.press("Alt+3");
  await tap("Sonucu gör");
  await p.getByText("3 / 3 doğru").waitFor();
  await audit("results");
  await tap("Erişilebilirlik");
  await tap("Varsayılana dön");
  await tap("Tamam");
  await tap("Tekrar çöz");
  await audit("default quiz");
  assert.deepEqual(errors, []);
  assert.deepEqual(violations, []);
  console.log(
    "OK: preferences, focus, bilingual offline quiz, keyboard, simulated speech, captions, narrow layouts, axe",
  );
} catch (e) {
  await p.screenshot({ path: "/tmp/s12fail.png" });
  throw e;
} finally {
  await browser.close();
}
