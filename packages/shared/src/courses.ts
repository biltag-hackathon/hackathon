import { poll } from "./polling";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Profile } from "./account";

type Room = { id: string; name: string };
import type { Material, Topic } from "./materials";
import { useSource } from "./use-materials";
type Course = {
  id: string;
  title: string;
  topics: Topic[];
  material?: Material;
  teacher: string;
  rooms: Room[];
};
type Library = { rooms: Room[]; courses: Course[] };
export type CourseCache = {
  read: (key: string) => Promise<Library | undefined>;
  write: (key: string, value: Library) => Promise<void>;
};
const blank = () => ({ title: "", body: "" });
type Mode = "source" | "list" | "create" | "read" | "assign";

export function useCourses(
  client: SupabaseClient | null,
  profile: Profile,
  cache: CourseCache,
) {
  const source = useSource();
  const teacher = profile.role === "teacher";
  const key = "esitai:courses:v1:" + profile.id;
  const [library, setLibrary] = useState<Library>({ rooms: [], courses: [] });
  const [mode, setMode] = useState<Mode>("list");
  const [activeId, setActiveId] = useState("");
  const [title, setTitle] = useState("");
  const [topics, setTopics] = useState<Topic[]>([blank()]);
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<
    "loading" | "cached" | "offline" | "ready"
  >("loading");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  const revision = useRef(0);
  const refresh = useCallback(async () => {
    if (!client) return;
    const version = ++revision.current;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    try {
      const { data, error } = await client
        .rpc("my_courses", { expected_user: profile.id })
        .abortSignal(controller.signal);
      if (error || !data) throw error;
      if (version !== revision.current) return;
      revision.current++;
      setLibrary(data);
      setStatus("ready");
      void cache.write(key, data).catch(() => {});
    } catch {
      if (version === revision.current) setStatus("offline");
    } finally {
      clearTimeout(timer);
    }
  }, [client, profile.id, cache, key]);
  useEffect(() => {
    void refresh();
    const request = revision.current;
    void cache
      .read(key)
      .then((saved) => {
        if (saved && request === revision.current) {
          setLibrary(saved);
          setStatus((previous) =>
            previous === "loading" ? "cached" : previous,
          );
        }
      })
      .catch(() => {});
    const timer = poll(() => {
      if (!submitting.current) void refresh();
    }, 15000);
    return () => {
      clearInterval(timer);
      revision.current++;
    };
  }, [refresh, key, cache]);

  const active = library.courses.find((c) => c.id === activeId);
  const available = library.rooms.filter(
    (room) => !active?.rooms.some((r) => r.id === room.id),
  );
  function navigate(next: Mode, id = "") {
    setMode(next);
    setActiveId(id);
    setSelected([]);
    setError("");
    setNotice("");
  }
  function toggle(id: string) {
    setError("");
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id],
    );
  }
  function editTopic(index: number, part: keyof Topic, value: string) {
    setError("");
    setTopics((current) =>
      current.map((t, i) => (i === index ? { ...t, [part]: value } : t)),
    );
  }
  async function submit() {
    if (!client || !teacher || submitting.current) return;
    const imported = mode === "source";
    const draft = imported ? source.draft : null;
    if (imported && (!draft || !source.approved)) {
      setError("Önizlemeyi kontrol edip materyali onayla.");
      return;
    }
    const creating = mode === "create" || imported;
    const lessonTitle = draft?.title ?? title;
    const content = (draft?.topics ?? topics).map((t) => ({
      title: t.title.trim(),
      body: t.body.trim(),
    }));
    if (
      creating &&
      (!lessonTitle.trim() || content.some((t) => !t.title || !t.body))
    ) {
      setError("Ders adını, her konunun başlığını ve anlatımını doldur.");
      return;
    }
    if (!creating && (!active || !selected.length)) {
      setError("Atamak için en az bir sınıf seç.");
      return;
    }
    submitting.current = true;
    setBusy(true);
    setError("");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const args = { expected_user: profile.id, room_ids: selected };
      const { error } = await client
        .rpc(
          draft
            ? "create_material_course"
            : creating
              ? "create_course"
              : "assign_course",
          creating
            ? {
                ...args,
                lesson_title: lessonTitle.trim(),
                topics: content,
                ...(draft ? { material: draft.material } : {}),
              }
            : { ...args, lesson_id: activeId },
        )
        .abortSignal(controller.signal);
      if (error) throw error;
      if (draft) source.reset();
      else if (creating) {
        setTitle("");
        setTopics([blank()]);
      }
      navigate("list");
      setNotice(
        selected.length
          ? "Ders seçilen sınıflara atandı."
          : "Ders kaydedildi. İstediğinde bir sınıfa atayabilirsin.",
      );
      await refresh();
      return true;
    } catch {
      setError("İşlem doğrulanamadı. Bağlantını ve sınıflarını kontrol et.");
    } finally {
      clearTimeout(timer);
      submitting.current = false;
      setBusy(false);
    }
  }
  return {
    teacher,
    source,
    mode,
    navigate,
    active,
    courses: library.courses,
    roomCount: library.rooms.length,
    assignedCount: library.courses.filter((c) => c.rooms.length).length,
    available,
    selected,
    toggle,
    title,
    setTitle: (value: string) => {
      setError("");
      setTitle(value);
    },
    topics,
    editTopic,
    add: () => setTopics((prev) => [...prev, blank()]),
    remove: (index: number) => {
      setError("");
      setTopics((prev) => prev.filter((_, i) => i !== index));
    },
    submit,
    busy,
    status,
    error,
    notice,
    refresh,
    heading: teacher ? "Oluşturduğum dersler" : "Atanan dersler",
    submitText: busy
      ? "Kaydediliyor…"
      : mode === "assign"
        ? "Sınıfa ata"
        : selected.length
          ? "Kaydet ve ata"
          : "Dersi kaydet",
    empty: teacher
      ? "İlk dersini oluştur ve konularını sınıfınla paylaş."
      : "Öğretmeninin sınıfa atadığı dersler burada görünecek.",
  };
}
