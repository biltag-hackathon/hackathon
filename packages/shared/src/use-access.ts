import { poll } from "./polling";
import { useEffect, useState, useRef, useCallback } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  empty,
  mergeEvents,
  outgoing,
  parseCard,
  segments,
  smsSummary,
  splitCards,
  type AccessEvent,
  type Saved,
  type Mode,
  type Channel,
  type Command,
  type Feed,
} from "./access";
import type { Topic } from "./assistant";

type Device = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  id: () => string;
  compose: (
    number: string,
    body: string,
  ) => Promise<"sent" | "unknown" | "cancelled">;
  api?: string;
};
export function useAccess(
  owner: string | null,
  active: boolean,
  client: SupabaseClient | null,
  device: Device,
) {
  const key = "access-v1-" + owner;
  const [saved, setSaved] = useState<Saved>(empty);
  const state = useRef(empty),
    grade = useRef<number | undefined>(undefined),
    live = useRef(false),
    lock = useRef(false),
    writes = useRef(Promise.resolve());
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [problem, setProblem] = useState("");
  const [input, setInput] = useState("");
  const [paste, setPaste] = useState("");
  const [topic, select] = useState<Topic>("parts");
  const [call, setCall] = useState<{
    session: string;
    turn: number;
    text: string;
    done: boolean;
  } | null>(null);
  const [consents, consent] = useState([false, false]);
  const [delay, setDelay] = useState(5);
  const save = useCallback(
    (next: Saved) => {
      if (!live.current) return;
      state.current = next;
      writes.current = writes.current
        .then(() => device.setItem(key, JSON.stringify(next)))
        .catch(() => {
          if (live.current)
            setProblem(
              "Bu cihazda kayıt başarısız. Ekranı kapatmadan bağlantını kontrol et.",
            );
        })
        .then(() => {
          if (live.current && state.current === next) setSaved(next);
        });
      return writes.current;
    },
    [key, device],
  );
  useEffect(() => {
    if (!owner) return;
    live.current = true;
    let current = true;
    device
      .getItem(key)
      .then((raw) => {
        if (!current || !raw) return;
        const prior: Saved = JSON.parse(raw);
        if (!Array.isArray(prior.events) || !Array.isArray(prior.pending))
          throw Error();
        state.current = { ...empty, ...prior };
        setSaved(state.current);
      })
      .catch(() => {
        if (current) setProblem("Önceki erişim kaydı okunamadı.");
      })
      .finally(() => {
        if (current) setReady(true);
      });
    return () => {
      live.current = false;
      current = false;
    };
  }, [owner, key, device]);
  const post = useCallback(
    async (path: string, body: unknown) => {
      if (!device.api || !client) throw Error();
      const { data } = await client.auth.getSession();
      if (!data.session || data.session.user.id !== owner) throw Error();
      const controller = new AbortController(),
        timer = setTimeout(() => controller.abort(), 10000);
      try {
        const r = await fetch(
          device.api.replace(/\/$/, "") + "/v1/access/" + path,
          {
            method: "POST",
            headers: {
              Authorization: "Bearer " + data.session.access_token,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
            signal: controller.signal,
          },
        );
        if (!r.ok) throw Error();
        return await r.json();
      } finally {
        clearTimeout(timer);
      }
    },
    [device, client, owner],
  );
  const sync = useCallback(
    async (force = false, demo?: Command) => {
      const before = state.current;
      if (!ready || !owner || lock.current || (!force && before.mode !== "net"))
        return;
      lock.current = true;
      setBusy(true);
      try {
        const batch = demo
          ? [demo]
          : before.mode === "net"
            ? before.pending
            : [];
        const feed: Feed & { receipts: Record<string, string> } = await post(
          // The grade lets the SMS assistant start from the student's own grade.
          "sync" + (grade.current ? "?grade=" + grade.current : ""),
          batch,
        );
        if (!live.current) return;
        const current = state.current;
        const sent = new Set(batch.map((c) => c.id));
        const events = mergeEvents(current.events, feed.events);
        const known = new Set(events.map((e) => e.id));
        await save({
          ...current,
          events,
          allowed: feed.allowed,
          plans: feed.plans,
          number: feed.number,
          publicKey: feed.publicKey,
          pending: current.pending.filter(
            (c) => !sent.has(c.id) && !known.has(c.id),
          ),
          waiting: current.waiting.filter((c) => !known.has(c.id)),
        });
        if (demo) setPaste(feed.receipts[demo.id] ?? "");
        setMessage(
          demo
            ? "İmzalı örnek hazır. Gerçek SMS gönderilmedi."
            : "Geçmiş eşitlendi.",
        );
      } catch {
        setMessage("Bağlantı kurulamadı. Kayıtlı içerik kullanılabilir.");
      } finally {
        lock.current = false;
        setBusy(false);
      }
    },
    [post, save, owner, ready],
  );
  useEffect(() => {
    if (!ready) return;
    if (active || state.current.pending.length) void sync();
    const timer = poll(() => {
      if (active || state.current.pending.length) void sync();
    }, 30000);
    return () => clearInterval(timer);
  }, [active, ready, sync]);
  function mode(next: Mode) {
    save({ ...state.current, mode: next });
    setMessage("");
    consent([false, false]);
    if (next === "net") void sync();
  }
  async function send(value = input, subject = topic) {
    const text = value.trim().replace(/\s+/g, " ").slice(0, 180);
    if (!text || lock.current || !ready) return;
    const command = { id: device.id(), topic: subject, text };
    const current = state.current;
    if (current.mode === "sms") {
      if (current.draft) {
        setMessage("Önce mevcut SMS taslağını gönder veya sil.");
        return;
      }
      await save({ ...current, draft: command });
      setMessage("Gönderim için onayın gerekiyor.");
    } else {
      if (current.pending.length >= 30) {
        setMessage("Kuyruk dolu. Önce eşitle.");
        return;
      }
      await save({ ...current, pending: [...current.pending, command] });
      setMessage("Cihazda bekliyor.");
      void sync();
    }
    setInput("");
  }
  async function openSms(sendVia: Device["compose"]) {
    const { number, draft } = state.current;
    if (
      !number ||
      !draft ||
      busy ||
      lock.current ||
      state.current.mode !== "sms"
    )
      return;
    setBusy(true);
    lock.current = true;
    try {
      const result = await sendVia(number, outgoing(draft));
      if (result !== "cancelled") {
        const current = state.current;
        await save({
          ...current,
          draft: undefined,
          waiting: draft.plain
            ? current.waiting
            : [...current.waiting, draft].slice(-30),
          sent: [
            ...(current.sent ?? []),
            {
              id: draft.id,
              text: draft.plain
                ? draft.text
                : draft.text.replace(/^yanit \S+ /, "Cevap: "),
              time: Date.now(),
              topic: draft.topic,
            },
          ].slice(-80),
        });
        setMessage("Gönderim başlatıldı. Teslim henüz doğrulanmadı.");
      } else setMessage("Gönderim iptal edildi.");
    } catch {
      setMessage("Mesaj uygulaması açılamadı. Taslak saklandı.");
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  /** Sends one SMS right away (the student already chose it), in SMS mode. */
  async function text(
    value: string,
    sendVia: Device["compose"],
    plain = true,
    subject = topic,
  ) {
    const body = value.trim().replace(/\s+/g, " ").slice(0, 180);
    if (!body || lock.current || !ready || busy) return;
    await save({
      ...state.current,
      mode: "sms",
      draft: { id: device.id(), topic: subject, text: body, plain },
    });
    await openSms(sendVia);
  }
  function ingest(value = paste) {
    if (!owner || !ready || !value.trim()) return false;
    const current = state.current,
      raw = (
        value.trimStart().startsWith("EAI1 ")
          ? value
          : (current.fragment ?? "") + value
      ).replace(/\r\n/g, "\n");
    const cards = splitCards(raw);
    // A card is whole once its signature (88 base64 characters) has arrived.
    const whole = (c: string) =>
      c.includes("\n#") && c.split("\n#").at(-1)!.trim().length >= 88;
    const last = cards.at(-1);
    const partial = last && !whole(last) ? last : undefined;
    const rows: AccessEvent[] = [];
    let failed = 0;
    for (const card of cards.filter(whole))
      try {
        rows.push(parseCard(card, owner, current.publicKey));
      } catch {
        failed++;
      }
    if (!rows.length && partial && partial.length <= 2000) {
      save({ ...current, fragment: partial });
      setPaste("");
      setMessage("Eksik SMS saklandı. Kalan parçayı ekle.");
      return false;
    }
    if (!rows.length) {
      setMessage("SMS doğrulanamadı. Hesabı ve mesajın tamamını kontrol et.");
      return false;
    }
    const known = new Set(current.events.map((r) => r.id));
    const ids = new Set(rows.map((r) => r.id));
    save({
      ...current,
      fragment: partial,
      events: mergeEvents(
        current.events,
        rows.filter((r) => !known.has(r.id)),
      ),
      waiting: current.waiting.filter((c) => !ids.has(c.id)),
    });
    setPaste("");
    setMessage(
      (rows.length > 1
        ? rows.length + " SMS kartı doğrulandı."
        : "SMS doğrulandı.") +
        (failed ? " " + failed + " kart doğrulanamadı." : "") +
        (partial ? " Son kartın eksik parçası bekleniyor." : ""),
    );
    return true;
  }
  async function phone(choice = "") {
    if (lock.current) return;
    const session = choice && call ? call.session : device.id(),
      turn = choice && call ? call.turn + 1 : 0;
    lock.current = true;
    setBusy(true);
    try {
      const result = await post("rehearse", { session, turn, choice, topic });
      setCall({ ...result, session, turn });
    } catch {
      setMessage("Prova için internet bağlantısı gerekli.");
    } finally {
      lock.current = false;
      setBusy(false);
    }
    await sync();
  }
  async function plan(kind: Channel, stop = false) {
    if (lock.current || (!stop && !consents.every(Boolean))) return;
    lock.current = true;
    setBusy(true);
    try {
      await post(
        stop ? "stop/" + kind : "plan",
        stop
          ? {}
          : {
              id: device.id(),
              kind,
              topic,
              due: Math.floor(Date.now() / 1000) + delay * 60,
              studentConsent: consents[0],
              guardianConsent: consents[1],
            },
      );
      consent([false, false]);
      lock.current = false;
      await sync(true);
      setMessage(stop ? "Otomatik gönderim kapatıldı." : "Plan kaydedildi.");
    } catch {
      setMessage("İşlem doğrulanamadı. Tekrar denemeden önce planları yenile.");
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  const rows = saved.events
    .filter((r) => !r.link || !saved.events.some((q) => q.id === r.link))
    .reverse();
  const draftText = saved.draft ? outgoing(saved.draft) : "";
  return {
    ready,
    busy,
    mode,
    saved,
    topic,
    select,
    rows,
    message,
    problem,
    input,
    setInput,
    paste,
    setPaste,
    ingest,
    compose: () => openSms(device.compose),
    openSms,
    send,
    plan,
    phone,
    call,
    delay,
    setDelay,
    consents,
    toggle: (i: number) => consent((c) => c.map((v, j) => (i === j ? !v : v))),
    sync,
    demo: () =>
      sync(true, { id: device.id(), simulate: true, topic, text: "SORU" }),
    discard: () =>
      save({ ...state.current, draft: undefined, fragment: undefined }),
    /** Grade used for the next sync, so SMS questions follow the student's grade. */
    setGrade: (value?: number) => {
      grade.current = value;
    },
    summary: smsSummary(saved.events),
    text: draftText,
    sendText: text,
    parts: segments(draftText),
    answerFor: (id: string) => saved.events.find((e) => e.link === id),
    waitingFor: (id: string) =>
      [...saved.pending, ...saved.waiting].some((c) =>
        c.text.startsWith("yanit " + id + " "),
      ),
  };
}
export type AccessModel = ReturnType<typeof useAccess>;
