import { useState } from "react";
import type { App } from "./index";
import { catalogue, topics, respond, suggestions } from "./library";
import type { Preferences } from "./learning";

export function useLibrary(
  s: App,
  prefs: Preferences | null | undefined,
  top: () => void,
) {
  const p = s.practice;
  const [query, search] = useState(""),
    [filter, setFilter] = useState(-1),
    [saved, toggle] = useState(false),
    [current, show] = useState<string | undefined>();
  const t = topics.find((item) => item.id === current);
  const [testing, start] = useState(false),
    [review, feedback] = useState(false);
  const row = t ? (p.drafts[t.id] ?? []) : [];
  const complete = !!t && row.length === t.questions.length;
  const index = review ? row.length - 1 : row.length;
  const question = t?.questions[index];
  const rank = suggestions(prefs);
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
  const matches = catalogue
    .filter(
      (item) =>
        (filter < 0 || filter === item.subject) &&
        (!saved || p.bookmarks.includes(item.id)) &&
        comparable(item.title).includes(comparable(query.trim())),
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
    filter,
    setFilter,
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
