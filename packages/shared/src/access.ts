import nacl from "tweetnacl";
import { toByteArray } from "base64-js";
import type { Topic } from "./assistant";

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
};
export type Command = {
  id: string;
  topic: Topic;
  text: string;
  simulate?: boolean;
};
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
export function parseCard(
  raw: string,
  owner: string,
  key: string,
): AccessEvent {
  const input = raw.trim().replace(/\r\n/g, "\n");
  const split = input.lastIndexOf("\n#");
  const payload = input.slice(0, split);
  const [header, text, options, ...extra] = payload.split("\n");
  const parts =
    /^EAI1 ([a-z0-9_-]{8,40}) (parts|equal|compare) (lesson|quiz|ok|retry) (-|[a-z0-9_-]{8,40})$/.exec(
      header,
    );
  if (
    !key ||
    split < 0 ||
    !text ||
    !parts ||
    extra.length ||
    input.length > 2000 ||
    !nacl.sign.detached.verify(
      new TextEncoder().encode(owner + "\n" + payload),
      toByteArray(input.slice(split + 2)),
      toByteArray(key),
    )
  )
    throw Error("signature");
  const [, id, topic, kind, link] = parts;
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
      choices?.length !== 3 ||
      choices.some((o, i) => !o.startsWith("ABC"[i] + ") ") || o.length < 4)
    )
      throw Error("options");
    row.options = choices.map((o) => o.slice(3));
  }
  if (kind === "ok" || kind === "retry") {
    if (link === "-") throw Error("link");
    row.link = link;
  }
  return row;
}
