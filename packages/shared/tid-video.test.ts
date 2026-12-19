import { test } from "node:test";
import assert from "node:assert/strict";
import { coverage, lemmaFor, numberWords, toTidTokens, type TidDictionary } from "./src/tid-video";
import { simplify } from "./src/easy-read";
import real from "./src/tid-sozluk.json";

const dict = real as unknown as TidDictionary;

test("sözlük gerçek ve dolu: binlerce kelime, her birinin videosu var", () => {
  assert.ok(Object.keys(dict.kelimeler).length > 1800);
  for (const id of Object.values(dict.kelimeler)) assert.ok(dict.videolar[id]?.length, id);
  assert.match(dict.video_kok, /^https:\/\/tidsozluk\.aile\.gov\.tr\/vidz_proc\/$/);
});

test("ekli kelimeler köküne iner", () => {
  assert.equal(lemmaFor("Bütünü", dict), "bütün");
  assert.equal(lemmaFor("böldüğünde", dict), "bölmek");
  assert.equal(lemmaFor("seçtiğin", dict), "seçmek");
  assert.equal(lemmaFor("yazarsın", dict), "yazmak");
  assert.equal(lemmaFor("sayısını", dict), "sayı");
});

test("yanlış köke atlamaz", () => {
  // "parçalara" -> "parmak" olmamalı
  assert.notEqual(lemmaFor("parçalara", dict), "parmak");
});

test("sayılar okunuşuna çevrilir", () => {
  assert.deepEqual(numberWords(8), ["sekiz"]);
  assert.deepEqual(numberWords(125), ["yüz", "yirmi", "beş"]);
  assert.deepEqual(numberWords(1000), ["bin"]);
});

test("metnin tamamı adımlara çevrilir ve video adresi doğru kurulur", () => {
  const text =
    "Bir bütünü eşit parçalara böldüğünde, toplam parça sayısını aşağıya (payda), seçtiğin parça sayısını yukarıya (pay) yazarsın.";
  const tokens = toTidTokens(text, dict);
  assert.equal(tokens.length, 16);
  const first = tokens[0].steps[0];
  assert.equal(first.kind, "sign");
  if (first.kind === "sign")
    assert.match(first.url, /^https:\/\/tidsozluk\.aile\.gov\.tr\/vidz_proc\/\d+\/degiske\/[\d-]+_cr_0\.5\.mp4$/);
  const { signed, total } = coverage(tokens);
  assert.equal(total, 16);
  assert.ok(signed >= 10, `yalnız ${signed} kelime işaretlendi`);
});

test("kesir: pay, bölme işareti, payda", () => {
  const [t] = toTidTokens("3/8", dict);
  assert.deepEqual(
    t.steps.map((s) => (s.kind === "sign" ? s.lemma : "?")),
    ["üç", "bölme", "sekiz"],
  );
});

test("kesir terimleri yanlış işarete düşmez, zamirler ve kısa kökler bulunur", () => {
  assert.equal(lemmaFor("kesri", dict), undefined);
  assert.notEqual(lemmaFor("eden", dict), "et");
  assert.equal(lemmaFor("cevabını", dict), "cevap");
  assert.equal(lemmaFor("boyalı", dict), "boya");
  assert.equal(lemmaFor("üçü", dict), "üç");
  assert.equal(lemmaFor("sana", dict), "sen");
  assert.equal(lemmaFor("Soruları", dict), "soru sormak");
  assert.equal(lemmaFor("oku", dict), "okumak");
});

test("kolay okuma uzun cümleyi kısa satırlara böler", () => {
  const lines = simplify(
    "Bir bütünü eşit parçalara böldüğünde, toplam parça sayısını aşağıya yazarsın ve seçtiğin parça sayısını yukarıya yazarsın. Bu kesirdir.",
  );
  assert.ok(lines.length >= 3);
  assert.ok(lines.every((l) => l.split(" ").length <= 10));
  assert.equal(lines.at(-1), "Bu kesirdir.");
});
