import assert from "node:assert/strict";
import {
  account,
  ios,
  mobile,
  browser,
  tap,
  see,
} from "./browser-accounts.mjs";
try {
  const [a, t] = await Promise.all([
    account("student", "Ada", 1280),
    account("teacher", "Deniz", 900),
  ]);
  await t.rpc("create_classroom", { class_name: "5A" });
  const [room] = await t.rpc("my_classrooms");
  await a.rpc("join_classroom", { class_code: room.code });
  await a.rpc("learning_profile", {
    base_revision: 0,
    changes: {
      grade: 5,
      goal: "review",
      minutes: 10,
      interests: ["sports"],
      devices: ["phone"],
      network: "limited",
      reading: [],
    },
    share_with: room.id,
  });
  if (mobile) ios("student", "tests/ios-map.yaml");
  const s = a.page,
    p = t.page;
  const errors = [];
  for (const page of [s, p])
    page.on("pageerror", (e) => errors.push(e.message));
  await Promise.all([a.login(), t.login()]);
  await s.waitForFunction(() => navigator.serviceWorker.controller);
  await tap(s.locator("nav"), "İlerlemem");
  await see(s, "0 / 6 beceri gösterildi");
  await tap(s, "Derslerim");
  await s.locator("button.card").filter({ hasText: "Denk kesirler" }).click();
  await tap(s, "Teste başla");
  for (const [i, option] of ["B dörtte iki", "A 6", "A dörtte iki"].entries()) {
    await tap(s, option);
    await tap(s, i === 2 ? "Sonucu gör" : "Sonraki soru");
  }
  await tap(s.locator("nav"), "İlerlemem");
  await see(s, "1 / 6 beceri gösterildi");
  const detail = s.locator(".mapDetail");
  await detail.getByText("Ortak bölen", { exact: true }).waitFor();
  await s.locator(".mapNodes").getByText("Sadeleştirme").click();
  await detail.getByText(/Bir kez daha sadeleştirebilirsin/).waitFor();
  await tap(s, "Rotama dön");
  if (process.env.CAPTURE)
    await s.screenshot({ path: "/tmp/s7web.png", fullPage: true });
  await tap(s, "Kısa soru çöz");
  await tap(s, "3");
  await detail.getByText(/Doğru cevap 2/).waitFor();
  await tap(s, "Yeni soru");
  await tap(s, "3");
  await detail.getByText("Doğru!", { exact: true }).waitFor();
  await tap(s, "Yeni soru");
  await tap(s, "4");
  await see(s, "2 / 6 beceri gösterildi");
  await tap(s, "Rotama dön");
  await detail.getByText("Kalansız bölme", { exact: true }).waitFor();
  await tap(s, "Özeti paylaş");
  await see(s, "Paylaşılan özet");
  await tap(p, "Sınıflarım");
  await tap(p, "1 öğrenci");
  await tap(p, "Ada");
  await p.getByLabel("Sadeleştirme", { exact: true }).selectOption("checking");
  await tap(p, "Değerlendirmeyi kaydet");
  await see(p, "Değerlendirme kaydedildi.");
  await tap(s, "Haritayı yenile");
  await see(s, "Öğretmen değerlendirmesi");
  await s
    .locator(".mapMarks label")
    .filter({ hasText: "Sadeleştirme" })
    .getByText("Kontrol sürüyor")
    .waitFor();
  await tap(s, "Paylaşımı kaldır");
  await see(s, "Özeti paylaş");
  await tap(p, "Haritayı yenile");
  await see(p, "Öğrenci henüz bir harita paylaşmadı.");
  await s.context().setOffline(true);
  await s.reload();
  await tap(s.locator("nav"), "İlerlemem");
  await see(s, "2 / 6 beceri gösterildi");
  await tap(s, "Kısa soru çöz");
  await tap(s, "3");
  await detail.getByText("Doğru!", { exact: true }).waitFor();
  await tap(s, "Büyük yazı");
  for (const width of [1100, 980, 880, 740, 540, 390, 320]) {
    await s.setViewportSize({ width, height: 860 });
    assert.ok(
      await s.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "width " + width,
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "OK: quiz, skill evidence, route, corrective questions, review, withdrawal, offline work and narrow screens",
  );
} finally {
  await browser.close();
}
