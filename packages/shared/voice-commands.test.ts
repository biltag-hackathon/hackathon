import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCommand } from "./src/voice-commands";

test("ders ve test komutları", () => {
  assert.deepEqual(parseCommand("Sıradaki"), { type: "next" });
  assert.deepEqual(parseCommand("devam et"), { type: "next" });
  assert.deepEqual(parseCommand("geri dön"), { type: "back" });
  assert.deepEqual(parseCommand("tekrar oku"), { type: "read" });
  assert.deepEqual(parseCommand("işaret dili"), { type: "sign" });
  assert.deepEqual(parseCommand("dur"), { type: "stop" });
  assert.deepEqual(parseCommand("yardım"), { type: "help" });
  assert.deepEqual(parseCommand("mikrofonu kapat"), { type: "off" });
});

test("cevap seçme: tanıyıcının farklı yazışları", () => {
  assert.deepEqual(parseCommand("cevap B"), { type: "answer", index: 1 });
  assert.deepEqual(parseCommand("C şıkkı"), { type: "answer", index: 2 });
  assert.deepEqual(parseCommand("be"), { type: "answer", index: 1 });
  assert.deepEqual(parseCommand("a"), { type: "answer", index: 0 });
  assert.deepEqual(parseCommand("cevap cı"), { type: "answer", index: 2 });
});

test("sayfalara gitme ve anlamsız sözler", () => {
  assert.deepEqual(parseCommand("asistanı aç"), { type: "go", target: "Asistan" });
  assert.deepEqual(parseCommand("ana sayfa"), { type: "go", target: "Derslerim" });
  assert.equal(parseCommand("bugün hava güzel"), undefined);
});
