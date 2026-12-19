import assert from "node:assert/strict";
import {
  account,
  browser,
  ios,
  mobile,
  see,
  tap,
} from "./browser-accounts.mjs";
try {
  const [teacher, student] = await Promise.all([
    account("teacher", "Deniz", 1280),
    account("student", "Ada", 390),
  ]);
  const t = teacher.page,
    s = student.page;
  const errors = [];
  for (const page of [t, s])
    page.on("pageerror", (e) => errors.push(e.message));
  await teacher.rpc("create_classroom", { class_name: "5M" });
  const [room] = await teacher.rpc("my_classrooms");
  await student.rpc("join_classroom", { class_code: room.code });
  await student.rpc("learning_profile", {
    base_revision: 0,
    changes: {
      grade: 5,
      goal: "review",
      minutes: 5,
      interests: ["sports"],
      reading: [],
      devices: ["phone"],
      network: "limited",
    },
    share_with: null,
  });
  await Promise.all([student.login(), teacher.login()]);
  await s.waitForFunction(() => navigator.serviceWorker.controller);
  await tap(t, "Kaynaktan hazırla");
  const file = t.locator("input[type=file]");
  for (const ext of ["pdf", "docx", "pptx"]) {
    await file.setInputFiles("tests/fixtures/kesirler." + ext);
    await see(t, "kesirler." + ext);
    const expected =
      ext === "pdf" ? "Sayfa 1" : ext === "pptx" ? "Slayt 1" : "Belge";
    await see(t, expected);
    if (ext !== "pptx") await tap(t, "Dosyayı kaldır");
  }
  await t.getByLabel("Ders adı").fill("Kesir atölyesi");
  await t
    .getByLabel("Ortak öğrenme hedefi")
    .fill("Boyalı kısmı kesirle ifade et.");
  await tap(t, "Materyale dönüştür");
  await see(t, "Materyal önizlemesi");
  await tap(t, "Sonraki");
  await see(t, "Slayt 2 · 2 / 2");
  await tap(t, "Önceki");
  await tap(t, "İleri");
  await t.getByLabel("İleri yönergesi").fill("Kendi kesrini oluştur.");
  await tap(t, "Adım adım");
  if (process.env.CAPTURE)
    await t.screenshot({ path: "/tmp/s9preview.png", fullPage: true });
  await t.getByRole("checkbox", { name: "5M" }).check();
  await tap(t, "Kaydet ve ata");
  await see(t, "Önizlemeyi kontrol edip materyali onayla.");
  await t.getByLabel("Tüm bölümleri ve düzeyleri onaylıyorum").check();
  await tap(t, "Kaydet ve ata");
  await see(t, "Ders seçilen sınıflara atandı.");
  await tap(s, "Dersleri yenile");
  await s.getByText("Kesir atölyesi", { exact: true }).click();
  await see(s, "Önerilen düzey · Adım adım");
  await see(s, "Kaynak özeti · 5 dk");
  await s.getByText(/8 şutun 3/).waitFor();
  await s.getByRole("img", { name: "8 eş parçanın 3 tanesi boyalı" }).waitFor();
  if (process.env.CAPTURE)
    await s.screenshot({ path: "/tmp/s9student.png", fullPage: true });
  await tap(s.locator(".matQuiz"), "boyalı");
  await see(s, "Doğru!");
  await see(s, "1 / 1 doğru");
  await tap(s, "İleri");
  await see(s, "Kendi kesrini oluştur.");
  await tap(s, "Sonraki");
  await see(s, "Slayt 2 · 2 / 2");
  if (mobile) {
    ios("student", "tests/ios-materials.yaml");
    ios("teacher", "tests/ios-materials.yaml");
  }
  const prior = await student.rpc("learning_profile");
  await student.rpc("learning_profile", {
    base_revision: prior.revision,
    changes: { ...prior.settings, grade: 8, goal: "exam", minutes: 20 },
    share_with: null,
  });
  await s.reload();
  await s.getByText("Kesir atölyesi", { exact: true }).click();
  await see(s, "Önerilen düzey · İleri");
  await see(s, "Kaynak özeti · 15 dk");
  await see(s, "Kendi kesrini oluştur.");
  await s.context().setOffline(true);
  await s.reload();
  await s.getByText("Kesir atölyesi", { exact: true }).click();
  await see(s, "Slayt 1 · 1 / 2");
  await tap(s, "Büyük yazı");
  for (const width of [1280, 760, 390, 320]) {
    await s.setViewportSize({ width, height: 845 });
    assert.ok(
      await s.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "width " + width,
    );
  }
  await tap(t, "Kaynaktan hazırla");
  await t
    .getByLabel("Ders notu")
    .fill(
      "Suyun halleri\nBuharlaşma sıvıdan gaza geçiştir. Yoğuşma gazdan sıvıya geçiştir.",
    );
  await t.getByLabel("Ders adı").fill("Fen");
  await t.getByLabel("Ortak öğrenme hedefi").fill("Buharlaşma");
  await tap(t, "Materyale dönüştür");
  await see(t, "Suyun halleri");
  await see(t, "Kaynak testi · 1 / 1");
  await tap(t.locator(".matKeys"), "Buharlaşma");
  await t
    .locator(".matExample")
    .getByText("Buharlaşma sıvıdan gaza geçiştir.", { exact: true })
    .waitFor();
  await tap(t, "Kaynağa dön");
  await t.context().setOffline(true);
  await file.setInputFiles({
    name: "yerel.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Kütle\nKütle terazi ile ölçülür."),
  });
  await see(t, "yerel.txt");
  await tap(t, "Materyale dönüştür");
  await see(t, "Kütle terazi ile ölçülür.");
  assert.deepEqual(errors, []);
  console.log(
    "OK: PDF, DOCX, PPTX, notes, level editing, approval, assignment, profile, visual, quiz, cache and responsive layout",
  );
} finally {
  await browser.close();
}
