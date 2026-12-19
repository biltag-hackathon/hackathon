import { useState } from "react";
import type { App } from "./index";
import { catalogue, topics, respond, suggestions } from "./library";
import type { Preferences } from "./learning";
import { coursesFor, gradeLevel } from "./curriculum";

export function useLibrary(
  s: App,
  prefs: Preferences | null | undefined,
  top: () => void,
) {
  const p = s.practice;
  const [query, search] = useState(""),
    [filter, setFilter] = useState(-1),
    [saved, toggle] = useState(false),
    [current, show] = useState<string | undefined>(),
    [shown, browse] = useState<number | undefined>();
  // A learning profile decides the grade; otherwise the device remembers it.
  const grade = gradeLevel(prefs?.grade ?? p.grade);
  const viewing = shown ?? grade ?? 5;
  const courses = coursesFor(viewing);
  const gradeSubjects = courses.map((c) => c.subject);
  const subject = gradeSubjects.includes(filter) ? filter : -1;
  const t = topics.find((item) => item.id === current);
  const [testing, start] = useState(false),
    [review, feedback] = useState(false);
  const row = t ? (p.drafts[t.id] ?? []) : [];
  const complete = !!t && row.length === t.questions.length;
  const index = review ? row.length - 1 : row.length;
  const question = t?.questions[index];
  const rank = suggestions(prefs, grade);
  const featured = rank.filter((t) => p.bookmarks.includes(t.id));
  const suggested = rank.filter(
    (t) =>
      p.best[t.id] === undefined &&
      !p.bookmarks.includes(t.id) &&
      p.recent !== t.id,
  );
  const picks = [
    ...featured,
    ...suggested.filter(
      (t, i) => suggested.findIndex((x) => x.subject === t.subject) === i,
    ),
  ].slice(0, 3);
  const comparable = (s: string) =>
    s
      .toLocaleLowerCase("tr")
      .replace(/ı/g, "i")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  const fits = (item: (typeof catalogue)[number]) =>
    (!saved || p.bookmarks.includes(item.id)) &&
    comparable(item.title).includes(comparable(query.trim()));
  const narrowed = saved || !!query.trim();
  // Course → unit → topics of the grade on screen. Empty units stay visible
  // as "Yakında" unless the learner is searching.
  const sections = courses
    .filter((c) => subject < 0 || c.subject === subject)
    .map((c) => ({
      subject: c.subject,
      units: c.units
        .map((u) => ({ ...u, items: u.items.filter(fits) }))
        .filter((u) => !narrowed || u.items.length),
    }))
    .filter((c) => c.units.length);
  const matches = catalogue
    .filter(
      (item) =>
        item.level === viewing &&
        (subject < 0 || subject === item.subject) &&
        fits(item),
    )
    .sort(
      (a, b) =>
        rank.findIndex((t) => t.id === a.id) -
        rank.findIndex((t) => t.id === b.id),
    );
  const open = (id: string) => {
    const entry = catalogue.find((t) => t.id === id);
    if (!entry) return;
    if (entry.core >= 0) return s.open(entry.core);
    s.updatePractice((p) => ({ ...p, recent: id }));
    show(id);
    start(false);
    feedback(false);
    top();
  };
  return {
    query,
    search,
    filter: subject,
    setFilter,
    grade,
    fromProfile: prefs?.grade !== undefined,
    viewing,
    browse(n: number) {
      browse(n === grade ? undefined : n);
      setFilter(-1);
    },
    setGrade(n?: number) {
      s.updatePractice((p) => ({ ...p, grade: n }));
      browse(undefined);
      setFilter(-1);
    },
    courses,
    gradeSubjects,
    sections,
    narrowed,
    openCourse(n: number) {
      search("");
      toggle(false);
      browse(undefined);
      setFilter(n);
      show(undefined);
      top();
    },
    saved,
    toggle,
    t,
    question,
    index,
    row,
    review,
    complete,
    testing,
    matches,
    picks,
    open,
    back() {
      show(undefined);
      top();
    },
    reset() {
      search("");
      setFilter(-1);
      toggle(false);
      browse(undefined);
    },
    bookmark(id: string) {
      s.updatePractice((p) => ({
        ...p,
        bookmarks: p.bookmarks.includes(id)
          ? p.bookmarks.filter((x) => x !== id)
          : [...p.bookmarks, id],
      }));
    },
    begin() {
      if (!t) return;
      if (complete)
        s.updatePractice((p) => ({
          ...p,
          drafts: { ...p.drafts, [t.id]: [] },
        }));
      start(true);
      feedback(false);
      top();
    },
    answer(choice: number) {
      if (!t || review || !testing) return;
      s.updatePractice((p) => respond(p, t, choice));
      feedback(true);
    },
    advance() {
      feedback(false);
      top();
    },
    result: row.filter((answer, i) => answer === t?.questions[i]?.correct)
      .length,
    finished: { ...p.best, ...s.scores },
  };
}
