import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { account, browser, see, tap } from "./browser-accounts.mjs";
const dir = mkdtempSync(join(tmpdir(), "booklets-"));
const errors = [];
let p;
try {
  const a = await account("student", "Ada", 1000),
    t = await account("teacher", "Deniz", 1300);
  const s = a.page;
  p = t.page;
  for (const page of [p, s])
    page.on("pageerror", (e) => errors.push(e.message));
  const room = await t.rpc("create_classroom", { class_name: "5B" });
  await a.rpc("join_classroom", {
    class_code: (await t.rpc("my_classrooms"))[0].code,
  });
  await Promise.all([a.login(), t.login()]);
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  await tap(p, "Sınıflarım");
  async function panel() {
    await tap(p, "Çalışma kitapçıkları");
    const select = p.locator(".paper select").first();
    await select.locator("option").nth(1).waitFor({ state: "attached" });
    await select.selectOption({ index: 1 });
  }
  await panel();
  await tap(p, "Taslağı incele");
  await see(p, "Öğretmen cevap anahtarı");
  await tap(p, "Kitapçığı onayla");
  await see(p, "PDF indir");
  assert.deepEqual(await a.rpc("my_booklets"), []);
  const [row] = await t.rpc("book_desk", { room });
  const code = row.books[0].id.slice(0, 8).toUpperCase();
  await p.context().setOffline(true);
  await p.reload();
  await tap(p, "Sınıflarım");
  await panel();
  const wait = p.waitForEvent("download");
  await tap(p, "PDF indir");
  const file = await wait;
  assert.equal(file.suggestedFilename(), "EsitAI-" + code + ".pdf");
  const path = join(dir, "book.pdf");
  await file.saveAs(path);
  execFileSync("pdftoppm", [
    "-png",
    "-scale-to",
    "1684",
    "-f",
    "2",
    "-l",
    "2",
    "-singlefile",
    path,
    join(dir, "scan"),
  ]);
  execFileSync("backend/.venv/bin/python", [
    "-c",
    `
import sys,cv2
from pypdf import PdfReader
p=PdfReader(sys.argv[1])
assert len(p.pages)==2 and 'çalışma' in p.pages[0].extract_text()
img=cv2.imread(sys.argv[2])
for i,j in enumerate([1,0,0,2,1]):
 x=176+j*264
 y=492+i*190
 img[y-18:y+18,x-18:x+18]=0
cv2.imwrite(sys.argv[2],img)
`,
    path,
    join(dir, "scan.png"),
  ]);
  await p
    .locator(".paper input[type=file]")
    .setInputFiles(join(dir, "scan.png"));
  await see(p, "Fotoğrafı oku");
  await p.context().setOffline(false);
  await p.reload();
  await tap(p, "Sınıflarım");
  await panel();
  await tap(p, "Fotoğrafı oku");
  await see(p, "1 yanıtı kontrol et.");
  assert.equal(
    await p.locator(".paper fieldset button[aria-pressed=true]").count(),
    5,
  );
  await tap(p.locator(".paper fieldset").nth(5), "Boş");
  for (const width of [1280, 900, 480, 320]) {
    await p.setViewportSize({ width, height: 900 });
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "overflow " + width,
    );
  }
  await p.setViewportSize({ width: 1280, height: 900 });
  if (process.env.CAPTURE)
    await p.locator(".paper").screenshot({ path: "/tmp/s11panel.png" });
  await tap(p, "Sonuçları doğrula");
  await see(p, "2. hafta · Ada");
  assert.deepEqual(
    (await a.rpc("my_booklets"))[0].answers,
    [1, 0, 0, 2, 1, -1],
  );
  await tap(s, "Profilim");
  await see(s, "Basılı çalışmalarım");
  await tap(s.locator("nav"), "İlerlemem");
  await see(s, "1 / 6 beceri gösterildi");
  await p.locator(".paper summary").click();
  await p.getByLabel("Öğrenci takma adı").fill("Bulut");
  await tap(p, "Kayıt aç");
  await see(p, "1. hafta · Bulut");
  assert.deepEqual(errors, []);
  console.log(
    "OK: approval, offline PDF, photo recovery, real scan, review, second week, student profile and map, alias",
  );
} catch (e) {
  if (p) await p.screenshot({ path: "/tmp/s11fail.png" });
  throw e;
} finally {
  await browser.close();
  rmSync(dir, { recursive: true, force: true });
}
