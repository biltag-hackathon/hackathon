/**
 * Seçilen metni Güncel Türk İşaret Dili Sözlüğü'nün (Aile ve Sosyal Hizmetler
 * Bakanlığı) gerçek işaret videolarına çevirir.
 *
 * Her kelime köküne indirilip sözlükte aranır ("böldüğünde" -> "bölmek",
 * "sayısını" -> "sayı"). Sayılar okunuşlarına çevrilir ("8" -> "sekiz").
 * Sözlükte olmayan kelimeler yazıyla, harf harf gösterilir.
 *
 * Prototip: kelimeler gerçek işarettir ama cümle dizilimi Türkçe'yi izler;
 * TİD dilbilgisine tam uymayabilir.
 */

export type TidDictionary = {
  kaynak: string;
  adres: string;
  video_kok: string;
  video_son: string;
  kelimeler: Record<string, string>;
  videolar: Record<string, string[]>;
};

export type TidStep =
  | { kind: "sign"; word: string; lemma: string; url: string }
  | { kind: "spell"; word: string };

export type TidToken = { text: string; steps: TidStep[] };

const lower = (s: string) => s.toLocaleLowerCase("tr");

const ones = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
const tens = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];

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

// Fiil kökünden sonra gelebilecek ek başlangıçları (böl+dü, seç+tiğin, yaz+ar…).
const verbTail =
  /^(?:[dt][ıiuü]|[dt][ıiuü]ğ|[dt][ae]|m[ae]|m[ıiuü]ş|y[ae]|y[ıiuü]|[ae]r|[ıiuü]r|[ae]c[ae]k|[ıiuü]p|[ae]r[ae]k|[ae]n|[ıiuü]n|s[ae]|m[ıiuü]|r)/;
// İsim kökünden sonra gelebilecek ek başlangıçları (parça+lar, sayı+sı, ev+de…).
const nounTail = /^(?:l[ıiuüae]|[ıiuüae]|y|n|s|d[ae]|t[ae]|m|k|c[ıiuüae]|ç[ıiuüae]|ş)/;

// Sözlükte başka adla geçen ya da zamir hâli olan kelimeler.
const aliases: Record<string, string> = {
  soru: "soru sormak",
  bölü: "bölme",
  yarı: "yarım",
  bana: "ben",
  beni: "ben",
  benim: "ben",
  sana: "sen",
  seni: "sen",
  senin: "sen",
  ona: "o",
  onu: "o",
  onun: "o",
  bize: "biz",
  size: "siz",
};
// Yanlış işarete düşmesin diye hiç eşlenmeyen kökler (kesri -> kesmek olmasın).
const blocked = ["kesir", "kesr", "payda", "parça"];
// Ünsüz yumuşaması: kitab-ı -> kitap, ağac-ı -> ağaç, kanad-ı -> kanat, renğ -> renk.
const soften: Record<string, string> = { b: "p", c: "ç", d: "t", ğ: "k", g: "k" };

/** Kelimenin sözlükteki karşılığını bulur; bulamazsa undefined. */
export function lemmaFor(word: string, dict: TidDictionary): string | undefined {
  const w = lower(word);
  const has = (k: string) => {
    const key = aliases[k] ?? k;
    return dict.kelimeler[key] ? key : undefined;
  };
  if (blocked.some((b) => w.startsWith(b))) return undefined;
  const exact = has(w) ?? has(w + "mak") ?? has(w + "mek");
  if (exact) return exact;
  for (let n = w.length - 1; n >= 2; n--) {
    // İki harfli kök yalnızca kısa ekle (üç+ü, on+u)
    if (n === 2 && w.length > 4) break;
    const stem = w.slice(0, n);
    const tail = w.slice(n);
    const last = stem.at(-1) ?? "";
    // Yumuşama yalnız uzun köklerde (eden -> et olmasın)
    const stems = soften[last] && n >= 4 ? [stem, stem.slice(0, -1) + soften[last]] : [stem];
    for (const s of stems) {
      // Aynı kök hem isim hem fiilse (yaz / yazmak) ek fiil ekine benziyorsa fiili seç
      if (verbTail.test(tail)) {
        const verb = has(s + "mak") ?? has(s + "mek");
        if (verb) return verb;
      }
      const noun = nounTail.test(tail) ? has(s) : undefined;
      if (noun) return noun;
    }
  }
  return undefined;
}

const tokenPattern = /\d+\s*\/\s*\d+|\d+|[\p{L}]+/gu;

function signStep(word: string, lemma: string, dict: TidDictionary): TidStep {
  const id = dict.kelimeler[lemma];
  const file = dict.videolar[id][0];
  return { kind: "sign", word, lemma, url: dict.video_kok + file + dict.video_son };
}

function wordSteps(word: string, dict: TidDictionary): TidStep[] {
  const lemma = lemmaFor(word, dict);
  return [lemma ? signStep(word, lemma, dict) : { kind: "spell", word }];
}

function numberSteps(text: string, dict: TidDictionary): TidStep[] {
  const parts = numberWords(Number(text));
  if (!parts.length) return [{ kind: "spell", word: text }];
  return parts.flatMap((p) => wordSteps(p, dict).map((s) => ({ ...s, word: text })));
}

/** Metnin tamamını, kelime kelime oynatılacak adımlara çevirir. */
export function toTidTokens(text: string, dict: TidDictionary): TidToken[] {
  const tokens: TidToken[] = [];
  for (const match of text.matchAll(tokenPattern)) {
    const t = match[0];
    if (t.includes("/")) {
      // Kesir: 3/8 -> "üç" "bölü" (bölme işareti) "sekiz"
      const [a, b] = t.split("/").map((x) => x.trim());
      tokens.push({
        text: t,
        steps: [...numberSteps(a, dict), ...wordSteps("bölü", dict), ...numberSteps(b, dict)].map(
          (s) => ({ ...s, word: t }),
        ),
      });
    } else if (/^\d+$/.test(t)) tokens.push({ text: t, steps: numberSteps(t, dict) });
    else tokens.push({ text: t, steps: wordSteps(t, dict) });
  }
  return tokens;
}

/** Kaç kelimenin gerçek işaretle gösterildiğini sayar. */
export function coverage(tokens: TidToken[]) {
  const signed = tokens.filter((t) => t.steps.every((s) => s.kind === "sign")).length;
  return { signed, total: tokens.length };
}
