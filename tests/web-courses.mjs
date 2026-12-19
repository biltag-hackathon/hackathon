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
  const teacher = await account("teacher", "Deniz", 1280);
  const student = await account("student", "Ada", 375);
  const t = teacher.page,
    s = student.page;
  await teacher.rpc("create_classroom", { class_name: "5-A" });
  const [room] = await teacher.rpc("my_classrooms");
  await student.rpc("join_classroom", { class_code: room.code });
  await Promise.all([teacher.login(), student.login()]);
  await tap(t, "Ders oluştur");
  await tap(t, "Dersi kaydet");
  await t.locator(".courseEditor [role=alert]").waitFor();
  await t.getByLabel("Ders adı").fill("Fen bilimleri");
  await t.getByLabel("Konu başlığı").fill("Buharlaşma");
  await t.getByLabel("Konu anlatımı").fill("Su ısı alır.");
  await tap(t, "Konu ekle");
  await t.getByLabel("Konu başlığı").last().fill("Yoğuşma");
  await t.getByLabel("Konu anlatımı").last().fill("Su buharı ısı verir.");
  await t.getByRole("checkbox", { name: "5-A" }).check();
  if (process.env.CAPTURE)
    await t.screenshot({ path: "/tmp/esit-editor.png", fullPage: true });
  await tap(t, "Kaydet ve ata");
  await see(t, "Ders seçilen sınıflara atandı.");
  await tap(s, "Dersleri yenile");
  await s
    .locator(".courseRow")
    .getByText("Fen bilimleri", { exact: true })
    .click();
  await see(s, "Su buharı ısı verir.");
  assert.equal(await s.locator(".courseDetail h3").count(), 2);
  if (process.env.CAPTURE) await s.screenshot({ path: "/tmp/esit-reader.png" });
  if (mobile) {
    ios("student");
    ios("teacher");
    await tap(s, "Derslere dön");
    await tap(s, "Dersleri yenile");
    await s.locator(".courseRow").filter({ hasText: "Matematik" }).click();
    await see(s, "5 + 3 = 8");
  }
  await tap(t, "Ders oluştur");
  await t.getByLabel("Ders adı").fill("Türkçe");
  await t.getByLabel("Konu başlığı").fill("İsim");
  await t.getByLabel("Konu anlatımı").fill("Kalem bir isimdir.");
  await tap(t, "Dersi kaydet");
  await t.getByText("Türkçe", { exact: true }).click();
  assert.ok(
    !(await student.rpc("my_courses")).courses.some(
      (c) => c.title === "Türkçe",
    ),
  );
  await tap(t, "Sınıfa ata");
  await t.getByRole("checkbox", { name: "5-A" }).check();
  await tap(t, "Sınıfa ata");
  await see(t, "Ders seçilen sınıflara atandı.");
  await s.reload();
  await see(s.locator(".courseRow"), "Türkçe");
  await s.context().setOffline(true);
  await s.reload();
  await s
    .locator(".courseRow")
    .getByText("Fen bilimleri", { exact: true })
    .click();
  await see(s, "Su ısı alır.");
  assert.ok(
    await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  console.log(
    "OK: creation, multiple topics, deferred assignment, learner access, offline content",
  );
} finally {
  await browser.close();
}
