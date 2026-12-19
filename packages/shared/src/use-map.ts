import { type Book, results } from "./booklets";
import type { AccessEvent } from "./access";
import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  analyze,
  curriculum,
  probe,
  type Assessment,
  type Skill,
  type Check,
  type Progress,
} from "./knowledge";
import { useAssistant } from "./use-assistant";

export type MapProps = {
  access?: AccessEvent[];
  books?: Book[];
  progress: Progress & { recordCheck: (check: Check) => void };
  owner: string;
  room: string | null;
  radar?: { name: string; revision: number };
  minutes: number;
  study: (lesson: number) => void;
};
export function useMap(
  { owner, progress, minutes, study, access, books }: MapProps,
  store: Parameters<typeof useAssistant>[1],
) {
  const journal = useAssistant(
    { owner, scores: progress.scores, study, prefs: null },
    store,
  );
  const map = analyze(
    progress,
    journal.turns,
    journal.coach.trials,
    access,
    books?.flatMap(results),
  );
  const [selected, select] = useState<Skill | null>(null);
  const [active, setActive] = useState<{
    skill: Skill;
    sequence: number;
  } | null>(null);
  const skill = active?.skill ?? selected ?? map.next ?? "parts";
  const item = curriculum[skill];
  const latest = map.evidence[skill].at(-1);
  const sequence =
    (progress.checks.findLast((c) => c.skill === skill)?.sequence ?? -1) + 1;
  const question = active ? probe(skill, active.sequence) : null;
  const answer = active
    ? progress.checks.findLast(
        (c) => c.skill === skill && c.sequence === active.sequence,
      )?.choice
    : undefined;
  const today = map.route.slice(0, Math.max(1, Math.floor(minutes / 3)));
  function choose(id: Skill) {
    select(id);
    setActive(null);
  }
  function start() {
    setActive({ skill, sequence });
  }
  function respond(choice: number) {
    if (active && answer === undefined)
      progress.recordCheck({ ...active, choice, time: Date.now() });
  }
  return {
    ...map,
    trials: journal.coach.trials,
    ready: journal.ready,
    error: journal.error,
    skill,
    item,
    latest,
    today,
    choose,
    start,
    question,
    answer,
    respond,
    follow: () => {
      select(null);
      setActive(null);
    },
    summary: latest
      ? latest.source + " · " + (latest.right ? "Doğru" : "Yanlış")
      : "Bu beceri için henüz bir yanıt yok.",
    hint: latest && !latest.right ? latest.hint : "",
    needs:
      item.needs.map((id) => curriculum[id].name).join(", ") ||
      "Başlangıç becerisi",
    canFollow: !!selected || !!active,
  };
}

export type Sharing = {
  owner: string;
  room: string;
  learner: string;
  status?: Assessment;
};
type Snapshot = {
  snapshot: Assessment;
  reviewed: Assessment | null;
  version: string;
};
export function useMapReview(
  client: SupabaseClient | null,
  { owner, room, learner, status }: Sharing,
) {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [draft, setDraft] = useState<Assessment | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(true);
  const [saved, setSaved] = useState(false);
  const update = useCallback(
    async (operation: string, marks?: Assessment, version?: string) => {
      setBusy(true);
      setSaved(false);
      try {
        const response = await client?.rpc("skill_map", {
          expected_user: owner,
          learner,
          room,
          operation,
          marks: marks ?? null,
          base_version: version ?? null,
        });
        if (!response || response.error) throw Error();
        const data: Snapshot | null = response.data;
        setSnapshot(data);
        setDraft(data?.reviewed ?? data?.snapshot ?? null);
        setError(false);
        setSaved(operation === "review");
      } catch {
        setError(true);
        setSnapshot(null);
        setDraft(null);
      } finally {
        setBusy(false);
      }
    },
    [client, owner, room, learner],
  );
  useEffect(() => {
    void update("read");
  }, [update]);
  return {
    snapshot,
    draft,
    busy,
    saved,
    error,
    edit: (marks: Assessment) => {
      setSaved(false);
      setDraft(marks);
    },
    refresh: () => update("read"),
    share: () => update("share", status, snapshot?.version),
    remove: () => update("remove", undefined, snapshot?.version),
    save: () => update("review", draft ?? undefined, snapshot?.version),
  };
}
