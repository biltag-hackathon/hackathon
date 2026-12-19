import { lessons } from "./lessons";
import type { Scores } from "./index";

export type Plan = { grade: number; goal: string; minutes: number };
export type Preferences = Plan & {
  interests: string[];
  devices: string[];
  network: string;
  reading: string[];
};
export type Snapshot = {
  settings: Preferences | null;
  sharedClass: string | null;
  revision: number;
};
export type Room = { id: string; name: string; teacher: string };
export type Field = {
  id: keyof Preferences;
  label: string;
  choices: Record<string, string>;
  multi?: boolean;
};
export const defaults: Preferences = {
  grade: 5,
  goal: "learn",
  minutes: 15,
  interests: [],
  devices: [],
  network: "",
  reading: [],
};
export const planFields: Field[] = [
  {
    id: "grade",
    label: "Kaçıncı sınıftasın?",
    choices: Object.fromEntries(
      Array.from({ length: 12 }, (_, n) => [n + 1, String(n + 1)]),
    ),
  },
  {
    id: "goal",
    label: "Öğrenme hedefin",
    choices: {
      learn: "Yeni konu öğrenmek",
      review: "Eksikleri kapatmak",
      practice: "Bol soru çözmek",
      exam: "Sınava hazırlanmak",
    },
  },
  {
    id: "minutes",
    label: "Günde kaç dakika ayırabilirsin?",
    choices: Object.fromEntries(
      [5, 10, 15, 20, 30, 45, 60].map((n) => [n, n + " dk"]),
    ),
  },
];
export const steps = [
  { title: "Çalışma planım", fields: planFields },
  {
    title: "İlgi alanlarım ve imkânlarım",
    fields: [
      {
        id: "interests",
        label: "Nelerden hoşlanırsın?",
        multi: true,
        choices: {
          sports: "Spor",
          music: "Müzik",
          games: "Oyun",
          art: "Resim",
          space: "Uzay",
          nature: "Doğa",
          cooking: "Yemek",
          tech: "Teknoloji",
        },
      },
      {
        id: "devices",
        label: "Hangi cihazları kullanabiliyorsun?",
        multi: true,
        choices: {
          phone: "Akıllı telefon",
          tablet: "Tablet",
          computer: "Bilgisayar",
          basic: "Tuşlu telefon",
          shared: "Ortak cihaz",
          none: "Cihazım yok",
        },
      },
      {
        id: "network",
        label: "İnternet erişimin",
        choices: {
          regular: "Düzenli",
          limited: "Kotalı",
          school: "Yalnızca okulda",
          none: "İnternetim yok",
        },
      },
    ] as Field[],
  },
  {
    title: "Okuma ve paylaşım",
    fields: [
      {
        id: "reading",
        label: "Okumayı ne kolaylaştırır?",
        multi: true,
        choices: {
          large: "Büyük yazı",
          spacing: "Geniş satır aralığı",
          focus: "Sade görünüm",
        },
      },
    ] as Field[],
  },
];
export const allFields = steps.flatMap((step) => step.fields);
export function chosen(data: Preferences, field: Field, value: string) {
  const current = data[field.id];
  return Array.isArray(current)
    ? current.includes(value)
    : String(current) === value;
}
export function select(
  data: Preferences,
  field: Field,
  value: string,
): Preferences {
  const current = data[field.id];
  if (!Array.isArray(current))
    return {
      ...data,
      [field.id]: typeof current === "number" ? Number(value) : value,
    };
  const next = current.includes(value)
    ? current.filter((x) => x !== value)
    : value === "none"
      ? [value]
      : [...current.filter((x) => x !== "none"), value];
  return { ...data, [field.id]: next };
}
export function describe(data: Preferences, field: Field) {
  return (
    Object.entries(field.choices)
      .filter(([id]) => chosen(data, field, id))
      .map(([, label]) => label)
      .join(", ") || "Seçilmedi"
  );
}
export function studyPlan(data: Plan) {
  const blocks = Math.ceil(data.minutes / 15);
  const perBlock = Math.floor(data.minutes / blocks);
  return blocks === 1
    ? data.minutes + " dakikalık bir çalışma"
    : blocks +
        " × " +
        perBlock +
        " dakika" +
        (data.minutes % blocks
          ? " + " + (data.minutes % blocks) + " dakika tekrar"
          : "");
}
export function levelFor(scores: Scores) {
  const completed = lessons.filter((l) => scores[l.id] !== undefined);
  const correct = completed.reduce((sum, l) => sum + scores[l.id], 0);
  const total = completed.reduce((sum, l) => sum + l.questions.length, 0);
  const title = !total
    ? "Henüz ölçülmedi"
    : correct / total < 0.5
      ? "Temel tekrar"
      : correct / total < 0.8
        ? "Pekiştirme"
        : "İyi ilerliyorsun";
  const revisit = completed.find((l) => scores[l.id] < 2);
  const next =
    revisit ??
    lessons.find((l) => scores[l.id] === undefined) ??
    completed.find((l) => scores[l.id] < 3);
  return {
    title,
    correct,
    total,
    count: completed.length,
    next: next ? lessons.indexOf(next) : 0,
    suggestion: !total
      ? "İlk testi çözerek başla."
      : next
        ? (scores[next.id] === undefined
            ? "Sıradaki ders: "
            : "Tekrar önerisi: ") + next.title
        : "Üç testte de tam puana ulaştın.",
  };
}
export function guidance(data: Preferences) {
  const blocks = studyPlan(data);
  const format = data.devices.includes("none")
    ? "Basılı çalışma iste."
    : data.network === "school"
      ? "Dersleri okulda açarak cihazına kaydet."
      : data.network === "limited" || data.network === "none"
        ? "Önceden yüklediğin derslerle çalış."
        : data.devices.includes("shared")
          ? "Ortak cihazdan ayrılmadan önce çıkış yap."
          : "";
  const focus: Record<string, string> = {
    learn: "Yeni bir konu oku.",
    review: "Zorlandığın bir konuyu tekrar et.",
    practice: "Bir test çöz ve açıklamalarını incele.",
    exam: "Süre tutarak bir test çöz.",
  };
  return [blocks + ".", focus[data.goal], format].filter(Boolean).join(" ");
}
const examples: Record<string, [string, string, string]> = {
  sports: [
    "8 şutun 3’ü gol oldu. Şutların 3/8’i gol.",
    "6 maçın 3’ünü kazanmak, maçların yarısını kazanmaktır.",
    "5 atışta 4 isabet, 5 atışta 2 isabetten fazladır.",
  ],
  music: [
    "8 şarkının 3’ü hareketli. Bu, listenin 3/8’i.",
    "6 notanın 3’ü aynıysa notaların yarısı aynı demektir.",
    "5 parçanın 4’ünü çalmak, 2’sini çalmaktan fazladır.",
  ],
  games: [
    "8 bölümden 3’ünü geçtin. Oyunun 3/8’ini bitirdin.",
    "6 görevin 3’ünü bitirince görevlerin yarısı tamamlanır.",
    "5 yıldızın 4’ünü toplamak, 2’sini toplamaktan fazladır.",
  ],
  art: [
    "8 eşit kareden 3’ünü boya. Alanın 3/8’i boyalı.",
    "6 eşit şeridin 3’ü mavi. Alanın yarısı mavi.",
    "Aynı resmin 4/5’ini boyamak, 2/5’ini boyamaktan fazladır.",
  ],
  space: [
    "8 gezegenden 3’ünü seçtin. Seçtiğin pay 3/8.",
    "6 yıldızın 3’ünü işaretledin. Yıldızların yarısı işaretli.",
    "5 uydunun 4’ünü görmek, 2’sini görmekten fazladır.",
  ],
  nature: [
    "8 fideden 3’ü çiçek açtı. Fidelerin 3/8’i çiçekli.",
    "6 tohumun 3’ü filizlendi. Tohumların yarısı filizlendi.",
    "5 ağacın 4’ünü sulamak, 2’sini sulamaktan fazladır.",
  ],
  cooking: [
    "8 eşit dilimden 3’ü kaldı. Pastanın 3/8’i duruyor.",
    "6 eşit dilimden 3’ü pastanın yarısıdır.",
    "Aynı boy pizzaların 4/5’i, 2/5’inden büyüktür.",
  ],
  tech: [
    "8 dosyanın 3’ü indi. Dosyaların 3/8’i hazır.",
    "6 dosyadan 3’ünün yüklenmesi dosyaların yarısıdır.",
    "5 çubuklu göstergede 4 dolu çubuk, 2’den fazladır.",
  ],
};
export function exampleFor(index: number, data?: Preferences | null) {
  const interests = data?.interests ?? [];
  if (!interests.length) return lessons[index].example;
  return (
    examples[interests[index % interests.length]]?.[index] ??
    lessons[index].example
  );
}

export const fieldNames = [
  "Sınıf",
  "Hedef",
  "Günlük süre",
  "İlgi alanları",
  "Cihazlar",
  "İnternet",
  "Okuma",
];
export function planOwner(roomId: string | null, rooms: Room[]) {
  if (!roomId) return "Yalnızca ben";
  const room = rooms.find((r) => r.id === roomId);
  return room
    ? "Ben ve " + room.teacher + " · " + room.name
    : "Ben ve seçilen öğretmen";
}
export function versionSummary(snapshot: Snapshot, rooms: Room[]) {
  if (!snapshot.settings) return "Profil yok";
  return (
    allFields
      .map(
        (field, i) =>
          fieldNames[i] + " – " + describe(snapshot.settings!, field),
      )
      .join(" · ") +
    " · " +
    planOwner(snapshot.sharedClass, rooms)
  );
}
