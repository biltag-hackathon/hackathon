import assert from "node:assert/strict";
import { account, browser, see, tap } from "./browser-accounts.mjs";
const errors = [];
let p;
try {
  const student = await account("student", "Ada", 1240),
    teacher = await account("teacher", "Deniz", 1140);
  const room = await teacher.rpc("create_classroom", { class_name: "Fen" });
  await student.rpc("join_classroom", {
    class_code: (await teacher.rpc("my_classrooms"))[0].code,
  });
  p = student.page;
  const t = teacher.page;
  for (const page of [p, t])
    page.on("pageerror", (e) => errors.push(e.message));
  await Promise.all([student.login(), teacher.login()]);
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  const click = (name) => tap(p, name);
  const choose = (i) => p.locator(".labChoice").nth(i).click();
  const widths = async () => {
    for (const width of [1180, 950, 870, 700, 395, 320]) {
      await p.setViewportSize({ width, height: 875 });
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "overflow " + width,
      );
    }
    await p.setViewportSize({ width: 1240, height: 920 });
  };
  await click("Lab");
  await see(p, "Sanal laboratuvar");
  await widths();
  await click("4 ek görev indir");
  await see(p, "Ay yolculuğu");
  await click("Temel deneyler");
  await p.context().setOffline(true);
  await p.reload();
  await click("Lab");
  await p.getByRole("button", { name: /Serbest düşüş/ }).click();
  await p.locator(".labScene canvas").waitFor();
  await click("Çizime dön");
  await p.locator(".labScene img").waitFor();
  await click("3B görünüm");
  await p.locator(".labScene canvas").waitFor();
  await click("Sağa çevir");
  await click("Çizime dön");
  await choose(0);
  await click("İlk ölçümü al");
  await see(p, "Düşme süresi · 1,01 s");
  await click("İkinci ölçümü al");
  await p.getByText(/Aynı ayarlarla/).waitFor();
  await click("20 m");
  await click("Ay");
  await click("İkinci ölçümü al");
  await p.getByText(/İki ayar birden/).waitFor();
  await click("İpucu al");
  await p.getByText(/^Cihaz ipucu/).waitFor();
  await widths();
  await click("Dünya");
  await see(p, "Bu cihazda kayıtlı");
  await p.reload();
  await click("Lab");
  await p.getByRole("button", { name: /Serbest düşüş/ }).click();
  await click("İkinci ölçümü al");
  await see(p, "Düşme süresi · 2,019 s");
  await choose(0);
  await see(p, "Önce 0/1 · Sonra 1/1");
  await widths();
  await p.context().setOffline(false);
  await p.locator(".laboratory select").selectOption(room);
  await click("Öğretmenimle paylaş");
  await see(p, "Sonuç öğretmeninle paylaşıldı.");
  await tap(t, "Lab");
  await tap(t, "Sınıf deneyleri");
  await see(t, "Fen · Ada · Serbest düşüş");
  await click("Paylaşımlarım");
  await click("Paylaşımı kaldır");
  await see(p, "Paylaşım kaldırıldı.");
  await tap(t, "Yenile");
  await see(t, "Henüz paylaşılan sonuç yok.");
  await click("Deneyler");
  await p.getByRole("button", { name: /Renkli çözelti/ }).click();
  await choose(2);
  await click("İpucu al");
  await p.getByText(/^Hazır rehber/).waitFor();
  await click("İlk ölçümü al");
  await click("500 mL");
  await click("İkinci ölçümü al");
  await see(p, "Derişim · 4 g/L");
  await choose(1);
  await see(p, "Önce 1/1 · Sonra 1/1");
  await p.context().setOffline(true);
  await click("Deneyler");
  await p.getByRole("button", { name: /Basit devre/ }).click();
  await choose(1);
  await p.getByRole("switch").click();
  await click("İlk ölçümü al");
  await p.getByText(/^Anahtar açık olduğu/).waitFor();
  await p.getByRole("switch").click();
  await click("İlk ölçümü al");
  await click("20 Ω");
  await click("İkinci ölçümü al");
  await see(p, "Akım · 0,3 A");
  await choose(0);
  await click("Deneyler");
  await p.getByRole("button", { name: /Yaprak ve ışık/ }).click();
  await choose(0);
  await click("İlk ölçümü al");
  await click("%100");
  await click("İkinci ölçümü al");
  await see(p, "Fotosentez göstergesi · 16 birim");
  await choose(2);
  await see(p, "Bu cihazda kayıtlı");
  await p.reload();
  await click("Lab");
  await click("Ek görevler");
  await p.getByRole("button", { name: /Ay yolculuğu/ }).click();
  await choose(1);
  await click("İlk ölçümü al");
  await click("Ay");
  await click("İkinci ölçümü al");
  await choose(0);
  await click("Deney defterim");
  assert.equal(await p.locator(".labHistory").count(), 5);
  await p.locator(".labHistory").last().click();
  await see(p, "Önce 0/1 · Sonra 1/1");
  assert.deepEqual(errors, []);
  console.log(
    "OK: offline pack, WebGL, four labs, controls, guidance, error recovery, notebook, result sharing and revocation",
  );
} catch (e) {
  if (p) await p.screenshot({ path: "/tmp/s14fail.png" });
  throw e;
} finally {
  await browser.close();
}
