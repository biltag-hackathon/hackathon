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
  await a.rpc("learning_profile", {
    base_revision: 0,
    changes: {
      grade: 5,
      goal: "review",
      minutes: 20,
      interests: ["sports"],
      devices: ["phone"],
      network: "limited",
      reading: [],
    },
    share_with: null,
  });
  if (mobile) ios("student", "tests/ios-assistant.yaml");
  const s = a.page;
  s.on("pageerror", (e) => console.log(e.message));
  await a.login();
  await s.waitForFunction(() => navigator.serviceWorker.controller);
  await tap(s, "Asistan");
  await see(s, "Temel · 20 dk / gün");
  const request = s.waitForRequest(
    (r) => r.url().endsWith("/v1/assistants/general") && r.method() === "POST",
  );
  await tap(s, "Konuyu anlat");
  assert.deepEqual((await request).postDataJSON(), {
    topic: "parts",
    level: 0,
    action: "explain",
  });
  await see(s, "Hazır içerik · Servis · Temel");
  await s.getByText(/8 şutun/).waitFor();
  if (process.env.CAPTURE) await s.screenshot({ path: "/tmp/esit6web.png" });
  await tap(s, "Soru sor");
  await see(s, "2/5 kesrinin paydası kaçtır?");
  await tap(s, "2");
  await s.getByText(/Doğru cevap 5/).waitFor();
  await tap(s, "Soru sor");
  await see(s, "3/6 kesrinin paydası kaçtır?");
  await tap(s, "6");
  await see(s, "Pekiştirme · 20 dk / gün");
  await tap(s, "Soru sor");
  await s.getByText(/7 eşit parçanın/).waitFor();
  await s.context().setOffline(true);
  await s.reload();
  await tap(s, "Asistan");
  await s.getByText(/7 eşit parçanın/).waitFor();
  await tap(s, "4/7");
  await see(s, "İleri · 20 dk / gün");
  await tap(s, "Farklı anlat");
  await see(s, "Hazır içerik · Cihaz · İleri");
  await s.getByLabel("Asistana yaz").fill("Denk kesirlerden soru sor");
  await tap(s, "Gönder");
  await see(s, "1/5 kesrine hangisi denktir?");
  await tap(s, "2/10");
  await s.getByLabel("Asistana yaz").fill("2/3 mü 3/4 mü büyük?");
  await tap(s, "Gönder");
  await s.getByText(/2\/3 < 3\/4/).waitFor();
  await tap(s, "Telafi planım");
  await s.getByText(/Telafi planı · Günde 20 dk/).waitFor();
  await tap(s, "Büyük yazı");
  for (const width of [1280, 1060, 870, 760, 390, 360, 320]) {
    await s.setViewportSize({ width, height: 840 });
    await s.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    if (process.env.CAPTURE && width === 360)
      await s.screenshot({ path: "/tmp/esit6narrow.png", fullPage: true });
    assert.ok(
      await s.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "overflow at " + width,
    );
  }
  await tap(s, "Geçmiş");
  await s.getByText(/4 soruda 3 doğru/).waitFor();
  s.once("dialog", (d) => d.accept());
  await tap(s, "Geçmişi sil");
  await tap(s, "Geçmiş");
  await see(s, "Henüz bir çalışma yok.");
  await s.reload();
  await tap(s, "Asistan");
  await tap(s, "Geçmiş");
  await see(s, "Henüz bir çalışma yok.");
  console.log(
    "Assistant service, adaptation, quiz, offline recovery, history and deletion OK",
  );
} finally {
  await browser.close();
}
