import { blankPractice, restorePractice, type Practice } from "./library";
import { poll } from "./polling";
import { defaults, restoreReader, type Reader } from "./reader";
import { create } from "zustand";
import { validChecks, type Progress, type Check } from "./knowledge";
import { lessons } from "./lessons";
export * from "./lessons";
export type Scores = Record<string, number>;
type State = Progress & {
  practice: Practice;
  large: boolean;
  reader: Reader;
};
type Storage = {
  read: () => Promise<unknown>;
  write: (data: State) => Promise<void>;
};
export type Screen =
  | "library"
  | "optical"
  | "games"
  | "lab"
  | "panel"
  | "access"
  | "sms"
  | "assistant"
  | "profile"
  | "classes"
  | "home"
  | "progress"
  | "lesson"
  | "quiz"
  | "result";
export type App = State & {
  updatePractice: (change: (p: Practice) => Practice) => void;
  feedback: boolean;
  ready: boolean;
  savingError: boolean;
  sync: "local" | "waiting" | "done";
  screen: Screen;
  index: number;
  open: (index: number) => void;
  go: (screen: Screen) => void;
  answer: (choice: number) => void;
  next: () => void;
  recordCheck: (check: Check) => void;
  retry: () => void;
  toggleSize: () => void;
  setReader: (reader: Reader) => void;
};

export function mergeScores(...records: Scores[]) {
  const scores: Scores = {};
  for (const record of records)
    for (const { id, questions } of lessons) {
      const n = record?.[id];
      if (Number.isInteger(n) && n >= 0 && n <= questions.length)
        scores[id] = Math.max(n, scores[id] ?? 0);
    }
  return scores;
}
/** Merge scores earned elsewhere (SMS) once the learner's record has loaded. */
export function addScores(
  store: { getState: () => App; setState: (change: Partial<App>) => void },
  earned: Scores,
) {
  const current = store.getState();
  if (!current.ready || !Object.keys(earned).length) return;
  const merged = mergeScores(current.scores, earned);
  if (Object.keys(merged).some((id) => merged[id] !== current.scores[id]))
    store.setState({ scores: merged });
}
export function score(index: number, answers: number[]) {
  return lessons[index].questions.filter((q, i) => answers[i] === q[2]).length;
}
export function createLearningApp() {
  const useApp = create<App>((set, get) => ({
    practice: blankPractice(),
    updatePractice(change) {
      set({ practice: change(get().practice) });
    },
    feedback: false,
    ready: false,
    large: false,
    reader: defaults,
    savingError: false,
    sync: "local",
    screen: "home",
    index: 0,
    scores: {},
    answers: {},
    answerTimes: {},
    checks: [],
    recordCheck(check) {
      const { checks } = get();
      if (
        !validChecks([check]).length ||
        check.sequence !==
          (checks.findLast((c) => c.skill === check.skill)?.sequence ?? -1) + 1
      )
        return;
      set({ checks: [...checks.slice(-59), check] });
    },
    open(index) {
      if (!lessons[index]) return;
      set({
        index,
        screen: "lesson",
        feedback: false,
        practice: { ...get().practice, recent: lessons[index].id },
      });
    },
    go(screen) {
      set({ screen, feedback: false });
    },
    answer(choice) {
      const { index, answers, screen } = get(),
        lesson = lessons[index],
        previous = answers[lesson.id] ?? [];
      if (
        screen !== "quiz" ||
        get().feedback ||
        !Number.isInteger(choice) ||
        !lesson.questions[previous.length]?.[1][choice]
      )
        return;
      const updated = [...previous, choice];
      const complete = updated.length === lesson.questions.length;
      set({
        feedback: true,
        answers: { ...answers, [lesson.id]: updated },
        answerTimes: {
          ...get().answerTimes,
          [lesson.id]: [...(get().answerTimes[lesson.id] ?? []), Date.now()],
        },
        ...(complete
          ? {
              scores: mergeScores(get().scores, {
                [lesson.id]: score(index, updated),
              }),
            }
          : {}),
      });
    },
    next() {
      const { index, answers } = get(),
        lesson = lessons[index];
      set({
        feedback: false,
        screen:
          answers[lesson.id]?.length === lesson.questions.length
            ? "result"
            : "quiz",
      });
    },
    retry() {
      const { answers, index } = get();
      set({
        feedback: false,
        answers: { ...answers, [lessons[index].id]: [] },
        answerTimes: { ...get().answerTimes, [lessons[index].id]: [] },
        screen: "quiz",
      });
    },
    toggleSize() {
      get().setReader({ ...get().reader, large: !get().large });
    },
    setReader(reader) {
      set({ reader, large: reader.large });
    },
  }));

  type Exchange = (scores: Scores, signal: AbortSignal) => Promise<Scores>;
  let running = false;
  let followUp = false;
  let exchange: Exchange | undefined;
  async function sync() {
    if (!exchange || running || !useApp.getState().ready) return;
    running = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const sent = useApp.getState().scores;
    try {
      const remote = await exchange(sent, controller.signal);
      if (!remote || typeof remote !== "object") throw Error("scores");
      const current = useApp.getState().scores,
        merged = mergeScores(current, remote);
      const changed = lessons.some((l) => current[l.id] !== merged[l.id]);
      useApp.setState({
        sync: current === sent ? "done" : "waiting",
        ...(changed ? { scores: merged } : {}),
      });
    } catch {
      useApp.setState({ sync: "waiting" });
    } finally {
      clearTimeout(timer);
      running = false;
      if (followUp) {
        followUp = false;
        void sync();
      }
    }
  }
  function connect(storage: Storage, endpoint?: Exchange) {
    let active = true,
      writes = Promise.resolve();
    exchange = endpoint;
    async function start() {
      try {
        const data = (await storage.read()) as State | undefined;
        if (!active) return;
        const answers: State["answers"] = {};
        for (const l of lessons) {
          const row = data?.answers?.[l.id];
          if (
            Array.isArray(row) &&
            row.length <= l.questions.length &&
            row.every(
              (n, i) =>
                Number.isInteger(n) && n >= 0 && n < l.questions[i][1].length,
            )
          )
            answers[l.id] = row;
        }
        const reader = restoreReader(data?.reader, data?.large === true);
        useApp.setState({
          practice: restorePractice(data?.practice),
          scores: mergeScores(data?.scores ?? {}),
          answers,
          checks: validChecks(data?.checks),
          answerTimes: Object.fromEntries(
            Object.entries(answers).map(([id, row]) => [
              id,
              row.map((_, i) => {
                const t = data?.answerTimes?.[id]?.[i];
                return typeof t === "number" && Number.isFinite(t) ? t : 0;
              }),
            ]),
          ),
          large: reader.large,
          reader,
        });
      } catch {
        if (active) useApp.setState({ savingError: true });
      }
      if (active) {
        useApp.setState({ ready: true });
        void sync();
      }
    }
    const stop = useApp.subscribe((s, prev) => {
      if (
        !s.ready ||
        (prev.practice === s.practice &&
          prev.scores === s.scores &&
          prev.answers === s.answers &&
          prev.checks === s.checks &&
          prev.reader === s.reader)
      )
        return;
      writes = writes
        .then(() =>
          storage.write({
            practice: s.practice,
            answers: s.answers,
            answerTimes: s.answerTimes,
            checks: s.checks,
            scores: s.scores,
            large: s.large,
            reader: s.reader,
          }),
        )
        .then(() => {
          if (active) useApp.setState({ savingError: false });
        })
        .catch(() => {
          if (active) useApp.setState({ savingError: true });
        });
      if (s.scores !== prev.scores && exchange) {
        // A completed quiz must not be lost behind a slower, earlier request.
        // Remote merges arrive in the same update as a sync status, without new answers.
        if (running) {
          if (s.answers !== prev.answers) {
            followUp = true;
            useApp.setState({ sync: "waiting" });
          }
          return;
        }
        useApp.setState({ sync: "waiting" });
        void sync();
      }
    });
    void start();
    const timer = exchange ? poll(sync, 15000) : undefined;
    return () => {
      active = false;
      followUp = false;
      exchange = undefined;
      stop();
      clearInterval(timer);
    };
  }
  return { useApp, connect, sync };
}

export function view(s: App) {
  const lesson = lessons[s.index],
    row = s.answers[lesson.id] ?? [];
  const done = lessons.filter((l) => s.scores[l.id] !== undefined).length;
  const draft = lessons.findIndex(
    (l) =>
      s.answers[l.id]?.length > 0 &&
      s.answers[l.id].length < l.questions.length,
  );
  const recent = lessons.findIndex(
    (l) =>
      l.id === s.practice.recent &&
      (s.answers[l.id]?.length ?? 0) < l.questions.length &&
      s.scores[l.id] === undefined,
  );
  const nextIndex =
    recent >= 0
      ? recent
      : draft >= 0
        ? draft
        : lessons.findIndex((l) => s.scores[l.id] === undefined);
  const questionIndex = Math.max(
    0,
    Math.min(row.length - (s.feedback ? 1 : 0), lesson.questions.length - 1),
  );
  const [prompt, options, correct, why] = lesson.questions[questionIndex];
  const complete = row.length === lesson.questions.length;
  return {
    lesson,
    done,
    nextIndex,
    questionIndex,
    prompt,
    options,
    correct,
    why,
    choice: row[questionIndex],
    result: score(s.index, row),
    start: () => {
      if (complete) s.retry();
      else s.go("quiz");
    },
    startText: complete
      ? "Testi tekrar çöz"
      : row.length
        ? "Teste devam et"
        : "Teste başla",
    status: s.savingError
      ? "Cihaza kaydedilemedi"
      : s.sync === "done"
        ? "Eşitlendi"
        : s.sync === "waiting"
          ? "Eşitleme bekliyor"
          : "Bu cihazda",
  };
}
export * from "./art";
