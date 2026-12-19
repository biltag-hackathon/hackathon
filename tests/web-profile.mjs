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
  const a = await account("student", "Ada", 1280);
  const teacher = await account("teacher", "Deniz", 1080);
  await teacher.rpc("create_classroom", { class_name: "5A" });
  const [room] = await teacher.rpc("my_classrooms");
  await a.rpc("join_classroom", { class_code: room.code });
  const s = a.page,
    t = teacher.page;
  await Promise.all([a.login(), teacher.login()]);
  assert.equal(await t.getByText("Profilim").count(), 0);
  await tap(s, "Erişilebilirlik");
  for (const name of ["Geniş satır aralığı", "Yüksek kontrast"]) {
    await s.getByRole("switch", { name, exact: true }).click();
  }
  await tap(s, "Tamam");
  await tap(s, "Profilim");
  await see(s, "Henüz ölçülmedi");
  await tap(s, "20 dk");
  await tap(s, "Eksikleri kapatmak");
  if (process.env.CAPTURE)
    await s.screenshot({ path: "/tmp/learning-first.png" });
  await tap(s, "Devam");
  await tap(s, "Devam");
  await see(s, "Cihaz ve internet seçeneklerinden birer tane seç.");
  for (const option of [
    "Spor",
    "Akıllı telefon",
    "Kotalı",
    "Devam",
    "Deniz · 5A",
    "Profili kaydet",
  ])
    await tap(s, option);
  await see(s, "Profil eşitlendi");
  assert.deepEqual((await a.rpc("learning_profile")).settings.reading, [
    "spacing",
  ]);
  await see(s, "20 dk");
  if (mobile) {
    ios("student", "tests/ios-profile.yaml");
    await tap(s, "Profili yenile");
    await see(s, "10 dk");
  }
  await tap(t, "Sınıflarım");
  await tap(t, "1 öğrenci");
  await tap(t, "Ada");
  await tap(t, "30 dk");
  await tap(t, "Planı kaydet");
  await see(t, "Çalışma planı güncellendi.");
  await tap(s, "Profili yenile");
  await see(s, "30 dk");
  await tap(s, "İlk derse git");
  // Kesir ekranda 3/8, ekran okuyucuda "sekizde üç" (gizli metin) olarak yer alır
  await s.getByText(/8 şutun 3’ü gol oldu\. Şutların 3\/8/).first().waitFor();
  await tap(s, "Teste başla");
  for (const [i, answer] of ["B 9", "A dörtte bir", "C on ikide üç"].entries()) {
    await tap(s, answer);
    await tap(s, i === 2 ? "Sonucu gör" : "Sonraki soru");
  }
  await tap(s, "Profilim");
  await see(s, "İyi ilerliyorsun");
  await s.context().setOffline(true);
  await tap(s, "Düzenle");
  await tap(s, "45 dk");
  await tap(s, "Devam");
  await tap(s, "Devam");
  await s.locator(".survey").getByText("Büyük yazı", { exact: true }).click();
  await tap(s, "Profili kaydet");
  await see(s, "Cihaza kaydedildi · Eşitleme bekliyor");
  await s.reload();
  await tap(s, "Profilim");
  await see(s, "45 dk");
  await s.setViewportSize({ width: 375, height: 812 });
  if (process.env.CAPTURE)
    await s.screenshot({ path: "/tmp/learning-summary.png", fullPage: true });
  assert.ok(
    await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  await s.context().setOffline(false);
  await tap(s, "Profili yenile");
  await see(s, "Profil eşitlendi");
  assert.equal((await a.rpc("learning_profile")).settings.minutes, 45);
  await tap(s, "Düzenle");
  await tap(s, "15 dk");
  const remote = await a.rpc("learning_profile");
  await a.rpc("learning_profile", {
    changes: { ...remote.settings, minutes: 60 },
    base_revision: remote.revision,
    share_with: room.id,
  });
  await tap(s, "Devam");
  await tap(s, "Devam");
  await tap(s, "Profili kaydet");
  await see(s, "İki farklı sürüm var");
  await tap(s, "Sunucudakini kullan");
  await see(s, "60 dk");
  console.log(
    "OK: learner choices, scoped teacher edit, score-based recommendation, offline persistence, sync and conflict resolution",
  );
} finally {
  await browser.close();
}
