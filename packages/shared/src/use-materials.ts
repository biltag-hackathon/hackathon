import { useEffect, useState, useRef } from "react";
import type { Scores } from "./index";
import type { Preferences } from "./learning";
import {
  sectionsFor,
  extractFile,
  draftFrom,
  transform,
  levelForMaterial,
  type SourceFile,
  type Section,
  type Topic,
  type Material,
} from "./materials";

export function useSource() {
  const [title, setTitle] = useState("");
  const [goal, setGoal] = useState("");
  const [note, setNote] = useState("");
  const [sections, setSections] = useState<Section[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<ReturnType<typeof draftFrom> | null>(null);
  const [approved, approve] = useState(false);
  const [page, setPage] = useState(0);
  const [level, setLevel] = useState(0);
  async function load(file: SourceFile, api?: string) {
    setBusy(true);
    setError("");
    try {
      const data = await extractFile(file, api);
      const extracted = sectionsFor(data);
      setSections(extracted);
      setSelected(extracted.slice(0, 20).map((_, i) => i));
      setNote("");
      setMessage(
        file.name +
          (data.skipped
            ? " · " + data.skipped + " metinsiz sayfa veya slayt atlandı."
            : ""),
      );
      if (!title.trim())
        setTitle(file.name.replace(/\.[^.]*$/, "").slice(0, 100));
    } catch (e) {
      setError(
        e instanceof Error &&
          !(e instanceof TypeError) &&
          e.name !== "AbortError"
          ? e.message
          : "Dosya okunamadı. Belge servisini ve bağlantını kontrol et.",
      );
    } finally {
      setBusy(false);
    }
  }
  function toggle(i: number) {
    setError("");
    if (!selected.includes(i) && selected.length >= 20) {
      setError("En fazla 20 bölüm seçebilirsin.");
      return;
    }
    setSelected(
      selected.includes(i) ? selected.filter((x) => x !== i) : [...selected, i],
    );
  }
  function prepare() {
    try {
      const source = sections.length
        ? sections.filter((_, i) => selected.includes(i))
        : sectionsFor({
            sections: [{ ref: "Ders notu", text: note }],
            skipped: 0,
          });
      setDraft(draftFrom(title, goal, source));
      approve(false);
      setPage(0);
      setLevel(0);
      setError("");
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Metni kontrol et.");
      return false;
    }
  }
  function edit(field: "title" | "body" | "note", value: string) {
    if (!draft) return;
    approve(false);
    if (field === "note")
      setDraft({
        ...draft,
        material: {
          ...draft.material,
          notes: draft.material.notes.map((n, i) => (i === level ? value : n)),
        },
      });
    else
      setDraft({
        ...draft,
        topics: draft.topics.map((t, i) =>
          i === page ? { ...t, [field]: value } : t,
        ),
      });
  }
  function resetFile() {
    setSections([]);
    setSelected([]);
    setMessage("");
    setError("");
  }
  function reset() {
    resetFile();
    setTitle("");
    setGoal("");
    setNote("");
    setDraft(null);
    approve(false);
  }
  return {
    title,
    setTitle,
    goal,
    setGoal,
    note,
    setNote,
    sections,
    selected,
    message,
    error,
    setError,
    busy,
    load,
    resetFile,
    reset,
    prepare,
    toggle,
    draft,
    edit,
    back: () => {
      setDraft(null);
      approve(false);
    },
    approved,
    approve,
    page,
    setPage,
    level,
    setLevel,
  };
}
export type Source = ReturnType<typeof useSource>;
export type Personalization = { prefs: Preferences | null; scores: Scores };
export type ReaderProps = Personalization & {
  topics: Topic[];
  material: Material;
  preview?: Source;
};
export type Voice = {
  speak: (text: string, done: () => void, fail: () => void) => void;
  stop: () => void;
};
export function useReader(
  { topics, material, prefs, scores, preview }: ReaderProps,
  voice: Voice,
) {
  const [index, setIndex] = useState(0);
  const page = preview?.page ?? index;
  const topic = topics[page];
  const [choice, setChoice] = useState<number | null>(null);
  const auto = levelForMaterial(topic, prefs, scores);
  const level = preview?.level ?? choice ?? auto;
  const data = transform(topic, material, level, prefs);
  const [answers, setAnswers] = useState<number[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState("");
  const token = useRef(0);
  const [keyword, highlight] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const signature = JSON.stringify(data.quiz);
  useEffect(() => highlight(null), [page, topic.body, level]);
  useEffect(() => {
    setAnswers([]);
    setStep(0);
  }, [page, level, signature]);
  useEffect(() => {
    setSpeaking(false);
    setError("");
    return () => {
      token.current++;
      voice.stop();
    };
  }, [voice, data.audio]);
  function listen() {
    const run = ++token.current;
    if (speaking) {
      voice.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    setError("");
    const fail = () => {
      if (token.current === run) {
        setSpeaking(false);
        setError(
          "Sesli okuma kullanılamıyor. Cihazındaki Türkçe sesleri kontrol et.",
        );
      }
    };
    const chunks =
      data.audio.match(/[\s\S]{1,200}(?:\s|$)|[\s\S]{1,200}/g) ?? [];
    function next() {
      if (token.current !== run) return;
      const text = chunks.shift();
      if (!text) {
        setSpeaking(false);
        return;
      }
      try {
        voice.speak(text, next, fail);
      } catch {
        fail();
      }
    }
    next();
  }
  const q = data.quiz[step];
  const answer = answers[step];
  return {
    page,
    level,
    topic,
    auto,
    keyword,
    highlight,
    data,
    listen,
    speaking,
    error,
    step,
    answer,
    q,
    score: answers.filter((a, i) => a === data.quiz[i]?.[2]).length,
    select: (i: number) => (preview ? preview.setLevel(i) : setChoice(i)),
    move: (i: number) => {
      if (preview) preview.setPage(i);
      else {
        setIndex(i);
        setChoice(null);
      }
    },
    respond: (i: number) =>
      setAnswers((prev) => (prev.length === step ? [...prev, i] : prev)),
    next: () => {
      if (step + 1 < data.quiz.length) setStep(step + 1);
      else {
        setStep(0);
        setAnswers([]);
      }
    },
    end: step === data.quiz.length - 1,
  };
}
