import {
  curriculum,
  probe,
  skills,
  type Assessment,
  type Skill,
} from "./knowledge";

export type Book = {
  id: string;
  week: number;
  topics: Skill[];
  answers: number[] | null;
  time: number | null;
};
export type Pupil = {
  id: string;
  name: string;
  paper: boolean;
  marks: Assessment | null;
  books: Book[];
};
export type Draft = Pick<Book, "topics" | "week">;
export const codeOf = (book: Book) => book.id.slice(0, 8).toUpperCase();
export const summary = (b: Draft) =>
  b.topics.map((k) => curriculum[k].name).join(" · ");
export const notes: Record<Skill, string> = {
  parts:
    "Bütünü eşit parçalara ayır. Pay seçtiğin parçaları, payda tüm parçaları sayar.",
  factor:
    "İki sayıyı da kalansız bölen bir sayı, bu sayıların ortak bölenidir.",
  division: "Bir gruptaki miktarı bulmak için toplamı eşit grup sayısına böl.",
  equal:
    "Payı ve paydayı aynı pozitif tam sayıyla çarparsan kesrin değeri değişmez.",
  simplify:
    "Payı ve paydayı ortak bölenlerine böl. Ortak bölen yalnızca 1 kalınca dur.",
  compare:
    "Kesirleri aynı paydada yaz. Payı daha büyük olan kesir daha büyüktür.",
};
// Version 1 is deterministic. Reprints and scoring must keep this order.
export function exercises(book: Draft) {
  return Array.from({ length: 6 }, (_, i) => {
    const skill = book.topics[i % 3];
    const [prompt, options, correct, hint] = probe(
      skill,
      2 * (book.week - 1) + Math.floor(i / 3),
    );
    return { skill, prompt, options, correct, hint };
  });
}
export function results(book: Book) {
  if (!book.answers || !book.time) return [];
  return exercises(book).flatMap((q, i) => {
    const answer = book.answers![i];
    return answer === -1
      ? []
      : [
          {
            skill: q.skill,
            time: book.time!,
            right: answer === q.correct,
            source: "Kitapçık · " + book.week + ". hafta",
            hint: q.hint,
          },
        ];
  });
}
export function outcome(book: Book) {
  const rows = results(book);
  return (
    book.week +
    ". hafta · " +
    rows.filter((q) => q.right).length +
    " doğru · " +
    rows.filter((q) => !q.right).length +
    " yanlış · " +
    (6 - rows.length) +
    " boş"
  );
}
export function propose(p: Pupil): Draft {
  const last = p.books.at(-1);
  const marks = { ...p.marks };
  for (const b of p.books) {
    const rows = results(b);
    for (const k of b.topics) {
      const answered = rows.filter((q) => q.skill === k);
      marks[k] =
        answered.length === 2 && answered.every((q) => q.right)
          ? "shown"
          : answered.some((q) => !q.right)
            ? "support"
            : "checking";
    }
  }
  const week = (last?.week ?? 0) + 1;
  const topics: Skill[] = [];
  function add(k: Skill) {
    if (marks[k] === "shown" || topics.includes(k)) return;
    curriculum[k].needs.forEach(add);
    topics.push(k);
  }
  for (const state of ["support", "checking"])
    for (const k of skills) if (marks[k] === state) add(k);
  for (const k of ["parts", "equal", "compare", "simplify"] as Skill[]) add(k);
  skills.forEach(add);
  for (let i = 0; i < skills.length; i++) {
    const k = skills[(i + week - 1) % skills.length];
    if (!topics.includes(k)) topics.push(k);
  }
  return { week, topics: topics.slice(0, 3) };
}
