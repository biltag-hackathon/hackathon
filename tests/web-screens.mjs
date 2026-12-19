import { account, browser, tap } from "./browser-accounts.mjs";
import assert from "node:assert/strict";

const errors = [];
const sizes = [
  1440, 1161, 1024, 960, 901, 768, 701, 700, 541, 491, 430, 411, 390, 375, 360,
  320,
];
const screens = {
  Derslerim: ".hero",
  Lab: ".labCards",
  "QR aktar": ".optical",
  Kütüphane: ".libraryGrid",
  Oyunlar: ".gameGrid",
  Panel: ".rStats",
  Sınıflarım: ".classIntro",
  İlerlemem: ".summary",
  Sonuçlar: ".summary",
  Asistan: ".tutorChat",
  Profilim: ".learnerGrid",
};
let inspected = 0;

async function prepare(page) {
  page.on("pageerror", (e) => errors.push(e.message));
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
}

// Check the rendered screen, including nested cards and controls. The document
// width alone misses clipped labels, off-centre rows and undersized hit areas.
function layout() {
  const root = document.querySelector("dialog[open]") || document.body;
  const issues = [];
  const box = (el) => el.getBoundingClientRect();
  if (document.documentElement.scrollWidth > innerWidth)
    issues.push("page overflow");
  for (const el of root.querySelectorAll(
    "section,article,aside,form,fieldset,nav,button,input,textarea,select,label,summary,h1,h2,h3,p,div,span",
  )) {
    const b = box(el);
    // .srOnly: yalnız ekran okuyucunun duyduğu, bilerek 1 piksele sığdırılmış metin
    if (!b.width || !b.height || el.closest("svg, .srOnly")) continue;
    const name =
      el.className ||
      el.getAttribute("aria-label") ||
      el.textContent.slice(0, 25);
    if (
      b.left < -1 ||
      b.right > innerWidth + 1 ||
      (el.clientWidth &&
        !el.matches("input,textarea") &&
        el.scrollWidth > el.clientWidth + 2)
    )
      issues.push(["overflow", name]);
    if (el.matches("button") && (b.height < 43.9 || b.width < 43.9))
      issues.push(["small button", name, b.width, b.height]);
  }
  const nav = root.querySelector("header nav");
  if (nav) {
    const rows = new Map();
    for (const el of nav.querySelectorAll("button")) {
      const b = box(el);
      const y = Math.round(b.top + b.height / 2);
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push(b);
    }
    if (innerWidth >= 1000) {
      if (rows.size !== nav.childElementCount)
        issues.push("overlapping sidebar links");
    } else if (rows.size > 2) issues.push("too many navigation rows");
    for (const row of rows.values()) {
      const mid = (row[0].left + row.at(-1).right) / 2;
      if (Math.abs(mid - (box(nav).left + box(nav).width / 2)) > 2)
        issues.push("asymmetric navigation");
    }
  }
  for (const label of root.querySelectorAll(
    ".classIntro .eyebrow,.learner aside .eyebrow",
  )) {
    if (
      getComputedStyle(label).color ===
      getComputedStyle(label.parentElement.closest(".classIntro,aside"))
        .backgroundColor
    )
      issues.push("invisible role or course label");
  }
  const hero = root.querySelector(".hero img");
  if (hero && box(hero).width) {
    const art = box(hero);
    const button = box(root.querySelector(".hero .primary"));
    if (
      button.right > art.left &&
      button.bottom > art.top &&
      button.top < art.bottom
    )
      issues.push("lesson action overlaps illustration");
  }
  return issues;
}

async function inspect(page, id, selector) {
  await page.locator(selector).first().waitFor({ state: "visible" });
  await page.evaluate(() => document.fonts.ready);
  for (const width of sizes) {
    await page.setViewportSize({ width, height: width <= 390 ? 568 : 860 });
    const issues = await page.evaluate(layout);
    if (issues.length) errors.push({ id, width, issues });
  }
  if (process.env.CAPTURE)
    await page.screenshot({ path: "/tmp/s15-" + id + ".png" });
  const issues = await page.evaluate(async () => {
    const { violations } = await window.axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
      },
    });
    return violations.map((v) => [
      v.id,
      v.nodes
        .slice(0, 3)
        .map((n) => [n.target.join(" "), n.failureSummary.slice(-130)]),
    ]);
  });
  if (issues.length) errors.push({ id, issues });
  await page.setViewportSize({ width: 1280, height: 860 });
  inspected++;
}

try {
  const teacher = await account("teacher", "Deniz", 1280);
  const student = await account("student", "Ada", 1280);
  await teacher.rpc("create_classroom", {
    class_name: "5-A Matematik ve Fen Bilimleri",
  });
  await student.rpc("join_classroom", {
    class_code: (await teacher.rpc("my_classrooms"))[0].code,
  });
  for (const [role, acc] of Object.entries({ student, teacher })) {
    const page = acc.page;
    await acc.login();
    await prepare(page);
    const nav = page.locator("header nav");
    const tabs = await nav.locator("button").allTextContents();
    assert.equal(tabs.length, role === "student" ? 9 : 8);
    for (const mode of ["normal", "large", "contrast"]) {
      if (mode === "large") await tap(page, "Büyük yazı");
      if (mode === "contrast") {
        await tap(page, "Erişilebilirlik");
        for (const name of [
          "Yüksek kontrast",
          "Büyük düğmeler",
          "Sade görünüm",
        ])
          await page.getByRole("switch", { name, exact: true }).click();
        await inspect(page, role + "-settings", ".readerSettings[open]");
        await page.keyboard.press("Escape");
      }
      for (const [idx, name] of tabs.entries()) {
        await tap(nav, name);
        if (name === "Sınıflarım")
          await page.locator(".room").first().waitFor();
        await inspect(page, role + idx + "-" + mode, screens[name]);
      }
    }
    if (role === "teacher") {
      await tap(nav, "Derslerim");
      await tap(page, "Ders oluştur");
      await inspect(page, "course", ".courseEditor");
    } else {
      await tap(nav, "Asistan");
      await tap(page, "SMS ve telefon");
      await inspect(page, "access", ".reachGrid");
    }
  }
  const guest = await browser.newPage();
  await guest.goto("http://127.0.0.1:3100");
  await prepare(guest);
  await inspect(guest, "guest", ".hero");
  await tap(guest, "Giriş yap");
  await inspect(guest, "login", ".accountDialog[open]");
  await guest.locator(".switchMode button").click();
  await inspect(guest, "registration", ".accountDialog fieldset");
  await guest.keyboard.press("Escape");
  assert.ok(await guest.locator(".accountButton:focus").count());
  await tap(guest, "Büyük yazı");
  await tap(guest, "Giriş yap");
  await guest.locator(".switchMode button").click();
  await inspect(guest, "large-registration", ".accountDialog fieldset");
  await guest.keyboard.press("Escape");
  await tap(guest, "Büyük yazı");
  await tap(guest, "Derse başla");
  await inspect(guest, "lesson", ".study figure");
  await tap(guest, "Teste başla");
  await guest.locator(".option").first().click();
  await inspect(guest, "feedback", ".option.right");
  if (errors.length) {
    console.log(JSON.stringify(errors));
    process.exitCode = 1;
  } else
    console.log(
      `OK: ${inspected} views × ${sizes.length} widths, normal/large/contrast, WCAG axe`,
    );
} finally {
  await browser.close();
}
