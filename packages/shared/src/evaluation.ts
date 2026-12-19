import {
  exercise,
  teach,
  topics,
  levels,
  type Turn,
  type Topic,
} from "./assistant";
import { exampleFor, type Preferences } from "./learning";
import { lessons } from "./lessons";

export const methods = {
  explain: "Örnekle anlatım",
  alternate: "Farklı bakış",
};
type Method = keyof typeof methods;
type Presentation = {
  method: Method;
  source: Turn["source"];
  text: string;
  read: boolean;
};
type Answer = { choice: number; time: number };
export type Trial = {
  topic: Topic;
  level: number;
  started: number;
  seed: number;
  first: Method;
  presentations: Presentation[];
  answers: Answer[];
};
export const delay = 24 * 60 * 60 * 1000;
const other = (m: Method): Method =>
  m === "explain" ? "alternate" : "explain";

export function validTrials(raw: unknown): Trial[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (t) =>
        t &&
        topics.includes(t.topic) &&
        Number.isInteger(t.level) &&
        levels[t.level] &&
        Number.isFinite(t.started) &&
        Number.isSafeInteger(t.seed) &&
        t.seed >= 0 &&
        (t.first === "explain" || t.first === "alternate") &&
        Array.isArray(t.presentations) &&
        t.presentations.length <= 2 &&
        t.presentations.every(
          (p: Presentation) =>
            p &&
            (p.method === "explain" || p.method === "alternate") &&
            typeof p.text === "string" &&
            typeof p.read === "boolean" &&
            ["sample", "model", "local"].includes(p.source),
        ) &&
        Array.isArray(t.answers) &&
        t.answers.length <= 7 &&
        t.answers.every(
          (a: Answer) =>
            a &&
            Number.isFinite(a.time) &&
            Number.isInteger(a.choice) &&
            a.choice >= 0 &&
            a.choice < 3,
        ) &&
        (t.answers.length < 2
          ? t.presentations.length === 0
          : t.presentations.length === 1
            ? t.answers.length <= 5
            : t.presentations.length === 2 && t.answers.length >= 4),
    )
    .slice(-30);
}
export function item(t: Trial, i: number) {
  return exercise(t.topic, t.level, t.seed + i, 9);
}
function correct(t: Trial, i: number) {
  return t.answers[i]?.choice === item(t, i)[2];
}
function pair(t: Trial, i: number) {
  return t.answers.length >= i + 2
    ? Number(correct(t, i)) + Number(correct(t, i + 1))
    : undefined;
}
export function outcome(t: Trial, now: number) {
  const count = t.answers.length;
  const current = t.presentations.at(-1);
  const before = pair(t, 0);
  const results = t.presentations.map((p, i) => ({
    method: p.method,
    source: p.source,
    before: pair(t, i * 2)!,
    after: pair(t, i * 2 + 2),
  }));
  const last = results.at(-1);
  const postEnd = 2 + 2 * results.length;
  const due =
    last?.after === 2 ? t.answers[postEnd - 1].time + delay : undefined;
  const recall =
    due !== undefined && count > postEnd ? correct(t, postEnd) : undefined;
  const phase =
    count < 2
      ? "before"
      : !current?.read
        ? "lesson"
        : count < postEnd
          ? "after"
          : due === undefined
            ? "support"
            : recall !== undefined
              ? "complete"
              : now >= due
                ? "recall"
                : "waiting";
  return { phase, current, before, results, due, recall };
}

export function recommend(trials: Trial[], topic: Topic, level: number) {
  const matches = trials.filter((t) => t.topic === topic && t.level === level);
  const weights = { explain: 0, alternate: 0 };
  for (const trial of matches) {
    const { results, recall } = outcome(trial, 0);
    for (const r of results) {
      if (r.after === undefined) continue;
      weights[r.method] += r.after === 2 ? 2 - r.before : -1;
    }
    const last = results.at(-1);
    if (last && recall !== undefined) weights[last.method] += recall ? 1 : -2;
  }
  const previous = matches.at(-1);
  if (previous) {
    const { current, recall } = outcome(previous, 0);
    if (current && recall === false) return other(current.method);
  }
  return weights.alternate > weights.explain ? "alternate" : "explain";
}

export function begin(
  trials: Trial[],
  topic: Topic,
  level: number,
  now: number,
): Trial[] {
  const previous = trials.findLast((t) => t.topic === topic);
  if (
    previous &&
    !["support", "complete"].includes(outcome(previous, now).phase)
  )
    return trials;
  // Preserve unfinished activities for the other topics even after many retries.
  const recent = trials.filter((t) => t.topic === topic).slice(-9);
  const kept = trials.filter((t) => t.topic !== topic || recent.includes(t));
  return [
    ...kept,
    {
      topic,
      level,
      started: now,
      seed: previous ? (previous.seed + 7) % 27 : 0,
      first: recommend(trials, topic, level),
      presentations: [],
      answers: [],
    },
  ];
}

export async function respondToCheck(
  t: Trial,
  choice: number,
  prefs: Preferences,
  now: number,
  api?: string,
): Promise<Trial> {
  const { phase } = outcome(t, now);
  if (
    !["before", "after", "recall"].includes(phase) ||
    !Number.isInteger(choice) ||
    choice < 0 ||
    choice > 2
  )
    return t;
  const next = { ...t, answers: [...t.answers, { choice, time: now }] };
  const count = next.answers.length;
  if (count === 2 || (count === 4 && pair(next, 2)! < 2)) {
    const method = count === 2 ? t.first : other(t.first);
    const reply = await teach(
      { topic: t.topic, level: t.level, action: method },
      api,
    );
    const example =
      method === "explain"
        ? "\n\n" + exampleFor(topics.indexOf(t.topic), prefs)
        : "";
    next.presentations = [
      ...t.presentations,
      { method, ...reply, text: reply.text + example, read: false },
    ];
  }
  return next;
}
export function readLesson(t: Trial): Trial {
  if (outcome(t, 0).phase !== "lesson") return t;
  return {
    ...t,
    presentations: t.presentations.map((p) => ({ ...p, read: true })),
  };
}
export function resultLine(r: ReturnType<typeof outcome>["results"][number]) {
  if (r.after === undefined)
    return methods[r.method] + " · Önce " + r.before + "/2";
  const gain = r.after - r.before;
  return (
    methods[r.method] +
    " · " +
    r.before +
    "/2 → " +
    r.after +
    "/2 · " +
    (gain === 0
      ? "Değişmedi"
      : gain > 0
        ? gain + " doğru arttı"
        : -gain + " doğru azaldı")
  );
}
export function historyLine(t: Trial, now: number) {
  const o = outcome(t, now);
  const conclusion = {
    before: "Ön kontrol sürüyor",
    lesson: "Anlatım hazır",
    after: "Son kontrol sürüyor",
    support: "Öğretmen desteği önerildi",
    waiting: "Hatırlama sorusu planlandı",
    recall: "Hatırlama zamanı geldi",
    complete: o.recall ? "Hatırlama sorusu doğru" : "Hatırlama sorusu yanlış",
  }[o.phase];
  return [
    lessons[topics.indexOf(t.topic)].title + " · " + levels[t.level],
    ...o.results.map(resultLine),
    conclusion,
  ].join("\n");
}
export function evaluationView(t: Trial, now: number) {
  const o = outcome(t, now);
  const { phase, current, results } = o;
  const index = t.answers.length;
  const asking = phase === "before" || phase === "after" || phase === "recall";
  const question = asking ? item(t, index) : null;
  const topic = lessons[topics.indexOf(t.topic)].title;
  const method = current?.method ?? t.first;
  const title = {
    before: "Anlatım öncesi",
    lesson:
      results.length === 2 ? "Yöntemi değiştirelim" : "Birlikte inceleyelim",
    after: "Anlatım sonrası",
    waiting: "Hatırlama sorusu planlandı",
    recall: "Hatırlama zamanı",
    complete: o.recall ? "Hatırlama sorusu doğru" : "Bir kez daha çalışalım",
    support: "Öğretmen desteği önerisi",
  }[phase];
  const message = {
    before:
      "Önce iki soru çözelim. Sonra aynı düzeyde farklı sorularla anlatımın ne kadar yardımcı olduğuna bakalım.",
    lesson:
      results.length === 2
        ? "İki sorudan en az biri zorladı. Aynı konuyu başka bir yoldan deneyelim."
        : "Bu örneği incele, sonra iki yeni soru çöz.",
    after: "Anlatımdan sonra iki yeni soruyu kendi başına çöz.",
    waiting:
      "İki soruyu da doğru çözdün. 24 saat sonra yeni bir soruyla ne kadarını hatırladığına bakalım.",
    recall: "Önceki anlatıma bakmadan bu soruyu dene.",
    complete: o.recall
      ? "Aradan zaman geçtikten sonra yeni soruyu doğru çözdün."
      : "Bu kez farklı bir anlatımla başlayacağız.",
    support:
      "İki anlatımdan sonra da zorlandığın bir adım var. Öğretmeninden “" +
      topic +
      " konusunda bir örneği birlikte çözebilir miyiz?” diye yardım isteyebilirsin. Kimseye mesaj gönderilmedi.",
  }[phase];
  const showSolutions =
    phase === "support" ||
    phase === "waiting" ||
    phase === "complete" ||
    (phase === "lesson" && results.length === 2);
  const solutions = showSolutions
    ? t.answers.flatMap((a, i) => {
        if (correct(t, i)) return [];
        const q = item(t, i);
        return [
          q[0] +
            " Cevabın " +
            q[1][a.choice] +
            ". Doğru cevap " +
            q[1][q[2]] +
            ". " +
            q[3],
        ];
      })
    : [];
  return {
    ...o,
    topic,
    title,
    message,
    question,
    solutions,
    method: methods[method],
    level: levels[t.level],
    step: asking && phase !== "recall" ? (index % 2) + 1 + " / 2" : "",
    time:
      phase === "waiting" && o.due
        ? new Date(o.due).toLocaleString("tr-TR", {
            day: "numeric",
            month: "long",
            hour: "2-digit",
            minute: "2-digit",
          })
        : "",
    canRestart: phase === "complete" || phase === "support",
    progress:
      phase === "before"
        ? 1
        : phase === "lesson"
          ? 2
          : phase === "after"
            ? 3
            : 4,
  };
}
