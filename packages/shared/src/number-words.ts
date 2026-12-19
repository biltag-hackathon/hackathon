// Sayı okunuşları: kesir okuma ve işaret dili tarafından ortak kullanılır (küçük tutulur).
const ones = [
  "",
  "bir",
  "iki",
  "üç",
  "dört",
  "beş",
  "altı",
  "yedi",
  "sekiz",
  "dokuz",
];
const tens = [
  "",
  "on",
  "yirmi",
  "otuz",
  "kırk",
  "elli",
  "altmış",
  "yetmiş",
  "seksen",
  "doksan",
];

/** 0–9999 arası sayıyı okunuşunun kelimelerine çevirir: 125 -> ["yüz", "yirmi", "beş"]. */
export function numberWords(n: number): string[] {
  if (!Number.isInteger(n) || n < 0 || n > 9999) return [];
  if (n === 0) return ["sıfır"];
  const out: string[] = [];
  const th = Math.floor(n / 1000);
  const h = Math.floor((n % 1000) / 100);
  const t = Math.floor((n % 100) / 10);
  const o = n % 10;
  if (th) out.push(...(th > 1 ? [ones[th]] : []), "bin");
  if (h) out.push(...(h > 1 ? [ones[h]] : []), "yüz");
  if (t) out.push(tens[t]);
  if (o) out.push(ones[o]);
  return out;
}
