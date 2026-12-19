/**
 * Sesli komutları anlamlandırır. Görme engelli ya da elini kullanamayan öğrenci
 * dersi ve testi "sıradaki", "tekrar oku", "cevap B" gibi komutlarla yönetir.
 */

export type VoiceCommand =
  | { type: "next" }
  | { type: "back" }
  | { type: "answer"; index: number }
  | { type: "read" }
  | { type: "stop" }
  | { type: "sign" }
  | { type: "help" }
  | { type: "off" }
  | { type: "go"; target: string };

const pages: [RegExp, string][] = [
  [/derslerim|ana ?sayfa|başa dön/, "Derslerim"],
  [/asistan/, "Asistan"],
  [/ilerleme/, "İlerlemem"],
  [/kütüphane/, "Kütüphane"],
  [/oyun/, "Oyunlar"],
  [/profil/, "Profilim"],
];

// Tanıyıcının harfleri yazış biçimleri: "a", "ah", "be", "ce", "cı"…
const letters: [RegExp, number][] = [
  [/^(a|ah|aa|birinci|bir)$/, 0],
  [/^(b|be|bi|bee|ikinci|iki)$/, 1],
  [/^(c|ce|ci|cı|cé|se|üçüncü|üç)$/, 2],
];

function letterIndex(word: string): number | undefined {
  for (const [re, i] of letters) if (re.test(word)) return i;
  return undefined;
}

export function parseCommand(raw: string): VoiceCommand | undefined {
  const text = raw
    .toLocaleLowerCase("tr")
    .replace(/[.,!?'’]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return undefined;
  const words = text.split(" ");

  if (/(mikrofonu|dinlemeyi|sesli komutu) (kapat|bırak|durdur)/.test(text)) return { type: "off" };
  if (/yardım|komutlar|ne diyebilirim/.test(text)) return { type: "help" };
  if (/^(dur|sus|kes|yeter|sessiz)( ol)?$/.test(text)) return { type: "stop" };

  // Cevap: "cevap b", "b şıkkı", "şık c", ya da yalnızca "b"
  const answerWord = /cevap|şık|şıkkı|seçenek|seç|işaretle/.test(text);
  if (answerWord || words.length === 1) {
    for (const w of words) {
      const i = letterIndex(w);
      if (i !== undefined && (answerWord || words.length === 1)) return { type: "answer", index: i };
    }
  }

  if (/tekrar oku|tekrarla|oku|ne yazıyor|sesli/.test(text)) return { type: "read" };
  if (/işaret dili|işaretle anlat|işaret/.test(text)) return { type: "sign" };
  if (/sıradaki|sonraki|devam|ileri|tamam|başla|sonucu gör|geç/.test(text)) return { type: "next" };
  if (/geri|önceki/.test(text)) return { type: "back" };
  for (const [re, target] of pages) if (re.test(text)) return { type: "go", target };
  return undefined;
}

export const voiceHelp =
  "Söyleyebileceklerin: sıradaki, geri, tekrar oku, cevap A, cevap B, cevap C, işaret dili, derslerim, asistan, ilerlemem, dur, yardım ve mikrofonu kapat.";
