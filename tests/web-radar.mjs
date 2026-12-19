import assert from "node:assert/strict";
import { account, browser, tap, see } from "./browser-accounts.mjs";
const errors = [];
let p, s;
try {
  const t = await account("teacher", "Deniz", 1280),
    a = await account("student", "Ada", 1080);
  p = t.page;
  s = a.page;
  for (const page of [p, s])
    page.on("pageerror", (e) => errors.push(e.message));
  await t.rpc("create_classroom", { class_name: "6B" });
  const room = await t.rpc("create_classroom", { class_name: "5A" });
  await a.rpc("join_classroom", {
    class_code: (await t.rpc("my_classrooms"))[0].code,
  });
  await a.rpc("learning_profile", {
    base_revision: 0,
    share_with: room,
    changes: {
      grade: 5,
      minutes: 10,
      goal: "learn",
      reading: ["focus"],
      devices: ["shared"],
      network: "limited",
      interests: ["nature"],
    },
  });
  const learner = (await t.rpc("book_desk", { room }))[0];
  await a.rpc("skill_map", {
    room,
    learner: learner.id,
    operation: "share",
    marks: {
      parts: "shown",
      equal: "support",
      simplify: "checking",
      factor: "unknown",
      division: "unknown",
      compare: "unknown",
    },
  });
  await a.rpc("sync_scores", { scores: { parts: 3, equal: 1 } });
  await t.rpc("book_desk", { room, operation: "add", nickname: "Bulut" });
  await Promise.all([t.login(), a.login()]);
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  assert.equal(
    await s.getByRole("button", { name: "Panel", exact: true }).count(),
    0,
  );
  await tap(s, "İlerlemem");
  await see(s, "Radar paylaşımı kapalı.");
  for (const option of [
    "Eşitlenen en iyi test puanlarım",
    "Cihazlarım ve internet erişimim",
    "Büyük yazı, satır aralığı ve sade görünüm tercihlerim",
  ])
    await tap(s, option);
  await tap(s, "Radar özetini paylaş");
  await see(s, "Radar özeti paylaşıldı.");
  const shared = await a.rpc("radar_share", { room });
  await a.rpc("radar_share", {
    room,
    operation: "share",
    fields: ["access", "reading", "scores", "methods"],
    pairs: [
      [2, 1, 3],
      [1, 1, 2],
    ],
    base_version: shared.version,
    revision: 1,
  });
  const panel = async () => {
    await tap(p, "Panel");
    await see(p, "Sınıf başarısı");
  };
  const widths = async () => {
    for (const width of [1280, 980, 850, 390, 320]) {
      await p.setViewportSize({ width, height: 850 });
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "overflow " + width,
      );
    }
    await p.setViewportSize({ width: 1280, height: 900 });
  };
  await panel();
  await see(p, "3 / 3 · 1 test");
  await see(p, "3 / 4 · 2 kontrol · Önce %25 → sonra %75");
  await widths();
  if (process.env.CAPTURE)
    await p.screenshot({ path: "/tmp/s13home.png", fullPage: true });
  await tap(p, "Eşitsizlik Radarı");
  await see(p, "Kotalı internet");
  await see(p, "Karşılaştırma için veri yetersiz");
  await widths();
  await tap(p, "Erişim desteğini incele");
  const ada = p.locator(".rPerson button").filter({ hasText: "Ada" });
  await ada.click();
  await see(p, "Denk kesirler · En iyi sonuç 1/3");
  assert.equal(await p.getByText(/Bulut/).count(), 0);
  await p.getByLabel("Öğrenci ara").fill("ada");
  await widths();
  await tap(p, "Not ve ödev");
  await p.getByLabel("Özel ders notum").fill("Bir şerit hazırla");
  await tap(p, "Örnek hazırla");
  await tap(p, "Ödeve aktar");
  await see(p, "Bu cihazda kaydedildi.");
  const title = await p.getByLabel("Ödev başlığı").inputValue();
  assert.ok(title);
  await widths();
  const select = p.getByLabel("Panel sınıfı");
  await select.selectOption({ label: "6B" });
  await p.waitForFunction(
    () => document.querySelector("label input")?.value === "",
  );
  await select.selectOption({ label: "5A" });
  await p.waitForFunction(() => !!document.querySelector("label input")?.value);
  await p.context().setOffline(true);
  await p.reload();
  await panel();
  await tap(p, "Öğrenciler");
  await see(p, "Öğrenci raporları yalnızca bağlantı varken açılır.");
  await tap(p, "Eşitsizlik Radarı");
  await tap(p, "Yalnızca bildirilen ihtiyaçlar");
  await see(p, "Ortak cihaz");
  assert.equal(
    await p.getByText("İnternet yok veya yalnızca okulda").count(),
    0,
  );
  await tap(p, "Not ve ödev");
  await p.waitForFunction(() => !!document.querySelector("label input")?.value);
  assert.equal(
    await p.getByLabel("Özel ders notum").inputValue(),
    "Bir şerit hazırla",
  );
  assert.equal(await p.getByLabel("Ödev başlığı").inputValue(), title);
  assert.ok(
    await p.getByRole("button", { name: "Ödevi yayımla" }).isDisabled(),
  );
  await p.getByLabel("Yönerge").fill("İki yarımı birleştir.");
  await see(p, "Bu cihazda kaydedildi.");
  await p.context().setOffline(false);
  await tap(p, "Paneli yenile");
  await tap(p, "Ödevi yayımla");
  await tap(p, "5A sınıfına ata");
  await see(p, "Ödev 5A sınıfına atandı.");
  const course = (await a.rpc("my_courses")).courses[0];
  assert.equal(course.title, "Ödev · " + title);
  assert.equal(course.topics[0].body, "İki yarımı birleştir.");
  await tap(s, "Radar durumunu yenile");
  await s.getByText(/Son paylaşım .*kontrollerinin toplamları/).waitFor();
  await tap(s, "Radar paylaşımını kaldır");
  await see(s, "Radar paylaşımı kaldırıldı.");
  await tap(p, "Paneli yenile");
  await tap(p, "Öğrenciler");
  await tap(p, "Erişim desteği");
  await see(p, "Eşleşen öğrenci yok.");
  await tap(p, "Genel bakış");
  assert.equal(await p.getByText("3 / 3 · 1 test").count(), 0);
  assert.deepEqual(errors, []);
  console.log(
    "OK: explicit snapshot, class charts, radar filters, offline draft and summary, publishing, revocation and responsive layout",
  );
} catch (e) {
  if (p) await p.screenshot({ path: "/tmp/s13fail.png" });
  if (s) await s.screenshot({ path: "/tmp/s13student.png" });
  throw e;
} finally {
  await browser.close();
}
