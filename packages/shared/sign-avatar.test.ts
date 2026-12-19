import { test } from "node:test";
import assert from "node:assert/strict";
import { signForWord, simplify, toSignSteps } from "./src/sign-avatar";

test("kelimeler doğru işarete eşlenir, kısa kökler yanlış eşleşmez", () => {
  assert.equal(signForWord("payda")?.id, "payda");
  assert.equal(signForWord("Paydası")?.id, "payda");
  assert.equal(signForWord("pay")?.id, "pay");
  assert.equal(signForWord("Kesirleri")?.id, "kesir");
  assert.equal(signForWord("artık"), undefined);
  assert.equal(signForWord("azim"), undefined);
});

test("sözlükte olmayan kelime parmak alfabesiyle hecelenir", () => {
  const { steps } = toSignSteps("Ağaç");
  assert.deepEqual(
    steps.map((s) => (s.kind === "spell" ? s.letter : "?")),
    ["A", "Ğ", "A", "Ç"],
  );
  const last = steps[3];
  assert.ok(last.kind === "spell" && last.index === 3 && last.total === 4);
});

test("kesir pay, kesir işareti ve payda olarak gösterilir", () => {
  const { steps } = toSignSteps("3/8 kesri");
  assert.deepEqual(
    steps.map((s) => (s.kind === "sign" ? s.cue.id : s.letter)),
    ["3", "kesir", "8", "kesir"],
  );
});

test("uzun metin sınırda kesilir", () => {
  const { steps, truncated } = toSignSteps("kesir ".repeat(100), 10);
  assert.equal(steps.length, 10);
  assert.equal(truncated, true);
});

test("kolay okuma uzun cümleyi kısa satırlara böler", () => {
  const lines = simplify(
    "Bir bütünü eşit parçalara böldüğünde, toplam parça sayısını aşağıya yazarsın ve seçtiğin parça sayısını yukarıya yazarsın. Bu kesirdir.",
  );
  assert.ok(lines.length >= 3);
  assert.ok(lines.every((l) => l.split(" ").length <= 10));
  assert.equal(lines.at(-1), "Bu kesirdir.");
});
