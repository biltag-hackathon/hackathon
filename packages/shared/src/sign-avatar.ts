import { signLibrary, signById, type SignCue } from "./sign-language";

/**
 * Seçilen metni işaret dili karakterinin oynatacağı adımlara çevirir.
 *
 * Prototip: Sözlükte olan kelimeler kendi işaretiyle, olmayanlar Türk İşaret
 * Dili parmak alfabesiyle harf harf gösterilir. TİD'in kendi dilbilgisi
 * olduğu için bu bir çeviri değil, kelime kelime destektir; hareketlerin bir
 * TİD tercümanı tarafından doğrulanması gerekir.
 */
export type AvatarStep =
  | { kind: "sign"; word: string; cue: SignCue }
  | {
      kind: "spell";
      word: string;
      letter: string;
      index: number;
      total: number;
    };

/** TİD parmak alfabesindeki harfler (Türk alfabesi) ve rakamlar. */
export const fingerAlphabet = [..."ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ0123456789"];

const words = /\d+\s*\/\s*\d+|[\p{L}\d]+/gu;

/** Kelimeye uyan işareti bulur: önce tam eşleşme, sonra en uzun kök (en az 4 harf). */
export function signForWord(word: string): SignCue | undefined {
  const low = word.toLocaleLowerCase("tr");
  const pool = signLibrary.filter((s) => s.category !== "secenek");
  const exact = pool.find((s) => s.keywords.includes(low));
  if (exact) return exact;
  let best: SignCue | undefined;
  let length = 0;
  for (const s of pool)
    for (const k of s.keywords)
      if (k.length >= 4 && !k.includes(" ") && low.startsWith(k) && k.length > length) {
        best = s;
        length = k.length;
      }
  return best;
}

function spell(word: string): AvatarStep[] {
  const letters = [...word.toLocaleUpperCase("tr")].filter((l) =>
    fingerAlphabet.includes(l),
  );
  return letters.map((letter, index) => ({
    kind: "spell",
    word,
    letter,
    index,
    total: letters.length,
  }));
}

/**
 * Metni adımlara çevirir. "3/8" gibi kesirler pay, kesir işareti ve payda
 * olarak gösterilir. Çok uzun metinler `limit` adımda kesilir.
 */
export function toSignSteps(text: string, limit = 80) {
  const steps: AvatarStep[] = [];
  for (const match of text.matchAll(words)) {
    const token = match[0];
    const fraction = token.match(/^(\d+)\s*\/\s*(\d+)$/);
    if (fraction) {
      steps.push(...spell(fraction[1]));
      steps.push({ kind: "sign", word: token, cue: signById("kesir") });
      steps.push(...spell(fraction[2]));
      continue;
    }
    const cue = signForWord(token);
    steps.push(...(cue ? [{ kind: "sign" as const, word: token, cue }] : spell(token)));
  }
  return { steps: steps.slice(0, limit), truncated: steps.length > limit };
}

/** Kolay okuma: metni kısa satırlara böler (en fazla ~8 kelimelik parçalar). */
export function simplify(text: string): string[] {
  const sentences = text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?…:;])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const lines: string[] = [];
  for (const sentence of sentences) {
    const parts = sentence.split(/,\s+|\s+(?=(?:ve|ama|çünkü|sonra|yani)\s)/);
    let current = "";
    for (const part of parts) {
      const glue = /^(ve|ama|çünkü|sonra|yani)\s/.test(part) ? " " : ", ";
      const next = current ? current + glue + part : part;
      if (current && next.split(" ").length > 8) {
        lines.push(current);
        current = part;
      } else current = next;
    }
    if (current) lines.push(current);
  }
  return lines;
}
