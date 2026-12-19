import { lessons, type Lesson } from "./lessons";
import { exampleFor, type Preferences } from "./learning";

export const controls = {
  large: ["Büyük yazı", "Large text"],
  spacing: ["Geniş satır aralığı", "Extra line spacing"],
  readable: ["Kolay okuma", "Easy reading"],
  contrast: ["Yüksek kontrast", "High contrast"],
  focus: ["Sade görünüm", "One step at a time"],
  lite: ["Hafif görünüm", "Hide decorative images"],
  targets: ["Büyük düğmeler", "Large buttons"],
  descriptions: ["Görsel betimleme", "Image descriptions"],
  captions: ["Altyazı", "Captions"],
  sign: ["İşaret dili ve görsel destek", "Sign language & visual cues"],
  slow: ["Yavaş anlatım", "Slower speech"],
  calm: ["Sakin mod (animasyon yok)", "Calm mode (no animation)"],
};
export type Flag = keyof typeof controls;
export const flags = Object.keys(controls) as Flag[];
export type Reader = Record<Flag, boolean> & { language: "tr" | "en" };
export const defaults: Reader = {
  large: false,
  spacing: false,
  readable: false,
  contrast: false,
  focus: false,
  lite: false,
  targets: false,
  descriptions: false,
  captions: true,
  sign: false,
  slow: false,
  calm: false,
  language: "tr",
};
export function restoreReader(value: unknown, large: boolean): Reader {
  const settings = { ...defaults, large };
  if (!value || typeof value !== "object") return settings;
  const raw = value as Record<string, unknown>;
  for (const key of flags)
    if (typeof raw[key] === "boolean") settings[key] = raw[key];
  if (raw.language === "en") settings.language = "en";
  return settings;
}
const english = [
  {
    title: "Numerator and denominator",
    intro:
      "Divide a whole into equal parts. The bottom number, the denominator, counts all the parts. The top number, the numerator, counts the parts you choose.",
    example:
      "Three of eight equal parts are shaded. The numerator is 3 and the denominator is 8. We call this three eighths.",
    questions: [
      [
        "What is the denominator of 5/9?",
        "The denominator is the bottom number. There are 9 equal parts.",
      ],
      [
        "You cut an apple into 4 equal slices and eat one. What fraction did you eat?",
        "You ate one of the four slices.",
      ],
      [
        "You score 3 goals in 12 shots. What fraction of the shots were goals?",
        "The numerator counts goals and the denominator counts shots. 3/12 is also 1/4.",
      ],
    ],
  },
  {
    title: "Equivalent fractions",
    intro:
      "Equivalent fractions have the same value. Multiply the numerator and denominator by the same positive whole number to keep the value unchanged.",
    example:
      "Three of six equal parts are shaded. Both sides are the same size, so half of the whole is shaded.",
    questions: [
      [
        "Which fraction is equivalent to 1/2?",
        "Multiply both numbers by 2 to get 2/4.",
      ],
      [
        "If the denominator of 2/3 becomes 9, what numerator keeps the value the same?",
        "Multiply 3 by 3 to get 9. Multiply 2 by 3 to get 6.",
      ],
      [
        "What is the simplest form of 4/8?",
        "Divide both numbers by 4 to get 1/2. You can still simplify 2/4.",
      ],
    ],
  },
  {
    title: "Comparing fractions",
    intro:
      "With equal denominators, all parts have the same size. The fraction with the larger numerator is greater. If denominators differ, try equivalent fractions first.",
    example:
      "Imagine two chocolate bars of the same size. Four of five equal pieces are more than two of five.",
    questions: [
      [
        "Which fraction is greater than 3/7?",
        "Each part is one seventh. Five parts are more than three.",
      ],
      [
        "Which is greater?",
        "One half is two quarters. Two quarters are more than one quarter.",
      ],
      [
        "How do 2/3 and 5/6 compare?",
        "Write 2/3 as 4/6. Four sixths are less than five sixths.",
      ],
    ],
  },
];
const simple = [
  [
    "Payda alttadır. Tüm eşit parçaları say. Pay üsttedir. Seçtiğin parçaları say.",
    "Count all equal parts. Write that number below the line. Count the selected parts. Write that number above the line.",
  ],
  [
    "Payı ve paydayı aynı sayıyla çarp. Örneğin ikisini de 2 ile çarp. Kesrin değeri aynı kalır.",
    "Double the top number. Double the bottom number. The value stays the same.",
  ],
  [
    "Önce paydaları eşitle. Sonra paylara bak. Payı büyük olan kesir daha büyüktür.",
    "Make the bottom numbers equal. Compare the top numbers. The larger top number means a larger fraction.",
  ],
];
export function studyLesson(
  index: number,
  r: Reader,
  prefs?: Preferences | null,
): Lesson {
  const l = lessons[index],
    en = r.language === "en",
    t = english[index];
  return {
    ...l,
    title: en ? t.title : l.title,
    intro: r.readable ? simple[index][+en] : en ? t.intro : l.intro,
    example: en ? t.example : exampleFor(index, prefs),
    questions: en
      ? l.questions.map(([, values, correct], i) => [
          t.questions[i][0],
          values.map((v) => (v === "Eşitler" ? "They are equal" : v)),
          correct,
          t.questions[i][1],
        ])
      : l.questions,
  };
}
export function description(l: Lesson, en: boolean) {
  return en
    ? "A strip has " +
        l.parts +
        " equal sections. The first " +
        l.filled +
        " are shaded and marked with dots. " +
        (l.parts - l.filled) +
        " are empty."
    : "Şerit " +
        l.parts +
        " eşit parçaya ayrılmış. Soldan ilk " +
        l.filled +
        " parça boyalı ve noktalı. Kalan " +
        (l.parts - l.filled) +
        " parça boş.";
}
export function spoken(s: string, en: boolean) {
  return s
    .replace(/(\d+)\/(\d+)/g, en ? "$1 over $2" : "$1 bölü $2")
    .replace(/>/g, en ? " is greater than " : " büyüktür ")
    .replace(/</g, en ? " is less than " : " küçüktür ")
    .replace(/=/g, en ? " equals " : " eşittir ")
    .replace(/×/g, en ? " times " : " çarpı ")
    .replace(/\s+/g, " ")
    .trim();
}
