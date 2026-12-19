// Values, tasks and reports use one stable index order across both clients.
export const ids = ["fall", "solution", "leaf", "circuit"] as const;
export type LabId = (typeof ids)[number];
export type Setting = [number, number];
export type Axis = 0 | 1;
export type Control = { label: string; options: string[]; values: number[] };
export type Question = {
  prompt: string;
  choices: string[];
  correct: number;
  why: string;
};
export type Task = { title: string; before: Question; after: Question };
type Experiment = Task & {
  subject: string;
  color: string;
  tint: string;
  controls: [Control, Control];
  metric: string;
  unit: string;
  model: string;
  initial: Setting;
  hint: string;
};
const q = (
  prompt: string,
  choices: string[],
  correct: number,
  why: string,
) => ({ prompt, choices, correct, why });
export const labs: Record<LabId, Experiment> = {
  fall: {
    subject: "Fizik",
    title: "Serbest düşüş",
    color: "#116099",
    tint: "#e2f2ff",
    controls: [
      {
        label: "Yükseklik",
        options: ["5 m", "10 m", "20 m"],
        values: [5, 10, 20],
      },
      { label: "Gök cismi", options: ["Dünya", "Ay"], values: [9.81, 1.62] },
    ],
    initial: [0, 0],
    metric: "Düşme süresi",
    unit: "s",
    model:
      "Cisim durgun başlar. Hava direnci yoktur. Süre = √(2 × yükseklik / yerçekimi ivmesi). Dünya için 9,81 ve Ay için 1,62 m/s² kullanılır.",
    hint: "Aynı gök cisminde iki farklı yükseklik seç. Süreleri karşılaştır.",
    before: q(
      "Aynı yerde topu daha yüksekten bırakırsan yere ulaşma süresi nasıl değişir?",
      ["Kısalır", "Uzar", "Değişmez"],
      1,
      "Topun alacağı yol uzar. İvme aynı kaldığında daha uzun süre düşer.",
    ),
    after: q(
      "Dünya’da yükseklik 5 metreden 20 metreye çıkarsa düşme süresi yaklaşık kaç katına çıkar?",
      ["2 katına", "4 katına", "Aynı kalır"],
      0,
      "Yükseklik dört katına çıktığında süre √4 yani iki katına çıkar.",
    ),
  },
  solution: {
    subject: "Kimya",
    title: "Renkli çözelti",
    color: "#7245a0",
    tint: "#f1e8ff",
    controls: [
      {
        label: "Son hacim",
        options: ["250 mL", "500 mL", "1 L"],
        values: [0.25, 0.5, 1],
      },
      {
        label: "Boya miktarı",
        options: ["1 g", "2 g", "4 g"],
        values: [1, 2, 4],
      },
    ],
    initial: [0, 1],
    metric: "Derişim",
    unit: "g/L",
    model:
      "Boya tamamen çözünür. Derişim = boya kütlesi / çözeltinin litre cinsinden son hacmi. Renk yoğunluğu temsildir.",
    hint: "Boya miktarını sabit tut. Son hacmi değiştirirken her litreye düşen boya miktarını düşün.",
    before: q(
      "Boya miktarı aynı kalırken çözeltiye su eklenirse derişim nasıl değişir?",
      ["Artar", "Değişmez", "Azalır"],
      2,
      "Aynı miktarda boya daha büyük bir hacme yayılır. Bir litreye düşen boya azalır.",
    ),
    after: q(
      "2 g boya içeren çözeltinin son hacmi 500 mL ise derişim kaçtır?",
      ["1 g/L", "4 g/L", "2 g/L"],
      1,
      "500 mL yarım litredir. 2 g ÷ 0,5 L = 4 g/L.",
    ),
  },
  leaf: {
    subject: "Biyoloji",
    title: "Yaprak ve ışık",
    color: "#07644e",
    tint: "#dff5e6",
    controls: [
      {
        label: "Işık düzeyi",
        options: ["%0", "%25", "%50", "%100"],
        values: [0, 25, 50, 100],
      },
      {
        label: "Eş yaprak sayısı",
        options: ["1", "2", "3"],
        values: [1, 2, 3],
      },
    ],
    initial: [1, 1],
    metric: "Fotosentez göstergesi",
    unit: "birim",
    model:
      "Basitleştirilmiş modelde eş yapraklar aynı ışığı alır. Gösterge = yaprak sayısı × ışık / (25 + ışık) × 10. Bu değer gerçek bir bitki ölçümü değildir.",
    hint: "Yaprak sayısını değiştirme. Önce düşük, sonra güçlü ışığı dene. Artışın her adımda aynı olup olmadığına bak.",
    before: q(
      "Bu modelde aynı yapraklara daha fazla ışık verilince fotosentez göstergesi nasıl değişir?",
      ["Artar", "Azalır", "Değişmez"],
      0,
      "Daha fazla ışıkla gösterge artar, ancak artış giderek yavaşlar.",
    ),
    after: q(
      "Işığı %50’den %100’e çıkardığında gösterge neden iki katına çıkmaz?",
      [
        "Yaprak sayısı azalır",
        "Bitki ışık almayı bırakır",
        "Modelde ışığın etkisi doygunluğa yaklaşır",
      ],
      2,
      "Işık iki katına çıksa da her yeni artışın katkısı küçülür. Model bu durumu doygunlukla temsil eder.",
    ),
  },
  circuit: {
    subject: "Elektrik",
    title: "Basit devre",
    color: "#915309",
    tint: "#fff0c9",
    controls: [
      {
        label: "Direnç",
        options: ["10 Ω", "20 Ω", "40 Ω"],
        values: [10, 20, 40],
      },
      { label: "Gerilim", options: ["3 V", "6 V", "9 V"], values: [3, 6, 9] },
    ],
    initial: [0, 1],
    metric: "Akım",
    unit: "A",
    model:
      "İdeal doğru akım devresinde anahtar kapalıysa akım = gerilim / direnç. Anahtar açıkken akım sıfırdır. Işık simgesi akımı temsil eder.",
    hint: "Devreyi kapat ve gerilimi sabit tut. İki farklı direnç değeriyle akımı ölç.",
    before: q(
      "Kapalı devrede gerilim sabitken direnç artarsa akım nasıl değişir?",
      ["Değişmez", "Azalır", "Artar"],
      1,
      "Direnç paydadadır. Aynı gerilimde direnç büyüdükçe akım azalır.",
    ),
    after: q(
      "6 V gerilim ve 20 Ω dirençle kapalı devrede akım kaç amperdir?",
      ["0,3 A", "3 A", "120 A"],
      0,
      "Akımı bulmak için gerilimi dirence böl. 6 ÷ 20 = 0,3 A.",
    ),
  },
};
export type Pack = Record<LabId, Task>;
export function validPack(value: unknown): value is Pack {
  if (!value || typeof value !== "object") return false;
  const text = (v: unknown) =>
    typeof v === "string" && v.trim().length > 0 && v.length <= 350;
  return ids.every((id) => {
    const t = (value as Pack)[id];
    return (
      t &&
      text(t.title) &&
      [t.before, t.after].every(
        (item) =>
          item &&
          text(item.prompt) &&
          text(item.why) &&
          Array.isArray(item.choices) &&
          item.choices.length === 3 &&
          item.choices.every(text) &&
          [0, 1, 2].includes(item.correct),
      )
    );
  });
}
export function values(id: LabId, at: Setting) {
  const [a, b] = labs[id].controls;
  return [a.values[at[0]], b.values[at[1]]];
}
export function measure(id: LabId, at: Setting, closed = true) {
  const [x, y] = values(id, at);
  switch (id) {
    case "fall":
      return Math.sqrt((2 * x) / y);
    case "solution":
      return y / x;
    case "leaf":
      return ((y * x) / (25 + x)) * 10;
    case "circuit":
      return closed ? y / x : 0;
  }
}
export const decimal = (value: number) =>
  String(Number(value.toFixed(3))).replace(".", ",");
export const resultText = (id: LabId, at: Setting, closed = true) =>
  decimal(measure(id, at, closed)) + " " + labs[id].unit;
export const settingText = (id: LabId, at: Setting) =>
  labs[id].controls
    .map((c, i) => c.label + " · " + c.options[at[i]])
    .join("  /  ");
export type Issue = "open" | "same" | "fixed" | "both" | "dark";
export const warnings: Record<Issue, string> = {
  open: "Anahtar açık olduğu için akım 0 A. Direnç ve gerilimi karşılaştırabilmek için devreyi kapat.",
  same: "Aynı ayarlarla ikinci ölçüm fark göstermez. İncelediğin değişkeni değiştir.",
  fixed:
    "Sabit tutman gereken ayarı değiştirdin. İlk ayarlara dön ve deneyde istenen değişkeni değiştir.",
  both: "İki ayar birden değişti. Sonucu hangisinin etkilediğini anlayamayız. Sabit ayarı ilk değerine getir.",
  dark: "Bu modelde ışık yokken tüm yaprak sayıları için gösterge sıfır. Yaprak sayısını incelemek için ışığı aç.",
};
export type Run = {
  id: LabId;
  axis: Axis;
  setting: Setting;
  closed: boolean;
  prediction?: number;
  first?: Setting;
  second?: Setting;
  issues: Issue[];
};
export type Report = Run & {
  prediction: number;
  first: Setting;
  second: Setting;
  answer: number;
  time: number;
  pre: boolean;
  post: boolean;
  title: string;
};
export function start(id: LabId, axis: Axis = 0): Run {
  return { id, axis, setting: [...labs[id].initial], closed: true, issues: [] };
}
export function problem(r: Run): Issue | null {
  if (r.id === "circuit" && !r.closed) return "open";
  if (r.id === "leaf" && r.axis === 1 && r.setting[0] === 0) return "dark";
  if (!r.first) return null;
  const changed = r.setting[r.axis] !== r.first[r.axis],
    fixed = r.setting[1 - r.axis] === r.first[1 - r.axis];
  return fixed ? (changed ? null : "same") : changed ? "both" : "fixed";
}
export function instruction(r: Run) {
  const [target, fixed] = [
    labs[r.id].controls[r.axis],
    labs[r.id].controls[1 - r.axis],
  ];
  if (r.second) return "İki ölçümü karşılaştır ve son soruyu yanıtla.";
  if (r.first)
    return (
      target.label +
      " değerini değiştir. " +
      fixed.label +
      " aynı kalsın (" +
      fixed.options[r.first[1 - r.axis]] +
      ")."
    );
  return (
    target.label +
    " değiştiğinde sonucu gözlemle. İlk ölçüm için başlangıç ayarlarını seç."
  );
}
export function comparison(
  id: LabId,
  axis: Axis,
  first: Setting,
  second: Setting,
) {
  const c = labs[id].controls[axis],
    a = measure(id, first),
    b = measure(id, second);
  return (
    c.label +
    " · " +
    c.options[first[axis]] +
    " → " +
    c.options[second[axis]] +
    ". " +
    labs[id].metric +
    " " +
    resultText(id, first) +
    " iken " +
    resultText(id, second) +
    " oldu. " +
    (a === b
      ? "Sonuç değişmedi."
      : decimal(Math.abs(a - b)) +
        " " +
        labs[id].unit +
        (b > a ? " arttı." : " azaldı."))
  );
}
export function finish(r: Run, t: Task, answer: number, time: number): Report {
  if (
    r.prediction === undefined ||
    !r.first ||
    !r.second ||
    ![0, 1, 2].includes(answer)
  )
    throw Error("incomplete");
  return {
    ...r,
    first: r.first,
    second: r.second,
    prediction: r.prediction,
    answer,
    time,
    pre: r.prediction === t.before.correct,
    post: answer === t.after.correct,
    title: t.title,
  };
}
export function validSetting(id: LabId, at: unknown): at is Setting {
  return (
    Array.isArray(at) &&
    at.length === 2 &&
    at.every(
      (v, i) =>
        Number.isInteger(v) && v >= 0 && v < labs[id].controls[i].values.length,
    )
  );
}
export function validRun(r: Run) {
  return (
    r &&
    ids.includes(r.id) &&
    [0, 1].includes(r.axis) &&
    typeof r.closed === "boolean" &&
    validSetting(r.id, r.setting) &&
    (r.prediction === undefined || [0, 1, 2].includes(r.prediction)) &&
    (r.first === undefined ||
      (r.prediction !== undefined && validSetting(r.id, r.first))) &&
    (r.second === undefined ||
      (r.first &&
        validSetting(r.id, r.second) &&
        r.setting.every((v, i) => v === r.second?.[i]) &&
        !problem({ ...r, setting: r.second }))) &&
    Array.isArray(r.issues) &&
    r.issues.every((e) => Object.hasOwn(warnings, e))
  );
}
export function guidance(r: Run) {
  if (r.prediction === undefined)
    return "Önce bir tahmin yap. Ölçümlerden sonra tahminini yeniden değerlendireceksin.";
  if (r.second && r.first)
    return comparison(r.id, r.axis, r.first, r.second) + " " + labs[r.id].model;
  const issue = problem(r);
  if (issue && issue !== "same") return warnings[issue];
  if (r.axis === 0) return labs[r.id].hint;
  const [fixed, target] = labs[r.id].controls;
  return (
    fixed.label +
    " sabit kalsın. " +
    target.label +
    " için iki farklı seçenek dene ve sonuçları defterine kaydet."
  );
}

export const stages = {
  before: "Tahmin",
  measure: "Ölçüm",
  after: "Son soru",
  result: "Sonuç",
};
export function describeLab(r: Run) {
  const [x, y] = values(r.id, r.setting);
  const picture = {
    fall: "Kulede bir top ve yanında kronometre.",
    solution:
      "Dereceli kapta " +
      decimal(x * 1000) +
      " mL çözelti ve " +
      y +
      " g boya.",
    leaf: y + " yapraklı bitki ve yüzde " + x + " ışık.",
    circuit:
      "Pil ve direnç seri bağlı. Anahtar " +
      (r.closed ? "kapalı, akım geçiyor." : "açık, akım yok."),
  };
  return picture[r.id] + " " + settingText(r.id, r.setting);
}
export const sharingNotice =
  "Öğretmenin adını, iki ölçümünü ve hangi soruları doğru yanıtladığını görecek. Bu sınıfta aynı görev için daha önce paylaştığın sonuç güncellenir.";
export function feedback(r: Report, t: Task) {
  return [
    t.before.prompt +
      "\nTahminin · " +
      t.before.choices[r.prediction] +
      "\n" +
      (r.pre
        ? "Tahminin doğru. "
        : "Doğru yanıt " + t.before.choices[t.before.correct] + ". ") +
      t.before.why,
    t.after.prompt +
      "\nSon yanıtın · " +
      t.after.choices[r.answer] +
      "\n" +
      (r.post
        ? "Son yanıtın doğru. "
        : "Doğru yanıt " + t.after.choices[t.after.correct] + ". ") +
      t.after.why,
    ...r.issues.map((k) => warnings[k]),
  ];
}
