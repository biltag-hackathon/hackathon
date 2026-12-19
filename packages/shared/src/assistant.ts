import type { Trial } from "./evaluation";
import { lessons, type Question } from "./lessons";
import type { Scores } from "./index";
import { exampleFor, type Preferences, levelFor } from "./learning";
import explanations from "./explanations.json";

export const topics = ["parts", "equal", "compare"] as const;
export type Topic = (typeof topics)[number];
export const levels = ["Temel", "Pekiştirme", "İleri"];
export const actions = {
  explain: "Konuyu anlat",
  alternate: "Farklı anlat",
  question: "Soru sor",
  plan: "Çalışma planım",
  review: "Telafi planım",
};
export type Action = keyof typeof actions;
export type Turn = {
  topic: Topic;
  prompt: string;
  text: string;
  level: number;
  source: "sample" | "local" | "model";
  time: number;
  question?: Question;
  answer?: number;
  answeredAt?: number;
  sequence?: number;
};
export type Journal = { topic: Topic; turns: Turn[]; trials?: Trial[] };

export function restore(raw: string | null, scores: Scores): Journal {
  if (raw) {
    const saved = JSON.parse(raw);
    if (
      !topics.includes(saved.topic) ||
      !Array.isArray(saved.turns) ||
      !saved.turns.every(
        (t: Turn) =>
          t &&
          topics.includes(t.topic) &&
          typeof t.text === "string" &&
          typeof t.prompt === "string" &&
          typeof t.time === "number" &&
          Number.isInteger(t.level) &&
          !!levels[t.level] &&
          (!t.question ||
            (Array.isArray(t.question[1]) &&
              t.question[1].every((o) => typeof o === "string") &&
              typeof t.question[3] === "string" &&
              !!t.question[1][t.question[2]])),
      )
    ) {
      throw new Error("Geçmiş okunamadı.");
    }
    return saved;
  }
  return { topic: topics[levelFor(scores).next], turns: [] };
}

export function difficulty(topic: Topic, scores: Scores, turns: Turn[]) {
  const last = turns.findLast(
    (t) => t.topic === topic && t.answer !== undefined && t.question,
  );
  if (last?.question)
    return Math.max(
      0,
      Math.min(2, last.level + (last.answer === last.question[2] ? 1 : -1)),
    );
  return Math.min(2, Math.max(0, (scores[topic] ?? 0) - 1));
}

export function exercise(
  topic: Topic,
  level: number,
  seed: number,
  span = 5,
): Question {
  const n = 2 + (seed % span),
    d = n + 3,
    k = 2 + (seed % 3);
  let prompt: string, options: string[], why: string;
  if (topic === "parts") {
    prompt = [
      `${n}/${d} kesrinin paydası kaçtır?`,
      `${d} eşit parçanın ${n} tanesi boyalı. Boyalı kısmın kesri nedir?`,
      `${d} eşit dilimin ${n - 1} tanesini yedin. Kalan kısmın kesri nedir?`,
    ][level];
    options = [
      [String(d), String(n), "1"],
      [`${n}/${d}`, `${d}/${n}`, `${n + 1}/${d}`],
      [`4/${d}`, `3/${d}`, `4/${d + 1}`],
    ][level];
    why = [
      `Payda alttaki sayıdır. Bütün ${d} eşit parçaya ayrılmış.`,
      `Seçilen parça sayısı ${n}, toplam eşit parça sayısı ${d}. Üste ${n}, alta ${d} yazılır.`,
      `${d} − ${n - 1} = 4 dilim kalır. Bütünün dilim sayısı hâlâ ${d}.`,
    ][level];
  } else if (topic === "equal") {
    const factor = level === 0 ? 2 : k + level;
    const a = level === 0 ? 1 : n;
    prompt =
      level === 0
        ? `1/${d} kesrine hangisi denktir?`
        : level === 1
          ? `${a}/${d} = ?/${d * factor} eşitliğinde pay kaç olmalı?`
          : `${a * factor}/${d * factor} = ${a}/? eşitliğinde payda kaç olmalı?`;
    const correct = level === 2 ? d : a * factor;
    options =
      level === 0
        ? [`2/${2 * d}`, `1/${2 * d}`, `2/${d}`]
        : [correct, correct + 1, correct - 1].map(String);
    why =
      level === 2
        ? `Payı ${factor} ile böldük. Paydayı da aynı sayıya böleriz. ${d * factor} ÷ ${factor} = ${d}.`
        : `Pay ve paydayı ${factor} ile çarp. ${a}/${d} = ${a * factor}/${d * factor}.`;
  } else {
    const left = `${n}/${d}`,
      right = [`${n - 1}/${d}`, `${n}/${d + 1}`, `${2 * n + 1}/${2 * d}`][
        level
      ];
    prompt = "Hangi kesir daha büyük?";
    options = level === 2 ? [right, left, "Eşitler"] : [left, right, "Eşitler"];
    why = [
      `Paydaları eşit. ${n} > ${n - 1} olduğu için ${left} daha büyük.`,
      `Paylar aynı. ${d} eşit parçadan biri, ${d + 1} eşit parçadan birinden büyük. Bu yüzden ${left} daha büyük.`,
      `${left} = ${2 * n}/${2 * d}. Paydaları eşitleyince ${right} kesrinin bir parça daha büyük olduğunu görürüz.`,
    ][level];
  }
  const index = (seed + level + topics.indexOf(topic) + 1) % 3;
  options.splice(index, 0, options.shift()!);
  return [prompt, options, index, why];
}

export function makePlan(
  topic: Topic,
  prefs: Preferences,
  scores: Scores,
  turns: Turn[],
  review: boolean,
) {
  const weak = topics.find((id) => {
    const last = turns.findLast(
      (t) => t.topic === id && t.answer !== undefined,
    );
    return last ? last.answer !== last.question?.[2] : (scores[id] ?? 3) < 2;
  });
  const first = review ? (weak ?? topics[levelFor(scores).next]) : topic;
  const order = [first, ...topics.filter((t) => t !== first)];
  const total = prefs.minutes;
  const block = Math.min(total, prefs.reading.includes("focus") ? 5 : 15);
  const goal = review ? "review" : prefs.goal;
  const task = (
    {
      learn: "örneği kendi sözlerinle anlat",
      practice: "yeni sorular çöz",
      review: "yanlışını incele ve benzer bir soru çöz",
      exam: "süre tutarak test çöz",
    } as Record<string, string>
  )[goal];
  const read = Math.max(1, Math.floor(total * (goal === "learn" ? 0.5 : 0.25)));
  return [
    `${review ? "Telafi" : "Çalışma"} planı · Günde ${total} dk`,
    ...order.map(
      (id, i) => `${i + 1}. gün · ${lessons[topics.indexOf(id)].title}`,
    ),
    `Her gün ${read} dk konuyu oku, ${total - read} dk ${task}.`,
    total > block ? `Her ${block} dakikada bir kısa mola ver.` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function normalize(input: string) {
  return input
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i")
    .replaceAll("ş", "s")
    .replaceAll("ç", "c")
    .replaceAll("ü", "u")
    .replaceAll("ö", "o")
    .replaceAll("ğ", "g");
}
export function interpret(input: string, current: Topic) {
  const s = normalize(input);
  const topic = /karsilastir|buyuk|kucuk/.test(s)
    ? "compare"
    : /denk|esit kesir|sadelestir/.test(s)
      ? "equal"
      : /\bpay/.test(s)
        ? "parts"
        : undefined;
  const action = /telafi|eksik|geri kaldim/.test(s)
    ? "review"
    : /plan|program/.test(s)
      ? "plan"
      : /soru sor|alistirma|test|pratik|soru ver/.test(s)
        ? "question"
        : /farkli|anlamadim|baska|tekrar anlat/.test(s)
          ? "alternate"
          : topic ||
              /^(konuyu |bana )?(anlat|ornek ver|kesir(ler)? nedir)/.test(s)
            ? "explain"
            : undefined;
  return { topic: topic ?? current, action } as const;
}

// Only solve the two supported fraction forms. Never evaluate a typed expression.
export function fractionReply(prompt: string) {
  const input = normalize(prompt);
  const fractions = [...input.matchAll(/(\d+)\s*\/\s*(\d+)/g)];
  if (!fractions.length) return;
  const unsupported =
    "Bir kesrin payını ve paydasını bulabilir ya da iki kesri karşılaştırabilirim. Örneğin “2/3 mü 3/4 mü büyük?”";
  if (
    fractions.length > 2 ||
    /[+−–×*÷.,-]/.test(input.replace(/[.?]+$/, "")) ||
    fractions.some((f) => f[1].length > 3 || f[2].length > 3)
  )
    return unsupported;
  const [[a, b], other] = fractions.map((m) => [Number(m[1]), Number(m[2])]);
  if (!b || other?.[1] === 0)
    return "Payda 0 olamaz. Bir bütünü sıfır eşit parçaya ayıramayız. Başka bir payda dene.";
  if (!other) {
    if (/sadelestir|denk/.test(input)) {
      let x = a,
        y = b;
      while (y) [x, y] = [y, x % y];
      return x === 1
        ? `${a}/${b} zaten en sade biçiminde. Pay ve paydayı 2 ile çarparsan denk bir kesir elde edersin. ${a}/${b} = ${a * 2}/${b * 2}.`
        : `Payı ve paydayı ortak bölenleri olan ${x} ile böl. ${a}/${b} = ${a / x}/${b / x}.`;
    }
    return `${a}/${b} kesrinde pay ${a}, payda ${b}. Her bütün ${b} eşit parçaya bölünür. Bu parçalardan ${a} tane alırız.`;
  }
  const [c, d] = other;
  const symbol = a * d === b * c ? "=" : a * d > b * c ? ">" : "<";
  return `${a}/${b} ${symbol} ${c}/${d}. Ortak payda olarak ${b * d} kullanalım. İlk kesir ${a * d}/${b * d}, ikincisi ${b * c}/${b * d} olur. Payları karşılaştırırsak ${a * d} ${symbol} ${b * c}.`;
}

type Request = { topic: Topic; action: "explain" | "alternate"; level: number };
export async function teach(request: Request, api?: string) {
  const fallback = {
    source: "local" as const,
    text: explanations[request.topic][request.action][request.level],
  };
  if (!api) return fallback;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const response = await fetch(
      api.replace(/\/$/, "") + "/v1/assistants/general",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
        signal: controller.signal,
      },
    );
    if (response.ok) {
      const result = await response.json();
      if (
        (result?.source === "model" || result?.source === "sample") &&
        typeof result.text === "string" &&
        result.text.trim() &&
        result.text.length <= 1200
      )
        return {
          source: result.source as Turn["source"],
          text: result.text as string,
        };
    }
  } catch {
    // A missing API or a timeout leaves the bundled lesson available.
  } finally {
    clearTimeout(timer);
  }
  return fallback;
}

export async function respond(
  journal: Journal,
  prefs: Preferences,
  scores: Scores,
  prompt: string,
  api?: string,
): Promise<Turn> {
  let { topic, action } = interpret(prompt, journal.topic);
  const math = fractionReply(prompt);
  if (math && !/denk|sadelestir/.test(normalize(prompt)))
    topic = prompt.split("/").length > 2 ? "compare" : "parts";
  const { turns } = journal;
  const level = difficulty(topic, scores, turns);
  const turn: Turn = {
    topic,
    level,
    prompt,
    time: Date.now(),
    source: "local",
    text: "",
  };
  if (math) return { ...turn, text: math };
  if (action === "question") {
    const previous = turns.findLast((t) => t.topic === topic && t.question);
    const sequence = (previous?.sequence ?? -1) + 1;
    const question = exercise(topic, level, sequence);
    return { ...turn, sequence, question, text: question[0] };
  }
  if (action === "plan" || action === "review")
    return {
      ...turn,
      text: makePlan(topic, prefs, scores, turns, action === "review"),
    };
  if (action) {
    const reply = await teach({ topic, level, action }, api);
    const index = topics.indexOf(topic);
    const interests = prefs.interests;
    const interest =
      interests[
        turns.filter((t) => t.topic === topic).length % interests.length
      ];
    const example = exampleFor(
      index,
      interest ? { ...prefs, interests: [interest] } : prefs,
    );
    return {
      ...turn,
      ...reply,
      text: reply.text + (action === "explain" ? "\n\n" + example : ""),
    };
  }
  return {
    ...turn,
    text: "Şimdilik üç kesir konusunda çalışabiliriz. “Payda nedir?”, “Denk kesirlerden soru sor” veya “Telafi planı” yazmayı dene.",
  };
}
