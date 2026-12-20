import { useCallback, useEffect, useRef, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { subjects, type Topic } from "./library";
import type { Lesson } from "./lessons";

/** One test question, whatever screen it comes from. */
export type HelpItem = {
  key: string;
  subject: string;
  topic: string;
  intro: string;
  prompt: string;
  options: string[];
  correct: number;
  why: string;
};
/** A question of a library topic test. */
export function topicItem(
  t: Topic | undefined,
  i: number,
): HelpItem | undefined {
  const q = t?.questions[i];
  return t && q
    ? {
        key: t.id + ":" + i,
        subject: subjects[t.subject],
        topic: t.title,
        intro: t.intro,
        prompt: q.prompt,
        options: q.options,
        correct: q.correct,
        why: q.why,
      }
    : undefined;
}
/** A question of the core fraction lessons. */
export function lessonItem(
  l: Lesson | undefined,
  i: number,
): HelpItem | undefined {
  const q = l?.questions[i];
  return l && q
    ? {
        key: "lesson-" + l.id + ":" + i,
        subject: "Matematik",
        topic: l.title,
        intro: l.intro,
        prompt: q[0],
        options: q[1],
        correct: q[2],
        why: q[3],
      }
    : undefined;
}

/** The teacher's rule for AI help in tests (strictest of the student's classes). */
export type QuizRule = {
  help: "yok" | "ipucu" | "cevap";
  hints: number;
  source: "class" | "default";
};
export const helpLabels: Record<QuizRule["help"], string> = {
  yok: "Kapalı: testler yardımsız çözülür",
  ipucu: "Yalnızca ipucu: cevap söylenmez",
  cevap: "İpucu ve çözüm: son ipucunda çözüm adım adım anlatılır",
};
type Reply = {
  allowed: boolean;
  remaining: number;
  source: "model" | "sample" | "rule";
  text: string;
};

/**
 * AI help for one topic test. Hints are kept per question; the explanation is
 * offered once the question is answered. The backend enforces the same rule.
 */
export function useQuizHelp(
  db: SupabaseClient | null,
  api: string | undefined,
  item: HelpItem | undefined,
  grade: number,
) {
  const [rule, setRule] = useState<QuizRule | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const [hints, setHints] = useState<Record<string, string[]>>({});
  const [explained, setExplained] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [closed, setClosed] = useState<Record<string, string>>({});
  const lock = useRef(false);
  const key = item?.key ?? "";
  useEffect(() => {
    let live = true;
    const load = async () => {
      const { data } = (await db?.auth.getSession()) ?? { data: null };
      const user = data?.session?.user.id;
      if (!live) return;
      setSignedIn(!!user);
      if (!db || !user) return setRule(null);
      const r = await db.rpc("my_quiz_help", { expected_user: user });
      if (live && !r.error) setRule(r.data as QuizRule);
    };
    void load().catch(() => {});
    // Signing in or out while a test is open updates the rule too.
    const sub = db?.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT")
        setTimeout(() => void load().catch(() => {}), 0);
    });
    return () => {
      live = false;
      sub?.data.subscription.unsubscribe();
    };
  }, [db, item?.topic]);
  useEffect(() => setProblem(""), [key]);
  const ask = useCallback(
    async (chosen?: number) => {
      const q = item;
      if (!q || !db || !api || lock.current) return;
      lock.current = true;
      setBusy(true);
      setProblem("");
      try {
        const { data } = await db.auth.getSession();
        if (!data.session) throw Error("session");
        const r = await fetch(api.replace(/\/$/, "") + "/v1/quiz/help", {
          method: "POST",
          headers: {
            Authorization: "Bearer " + data.session.access_token,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            subject: q.subject,
            topic: q.topic.slice(0, 80),
            grade: Math.min(Math.max(grade, 1), 12),
            intro: q.intro.slice(0, 600),
            question: q.prompt.slice(0, 300),
            options: q.options,
            correct: q.correct,
            why: q.why.slice(0, 400),
            chosen: chosen ?? null,
            previous: chosen === undefined ? (hints[key] ?? []) : [],
          }),
        });
        if (!r.ok) throw Error(String(r.status));
        const reply: Reply = await r.json();
        if (!reply.allowed) setClosed((c) => ({ ...c, [key]: reply.text }));
        else if (chosen === undefined)
          setHints((h) => ({ ...h, [key]: [...(h[key] ?? []), reply.text] }));
        else setExplained((e) => ({ ...e, [key]: reply.text }));
      } catch {
        setProblem(
          "Yardımcıya ulaşılamadı. Bağlantını kontrol edip tekrar dene.",
        );
      } finally {
        lock.current = false;
        setBusy(false);
      }
    },
    [db, api, item, grade, hints, key],
  );
  const shown = hints[key] ?? [];
  const left = rule ? Math.max(rule.hints - shown.length, 0) : 0;
  return {
    rule,
    signedIn,
    busy,
    problem,
    hints: shown,
    explanation: explained[key],
    closedText: closed[key],
    /** Whether a hint button makes sense for the open question. */
    canHint: !!rule && rule.help !== "yok" && left > 0 && !closed[key],
    left,
    canExplain: !!rule && rule.help !== "yok" && !explained[key],
    hint: () => ask(),
    explain: (chosen: number) => ask(chosen),
  };
}
export type QuizHelp = ReturnType<typeof useQuizHelp>;
