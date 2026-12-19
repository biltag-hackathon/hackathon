import { methods, outcome, type Trial } from "./evaluation";
import {
  curriculum,
  skills,
  labels,
  type Skill,
  type Status,
} from "./knowledge";
import { type Pupil, results, outcome as paperOutcome } from "./booklets";
import { lessons } from "./lessons";
import { topics, teach, type Topic } from "./assistant";
import { steps } from "./learning";
import type { Scores } from "./index";
import { misconceptionLabels } from "./access";

export const shareLabels = {
  scores: "Eşitlenen en iyi test puanlarım",
  access: "Cihazlarım ve internet erişimim",
  reading: "Büyük yazı, satır aralığı ve sade görünüm tercihlerim",
  methods: "Bu cihazdaki tamamlanmış yöntem kontrollerinin toplamları",
  sms: "SMS ile çözdüğüm soruların özeti ve sık yanılgılarım",
};
export type Field = keyof typeof shareLabels;
export const fields = Object.keys(shareLabels) as Field[];
export type Pair = [number, number, number];
export type Pairs = [Pair, Pair];
type Access = { network: string; devices: string[] };
export type SmsShare = {
  answered: number;
  firstTry: number;
  mistakes: Record<string, number>;
};
export type Report = Pupil & {
  at: string | null;
  summary: {
    scores?: Scores;
    prior?: { scores: Scores; at: string };
    access?: Access;
    reading?: string[];
    methods?: Pairs;
    sms?: SmsShare;
  } | null;
};
export type Room = {
  id: string;
  name: string;
  courses: number;
  pupils: Report[];
};
export type Meter = {
  label: string;
  count: number;
  total: number;
  note?: string;
};
export const tabs = [
  "Genel bakış",
  "Eşitsizlik Radarı",
  "Öğrenciler",
  "Not ve ödev",
];
export const filters = [
  "Tümü",
  "Tekrar önerisi",
  "Erişim desteği",
  "Basılı çalışma",
];
export const percent = (n: number, d: number) =>
  d > 0 ? Math.round((n * 100) / d) : null;
export const rate = (n: number, d: number) =>
  d > 0 ? "%" + percent(n, d) : "Veri yok";
export function stamp(value: string | number) {
  const d = new Date(value);
  return (
    d.toLocaleDateString("tr-TR") +
    " · " +
    [d.getHours(), d.getMinutes()]
      .map((n) => String(n).padStart(2, "0"))
      .join(".")
  );
}
function zero(): Pairs {
  return [
    [0, 0, 0],
    [0, 0, 0],
  ];
}
export function methodPairs(trials: Trial[]) {
  const totals = zero();
  for (const t of trials) {
    for (const r of outcome(t, Date.now()).results) {
      if (r.after === undefined) continue;
      const row = totals[r.method === "explain" ? 0 : 1];
      row[0]++;
      row[1] += r.before;
      row[2] += r.after;
    }
  }
  return totals;
}
function methodLines(pairs: Pairs) {
  return pairs.map(([n, before, after], i) => ({
    label: i ? methods.alternate : methods.explain,
    count: after,
    total: 2 * n,
    n,
    before,
    note: n
      ? n +
        " kontrol · Önce " +
        rate(before, n * 2) +
        " → sonra " +
        rate(after, n * 2)
      : "Tamamlanmış kontrol yok",
  }));
}
function basic(a: Access) {
  return !a.devices.some((d) => ["phone", "computer", "tablet"].includes(d));
}
function constrained(a: Access) {
  return a.network !== "regular" || basic(a) || a.devices.includes("shared");
}
function status(p: Report, k: Skill): Status {
  const mapped = p.marks?.[k];
  if (mapped && mapped !== "unknown") return mapped;
  // A shared map takes precedence. Blank responses never count as errors.
  for (const b of [...p.books].reverse()) {
    if (!b.answers || !b.topics.includes(k)) continue;
    const rows = results(b).filter((q) => q.skill === k);
    if (rows.length)
      return rows.some((q) => !q.right)
        ? "support"
        : rows.length === 2
          ? "shown"
          : "checking";
  }
  return "unknown";
}
export function gaps(p: Report) {
  return skills.filter((k) => status(p, k) === "support");
}
export function matches(p: Report, query: string, filter: number) {
  if (
    !p.name
      .toLocaleLowerCase("tr")
      .includes(query.trim().toLocaleLowerCase("tr"))
  )
    return false;
  if (filter === 1) return gaps(p).length > 0;
  if (filter === 2) return !!p.summary?.access && constrained(p.summary.access);
  if (filter === 3) return p.paper || p.books.length > 0;
  return true;
}
export function details(p: Report) {
  const rows: string[] = [];
  const a = p.summary?.access;
  if (a)
    rows.push(
      "Erişim · " +
        [
          ...a.devices.map(
            (v) => steps[1].fields.find((f) => f.id === "devices")!.choices[v],
          ),
          steps[1].fields.find((f) => f.id === "network")!.choices[a.network],
        ].join(" · "),
    );
  if (p.summary?.reading)
    rows.push(
      "Okuma · " +
        (p.summary.reading
          .map((v) => steps[2].fields[0].choices[v])
          .join(", ") || "Ek tercih seçilmedi"),
    );
  if (p.summary?.scores)
    for (const l of lessons) {
      const n = p.summary.scores[l.id];
      if (n === undefined) continue;
      rows.push(l.title + " · En iyi sonuç " + n + "/3");
      const prior = p.summary.prior;
      if (prior?.scores[l.id] !== undefined)
        rows.push(
          "Önceki paylaşım (" +
            stamp(prior.at) +
            ") · " +
            prior.scores[l.id] +
            "/3 → " +
            n +
            "/3",
        );
    }
  for (const k of skills) {
    const s = status(p, k);
    if (s !== "unknown")
      rows.push(
        curriculum[k].name +
          " · " +
          (s === "shown" ? "Beceri gösterildi" : labels[s]),
      );
  }
  const sms = p.summary?.sms;
  if (sms?.answered) {
    rows.push(
      "SMS soruları · " +
        sms.answered +
        " soru, ilk denemede " +
        sms.firstTry +
        " doğru",
    );
    for (const [code, n] of Object.entries(sms.mistakes)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3))
      rows.push(
        "SMS yanılgısı · " +
          (misconceptionLabels[code] ?? code) +
          " · " +
          n +
          " kez",
      );
  }
  if (p.summary?.methods)
    for (const row of methodLines(p.summary.methods))
      if (row.n) rows.push(row.label + " · " + row.note);
  for (const b of [...p.books].reverse())
    rows.push(
      b.answers
        ? paperOutcome(b) + " · " + stamp(b.time!)
        : b.week + ". hafta · Kitapçık bekleniyor",
    );
  if (!rows.length) rows.push("Henüz değerlendirilebilir çalışma yok.");
  const recommendations: string[] = [];
  if (a && constrained(a))
    recommendations.push(
      basic(a)
        ? "Basılı kitapçık hazırla."
        : "Ders paketini okulda indirmesi için zaman ayır.",
    );
  if (p.summary?.reading?.length)
    recommendations.push(
      "Okuma tercihlerine uygun, kısa bölümlerden oluşan bir metin ver.",
    );
  const top =
    sms && Object.entries(sms.mistakes).sort((a, b) => b[1] - a[1])[0];
  if (top && top[0] !== "Y00")
    recommendations.push(
      "SMS yanıtlarında sık görülen yanılgı: " +
        (misconceptionLabels[top[0]] ?? top[0]).toLocaleLowerCase("tr") +
        ". Sınıfta bir örnekle ele alın.",
    );
  const need = gaps(p)[0];
  if (need)
    recommendations.push(
      curriculum[need].name + " için birlikte çalışın. " + curriculum[need].tip,
    );
  return { rows, recommendations };
}
export function summarize(room: Room) {
  const { pupils } = room;
  const online = pupils.filter((p) => !p.paper);
  const access = online.flatMap((p) =>
    p.summary?.access ? [p.summary.access] : [],
  );
  const reading = online.flatMap((p) =>
    p.summary?.reading ? [p.summary.reading] : [],
  );
  const risks = access.filter(constrained).length;
  const needs: Meter[] = [
    {
      label: "İnternet yok veya yalnızca okulda",
      count: access.filter((a) => ["none", "school"].includes(a.network))
        .length,
      total: access.length,
    },
    {
      label: "Kotalı internet",
      count: access.filter((a) => a.network === "limited").length,
      total: access.length,
    },
    {
      label: "Cihaz yok veya yalnızca tuşlu telefon",
      count: access.filter((a) =>
        a.devices.every((d) => ["none", "basic"].includes(d)),
      ).length,
      total: access.length,
    },
    {
      label: "Ortak cihaz",
      count: access.filter((a) => a.devices.includes("shared")).length,
      total: access.length,
    },
  ];
  const readingNeeds = Object.entries(steps[2].fields[0].choices).map(
    ([id, label]) => ({
      label,
      count: reading.filter((v) => v.includes(id)).length,
      total: reading.length,
    }),
  );
  const scores = lessons.map((l) => {
    const completed = online.filter(
      (p) => p.summary?.scores?.[l.id] !== undefined,
    );
    return {
      label: l.title,
      count: completed.reduce((sum, p) => sum + p.summary!.scores![l.id], 0),
      total: completed.length * 3,
      note: completed.length + " test",
    };
  });
  const comparisons = lessons.map((l) => {
    const groups = [true, false].map((flag) =>
      online.flatMap((p) => {
        const a = p.summary?.access,
          score = p.summary?.scores?.[l.id];
        return a && constrained(a) === flag && score !== undefined
          ? [score]
          : [];
      }),
    );
    const rates = groups.map((g) =>
      percent(
        g.reduce((total, n) => total + n, 0),
        3 * g.length,
      ),
    );
    const enough = groups.every((g) => g.length >= 3);
    return {
      label: l.title,
      info: groups[0].length + " ve " + groups[1].length + " öğrenci",
      text: enough
        ? "Kısıtlı %" +
          rates[0] +
          " · düzenli %" +
          rates[1] +
          " · " +
          Math.abs(rates[0]! - rates[1]!) +
          " puan fark"
        : "Karşılaştırma için veri yetersiz",
    };
  });
  const gapsBySkill = skills
    .map((k) => {
      const values = pupils.map((p) => status(p, k));
      return {
        id: k,
        label: curriculum[k].name,
        count: values.filter((v) => v === "support").length,
        total: values.filter((v) => v !== "unknown").length,
      };
    })
    .sort((a, b) => b.count - a.count);
  const pairs = zero();
  let contributors = 0;
  for (const p of online) {
    const entry = p.summary?.methods;
    if (!entry || !entry.some((r) => r[0])) continue;
    contributors++;
    entry.forEach((r, i) => r.forEach((n, j) => (pairs[i][j] += n)));
  }
  const paper = pupils.flatMap((p) => p.books.filter((b) => b.answers));
  const rows = paper.flatMap(results);
  const paperScore = {
    label: "Doğrulanan kitapçıklar",
    count: rows.filter((r) => r.right).length,
    total: rows.length,
    note:
      paper.length + " kitapçık · " + (6 * paper.length - rows.length) + " boş",
  };
  return {
    id: room.id,
    name: room.name,
    courses: room.courses,
    size: pupils.length,
    paper: pupils.length - online.length,
    access: access.length,
    reading: reading.length,
    risks,
    needs,
    readingNeeds,
    scores,
    comparisons,
    gaps: gapsBySkill,
    pairs: methodLines(pairs),
    contributors,
    paperScore,
    shared: online.filter((p) => p.summary).length,
  };
}
export type Summary = ReturnType<typeof summarize>;
export function recommendations(data: Summary) {
  const list: string[] = [];
  if (data.risks)
    list.push(
      data.risks +
        " öğrenci erişim kısıtı bildirdi. Dersten önce çevrimdışı paketi hazırla ve basılı seçenek sun.",
    );
  if (data.readingNeeds.some((n) => n.count))
    list.push(
      "Metni kısa bölümlere ayır. Geniş satır aralığı ve büyük yazı seçeneklerini göster.",
    );
  if (data.paper)
    list.push(
      data.paper +
        " kâğıt kaydı var. Kitapçık dağıtımını ve yanıt teslimini planla.",
    );
  const gap = data.gaps[0];
  if (gap.count)
    list.push(
      gap.count +
        " öğrenci için " +
        gap.label.toLocaleLowerCase("tr") +
        " tekrarı öneriliyor. " +
        curriculum[gap.id].tip,
    );
  const low = data.scores.filter((x) => x.total && x.count * 3 < x.total * 2);
  if (low.length)
    list.push(
      low[0].label +
        " testinde ortalama üçte ikinin altında. Yeni bir örnekten sonra kısa bir kontrol yap.",
    );
  if (!list.length)
    list.push(
      data.size
        ? "Kısa bir sınıf etkinliğiyle başlangıç düzeyini kontrol et."
        : "Sınıf kodunu paylaş veya cihazı olmayan öğrenci için kâğıt kaydı aç.",
    );
  return list;
}
export function suggestedTopic(data: Summary): Topic {
  const gap = data.gaps[0];
  if (gap.count) return topics[curriculum[gap.id].lesson];
  const candidates = data.scores.map((s, i) => ({
    id: topics[i],
    value: s.total ? s.count / s.total : 2,
  }));
  return candidates.sort((a, b) => a.value - b.value)[0].id;
}
export async function teachingExample(
  data: Summary,
  topic: Topic,
  api?: string,
) {
  const skill = data.gaps.find(
    (g) => g.count && topics[curriculum[g.id].lesson] === topic,
  );
  const action =
    data.pairs[0].n && data.pairs[0].count <= data.pairs[0].before
      ? "alternate"
      : "explain";
  const response = await teach({ topic, action, level: skill ? 0 : 1 }, api);
  const l = lessons[topics.indexOf(topic)];
  return {
    source: response.source,
    title: l.title,
    body: [
      skill && skill.id !== topic ? curriculum[skill.id].tip : "",
      response.text,
      "Şimdi sen dene. " +
        l.questions[0][0] +
        " Çözümünü kendi cümlelerinle açıkla.",
    ]
      .filter(Boolean)
      .join("\n\n"),
  };
}
