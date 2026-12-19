import { poll } from "./polling";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Topic } from "./assistant";
import type { Trial } from "./evaluation";
import {
  type Room,
  type Summary,
  type Field,
  type Report,
  type SmsShare,
  fields as allFields,
  shareLabels,
  summarize,
  methodPairs,
  teachingExample,
  suggestedTopic,
  stamp,
  matches,
} from "./radar";

type DB = SupabaseClient | null;
export type ConsentProps = {
  owner: string;
  room: string;
  name: string;
  revision: number;
  trials: Trial[];
  /** Summary of SMS questions; offered only when the student answered some. */
  sms?: SmsShare;
};
type Share = {
  version: string;
  at: string;
  summary: NonNullable<Report["summary"]>;
};
export function useConsent(
  db: DB,
  { owner, room, revision, trials, sms }: ConsentProps,
) {
  const fields = allFields.filter((f) => f !== "sms" || !!sms?.answered);
  const [saved, set] = useState<Share | null>(null);
  const [selected, select] = useState<Field[]>([]);
  const [busy, wait] = useState(true),
    [message, say] = useState(""),
    [ready, enable] = useState(false);
  const pairs = methodPairs(trials);
  async function run(operation: string) {
    wait(true);
    say("");
    try {
      const r = await db?.rpc("radar_share", {
        expected_user: owner,
        room,
        operation,
        ...(operation === "read"
          ? {}
          : { base_version: saved?.version ?? null }),
        ...(operation === "share"
          ? {
              fields: selected,
              revision,
              pairs: selected.includes("methods") ? pairs : [],
              ...(selected.includes("sms") ? { sms } : {}),
            }
          : {}),
      });
      if (!r || r.error) throw Error();
      const next: Share | null = r.data;
      set(next);
      select(allFields.filter((f) => next?.summary[f] !== undefined));
      enable(true);
      if (operation !== "read")
        say(next ? "Radar özeti paylaşıldı." : "Radar paylaşımı kaldırıldı.");
    } catch {
      enable(false);
      say("Paylaşım doğrulanamadı. Profili ve radar durumunu yenile.");
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    void run("read");
  }, [owner, room]);
  return {
    busy,
    ready,
    message,
    selected,
    saved,
    fields,
    checks: pairs[0][0] + pairs[1][0],
    status: saved
      ? "Son paylaşım · " +
        stamp(saved.at) +
        " · " +
        allFields
          .filter((f) => saved.summary[f] !== undefined)
          .map((f) => shareLabels[f])
          .join(", ")
      : ready
        ? "Radar paylaşımı kapalı."
        : "",
    toggle: (f: Field) =>
      select((prev) =>
        prev.includes(f) ? prev.filter((k) => k !== f) : [...prev, f],
      ),
    refresh: () => run("read"),
    remove: () => run("remove"),
    save: () => run("share"),
  };
}
type Store = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};
type Snapshot = { updated: string; rooms: Summary[] };
export type PanelProps = {
  owner: string;
  classes: () => void;
  courses: () => void;
};
export function useRadar(db: DB, store: Store, owner: string) {
  const key = "radar-v1-" + owner;
  const [snapshot, set] = useState<Snapshot | null>(null),
    [live, show] = useState<Room[] | null>(null);
  const [id, choose] = useState(""),
    [busy, wait] = useState(true),
    [error, say] = useState("");
  const [tab, move] = useState(0);
  const seq = useRef(0),
    paused = useRef(false);
  const refresh = useCallback(async () => {
    paused.current = false;
    const request = ++seq.current;
    const ctrl = new AbortController(),
      timer = setTimeout(() => ctrl.abort(), 8500);
    wait(true);
    try {
      const result = await db
        ?.rpc("teacher_radar", { expected_user: owner })
        .abortSignal(ctrl.signal);
      if (request !== seq.current) return;
      if (!result || result.error) {
        if (result?.error?.code === "42501") {
          show(null);
          set(null);
          say("Bu hesap için panel yetkisi yok.");
          await store.setItem(key, "").catch(() => {});
          return;
        }
        throw Error();
      }
      const data: { updated: string; rooms: Room[] } = result.data;
      const cache = { updated: data.updated, rooms: data.rooms.map(summarize) };
      set(cache);
      show(data.rooms);
      say("");
      // Never cache the roster, any pupil's report or the underlying method records.
      await store.setItem(key, JSON.stringify(cache)).catch(() => {
        if (request === seq.current) say("Özet bu cihaza kaydedilemedi.");
      });
    } catch {
      if (request === seq.current) {
        show(null);
        say("Bağlantı kurulamadı. Son kayıtlı özet varsa gösteriliyor.");
      }
    } finally {
      clearTimeout(timer);
      if (request === seq.current) wait(false);
    }
  }, [db, owner, store, key]);
  const hide = useCallback(() => {
    paused.current = true;
    seq.current++;
    show(null);
    wait(false);
    say("Çevrimdışı · Yalnızca kayıtlı sınıf özeti açık.");
  }, []);
  useEffect(() => {
    const current = seq.current;
    void store
      .getItem(key)
      .then((raw) => {
        if (raw && seq.current === current) set(JSON.parse(raw));
      })
      .catch(() => {})
      .finally(() => {
        if (seq.current === current) void refresh();
      });
    const timer = poll(() => {
      if (!paused.current) void refresh();
    }, 30000);
    return () => {
      seq.current++;
      clearInterval(timer);
    };
  }, [store, key, refresh]);
  const room = snapshot?.rooms.find((c) => c.id === id) ?? snapshot?.rooms[0];
  const roster = live?.find((c) => c.id === room?.id)?.pupils;
  return {
    room,
    roster,
    rooms: snapshot?.rooms ?? [],
    updated: snapshot ? stamp(snapshot.updated) : "",
    busy,
    error,
    online: !!live,
    tab,
    move,
    choose,
    refresh,
    hide,
  };
}
export type Dashboard = ReturnType<typeof useRadar>;
type Draft = { note: string; title: string; body: string; token: string };
const blank = { note: "", title: "", body: "", token: "" };
export type WorkspaceProps = { panel: Dashboard; owner: string; room: Summary };
export function useWorkspace(
  db: DB,
  store: Store,
  props: WorkspaceProps,
  uuid: () => string,
  api?: string,
) {
  const { room, panel, owner } = props;
  const key = "radar-draft-v1-" + owner + "-" + room.id;
  const [draft, set] = useState<Draft>(blank),
    [status, say] = useState(""),
    [ready, enable] = useState(false);
  const [saved, mark] = useState("");
  const [positive, onlyPositive] = useState(false);
  const [query, search] = useState(""),
    [filter, change] = useState(0),
    [expanded, expand] = useState("");
  const [topic, pick] = useState<Topic>(() => suggestedTopic(room));
  const [example, put] = useState<Awaited<
    ReturnType<typeof teachingExample>
  > | null>(null);
  const [busy, wait] = useState(false),
    [confirm, ask] = useState(false);
  const writes = useRef(Promise.resolve()),
    pending = useRef(false);
  useEffect(() => {
    let alive = true;
    void store
      .getItem(key)
      .then((raw) => {
        if (raw && alive) set(JSON.parse(raw));
      })
      .catch(() => {
        if (alive) mark("Kayıt okunamadı.");
      })
      .finally(() => {
        if (alive) enable(true);
      });
    return () => {
      alive = false;
    };
  }, [store, key]);
  function persist(next: Draft) {
    set(next);
    mark("Kaydediliyor…");
    const task = writes.current.then(() =>
      store.setItem(key, JSON.stringify(next)),
    );
    writes.current = task.catch(() => {});
    task.then(
      () => mark("Bu cihazda kaydedildi."),
      () => mark("Cihaza kaydedilemedi."),
    );
    return task;
  }
  function edit(changes: Partial<Draft>) {
    if (!ready || pending.current) return;
    ask(false);
    say("");
    const update = changes.title !== undefined || changes.body !== undefined;
    void persist({
      ...draft,
      ...changes,
      token: update ? uuid() : draft.token,
    });
  }
  async function suggest() {
    wait(true);
    try {
      put(await teachingExample(room, topic, panel.online ? api : undefined));
    } finally {
      wait(false);
    }
  }
  async function publish() {
    if (
      !ready ||
      pending.current ||
      !confirm ||
      !panel.online ||
      !draft.token ||
      !draft.title.trim() ||
      !draft.body.trim()
    )
      return;
    pending.current = true;
    wait(true);
    ask(false);
    try {
      await writes.current;
      const r = await db?.rpc("radar_homework", {
        expected_user: owner,
        room: room.id,
        token: draft.token,
        title: draft.title,
        body: draft.body,
      });
      if (!r || r.error) throw Error();
      say("Ödev " + room.name + " sınıfına atandı.");
      await persist({ ...blank, note: draft.note }).catch(() => {});
      void panel.refresh();
    } catch {
      say("Yayın doğrulanamadı. Aynı taslakla yeniden deneyebilirsin.");
    } finally {
      pending.current = false;
      wait(false);
    }
  }
  const people = panel.roster?.filter((p) => matches(p, query, filter)) ?? [];
  return {
    draft,
    edit,
    ready,
    saved,
    busy,
    status,
    confirm,
    ask,
    publish,
    topic,
    example,
    suggest,
    select: (k: Topic) => {
      pick(k);
      put(null);
    },
    copy: () => {
      if (example) {
        edit({ title: example.title, body: example.body });
        panel.move(3);
      }
    },
    positive,
    onlyPositive,
    needs: room.needs.filter((n) => !positive || n.count > 0),
    readingNeeds: room.readingNeeds.filter((n) => !positive || n.count > 0),
    people,
    query,
    search,
    filter,
    change,
    expanded,
    expand,
    valid: !!(
      ready &&
      panel.online &&
      draft.title.trim() &&
      draft.body.trim() &&
      !busy
    ),
  };
}
export type Workspace = ReturnType<typeof useWorkspace>;
