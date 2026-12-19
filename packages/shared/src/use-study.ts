import { useRef, useEffect, useState, useCallback } from "react";
import { type createLearningApp, view } from "./index";
import {
  controls,
  defaults,
  description,
  flags,
  spoken,
  studyLesson,
  type Flag,
  type Reader,
} from "./reader";
import type { Learner } from "./use-learning";

type App = ReturnType<
  ReturnType<typeof createLearningApp>["useApp"]["getState"]
>;
export type Speaker = {
  stop: () => void;
  say: (
    text: string,
    lang: string,
    rate: number,
    end: () => void,
    fail: () => void,
  ) => void;
};
export function useNarration(
  lines: string[],
  id: string,
  speaker: Speaker,
  r: Reader,
) {
  const [position, set] = useState(-1),
    [failed, error] = useState(false);
  const token = useRef(0),
    playing = useRef(false);
  const cancel = useCallback(() => {
    token.current++;
    if (playing.current) speaker.stop();
    playing.current = false;
  }, [speaker]);
  const stop = useCallback(() => {
    cancel();
    set(-1);
    error(false);
  }, [cancel]);
  useEffect(() => {
    stop();
    return cancel;
  }, [id, stop, cancel]);
  function play(n = 0) {
    stop();
    const current = token.current;
    function advance(i: number) {
      if (current !== token.current) return;
      if (i >= lines.length) {
        playing.current = false;
        set(-1);
        return;
      }
      playing.current = true;
      set(i);
      function fail() {
        if (current === token.current) {
          playing.current = false;
          error(true);
          set(-1);
        }
      }
      try {
        speaker.say(
          spoken(lines[i], r.language === "en"),
          r.language === "en" ? "en-US" : "tr-TR",
          r.slow ? 0.72 : 0.94,
          () => advance(i + 1),
          fail,
        );
      } catch {
        fail();
      }
    }
    advance(n);
  }
  return { position, failed, play, stop, playing: position >= 0 };
}
const synced = ["large", "spacing", "focus"] as const;
export function useStudy(s: App, model: Learner, speaker: Speaker) {
  const prefs = model.record.settings;
  const r = { ...s.reader };
  if (prefs) for (const k of synced) r[k] = prefs.reading.includes(k);
  const en = r.language === "en";
  const t = (tr: string, english: string) => (en ? english : tr);
  const [step, move] = useState(0);
  const { screen, index } = s;
  const v = view(s);
  const l = studyLesson(index, r, prefs);
  const [prompt, options, correct, why] = l.questions[v.questionIndex];
  const desc = description(l, en);
  const lesson = screen === "lesson",
    quiz = screen === "quiz",
    result = screen === "result";
  const start =
    v.startText === "Teste tekrar çöz"
      ? t(v.startText, "Retake quiz")
      : v.startText === "Teste devam et"
        ? t(v.startText, "Resume quiz")
        : t(v.startText, "Start quiz");
  const answer =
    v.choice === undefined
      ? ""
      : v.choice === correct
        ? t("Doğru!", "Correct!")
        : t("Doğru yanıt ", "Correct answer ") + options[correct] + ".";
  const next =
    v.questionIndex === l.questions.length - 1
      ? t("Sonucu gör", "See results")
      : t("Sonraki soru", "Next question");
  const score =
    v.result +
    t(
      " / " + l.questions.length + " doğru",
      " out of " + l.questions.length + " correct",
    );
  const advice =
    v.result === l.questions.length
      ? t(
          "Tüm soruları doğru yanıtladın.",
          "You answered every question correctly.",
        )
      : t(
          "Dersi tekrar edebilir veya bir sonraki konuya geçebilirsin.",
          "Review the lesson or move to the next topic.",
        );
  const section = r.focus && lesson ? step : 0;
  const intro = !r.focus || section === 0,
    figure = !r.focus || section === 1,
    example = !r.focus || section === 2;
  const action = example ? start : t("Sonraki adım", "Next step");
  const sentences = (text: string) =>
    text.replace(/([.!?])\s+/g, "$1|").split("|");
  const lines = lesson
    ? [
        l.title,
        ...(intro ? sentences(l.intro) : []),
        ...(figure ? [desc, l.caption] : []),
        ...(example ? sentences(l.example) : []),
        action,
      ]
    : quiz
      ? v.choice === undefined
        ? [
            prompt,
            ...options.map((o, i) => "ABC"[i] + ". " + o),
            t("Bir seçenek seç.", "Choose an answer."),
          ]
        : [answer, why, next]
      : result
        ? [
            score,
            advice,
            t(
              "İlerlemem veya Tekrar çöz düğmesini seç.",
              "Choose My progress or Try again.",
            ),
          ]
        : [];
  const sound = useNarration(
    lines,
    [
      screen,
      index,
      section,
      v.questionIndex,
      v.choice,
      r.language,
      r.slow,
      ...lines,
    ].join("|"),
    speaker,
    r,
  );
  useEffect(() => {
    move(0);
  }, [screen, index, r.focus]);
  function apply(value: Reader) {
    sound.stop();
    const reading = synced.filter((k) => value[k]);
    if (prefs && synced.some((k) => r[k] !== value[k]))
      void model.save({ ...model.record, settings: { ...prefs, reading } });
    s.setReader(value);
  }
  function toggle(k: Flag) {
    apply({ ...r, [k]: !r[k] });
  }
  function forward() {
    if (lesson) {
      if (example) v.start();
      else move(section + 1);
    }
    if (quiz && v.choice !== undefined) s.next();
    if (result) s.go("progress");
  }
  return {
    r,
    reading: synced.filter((k) => r[k]),
    en,
    t,
    l,
    lines,
    desc,
    sound,
    step: section,
    intro,
    figure,
    example,
    action,
    answer,
    score,
    advice,
    next,
    prompt,
    options,
    why,
    correct,
    forward,
    back: () => move(Math.max(0, section - 1)),
    active: lesson || quiz || result,
    apply,
    toggle,
    reset: () => apply(defaults),
    language: (language: Reader["language"]) => apply({ ...r, language }),
    choices: flags.map((id) => ({
      id,
      label: controls[id][+en],
      enabled: r[id],
    })),
  };
}
export type Study = ReturnType<typeof useStudy>;
