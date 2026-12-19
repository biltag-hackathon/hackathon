import { fresh, validMix, type Mix } from "./workshop";
import { useEffect, useRef, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Reader } from "./reader";
import type { Room } from "./learning";
import {
  type Run,
  type Axis,
  type LabId,
  type Report,
  type Pack,
  type Setting,
  validRun,
  validPack,
  labs,
  finish,
  problem,
  comparison,
  start,
  warnings,
  instruction,
  guidance,
} from "./lab";

export type LabProps = {
  owner: string;
  grade?: number;
  scroll?: (y: number) => void;
  role: "student" | "teacher" | "guest";
  rooms: Room[];
  reader: Reader;
  top: () => void;
};
type Device = {
  getItem: (k: string) => Promise<string | null>;
  setItem: (k: string, v: string) => Promise<void>;
  api?: string;
};
type StoredMix = { mix: Mix; time: number };
type Journal = {
  bench: Mix;
  mixtures: StoredMix[];
  pack?: Pack;
  drafts: Run[];
  history: Report[];
};
export type Shared = {
  id: string;
  lab: LabId;
  axis: Axis;
  first: Setting;
  second: Setting;
  sent: string;
  name: string;
  course: string;
  pre: boolean;
  post: boolean;
};
type Page = "workshop" | "list" | "run" | "history" | "shared";
const empty: Journal = {
  bench: fresh(),
  mixtures: [],
  drafts: [],
  history: [],
};
const same = (a: Run, b: Run) => a.id === b.id && a.axis === b.axis;
export function restoreLab(raw: string | null): Journal {
  if (!raw) return empty;
  const { pack, history, drafts, bench, mixtures } = JSON.parse(raw);
  if (!Array.isArray(history) || !Array.isArray(drafts)) throw Error();
  const extra = validPack(pack) ? pack : undefined;
  return {
    bench: validMix(bench) ? bench : fresh(),
    mixtures: Array.isArray(mixtures)
      ? mixtures
          .filter((x) => x && validMix(x.mix) && Number.isFinite(x.time))
          .slice(0, 12)
      : [],
    pack: extra,
    drafts: drafts
      .filter((r: Run) => validRun(r) && (!r.axis || extra))
      .slice(0, 8),
    history: history
      .filter(
        (r: Report) =>
          validRun(r) &&
          (!r.axis || extra) &&
          r.second &&
          [0, 1, 2].includes(r.answer) &&
          Number.isFinite(r.time) &&
          typeof r.title === "string" &&
          typeof r.pre === "boolean" &&
          typeof r.post === "boolean",
      )
      .slice(0, 24),
  };
}
export const assessment = (pre: boolean, post: boolean) =>
  "Önce " + (pre ? "1" : "0") + "/1 · Sonra " + (post ? "1" : "0") + "/1";
export const dateLabel = (time: string | number) =>
  new Date(time).toLocaleDateString("tr-TR");
export const reportLine = (s: Shared) =>
  comparison(s.lab, s.axis, s.first, s.second);
export function useLab(
  props: LabProps,
  device: Device,
  client: SupabaseClient | null,
  graphics: boolean,
) {
  const { owner, top } = props,
    key = "lab-v1-" + owner;
  const [journal, set] = useState<Journal>(empty),
    [ready, enable] = useState(false),
    [saved, notice] = useState("");
  const [page, show] = useState<Page>("list"),
    [run, display] = useState<Run>(start("fall")),
    [result, complete] = useState<Report | null>(null);
  const [message, say] = useState(""),
    [hint, guide] = useState(""),
    [busy, wait] = useState(false);
  const [shared, list] = useState<Shared[]>([]),
    [room, chooseRoom] = useState("");
  const [view3d, toggle3d] = useState(true),
    [angle, rotate] = useState(0),
    [pulse, animate] = useState(0);
  const [extra, change] = useState(false);
  const writes = useRef(Promise.resolve()),
    data = useRef(empty),
    generation = useRef(0),
    lock = useRef(false);
  const lab = labs[run.id],
    task = run.axis && journal.pack ? journal.pack[run.id] : lab;
  const phase: "before" | "measure" | "after" | "result" = result
    ? "result"
    : run.prediction === undefined
      ? "before"
      : run.second
        ? "after"
        : "measure";
  const question = phase === "before" ? task.before : task.after;
  useEffect(() => {
    let mounted = true;
    void device
      .getItem(key)
      .then((raw) => {
        if (mounted) {
          data.current = restoreLab(raw);
          set(data.current);
          enable(true);
        }
      })
      .catch(() => {
        if (mounted)
          notice("Deney kayıtları okunamadı. Sayfayı yeniden açmayı dene.");
      });
    return () => {
      mounted = false;
      generation.current++;
    };
  }, [key, device]);
  function save(next: Journal) {
    data.current = next;
    set(next);
    notice("Kaydediliyor…");
    writes.current = writes.current
      .then(() => device.setItem(key, JSON.stringify(next)))
      .then(() => {
        if (data.current === next) notice("Bu cihazda kayıtlı");
      })
      .catch(() => {
        if (data.current === next)
          notice("Cihaza kaydedilemedi. Depolama alanını kontrol et.");
      });
  }
  function update(r: Run) {
    generation.current++;
    guide("");
    say("");
    display(r);
    save({
      ...data.current,
      drafts: [r, ...data.current.drafts.filter((a) => !same(a, r))],
    });
  }
  function navigate(p: Page) {
    show(p);
    generation.current++;
    guide("");
    say("");
    complete(null);
    chooseRoom("");
    rotate(0);
    animate(0);
    top();
  }
  function open(id: LabId, axis: Axis = 0, retry = false) {
    if (!ready || busy || (axis && !journal.pack)) return;
    navigate("run");
    const r = start(id, axis);
    update((!retry && journal.drafts.find((a) => same(a, r))) || r);
  }
  function changeSetting(i: number, n: number) {
    if (phase !== "measure" || !lab.controls[i].options[n]) return;
    const setting: Setting = [...run.setting];
    setting[i] = n;
    animate(0);
    update({ ...run, setting });
  }
  function record() {
    if (phase !== "measure") return;
    const issue = problem(run);
    if (issue) {
      update({ ...run, issues: Array.from(new Set([...run.issues, issue])) });
      say(warnings[issue]);
      return;
    }
    animate((t) => t + 1);
    if (!run.first) update({ ...run, first: [...run.setting] });
    else {
      update({ ...run, second: [...run.setting] });
      top();
    }
  }
  function answer(i: number) {
    if (![0, 1, 2].includes(i)) return;
    if (phase === "before") {
      update({ ...run, prediction: i });
      top();
      return;
    }
    if (phase !== "after" || !run.second) return;
    const r = finish(run, task, i, Date.now());
    generation.current++;
    guide("");
    say("");
    complete(r);
    save({
      ...data.current,
      drafts: data.current.drafts.filter((a) => !same(a, r)),
      history: [r, ...data.current.history].slice(0, 24),
    });
    top();
  }
  async function request(path: string) {
    if (!device.api) throw Error();
    const ctrl = new AbortController(),
      timer = setTimeout(() => ctrl.abort(), 4500);
    try {
      const response = await fetch(
        device.api.replace(/\/$/, "") + "/v1/lab/" + path,
        {
          signal: ctrl.signal,
          ...(path === "guide"
            ? {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ lab: run.id, axis: run.axis }),
              }
            : {}),
        },
      );
      if (!response.ok) throw Error();
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }
  async function download() {
    if (lock.current || !ready) return;
    lock.current = true;
    wait(true);
    say("");
    try {
      const pack = await request("pack");
      if (!validPack(pack)) throw Error();
      save({ ...data.current, pack });
      change(true);
      say("Dört ek görev indirildi. Çevrimdışı çalışabilirsin.");
    } catch {
      say("Ek paket indirilemedi. Temel deneyler bağlantısız da çalışır.");
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  async function help() {
    if (lock.current) return;
    const current = generation.current;
    lock.current = true;
    wait(true);
    guide("Cihaz ipucu · " + guidance(run));
    try {
      const result = await request("guide");
      if (
        current === generation.current &&
        typeof result?.text === "string" &&
        result.text.length > 0 &&
        result.text.length <= 600
      )
        guide(
          (result.source === "model" ? "Model rehberi" : "Hazır rehber") +
            " · " +
            guidance(run) +
            " " +
            result.text,
        );
    } catch {
      /* Local hint remains visible. */
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  async function sync(
    operation: "read" | "send" | "remove",
    submission?: string,
  ) {
    if (!client || lock.current || props.role === "guest") return;
    if (
      operation === "send" &&
      (!result || !room || !props.rooms.some((c) => c.id === room))
    )
      return;
    lock.current = true;
    wait(true);
    say("");
    const ctrl = new AbortController(),
      timer = setTimeout(() => ctrl.abort(), 8500);
    try {
      const res = await client
        .rpc("lab_reports", {
          expected_user: owner,
          operation,
          ...(operation === "send" && result
            ? {
                room,
                experiment: result.id,
                variable: result.axis,
                first_values: result.first,
                second_values: result.second,
                before_ok: result.pre,
                after_ok: result.post,
              }
            : {}),
          ...(submission ? { submission } : {}),
        })
        .abortSignal(ctrl.signal);
      if (res.error) throw Error();
      list(res.data);
      if (operation === "send") {
        chooseRoom("");
        say("Sonuç öğretmeninle paylaşıldı.");
      }
      if (operation === "remove") say("Paylaşım kaldırıldı.");
    } catch {
      list([]);
      say(
        "Paylaşım doğrulanamadı. Bağlantını kontrol edip paylaşımları yenile.",
      );
    } finally {
      clearTimeout(timer);
      lock.current = false;
      wait(false);
    }
  }
  return {
    page,
    setBench: (bench: Mix) => save({ ...data.current, bench }),
    keepMix: (mix: Mix) =>
      save({
        ...data.current,
        mixtures: [{ mix, time: Date.now() }, ...data.current.mixtures].slice(
          0,
          12,
        ),
      }),
    run,
    lab,
    task,
    ready,
    saved,
    journal,
    extra,
    change,
    busy,
    phase,
    question,
    result,
    shared,
    room,
    chooseRoom,
    graphics,
    view3d: graphics && view3d && !props.reader.lite,
    angle,
    rotate,
    toggle3d,
    pulse,
    navigate,
    open,
    download,
    changeSetting,
    record,
    answer,
    message,
    hint,
    help,
    instruction: instruction(run),
    switchCircuit: () => {
      animate(0);
      update({ ...run, closed: !run.closed });
    },
    reset: () => {
      animate(0);
      update({ ...run, setting: run.first ?? lab.initial, closed: true });
    },
    showReport: (r: Report) => {
      navigate("run");
      display(r);
      complete(r);
    },
    share: () => sync("send"),
    remove: (id: string) => sync("remove", id),
    reload: () => {
      navigate("shared");
      list([]);
      void sync("read");
    },
  };
}
export type Lab = ReturnType<typeof useLab>;
