import { numberWords } from "./number-words";

/**
 * Kesirleri Türkçe okunuşuna çevirir: "3/8" -> "sekizde üç". Ekran okuyucular ve sesli okuma "3/8"i "üç bölü sekiz" ya da tarih
 * gibi okuduğu için ders metinleri bu okunuşla seslendirilir.
 */

const back = /[aıou]/;
const hard = /[fsthşçkp]$/;

/** Sayının bulunma hâli: 8 -> "sekizde", 4 -> "dörtte", 6 -> "altıda". */
function locative(n: number): string {
  const word = numberWords(n).join(" ");
  if (!word) return String(n);
  const vowels = word.match(/[aeıioöuü]/g) ?? ["e"];
  const vowel = back.test(vowels[vowels.length - 1]) ? "a" : "e";
  return word + (hard.test(word) ? "t" : "d") + vowel;
}

/** "a/b" kesrinin okunuşu: (3, 8) -> "sekizde üç". */
export function fractionWords(a: number, b: number): string {
  const top = numberWords(a).join(" ");
  if (!top || !b) return `${a}/${b}`;
  if (b === 100) return `yüzde ${top}`;
  return `${locative(b)} ${top}`;
}

// Yalnız bitişik yazılan kesirler: "3/8". "1 / 3" gibi aralıklı yazım sayaçtır ("3 / 3 doğru").
const simple = /(\d+)\/(\d+)/g;

/** Metindeki bütün kesirleri okunuşuyla değiştirir (yalnızca seslendirme için). */
export function speakableMath(text: string): string {
  return text
    .replace(simple, (_, a, b) => fractionWords(+a, +b))
    .replace(/\s*=\s*/g, " eşittir ")
    .replace(/\s*×\s*/g, " çarpı ")
    .replace(/\s*÷\s*/g, " bölü ")
    .replace(/\s+<\s+/g, " küçüktür ")
    .replace(/\s+>\s+/g, " büyüktür ");
}

export type MathPart = { text: string; spoken?: string };

/** Metni düz parçalara ve okunuşu olan kesir parçalarına böler (ekranda göstermek için). */
export function splitFractions(text: string): MathPart[] {
  const parts: MathPart[] = [];
  let last = 0;
  for (const m of text.matchAll(/(\d+)\/(\d+)/g)) {
    const i = m.index ?? 0;
    if (i > last) parts.push({ text: text.slice(last, i) });
    parts.push({ text: m[0], spoken: fractionWords(+m[1], +m[2]) });
    last = i + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
