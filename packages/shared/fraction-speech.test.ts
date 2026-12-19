import { test } from "node:test";
import assert from "node:assert/strict";
import { fractionWords, speakableMath, splitFractions } from "./src/fraction-speech";

test("kesirler Türkçe okunur", () => {
  assert.equal(fractionWords(3, 8), "sekizde üç");
  assert.equal(fractionWords(1, 2), "ikide bir");
  assert.equal(fractionWords(1, 4), "dörtte bir");
  assert.equal(fractionWords(3, 6), "altıda üç");
  assert.equal(fractionWords(5, 9), "dokuzda beş");
  assert.equal(fractionWords(7, 10), "onda yedi");
  assert.equal(fractionWords(3, 12), "on ikide üç");
  assert.equal(fractionWords(2, 5), "beşte iki");
  assert.equal(fractionWords(25, 100), "yüzde yirmi beş");
});

test("metindeki kesirler ve eşittir okunur, sayaçlar ve sayılar karışmaz", () => {
  assert.equal(speakableMath("3/6 = 1/2"), "altıda üç eşittir ikide bir");
  assert.equal(speakableMath("payı 2 1/2 kesrinde"), "payı 2 ikide bir kesrinde");
  assert.equal(speakableMath("Pay 3, payda 8."), "Pay 3, payda 8.");
  assert.equal(speakableMath("3 / 3 doğru"), "3 / 3 doğru");
  assert.equal(speakableMath("2 × 3 = 6"), "2 çarpı 3 eşittir 6");
});

test("ekranda göstermek için parçalara bölünür", () => {
  assert.deepEqual(splitFractions("A: 1/4 ve 2/8"), [
    { text: "A: " },
    { text: "1/4", spoken: "dörtte bir" },
    { text: " ve " },
    { text: "2/8", spoken: "sekizde iki" },
  ]);
});
