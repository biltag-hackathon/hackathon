import { useEffect, useRef, useState } from "react";
import {
  begin,
  evaluationView,
  historyLine,
  readLesson,
  respondToCheck,
  validTrials,
  outcome,
  type Trial,
} from "./evaluation";
import type { Scores } from "./index";
import { defaults, type Preferences } from "./learning";
import {
  difficulty,
  levels,
  respond,
  restore,
  topics,
  type Journal,
  type Topic,
  type Turn,
} from "./assistant";

type Store = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};
export type AssistantProps = {
  owner: string;
  scores: Scores;
  prefs: Preferences | null;
  study: (index: number) => void;
};

export function feedback(t: Turn) {
  if (!t.question || t.answer === undefined) return "";
  const [, options, correct, why] = t.question;
  return (
    (correct === t.answer
      ? "Doğru!"
      : "Doğru cevap " + options[correct] + ".") +
    " " +
    why
  );
}
export function sourceName(t: Pick<Turn, "source">) {
  return t.source === "model"
    ? "Model yanıtı"
    : t.source === "sample"
      ? "Hazır içerik · Servis"
      : "Hazır içerik · Cihaz";
}
export function useAssistant(
  { owner, prefs, scores }: AssistantProps,
  store: Store,
  api?: string,
) {
  const key = "assistant-v1-" + owner;
  const [journal, setJournal] = useState<Journal | null>(null);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [history, setHistory] = useState(false);
  const locked = useRef(false);
  const initialScores = useRef(scores);
  const mounted = useRef(false);
  useEffect(() => {
    let live = true;
    mounted.current = true;
    store
      .getItem(key)
      .then((raw) => {
        if (live) {
          const saved = restore(raw, initialScores.current);
          setJournal({ ...saved, trials: validTrials(saved.trials) });
        }
      })
      .catch(() => {
        if (!live) return;
        setError("Geçmiş açılamadı. Yeni çalışma önceki kaydın yerini alacak.");
        setJournal(restore(null, initialScores.current));
      });
    return () => {
      live = false;
      mounted.current = false;
    };
  }, [key, store]);
  const topic = journal?.topic ?? "parts";
  const turns = journal?.turns ?? [];
  const last = turns.findLast((t) => t.topic === topic);
  const answered = turns.filter((t) => t.answer !== undefined);
  const correct = answered.filter((t) => t.answer === t.question?.[2]).length;
  const settings = prefs ?? defaults;
  const levelIndex = difficulty(topic, scores, turns);
  const level = levels[levelIndex];
  const [evaluating, setEvaluating] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const trials = journal?.trials ?? [];
  const active = trials.findLast((t) => t.topic === topic);
  const review = active ? evaluationView(active, now) : null;
  const waiting = trials
    .map((t) => outcome(t, now))
    .filter((o) => o.phase === "waiting");
  const deadline = Math.min(...waiting.map((o) => o.due!));
  useEffect(() => {
    if (!Number.isFinite(deadline)) return;
    const timer = setTimeout(
      () => setNow(Date.now()),
      Math.min(2147483647, Math.max(1, deadline - Date.now())),
    );
    return () => clearTimeout(timer);
  }, [deadline, now]);
  const dueTopic = trials.find(
    (t) => outcome(t, now).phase === "recall",
  )?.topic;
  async function update(change: () => Journal | Promise<Journal>) {
    if (!journal || locked.current) return;
    locked.current = true;
    setBusy(true);
    try {
      const next = await change();
      if (!mounted.current) return;
      try {
        await store.setItem(key, JSON.stringify(next));
        setError("");
      } finally {
        setJournal(next);
      }
    } catch {
      setError(
        "Çalışman kaydedilemedi. Bu ekrandan çıkarsan son değişiklikleri kaybedebilirsin.",
      );
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }
  function send(prompt = input) {
    const message = prompt.trim().slice(0, 240);
    if (!journal || !message) return;
    if (last?.question && last.answer === undefined) {
      const choice = last.question[1].findIndex(
        (o) =>
          o.toLocaleLowerCase("tr") ===
          message.toLocaleLowerCase("tr").replace(/\s/g, ""),
      );
      if (choice >= 0) return answer(choice);
    }
    return update(async () => {
      const turn = await respond(journal, settings, scores, message, api);
      setInput("");
      return {
        ...journal,
        topic: turn.topic,
        turns: [...turns.slice(-29), turn],
      };
    });
  }
  function answer(i: number) {
    if (!last?.question?.[1][i] || last.answer !== undefined) return;
    return update(() => {
      setInput("");
      return {
        ...journal,
        topic,
        turns: turns.map((t) =>
          t === last ? { ...t, answer: i, answeredAt: Date.now() } : t,
        ),
      };
    });
  }
  function choose(next: Topic) {
    return update(() => ({ ...journal, topic: next, turns }));
  }
  function openReview(id = topic, restart = false) {
    if (!journal) return;
    const time = Date.now();
    setNow(time);
    const existing = trials.findLast((t) => t.topic === id);
    if (existing && !restart && id === topic) {
      setEvaluating(true);
      return;
    }
    return update(() => {
      const next =
        existing && !restart
          ? trials
          : begin(trials, id, difficulty(id, scores, turns), time);
      setEvaluating(true);
      return { ...journal, topic: id, trials: next };
    });
  }
  function changeTrial(change: (t: Trial) => Trial | Promise<Trial>) {
    if (!active || !journal) return;
    return update(async () => {
      const next = await change(active);
      setNow(Date.now());
      return {
        ...journal,
        trials: trials.map((t) => (t === active ? next : t)),
      };
    });
  }
  const coach = {
    review,
    evaluating,
    dueTopic,
    trials,
    summary: trials
      .slice()
      .reverse()
      .map((t) => ({ time: t.started, text: historyLine(t, now) })),
    label: !review
      ? "Öğrenme kontrolü"
      : review.phase === "recall"
        ? "Hatırlama sorusu"
        : review.phase === "waiting" || review.canRestart
          ? "Kontrol sonucum"
          : "Kontrole devam et",
    open: () => openReview(),
    due: () => openReview(dueTopic),
    restart: () => openReview(topic, true),
    close: () => setEvaluating(false),
    read: () => changeTrial(readLesson),
    answer: (i: number) =>
      changeTrial((t) => respondToCheck(t, i, settings, Date.now(), api)),
  };
  function clear() {
    return update(() => {
      setEvaluating(false);
      setHistory(false);
      setInput("");
      return restore(null, scores);
    });
  }
  return {
    topic,
    index: topics.indexOf(topic),
    coach,
    ready: !!journal,
    turns,
    last,
    answered: answered.length,
    correct,
    level,
    settings,
    input,
    setInput,
    history,
    setHistory,
    busy,
    error,
    send,
    answer,
    choose,
    clear,
  };
}

export type Coach = ReturnType<typeof useAssistant>["coach"];
