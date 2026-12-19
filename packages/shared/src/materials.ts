import { defaults, exampleFor, type Preferences } from "./learning";
import type { Scores } from "./index";
import type { Question } from "./lessons";

export type Topic = { title: string; body: string };
export type Material = { goal: string; notes: string[]; refs: string[] };
export type Section = { ref: string; text: string };
export type Extraction = { sections: Section[]; skipped: number };
export type SourceFile = {
  name: string;
  size: number;
  text: () => Promise<string>;
  arrayBuffer: () => Promise<ArrayBuffer>;
};
export const formats = "PDF, PPTX, DOCX, TXT veya MD · En fazla 8 MB";
export const variants = ["Adım adım", "Pekiştirme", "İleri"];
export const instructions = [
  "Önce ana fikri oku. Anahtar sözcükleri metinde bul ve her birini kendi sözlerinle açıkla.",
  "Kaynağı oku, sonra metne bakmadan ana fikri iki cümleyle anlat.",
  "İki kavram arasındaki ilişkiyi bul. Kaynaktan kanıt göstererek yeni bir örnek ver.",
];

export async function extractFile(
  file: SourceFile,
  api?: string,
): Promise<Extraction> {
  if (file.size > 8 * 1024 * 1024) throw Error("Dosya en fazla 8 MB olabilir.");
  const ext = file.name.split(".").at(-1)?.toLowerCase() ?? "";
  if (["txt", "md"].includes(ext))
    return {
      sections: [{ ref: "Ders notu", text: await file.text() }],
      skipped: 0,
    };
  if (!["pdf", "docx", "pptx"].includes(ext))
    throw Error("Desteklenmeyen dosya. " + formats);
  if (!api)
    throw Error(
      "Belge servisine bağlanılamıyor. Notunu metin olarak ekleyebilirsin.",
    );
  const body = await file.arrayBuffer();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(
      api.replace(/\/$/, "") + "/v1/materials/" + ext,
      {
        method: "POST",
        body,
        headers: { "Content-Type": "application/octet-stream" },
        signal: controller.signal,
      },
    );
    const data = await response.json();
    if (!response.ok)
      throw Error(
        typeof data.detail === "string" ? data.detail : "Dosya okunamadı.",
      );
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export function sectionsFor(input: Extraction) {
  const result: Section[] = [];
  let total = 0;
  for (const section of input.sections) {
    const clean = section.text
      .replace(/\r\n?/g, "\n")
      .replace(/[\u0000-\u0008\u000b-\u001f]/g, " ")
      .trim();
    total += clean.length;
    if (total > 90000)
      throw Error("En fazla 90.000 karakter kullan. Kaynağı bölümlere ayır.");
    for (let text = clean, part = 1; text; part++) {
      let end = text.length;
      if (end > 5000) {
        const chunk = text.slice(0, 5000);
        end = Math.max(chunk.lastIndexOf("\n"), chunk.lastIndexOf(" "));
        if (end < 2500) end = 4999;
        if (/[\ud800-\udbff]/.test(text[end - 1])) end--;
      }
      result.push({
        ref:
          section.ref + (clean.length > 5000 ? " · " + part + ". bölüm" : ""),
        text: text.slice(0, end).trim(),
      });
      text = text.slice(end).trim();
    }
  }
  if (!result.length) throw Error("Kaynakta okunabilir metin bulunamadı.");
  return result;
}

export function draftFrom(title: string, goal: string, sections: Section[]) {
  if (!title.trim() || !goal.trim())
    throw Error("Ders adını ve ortak öğrenme hedefini yaz.");
  if (!sections.length || sections.length > 20)
    throw Error("1 ile 20 arasında bölüm seç.");
  const topics = sections.map(({ ref, text }) => {
    const first = sentences(text)[0]
      .replace(/^#+\s*/, "")
      .trim();
    return {
      title: first.length > 0 && first.length <= 75 ? first : ref,
      body: text,
    };
  });
  return {
    title: title.trim(),
    topics,
    material: {
      goal: goal.trim(),
      notes: [...instructions],
      refs: sections.map((s) => s.ref),
    },
  };
}
const lower = (s: string) => s.toLocaleLowerCase("tr");
const ignore = new Set(
  "olan olarak için içinde ile bir iki üç gibi veya her hem daha ancak yani sonra önce göre ise kadar aynı bunu sadece olanlar".split(
    " ",
  ),
);
function terms(s: string) {
  return (
    s
      .match(/\d+\/\d+|[A-Za-zÇĞİÖŞÜçğıöşü]{3,}/g)
      ?.filter((w) => !ignore.has(lower(w))) ?? []
  );
}
function unique(words: string[]) {
  const seen = new Set<string>();
  return words.filter((w) => {
    const key = lower(w);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function sentences(body: string) {
  return body
    .replace(/([.!?])\s+/g, "$1\n")
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}
function fractionIndex(text: string) {
  if (!/kesir|kesr|payda|\d+\/\d+/.test(lower(text))) return -1;
  return /karşılaştır|sıralama/.test(lower(text))
    ? 2
    : /denk|sadeleştir/.test(lower(text))
      ? 1
      : 0;
}
export function levelForMaterial(
  topic: Topic,
  prefs: Preferences | null,
  scores: Scores,
) {
  const i = fractionIndex(topic.title + " " + topic.body);
  const score = i < 0 ? undefined : scores[["parts", "equal", "compare"][i]];
  if (score !== undefined) return score < 2 ? 0 : score === 2 ? 1 : 2;
  if (!prefs) return 1;
  if (prefs.grade < 5 || prefs.goal === "review") return 0;
  return prefs.goal === "exam" || prefs.grade >= 8 ? 2 : 1;
}
const activities: Record<string, string> = {
  sports:
    "Bir takım arkadaşına koçluk yaptığını düşün. Ana fikri tek bir taktik gibi anlat.",
  music: "Anahtar sözcüklerden kısa bir şarkı sözü yaz.",
  art: "Ana fikri bir çizimle anlat ve kavramları etiketle.",
  games:
    "Konuyu bir oyun görevi yap. Görevi tamamlamak için hangi bilgi gerekir?",
  cooking: "Konuyu bir tarifin adımları gibi sırala.",
  nature: "Bu konuyu doğada gördüğün bir örnekle ilişkilendir.",
  space: "Bir uzay yolcusuna konuyu iki cümleyle anlat.",
  tech: "Bu konuyu öğreten bir uygulamanın ilk ekranını tasarla.",
};

export function transform(
  topic: Topic,
  material: Material,
  level: number,
  profile: Preferences | null,
) {
  const prefs = profile ?? defaults;
  const rows = sentences(topic.body);
  const body =
    rows.length > 1 && lower(rows[0]) === lower(topic.title)
      ? rows.slice(1)
      : rows;
  const goalWords = new Set(terms(material.goal).map(lower));
  const rank = (s: string) =>
    terms(s).filter((w) => goalWords.has(lower(w))).length;
  const informative = body.filter((s) => s.split(/\s+/).length > 1);
  const ranked = unique(informative.length ? informative : body)
    .map((text, i) => ({ text, i, rank: rank(text) }))
    .sort((a, b) => b.rank - a.rank || a.i - b.i);
  const summary = ranked
    .slice(0, [1, 2, 4][level])
    .sort((a, b) => a.i - b.i)
    .map((s) => s.text);
  const words = unique(ranked.flatMap(({ text }) => terms(text)));
  const keys = words.slice(0, 4);
  const links = keys.map(
    (word) => ranked.find(({ text }) => terms(text).includes(word))!.text,
  );
  const fraction = topic.body.match(/\b(\d{1,2})\/(\d{1,2})\b/);
  const n = Number(fraction?.[1]),
    d = Number(fraction?.[2]);
  const bar = n <= d && d > 0 && d <= 24 ? { n, d } : null;
  const i = fractionIndex(topic.title + " " + topic.body);
  const activity =
    i >= 0 && prefs.interests.length
      ? exampleFor(i, prefs)
      : activities[prefs.interests[0]];
  const quiz: Question[] = [];
  for (const { text } of ranked) {
    if (quiz.length >= level + 1) break;
    if (text.length > 450) continue;
    const parts = unique(terms(text));
    const answer = parts.find((w) => goalWords.has(lower(w))) ?? parts[0];
    if (!answer) continue;
    const options = words
      .filter((w) => lower(w) !== lower(answer))
      .slice(0, level === 0 ? 1 : 2);
    if (!options.length) continue;
    const index = (text.length + quiz.length) % (options.length + 1);
    options.splice(index, 0, answer);
    const prompt = text.replace(/\d+\/\d+|[A-Za-zÇĞİÖŞÜçğıöşü]{3,}/g, (w) =>
      lower(w) === lower(answer) ? "____" : w,
    );
    if (!/[a-zA-ZÇĞİÖŞÜçğıöşü0-9]/.test(prompt)) continue;
    quiz.push([prompt, options, index, text]);
  }
  const minutes = Math.min(
    prefs.minutes,
    prefs.reading.includes("focus") ? 5 : [5, 10, 15][level],
  );
  const summaryText = summary.join(level === 0 ? "\n\n" : " ");
  const guidance = material.notes[level] || instructions[level];
  const audio = [topic.title, material.goal, summaryText, guidance, activity]
    .filter(Boolean)
    .join(". ")
    .replace(/(\d+)\/(\d+)/g, "$1 bölü $2");
  const short = summaryText.replace(/\s+/g, " ");
  return {
    summary: summaryText,
    keys,
    links,
    bar,
    activity,
    quiz,
    minutes,
    guidance,
    audio,
    sms: short.length > 140 ? short.slice(0, 139) + "…" : short,
  };
}
