import nacl from "tweetnacl";
import { toByteArray } from "base64-js";
import type { Topic } from "./assistant";
import { lessons } from "./lessons";

export type AccessEvent = {
  id: string;
  time: number;
  topic: Topic;
  channel: "web" | "sms" | "voice" | "demo";
  kind: "quiz" | "lesson" | "ok" | "retry";
  text: string;
  options?: string[];
  choice?: number;
  link?: string;
  // Learning record from the SMS assistant (İzzet's question bank).
  verdict?: "dogru" | "yanlis";
  attempt?: number;
  misconception?: string;
  skill?: string;
  grade?: number;
  question?: string;
};
export type Command = {
  id: string;
  topic: Topic;
  text: string;
  simulate?: boolean;
  /** Sent as written, to the SMS assistant, instead of as an EAI command. */
  plain?: boolean;
};
/** Ready-made SMS messages; the SMS assistant answers each with a signed card. */
export const smsTemplates = [
  "Bana bir soru sor",
  "İpucu ver",
  "Konuyu anlat",
  "Farklı anlat",
  "Bir örnek ver",
  "Tekrar et",
];
export type Sent = { id: string; text: string; time: number; topic: Topic };
export type ThreadItem =
  | { side: "in"; time: number; event: AccessEvent }
  | { side: "out"; time: number; sent: Sent };
/** The SMS conversation in time order, like a messaging app. */
export function smsThread(saved: Saved): ThreadItem[] {
  return [
    ...saved.events
      .filter((e) => e.channel === "sms")
      .map((event) => ({ side: "in" as const, time: event.time, event })),
    ...(saved.sent ?? []).map((sent) => ({
      side: "out" as const,
      time: sent.time,
      sent,
    })),
  ].sort((a, b) => a.time - b.time);
}
/** What to text back for a question card: İzzet's questions take the bare letter. */
export function smsAnswer(e: AccessEvent, choice: number) {
  const letter = "ABCD"[choice];
  return e.question
    ? { text: letter, plain: true }
    : { text: "yanit " + e.id + " " + letter, plain: false };
}
export const modes = { net: "İnternet", sms: "SMS", offline: "Çevrimdışı" };
export const channels = {
  web: "İnternet",
  sms: "SMS",
  voice: "Telefon",
  demo: "Prova",
};
export const planLabels: Record<string, string> = {
  pending: "Planlandı",
  cancelled: "İptal edildi",
  accepted: "Sağlayıcı kabul etti",
  unknown: "Durum belirsiz",
  failed: "Başarısız",
  sent: "Gönderildi",
  delivered: "Teslim edildi",
  sending: "Gönderim kontrol ediliyor",
  "delivery-report": "Teslim bildirimi alındı",
};
export const delays = [5, 30, 60, 1440];
export const delayLabel = (n: number) => (n === 1440 ? "24 saat" : n + " dk");
export type Mode = keyof typeof modes;
export type Channel = "call" | "sms";
export type Feed = {
  events: AccessEvent[];
  publicKey: string;
  number: string | null;
  allowed: Channel[];
  plans: { kind: Channel; due: number; state: string }[];
};
export type Saved = Feed & {
  pending: Command[];
  mode: Mode;
  draft?: Command;
  waiting: Command[];
  fragment?: string;
  /** SMS the student sent, for the conversation view. */
  sent?: Sent[];
};
export const empty: Saved = {
  events: [],
  publicKey: "",
  number: null,
  allowed: [],
  plans: [],
  pending: [],
  waiting: [],
  mode: "net",
};
export function mergeEvents(old: AccessEvent[], fresh: AccessEvent[]) {
  const rows = new Map(old.map((e) => [e.id, e]));
  for (const e of fresh) rows.set(e.id, e);
  return [...rows.values()].sort((a, b) => a.time - b.time).slice(-80);
}
export function outgoing(q: Command) {
  if (q.plain) return q.text;
  return "EAI " + q.id + " " + q.topic + " " + q.text;
}
export function segments(text: string) {
  const alphabet =
    "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà";
  const extension = "^{}\\[~]|€\f";
  let units = 0;
  for (const char of text) {
    if (alphabet.includes(char)) units++;
    else if (extension.includes(char)) units += 2;
    else {
      let count = 1,
        size = 0;
      if (text.length > 70)
        for (const c of text) {
          if (size + c.length > 67) {
            count++;
            size = 0;
          }
          size += c.length;
        }
      return count;
    }
  }
  if (units <= 160) return 1;
  let count = 1,
    size = 0;
  for (const c of text) {
    const width = extension.includes(c) ? 2 : 1;
    if (size + width > 153) {
      count++;
      size = 0;
    }
    size += width;
  }
  return count;
}
const learning = /^@ ((?:[a-z]+=[A-Za-z0-9_.-]{1,40};?)+)$/;
export function parseCard(
  raw: string,
  owner: string,
  key: string,
): AccessEvent {
  const input = raw.trim().replace(/\r\n/g, "\n");
  const split = input.lastIndexOf("\n#");
  const payload = input.slice(0, split);
  const lines = payload.split("\n");
  const [header, text] = lines;
  const parts =
    /^EAI1 ([a-z0-9_-]{8,40}) (parts|equal|compare) (lesson|quiz|ok|retry) (-|[a-z0-9_-]{8,40})$/.exec(
      header,
    );
  const kind = parts?.[3];
  const options = kind === "quiz" ? lines[2] : undefined;
  const rest = lines.slice(kind === "quiz" ? 3 : 2);
  const meta = rest.length === 1 ? learning.exec(rest[0]) : null;
  if (
    !key ||
    split < 0 ||
    !text ||
    !parts ||
    (rest.length && !meta) ||
    input.length > 2000 ||
    !nacl.sign.detached.verify(
      new TextEncoder().encode(owner + "\n" + payload),
      toByteArray(input.slice(split + 2)),
      toByteArray(key),
    )
  )
    throw Error("signature");
  const [, id, topic, , link] = parts;
  const row: AccessEvent = {
    id,
    topic: topic as Topic,
    kind: kind as AccessEvent["kind"],
    text,
    channel: "sms",
    time: Date.now(),
  };
  if (kind === "quiz") {
    const choices = options?.split(" | ");
    if (
      !choices ||
      choices.length < 2 ||
      choices.length > 4 ||
      choices.some((o, i) => !o.startsWith("ABCD"[i] + ") ") || o.length < 4)
    )
      throw Error("options");
    row.options = choices.map((o) => o.slice(3));
  }
  if (kind === "ok" || kind === "retry") {
    if (link === "-") throw Error("link");
    row.link = link;
  }
  for (const pair of meta?.[1].split(";").filter(Boolean) ?? []) {
    const [name, value] = pair.split("=");
    if (name === "verdict" && (value === "dogru" || value === "yanlis"))
      row.verdict = value;
    else if (name === "attempt" || name === "grade") {
      const n = Number(value);
      if (Number.isInteger(n) && n > 0 && n < 100) row[name] = n;
    } else if (
      name === "misconception" ||
      name === "skill" ||
      name === "question"
    )
      row[name] = value;
  }
  return row;
}
/** Split pasted or received text into whole cards; a trailing partial card is returned apart. */
export function splitCards(raw: string) {
  const text = raw.replace(/\r\n/g, "\n");
  const starts = [...text.matchAll(/(^|\n)EAI1 /g)].map(
    (m) => m.index! + m[1].length,
  );
  return starts.map((start, i) => text.slice(start, starts[i + 1]).trim());
}
/** SMS question results, one per question, keeping the first attempt's outcome. */
export function smsResults(events: AccessEvent[]) {
  const first = new Map<string, AccessEvent>();
  for (const e of [...events].sort((a, b) => a.time - b.time))
    if (
      e.channel === "sms" &&
      e.question &&
      e.verdict &&
      (e.kind === "ok" || e.kind === "retry") &&
      !first.has(e.question)
    )
      first.set(e.question, e);
  return [...first.values()];
}
/**
 * Lesson scores earned over SMS, on the app's own scale (correct answers out of
 * the lesson's questions). A topic counts once it has as many SMS questions as
 * the lesson, so one lucky answer never fills a score.
 */
export function smsScores(events: AccessEvent[]) {
  const scores: Record<string, number> = {};
  const results = smsResults(events);
  for (const lesson of lessons) {
    const rows = results.filter((r) => r.topic === lesson.id);
    if (rows.length < lesson.questions.length) continue;
    const right = rows.filter(
      (r) => r.verdict === "dogru" && r.attempt === 1,
    ).length;
    scores[lesson.id] = Math.round(
      (right / rows.length) * lesson.questions.length,
    );
  }
  return scores;
}
export const misconceptionLabels: Record<string, string> = {
  Y00: "Belirli bir yanılgıya bağlanmıyor",
  Y01: "Paydası büyük birim kesri büyük sanıyor",
  Y02: "Payları ve paydaları ayrı topluyor",
  Y03: "Pay ile paydayı karıştırıyor",
  Y04: "Parçayı bütün yerine kalanla karşılaştırıyor",
  Y05: "Denk kesirde ekleme/çıkarma yapıyor",
  Y06: "Sadeleştirmeyi tek tarafa uyguluyor",
};
export function smsSummary(events: AccessEvent[]) {
  const results = smsResults(events);
  const mistakes: Record<string, number> = {};
  for (const r of events)
    if (r.channel === "sms" && r.kind === "retry" && r.misconception)
      mistakes[r.misconception] = (mistakes[r.misconception] ?? 0) + 1;
  return {
    answered: results.length,
    firstTry: results.filter((r) => r.verdict === "dogru" && r.attempt === 1)
      .length,
    mistakes,
  };
}
