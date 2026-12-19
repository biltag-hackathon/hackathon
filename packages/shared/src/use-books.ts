import { useState, useEffect, useRef } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { toByteArray } from "base64-js";
import { type Book, type Pupil, propose, codeOf, exercises } from "./booklets";
import { skills, type Skill } from "./knowledge";

type Store = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, data: string) => Promise<void>;
};
export type DeskProps = { room: string; owner: string };
type Device = Store & { api?: string; pdf: (book: Book) => Promise<void> };
export function useBookHistory(
  db: SupabaseClient | null,
  store: Store,
  owner: string | null,
  screen: string,
) {
  const [books, set] = useState<Book[]>([]);
  useEffect(() => {
    if (!owner || !["profile", "progress"].includes(screen)) return;
    let active = true;
    const key = "paper-results-" + owner;
    async function load() {
      try {
        const cache = await store.getItem(key);
        if (cache && active) set(JSON.parse(cache));
      } catch {}
      const r = await db?.rpc("my_booklets", { expected_user: owner });
      if (!active || !r || r.error) return;
      set(r.data);
      await store.setItem(key, JSON.stringify(r.data)).catch(() => {});
    }
    void load();
    return () => {
      active = false;
    };
  }, [db, store, owner, screen]);
  return books;
}
export function useDesk(
  { owner, room }: DeskProps,
  db: SupabaseClient | null,
  device: Device,
) {
  const key = "book-desk-v1-" + owner + "-" + room;
  const [list, set] = useState<Pupil[]>([]);
  const [offline, local] = useState(false),
    [busy, wait] = useState(true),
    [message, say] = useState("");
  const [alias, name] = useState(""),
    [selected, select] = useState(""),
    [focus, edit] = useState<Skill[] | null>(null);
  const current = list.find((p) => p.id === selected);
  const last = current?.books.at(-1);
  const book = last && !last.answers ? last : null;
  const draft = current ? propose(current) : null;
  if (draft && focus) draft.topics = focus;
  const latest = current?.books.findLast((b) => b.answers);
  const lock = useRef(false);
  async function run(operation: string, args: Record<string, unknown> = {}) {
    if (lock.current) return false;
    lock.current = true;
    wait(true);
    say("");
    const ctrl = new AbortController(),
      timer = setTimeout(() => ctrl.abort(), 10000);
    try {
      const res = await db
        ?.rpc("book_desk", { expected_user: owner, room, operation, ...args })
        .abortSignal(ctrl.signal);
      if (!res || res.error) {
        if (res?.error?.code === "42501") {
          set([]);
          await device.setItem(key, "[]");
          say("Bu sınıfa erişim yok.");
          return false;
        }
        if (res?.error?.code === "P0001") {
          say("Kayıt değişmiş olabilir. Kitapçıkları yenile.");
          return false;
        }
        throw Error();
      }
      const data: Pupil[] = res.data;
      set(data);
      local(false);
      edit(null);
      if (operation === "add") {
        select(data.find((p) => p.paper && p.name === alias.trim())?.id ?? "");
        name("");
      }
      if (operation === "verify")
        say("Sonuçlar doğrulandı. Yeni haftanın taslağı hazır.");
      if (operation === "approve") say("Kitapçık onaylandı. PDF hazır.");
      // Keep only anonymous approved copies for offline printing and photo capture.
      const cached = data.flatMap((p) => {
        const b = p.books.at(-1);
        return b && !b.answers
          ? [
              {
                id: p.id,
                name: "Kod " + codeOf(b),
                paper: p.paper,
                books: [b],
                marks: null,
              },
            ]
          : [];
      });
      await device
        .setItem(key, JSON.stringify(cached))
        .catch(() => say("Çevrimdışı kopya kaydedilemedi."));
      return true;
    } catch {
      local(true);
      say(
        "Bağlantı yok. Kayıtlı kitapçığı açabilir ve fotoğrafı bu cihazda saklayabilirsin.",
      );
      return false;
    } finally {
      clearTimeout(timer);
      wait(false);
      lock.current = false;
    }
  }
  useEffect(() => {
    let alive = true;
    void device
      .getItem(key)
      .then((raw) => {
        if (raw && alive) {
          set(JSON.parse(raw));
          local(true);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (alive) void run("read");
      });
    return () => {
      alive = false;
    };
  }, [key]);
  async function pdf() {
    if (!book || busy) return;
    wait(true);
    say("");
    try {
      await device.pdf(book);
      say("PDF oluşturuldu.");
    } catch {
      say(
        "PDF açılamadı. Cihazın paylaşım veya indirme ayarlarını kontrol et.",
      );
    } finally {
      wait(false);
    }
  }
  return {
    list,
    current,
    latest,
    offline,
    busy,
    message,
    alias,
    name,
    book,
    draft,
    pdf,
    device,
    refresh: () => run("read"),
    choose: (id: string) => {
      select(id);
      edit(null);
      say("");
    },
    add: () => run("add", { nickname: alias.trim() }),
    replace: (index: number, k: Skill) => {
      if (!draft || !skills.includes(k)) return;
      const topics = [...draft.topics],
        other = topics.indexOf(k);
      if (other >= 0) topics[other] = topics[index];
      topics[index] = k;
      edit(topics);
    },
    approve: () =>
      draft &&
      run("approve", {
        learner: selected,
        week: draft.week,
        focus: draft.topics,
      }),
    verify: (choices: number[]) =>
      run("verify", { learner: selected, book: book?.id, choices }),
  };
}
export type Desk = ReturnType<typeof useDesk>;
type Row = {
  choice: number | null;
  source: "digit" | "blank" | "unclear" | "mark" | "manual";
};
export const reasons = {
  digit: "El yazısı önerisi",
  blank: "Boş olabilir",
  unclear: "Belirsiz işaret",
  mark: "Dolu kutu",
  manual: "Elle giriş",
};
const initial = () =>
  Array.from({ length: 6 }, (): Row => ({ choice: null, source: "manual" }));
export function useReview(
  db: SupabaseClient | null,
  desk: Desk,
  book: Book,
  owner: string,
) {
  const device = desk.device,
    key = "book-photo-" + owner + "-" + book.id;
  const [photo, setPhoto] = useState(""),
    [rows, set] = useState<Row[]>(initial),
    [message, say] = useState(""),
    [busy, wait] = useState(true);
  const [mismatch, block] = useState(false);
  const questions = exercises(book);
  const pending = rows.filter((r) => r.choice === null).length;
  useEffect(() => {
    void device
      .getItem(key)
      .then((raw) => setPhoto(raw ?? ""))
      .catch(() => say("Fotoğraf okunamadı."))
      .finally(() => wait(false));
  }, [key]);
  async function attach(read: () => Promise<string | null>) {
    wait(true);
    try {
      const data = await read();
      if (data === null) return;
      if (data.length > 6900000) throw Error();
      await device.setItem(key, data);
      setPhoto(data);
      set(initial());
      block(false);
      say(
        data
          ? "Fotoğraf cihazda saklandı. Okuma için sunucuya gönderebilirsin."
          : "Fotoğraf kaldırıldı.",
      );
    } catch {
      say("Görüntü eklenemedi. 5 MB altında bir cevap fotoğrafı seç.");
    } finally {
      wait(false);
    }
  }
  async function scan() {
    wait(true);
    say("");
    const abort = new AbortController(),
      timer = setTimeout(() => abort.abort(), 15000);
    try {
      const session = (await db?.auth.getSession())?.data.session;
      if (!session || session.user.id !== owner || !device.api) throw Error();
      const r = await fetch(
        device.api.replace(/\/$/, "") + "/v1/booklets/scan/" + codeOf(book),
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + session.access_token,
            "Content-Type": "application/octet-stream",
          },
          body: new Uint8Array(toByteArray(photo)),
          signal: abort.signal,
        },
      );
      if (!r.ok) throw Error();
      const data = await r.json();
      if (data.state === "mismatch") {
        block(true);
        set(initial());
        say("Kitapçık kodu farklı. Doğru sayfayı seç.");
        return;
      }
      if (data.state !== "ok") {
        say("Dört köşe okunamadı. Sayfayı düz çek veya yanıtları elle gir.");
        return;
      }
      set(data.rows);
      say("Önerileri fotoğrafla karşılaştır. Okunamayan yanıtları elle seç.");
    } catch {
      say("Fotoğraf okunamadı. Bağlantını kontrol et veya elle gir.");
    } finally {
      clearTimeout(timer);
      wait(false);
    }
  }
  async function verify() {
    if (pending || mismatch || busy) return;
    if (await desk.verify(rows.map((r) => r.choice!)))
      await device.setItem(key, "").catch(() => {});
  }
  return {
    busy: busy || desk.busy,
    message,
    photo,
    attach,
    scan,
    verify,
    rows,
    questions,
    pending,
    mismatch,
    right: rows.filter((row, i) => row.choice === questions[i].correct).length,
    choose: (i: number, choice: number) =>
      set(rows.map((r, j) => (i === j ? { choice, source: "manual" } : r))),
  };
}
