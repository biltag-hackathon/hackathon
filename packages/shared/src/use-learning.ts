import { poll } from "./polling";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Profile } from "./account";
import {
  defaults,
  levelFor,
  select,
  type Plan,
  type Room,
  type Snapshot,
  type Preferences,
  type Field,
} from "./learning";
import type { Scores } from "./index";

type Store = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};
type RecordState = Snapshot & { pending: boolean; rooms: Room[] };
const empty: RecordState = {
  revision: 0,
  settings: null,
  sharedClass: null,
  pending: false,
  rooms: [],
};
export function useLearning(
  client: SupabaseClient | null,
  profile: Profile | null,
  store: Store,
) {
  const owner = profile?.role === "student" ? profile.id : null;
  const key = "learning-v1-" + owner;
  const [record, setRecord] = useState(empty);
  const [loaded, setLoaded] = useState(false);
  const [writing, setWriting] = useState(false);
  const [failure, setFailure] = useState("");
  const [conflict, setConflict] = useState<Snapshot | null>(null);
  const [offline, setOffline] = useState(false);
  const local = useRef(empty);
  const running = useRef(false);
  const mounted = useRef(false);
  const writes = useRef(Promise.resolve());
  const publish = useCallback(
    (value: RecordState) => {
      setWriting(true);
      local.current = value;
      setRecord(value);
      writes.current = writes.current
        .then(() => store.setItem(key, JSON.stringify(value)))
        .then(() => {
          if (mounted.current) setFailure("");
        })
        .catch(() => {
          if (mounted.current) setFailure("Profil bu cihaza kaydedilemedi.");
        })
        .finally(() => {
          if (mounted.current && local.current === value) setWriting(false);
        });
      return writes.current;
    },
    [store, key],
  );
  const sync = useCallback(async () => {
    if (!owner || !client || running.current || !mounted.current) return;
    running.current = true;
    const before = local.current;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7500);
    try {
      const [response, classes] = await Promise.all([
        client
          .rpc("learning_profile", {
            expected_user: owner,
            ...(before.pending
              ? {
                  base_revision: before.revision,
                  changes: before.settings,
                  share_with: before.sharedClass,
                }
              : {}),
          })
          .abortSignal(controller.signal),
        client
          .rpc("my_classrooms", { expected_user: owner })
          .abortSignal(controller.signal),
      ]);
      if (!mounted.current || before !== local.current) return;
      if (response.error) throw response.error;
      const {
        settings,
        sharedClass,
        revision,
        conflict: stale,
      } = response.data;
      setOffline(false);
      const rooms: Room[] = classes.error ? before.rooms : classes.data;
      if (stale) {
        setConflict({ settings, sharedClass, revision });
        return;
      }
      setConflict(null);
      if (
        before.pending ||
        before.revision !== revision ||
        before.sharedClass !== sharedClass ||
        JSON.stringify(before.rooms) !== JSON.stringify(rooms)
      ) {
        await publish({
          settings,
          sharedClass,
          revision,
          pending: false,
          rooms,
        });
      }
    } catch {
      if (mounted.current) setOffline(true);
    } finally {
      clearTimeout(timer);
      running.current = false;
      // If a save overtook a read, send it after the local write completes.
      if (
        mounted.current &&
        local.current !== before &&
        local.current.pending
      ) {
        void writes.current.then(() => sync());
      }
    }
  }, [client, owner, publish]);
  useEffect(() => {
    if (!owner) return;
    let active = true;
    async function boot() {
      try {
        const cached = await store.getItem(key);
        if (!active) return;
        if (cached) {
          local.current = JSON.parse(cached);
          setRecord(local.current);
        }
      } catch {
        if (active) setFailure("Yerel profil okunamadı.");
      }
      if (!active) return;
      mounted.current = true;
      if (!local.current.settings) await sync();
      else void sync();
      if (active) setLoaded(true);
    }
    void boot();
    const timer = poll(() => void sync(), 15000);
    return () => {
      mounted.current = false;
      active = false;
      clearInterval(timer);
    };
  }, [key, store, owner, sync]);
  async function save(snapshot: Snapshot) {
    if (!owner || !loaded) return;
    setConflict(null);
    await publish({ ...snapshot, pending: true, rooms: local.current.rooms });
    void sync();
  }
  function resolve(useRemote: boolean) {
    if (!conflict) return;
    setConflict(null);
    if (useRemote)
      void publish({ ...conflict, pending: false, rooms: record.rooms });
    else void save({ ...record, revision: conflict.revision });
  }
  const status = writing
    ? "Kaydediliyor…"
    : failure ||
      (conflict
        ? "İki farklı sürüm var"
        : record.pending
          ? "Cihaza kaydedildi · Eşitleme bekliyor"
          : offline
            ? "Çevrimdışı"
            : record.settings
              ? "Profil eşitlendi"
              : "");
  return { record, loaded, status, conflict, save, resolve, sync };
}
export type Learner = ReturnType<typeof useLearning>;

export function useSurvey(
  model: Learner,
  scores: Scores,
  initialReading: string[],
) {
  const { record } = model;
  const [draft, setDraft] = useState<Snapshot | null>(null);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const data = draft?.settings ??
    record.settings ?? { ...defaults, reading: initialReading };
  const base = draft ?? {
    revision: record.revision,
    settings: data,
    sharedClass: record.sharedClass,
  };
  const editing = !!draft || !record.settings;
  const level = levelFor(scores);
  function choose(field: Field, value: string) {
    setError("");
    setDraft({ ...base, settings: select(data, field, value) });
  }
  function share(id: string | null) {
    setDraft({ ...base, sharedClass: id });
  }
  function move(next: number) {
    if (step === 1 && next > step && (!data.devices.length || !data.network)) {
      setError("Cihaz ve internet seçeneklerinden birer tane seç.");
      return false;
    }
    setError("");
    if (next === 3) {
      void model.save(base);
      setDraft(null);
      setStep(0);
    } else {
      setDraft(base);
      setStep(next);
    }
    return true;
  }
  return {
    level,
    data,
    step,
    editing,
    error,
    choose,
    move,
    share,
    sharedClass: base.sharedClass,
    cancel: () => {
      setDraft(null);
      setStep(0);
      setError("");
    },
  };
}

export type SharedPlan = Plan & {
  id: string;
  name: string;
  classId: string;
  revision: number;
};
export function useSharedPlans(
  client: SupabaseClient | null,
  profile: Profile,
  room: string,
) {
  const [plans, setPlans] = useState<SharedPlan[]>([]);
  const [selected, setSelected] = useState<SharedPlan | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    if (!client) return;
    const { data, error } = await client.rpc("shared_plans", {
      expected_user: profile.id,
    });
    if (error) {
      setPlans([]);
      return;
    }
    setPlans(data.filter((item: SharedPlan) => item.classId === room));
  }, [client, profile.id, room]);
  useEffect(() => {
    void load();
    const t = poll(load, 15000);
    return () => clearInterval(t);
  }, [load]);
  const current =
    selected && plans.some((p) => p.id === selected.id) ? selected : null;
  async function save() {
    if (!current || !client || busy) return;
    setBusy(true);
    const { error } = await client.rpc("update_shared_plan", {
      expected_user: profile.id,
      learner: current.id,
      room,
      base_revision: current.revision,
      grade: current.grade,
      minutes: current.minutes,
      goal: current.goal,
    });
    setMessage(
      error
        ? "Plan güncellenemedi. Paylaşımı ve son sürümü kontrol et."
        : "Çalışma planı güncellendi.",
    );
    setSelected(null);
    await load();
    setBusy(false);
  }
  return {
    plans,
    current,
    busy,
    save,
    message,
    edit: (item: SharedPlan | null) => {
      setSelected(item);
      setMessage("");
    },
    choose: (field: Field, value: string) => {
      if (current)
        setSelected({
          ...current,
          [field.id]: field.id === "goal" ? value : Number(value),
        });
    },
  };
}
