import { poll } from "./polling";
import { useEffect, useState, useRef, useCallback } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Profile } from "./account";

export type Classroom = {
  id: string;
  name: string;
  code?: string;
  members?: string[];
  teacher?: string;
  /** Teacher only: AI help in tests for this class, and hints per question. */
  help?: "yok" | "ipucu" | "cevap";
  hints?: number;
};
export type ClassCache = {
  read: (key: string) => Promise<Classroom[] | undefined>;
  write: (key: string, value: Classroom[]) => Promise<void>;
};
export const displayCode = (code: string) =>
  code.slice(0, 4) + "-" + code.slice(4);
export const normalizeCode = (value: string) =>
  value.replace(/[\s-]/g, "").toUpperCase();

export function useClassrooms(
  db: SupabaseClient | null,
  profile: Profile,
  cache: ClassCache,
) {
  const teacher = profile.role === "teacher";
  const key = "esitai:classes:" + profile.id;
  const [rooms, setRooms] = useState<Classroom[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [highlight, setHighlight] = useState("");
  const [expanded, setExpanded] = useState("");
  const submitting = useRef(false);
  const version = useRef(0);
  const refresh = useCallback(async () => {
    if (!db) {
      setOffline(true);
      setLoading(false);
      return;
    }
    const request = ++version.current;
    const signal = new AbortController();
    const timeout = setTimeout(() => signal.abort(), 8500);
    try {
      const { data, error } = await db
        .rpc("my_classrooms", { expected_user: profile.id })
        .abortSignal(signal.signal);
      if (request !== version.current) return;
      if (error) throw error;
      const list: Classroom[] = data;
      setRooms(list);
      setOffline(false);
      setLoading(false);
      version.current++;
      // Never persist invitation codes or classmates' identities.
      void cache
        .write(
          key,
          list.map(({ id, name }) => ({ id, name })),
        )
        .catch(() => {});
    } catch {
      if (request === version.current) setOffline(true);
    } finally {
      clearTimeout(timeout);
      if (request === version.current) setLoading(false);
    }
  }, [db, profile.id, key, cache]);
  useEffect(() => {
    let active = true;
    void refresh();
    const request = version.current;

    void cache
      .read(key)
      .then((saved) => {
        if (active && request === version.current && saved?.length) {
          setRooms(saved);
          setLoading(false);
        }
      })
      .catch(() => {});
    const timer = poll(() => {
      if (!submitting.current) void refresh();
    }, 15000);
    return () => {
      active = false;
      version.current++;
      clearInterval(timer);
    };
  }, [refresh, key, cache]);
  async function submit() {
    if (!db || submitting.current) return;
    setNotice("");
    setError("");
    setHighlight("");
    const value = teacher
      ? input.trim().replace(/\s+/g, " ")
      : normalizeCode(input);
    if (teacher && (!value || value.length > 64))
      return setError("1 ile 64 karakter arasında bir sınıf adı gir.");
    if (!teacher && !/^[A-HJ-NP-Z2-9]{8}$/.test(value))
      return setError("Öğretmeninin verdiği 8 karakterli kodu kontrol et.");
    submitting.current = true;
    setBusy(true);
    const signal = new AbortController();
    const timeout = setTimeout(() => signal.abort(), 12000);
    try {
      const args = teacher ? { class_name: value } : { class_code: value };
      const { data, error } = await db
        .rpc(teacher ? "create_classroom" : "join_classroom", {
          expected_user: profile.id,
          ...args,
        })
        .abortSignal(signal.signal);
      if (error) {
        if (error.message === "invalid_code")
          return setError(
            "Bu kodla bir sınıf bulunamadı. Kodu öğretmeninle kontrol et.",
          );
        if (error.code === "42501")
          return setError(
            "Bu işlem için hesabını kontrol edip yeniden giriş yap.",
          );
        throw error;
      }
      setHighlight(teacher ? data : data.id);
      setInput("");
      setNotice(
        teacher
          ? "Sınıf oluşturuldu. Kodu öğrencilerinle paylaşabilirsin."
          : data.joined
            ? "Sınıfa katıldın."
            : "Bu sınıfa zaten üyesin.",
      );
      await refresh();
    } catch {
      setError(
        "İşlem doğrulanamadı. Bağlantını kontrol et ve tekrar denemeden önce listeyi yenile.",
      );
    } finally {
      clearTimeout(timeout);
      setBusy(false);
      submitting.current = false;
    }
  }
  async function setHelp(
    room: string,
    help: NonNullable<Classroom["help"]>,
    hints: number,
  ) {
    if (!db || !teacher) return;
    setError("");
    const before = rooms;
    setRooms((list) =>
      list.map((r) => (r.id === room ? { ...r, help, hints } : r)),
    );
    const { error } = await db.rpc("set_quiz_help", {
      expected_user: profile.id,
      room,
      help,
      hints,
    });
    if (error) {
      setRooms(before);
      setError("Yardım ayarı kaydedilemedi. Bağlantını kontrol et.");
    } else setNotice("Yapay zekâ yardım ayarı kaydedildi.");
  }
  return {
    teacher,
    rooms,
    setHelp,
    input,
    setInput,
    busy,
    loading,
    offline,
    error,
    notice,
    highlight,
    expanded,
    setExpanded,
    refresh,
    submit,
    title: teacher ? "Sınıf oluştur" : "Sınıfa katıl",
    label: teacher ? "Sınıf adı" : "Sınıf kodu",
    placeholder: teacher ? "Örn. 5-A Matematik" : "Örn. AB23-CD45",
    description: teacher
      ? "Sınıfına ad ver, katılım kodunu öğrencilerinle paylaş."
      : "Öğretmeninin paylaştığı sınıf kodunu gir.",
    stale: "Liste güncellenemedi. Sınıf işlemleri için bağlantını kontrol et.",
  };
}
