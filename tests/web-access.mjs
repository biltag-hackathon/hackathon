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
  const s = learner.page;
  const errors = [];
  s.on("pageerror", (e) => errors.push(e.message));
  await learner.login();
  await s.waitForFunction(() => navigator.serviceWorker.controller);
  const open = async () => {
    await tap(s, "Asistan");
    await tap(s, "SMS ve telefon");
    await see(s, "Eğitim erişim asistanı");
  };
  await open();
  await see(s, "Geçmiş eşitlendi.");
  await tap(s, "SMS provası");
  await see(s, "İmzalı örnek hazır. Gerçek SMS gönderilmedi.");
  const field = s.getByLabel("SMS yanıtı");
  const raw = await field.inputValue();
  assert.match(raw, /^EAI1 /);
  const original = await s.locator(".reach article").allTextContents();
  await field.fill(raw.replace("12 şutun", "16 şutun"));
  await tap(s, "SMS’i doğrula");
  await s.getByText(/SMS doğrulanamadı/).waitFor();
  // A trailing part arriving first must never be counted or graded.
  await field.fill(raw.slice(95));
  await tap(s, "SMS’i doğrula");
  await s.getByText(/SMS doğrulanamadı/).waitFor();
  assert.deepEqual(
    await s.locator(".reach article").allTextContents(),
    original,
  );
  await field.fill(raw.slice(0, 95));
  await tap(s, "SMS’i doğrula");
  await s.getByText(/Eksik SMS saklandı/).waitFor();
  await field.fill(raw.slice(0, 95));
  await tap(s, "SMS’i doğrula");
  await s.getByText(/Eksik SMS saklandı/).waitFor();
  await field.fill(raw.slice(95));
  await tap(s, "SMS’i doğrula");
  await see(s, "SMS doğrulandı.");
  await field.fill(raw);
  await tap(s, "SMS’i doğrula");
  await see(s, "SMS doğrulandı.");
  assert.equal(await field.inputValue(), "");
  assert.equal(await s.locator(".reach article").count(), 1);
  await tap(s, "A · 3/12");
  await s.getByText(/Doğru! Gol/).waitFor();
  await tap(s, "SMS");
  await tap(s, "Soru sor");
  await s.getByText(/Operatör ücreti/).waitFor();
  await see(s, "Doğrulanmış bir geçit hattı bağlı değil. Taslak gönderilmedi.");
  await tap(s, "Taslağı sil");
  await tap(s, "Çevrimdışı");
  await tap(s, "Denk kesirler");
  await tap(s, "Konuyu anlat");
  await see(s, "Bekliyor · Konuyu anlat");
  await s.context().setOffline(true);
  await s.reload();
  await open();
  await see(s, "Bekliyor · Konuyu anlat");
  await tap(s, "İnternet");
  await s.getByText(/Bağlantı kurulamadı/).waitFor();
  await s.context().setOffline(false);
  await see(s, "Geçmiş eşitlendi.");
  assert.equal(await s.locator(".reach article").count(), 2);
  await tap(s, "Provayı başlat");
  await s.getByText(/^Eşit AI/).waitFor();
  await tap(s, "1");
  await s.getByText(/ipucu için dört/).waitFor();
  await tap(s, "4");
  await s.getByText(/Şimdi bir/).waitFor();
  await tap(s, "Bitir");
  await s.getByText(/Prova sona erdi/).waitFor();
  if (process.env.CAPTURE)
    await s.screenshot({ path: "/tmp/s10web.png", fullPage: true });
  await tap(s, "Büyük yazı");
  for (const width of [1280, 980, 800, 390, 320]) {
    await s.setViewportSize({ width, height: 840 });
    assert.ok(
      await s.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "overflow at " + width,
    );
  }
  if (mobile) ios("student", "tests/ios-access.yaml");
  assert.deepEqual(errors, []);
  console.log(
    "OK: signed SMS, split and duplicate import, quiz, mode consent, offline queue, voice rehearsal, account sync and layout",
  );
} finally {
  await browser.close();
}
