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
  const learner = await account("student", "Ada", 1280);
  if (mobile) ios("student", "tests/ios-evaluation.yaml");
  const s = learner.page;
  const errors = [];
  s.on("pageerror", (e) => errors.push(e.message));
  await learner.login();
  await s.waitForFunction(() => navigator.serviceWorker.controller);
  // Backdate the session to simulate a day of learning without changing Auth token validity.
  await s.clock.setFixedTime(new Date(Date.now() - 25 * 3600 * 1000));
  const answer = async (value) => {
    await tap(s.locator(".evalOptions"), value);
    await tap(s, "Cevabı kaydet");
  };
  await tap(s, "Asistan");
  await tap(s, "Öğrenme kontrolü");
  await see(s, "Anlatım öncesi · 1 / 2");
  await answer("2");
  await answer("6");
  await see(s, "Birlikte inceleyelim");
  await s.getByText(/Örnekle anlatım · Hazır içerik · Servis/).waitFor();
  await tap(s, "Son kontrole geç");
  await answer("4");
  await see(s, "Anlatım sonrası · 2 / 2");
  await s.context().setOffline(true);
  await s.reload();
  await tap(s, "Asistan");
  await tap(s, "Kontrole devam et");
  await see(s, "Anlatım sonrası · 2 / 2");
  await answer("8");
  await see(s, "Yöntemi değiştirelim");
  await s.getByText(/Farklı bakış · Hazır içerik · Cihaz/).waitFor();
  if (process.env.CAPTURE)
    await s.screenshot({ path: "/tmp/s8web.png", fullPage: true });
  await tap(s, "Son kontrole geç");
  await answer("9");
  await answer("10");
  await see(s, "Hatırlama sorusu planlandı");
  await s.getByText(/Farklı bakış · 1\/2 → 2\/2/).waitFor();
  await tap(s, "Asistana dön");
  await tap(s, "İlerlemem");
  await see(s, "1 / 6 beceri gösterildi");
  await tap(s, "Asistan");
  await tap(s, "Kontrol sonucum");
  await see(s, "Hatırlama sorusu planlandı");
  await s.clock.setFixedTime(new Date());
  await s.reload();
  await tap(s, "Asistan");
  await tap(s, "Hatırlama sorusu");
  await see(s, "Hatırlama zamanı");
  await answer("11");
  await see(s, "Hatırlama sorusu doğru");
  await tap(s, "Yeni kontrol başlat");
  await see(s, "Anlatım öncesi · 1 / 2");
  await answer("9");
  await answer("10");
  await s.getByText(/Farklı bakış · Hazır içerik · Cihaz/).waitFor();
  await tap(s, "Son kontrole geç");
  await answer("2");
  await answer("3");
  await see(s, "Yöntemi değiştirelim");
  await tap(s, "Son kontrole geç");
  await answer("4");
  await answer("5");
  await see(s, "Öğretmen desteği önerisi");
  await tap(s, "Büyük yazı");
  for (const width of [1280, 1024, 740, 390, 320]) {
    await s.setViewportSize({ width, height: 860 });
    assert.ok(
      await s.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "overflow " + width,
    );
  }
  await tap(s, "Asistana dön");
  await tap(s, "Geçmiş");
  await s.getByText(/Öğretmen desteği önerildi/).waitFor();
  s.once("dialog", (d) => d.accept());
  await tap(s, "Geçmişi sil");
  await see(s, "Öğrenme kontrolü");
  await s.reload();
  await tap(s, "Asistan");
  await tap(s, "Geçmiş");
  await see(s, "Henüz bir çalışma yok.");
  assert.deepEqual(errors, []);
  console.log(
    "OK: adaptive teaching, offline resume, 25-hour clock simulation, recall, method preference, support, history and deletion",
  );
} finally {
  await browser.close();
}
