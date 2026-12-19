import type { AccessEvent } from "./access";
import { lessons, type Question } from "./lessons";
import type { Scores } from "./index";
import { item, type Trial } from "./evaluation";
import type { Turn } from "./assistant";

export const skills = [
  "parts",
  "factor",
  "division",
  "equal",
  "simplify",
  "compare",
] as const;
export type Skill = (typeof skills)[number];
export const curriculum: Record<
  Skill,
  { name: string; needs: Skill[]; lesson: number; tip: string }
> = {
  parts: {
    name: "Pay ve payda",
    needs: [],
    lesson: 0,
    tip: "12 şutun 3’ü golse oran 3/12 olur. Seçilen miktarı üste, toplamı alta yaz.",
  },
  factor: {
    name: "Ortak bölen",
    needs: [],
    lesson: 1,
    tip: "3 ve 12’nin ortak bölenini bulmak için iki sayıyı da 3’e böl. 3 ÷ 3 = 1 ve 12 ÷ 3 = 4.",
  },
  division: {
    name: "Kalansız bölme",
    needs: [],
    lesson: 1,
    tip: "12 nesneyi 3 eşit gruba ayırırsan her gruba 4 nesne düşer. Çarparak kontrol et. 4 × 3 = 12.",
  },
  equal: {
    name: "Denk kesirler",
    needs: ["parts"],
    lesson: 1,
    tip: "Bir yarımı iki eşit parçaya böl. İki çeyreğin olur. 1/2 = 2/4 çünkü pay ve paydayı aynı sayıyla çarptın.",
  },
  simplify: {
    name: "Sadeleştirme",
    needs: ["factor", "division", "parts"],
    lesson: 1,
    tip: "3/12 için ortak bölen 3’tür. Hem 3’ü hem 12’yi 3’e böl. 3/12 = 1/4. Artık 1’den büyük bir ortak bölen yok.",
  },
  compare: {
    name: "Kesirleri karşılaştırma",
    needs: ["equal"],
    lesson: 2,
    tip: "2/3 ve 5/6 için paydaları eşitle. 2/3 = 4/6 olduğundan 5/6 daha büyüktür.",
  },
};
export const labels = {
  unknown: "Kanıt yok",
  checking: "Kontrol sürüyor",
  support: "Destek önerisi",
  shown: "Gösterdin",
};
export type Status = keyof typeof labels;
export type Assessment = Record<Skill, Status>;
export type Check = {
  skill: Skill;
  sequence: number;
  choice: number;
  time: number;
};
export type Evidence = {
  time: number;
  right: boolean;
  source: string;
  hint: string;
};
export type Progress = {
  scores: Scores;
  answers: Record<string, number[]>;
  answerTimes: Record<string, number[]>;
  checks: Check[];
};
const byQuestion: Skill[][] = [
  ["parts", "parts", "parts"],
  ["equal", "equal", "simplify"],
  ["compare", "compare", "compare"],
];
const misconceptions = [
  [
    [
      "Pay ile payda yer değiştirmiş olabilir.",
      "",
      "Payda için iki sayının farkını almış olabilirsin.",
    ],
    [
      "",
      "Yenen dilim yerine kalanları saymış olabilirsin.",
      "Pay ile paydayı ters yazmış olabilirsin.",
    ],
    [
      "Toplam şut sayısını üste yazmış olabilirsin.",
      "Goller yerine kaçan şutları saymış olabilirsin.",
      "",
    ],
  ],
  [
    [
      "Yalnızca paydayı değiştirmiş olabilirsin.",
      "",
      "Pay ve paydaya aynı sayıyı eklemiş olabilirsin.",
    ],
    [
      "",
      "Payı da aynı katsayıyla çarpmayı unutmuş olabilirsin.",
      "Çarpmak yerine iki sayıya da 6 eklemiş olabilirsin.",
    ],
    [
      "2/4 denk bir kesir. Bir kez daha sadeleştirebilirsin.",
      "Sadece payı bölmüş olabilirsin.",
      "",
    ],
  ],
  [
    [
      "Payı küçük olan kesri seçmiş olabilirsin.",
      "Payı küçük olan kesri seçmiş olabilirsin.",
      "",
    ],
    [
      "",
      "Payda büyüdükçe parçanın da büyüdüğünü düşünmüş olabilirsin.",
      "Aynı payı taşıyan kesirlerin eşit olduğunu düşünmüş olabilirsin.",
    ],
    [
      "Ortak paydaya geçerken payı kontrol et.",
      "",
      "Denk kesir oluştururken iki sayıyı aynı katsayıyla çarptığını kontrol et.",
    ],
  ],
];

export function probe(skill: Skill, sequence: number): Question {
  const n = 2 + (sequence % 5),
    d = n + 3,
    a = n * (n + 1);
  const items: Record<Skill, Question> = {
    parts: [
      `${d} eşit parçanın ${n} tanesi boyalı. Boyalı kısmı hangi kesir gösterir?`,
      [`${n}/${d}`, `${d}/${n}`, `${n}/${d + 1}`],
      0,
      `Pay ${n}, payda ${d}. Kesir ${n}/${d} olur.`,
    ],
    factor: [
      `${n} ve ${a} sayılarının 1’den büyük ortak böleni hangisi?`,
      [String(n), String(n + 1), String(a)],
      0,
      `${n} ÷ ${n} = 1 ve ${a} ÷ ${n} = ${n + 1}. İki bölüm de kalansız.`,
    ],
    division: [
      `${a} ÷ ${n} kaç eder?`,
      [String(n + 1), String(n), String(n + 2)],
      0,
      `${n} × ${n + 1} = ${a}. Bölüm ${n + 1} olur.`,
    ],
    equal: [
      `1/${d} kesrine hangisi denktir?`,
      [`2/${2 * d}`, `1/${2 * d}`, `2/${d + 1}`],
      0,
      `Payı ve paydayı 2 ile çarp. 1/${d} = 2/${2 * d}.`,
    ],
    simplify: [
      `${2 * n}/${2 * a} kesrinin en sade biçimi hangisi?`,
      [`1/${n + 1}`, `${n}/${a}`, `1/${2 * a}`],
      0,
      `Payı ve paydayı ${2 * n} ile böl. ${2 * n}/${2 * a} = 1/${n + 1}.`,
    ],
    compare: [
      `${n}/${d} ile ${2 * n + 1}/${2 * d} kesirlerinden hangisi daha büyük?`,
      [`${2 * n + 1}/${2 * d}`, `${n}/${d}`, "Eşitler"],
      0,
      `${n}/${d} = ${2 * n}/${2 * d}. Paydalar aynı olunca ${2 * n + 1} > ${2 * n} olduğu için ikinci kesir daha büyük.`,
    ],
  };
  const q = items[skill];
  q[2] = (sequence + skills.indexOf(skill) + 1) % 3;
  q[1].splice(q[2], 0, q[1].shift()!);
  return q;
}
export function validChecks(data: unknown): Check[] {
  if (!Array.isArray(data)) return [];
  return data
    .filter(
      (c) =>
        c &&
        skills.includes(c.skill) &&
        Number.isSafeInteger(c.sequence) &&
        c.sequence >= 0 &&
        Number.isInteger(c.choice) &&
        c.choice >= 0 &&
        c.choice < 3 &&
        Number.isFinite(c.time),
    )
    .slice(-60);
}

export function collect(
  progress: Progress,
  turns: Turn[],
  trials: Trial[] = [],
  access: AccessEvent[] = [],
  paper: (Evidence & { skill: Skill })[] = [],
) {
  const evidence = Object.fromEntries(
    skills.map((id) => [id, []]),
  ) as unknown as Record<Skill, Evidence[]>;
  for (const [index, l] of lessons.entries()) {
    const row = progress.answers[l.id] ?? [];
    row.forEach((choice, i) => {
      const q = l.questions[i];
      evidence[byQuestion[index][i]].push({
        time: progress.answerTimes[l.id]?.[i] ?? 0,
        right: q[2] === choice,
        source: `Ders testi · ${l.title} · ${i + 1}. soru`,
        hint: misconceptions[index][i][choice],
      });
    });
  }
  for (const t of turns) {
    if (!t.question || t.answer === undefined) continue;
    evidence[t.topic].push({
      right: t.answer === t.question[2],
      time: t.answeredAt ?? t.time,
      source: "Asistan alıştırması",
      hint: t.question[3],
    });
  }
  for (const t of trials) {
    // Only post-instruction and delayed answers count toward the skill map.
    t.answers.forEach((a, i) => {
      if (i < 2) return;
      const q = item(t, i);
      evidence[t.topic].push({
        time: a.time,
        right: a.choice === q[2],
        source:
          i === 2 + 2 * t.presentations.length
            ? "Hatırlama sorusu"
            : "Anlatım sonrası",
        hint: q[3],
      });
    });
  }
  for (const row of paper) evidence[row.skill].push(row);
  for (const event of access) {
    if (event.kind !== "ok" && event.kind !== "retry") continue;
    evidence[event.topic].push({
      time: event.time,
      right: event.kind === "ok",
      source:
        event.channel === "voice"
          ? "Telefon"
          : event.channel === "sms"
            ? "SMS"
            : "Erişim asistanı",
      hint: event.text,
    });
  }
  for (const c of progress.checks) {
    const q = probe(c.skill, c.sequence);
    const wrong = q[1].filter((_, i) => i !== q[2]).indexOf(q[1][c.choice]);
    const hint = {
      parts:
        wrong === 0
          ? "Pay ve paydanın yerini kontrol et."
          : "Toplam eşit parça sayısını yeniden say.",
      factor:
        "Bir sayıyı bölen her sayı diğerini de bölmeyebilir. İki bölmeyi ayrı ayrı dene.",
      division:
        "Seçtiğin bölümü bölenle çarpıp başlangıç sayısına ulaşıp ulaşmadığına bak.",
      equal:
        wrong === 0
          ? "Sadece paydayı büyütmüş olabilirsin."
          : "Pay ve paydaya aynı sayıyı eklemek kesrin değerini değiştirebilir.",
      simplify:
        wrong === 0
          ? "Denk bir kesir buldun. Sadeleştirmeyi erken bitirmiş olabilirsin."
          : "Paydayı da aynı sayıya bölmeyi unutmuş olabilirsin.",
      compare: "Paydaları eşitlemeden karşılaştırmış olabilirsin.",
    }[c.skill];
    evidence[c.skill].push({
      time: c.time,
      right: c.choice === q[2],
      source: "Harita sorusu",
      hint,
    });
  }
  for (const id of skills) evidence[id].sort((a, b) => a.time - b.time);
  return evidence;
}

export function analyze(
  progress: Progress,
  turns: Turn[] = [],
  trials: Trial[] = [],
  access: AccessEvent[] = [],
  paper: (Evidence & { skill: Skill })[] = [],
) {
  const evidence = collect(progress, turns, trials, access, paper);
  const status = {} as Assessment;
  for (const id of skills) {
    const recent = evidence[id].slice(-2);
    status[id] = !recent.length
      ? "unknown"
      : !recent.at(-1)!.right
        ? "support"
        : recent.length === 2 && recent[0].right
          ? "shown"
          : "checking";
  }
  const unresolved = skills.filter((id) => status[id] !== "shown");
  const gaps = unresolved.filter((id) => status[id] === "support");
  const route: Skill[] = [];
  const add = (id: Skill) => {
    if (status[id] === "shown" || route.includes(id)) return;
    for (const need of curriculum[id].needs) add(need);
    route.push(id);
  };
  for (const id of gaps) add(id);
  for (const id of unresolved) if (status[id] === "checking") add(id);
  // A synced total can suggest where to check, never which question was missed.
  for (const l of lessons)
    if ((progress.scores[l.id] ?? 3) < 2) add(l.id as Skill);
  for (const id of ["parts", "equal", "simplify", "compare"] as const) add(id);
  for (const id of unresolved) add(id);
  const next = route[0];
  const target = gaps.find((id) => route.indexOf(id) > 0);
  const reason = !next
    ? "Altı beceride de son iki cevabın doğru. İstersen yeniden kontrol edebilirsin."
    : target && dependsOn(target, next)
      ? `${curriculum[target].name} için önce ${curriculum[next].name.toLocaleLowerCase("tr")} becerisini kontrol edelim.`
      : status[next] === "checking"
        ? "Bir doğru cevabın var. Farklı bir soruyla tekrar deneyelim."
        : status[next] === "support"
          ? "Son cevabında zorlandığın adımı örnekle tekrar edelim."
          : "Kısa bir soruyla başlayalım. Henüz cevaplamadığın konular eksik sayılmaz.";
  return {
    evidence,
    status,
    route,
    next,
    reason,
    shown: skills.length - unresolved.length,
  };
}
function dependsOn(id: Skill, need: Skill): boolean {
  return curriculum[id].needs.some((n) => n === need || dependsOn(n, need));
}
