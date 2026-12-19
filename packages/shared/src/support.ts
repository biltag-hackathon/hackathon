import { defaults as readerDefaults, type Flag, type Reader } from "./reader";

export type SupportNeed =
  | "deaf"
  | "low_vision"
  | "dyslexia"
  | "adhd"
  | "motor"
  | "none";

export type SupportProfile = {
  id: SupportNeed;
  title: string;
  shortTitle: string;
  subtitle: string;
  adaptations: string[];
  flags: Flag[];
};

export const supportProfiles: SupportProfile[] = [
  {
    id: "deaf",
    title: "İşitme desteği (Sağır / Az işiten)",
    shortTitle: "İşitme desteği",
    subtitle:
      "Türk İşaret Dili (TİD) el işaretleri rehberi, canlı altyazı şeridi ve görsel bildirimler açılır.",
    adaptations: [
      "El işaretleri rehberi (TİD)",
      "Canlı senkronize altyazı akışı",
      "Ses yerine görsel bildirim sinyalleri",
    ],
    flags: ["sign", "captions"],
  },
  {
    id: "low_vision",
    title: "Görme desteği (Az gören)",
    shortTitle: "Görme desteği",
    subtitle:
      "Yüksek kontrast, büyük yazı, geniş satır aralığı, görsel betimleme ve sesli okuma önceliği açılır.",
    adaptations: [
      "Yüksek kontrast ve büyük yazı",
      "Şekil ve grafikler için görsel betimleme",
      "Sesli okuma (Alt+L) vurgusu",
    ],
    flags: ["large", "contrast", "descriptions", "spacing"],
  },
  {
    id: "dyslexia",
    title: "Okuma kolaylığı (Disleksi)",
    shortTitle: "Okuma kolaylığı",
    subtitle:
      "Göz yormayan sıcak krem zemin, sadeleştirilmiş kısa cümleler, geniş aralık ve yavaş anlatım açılır.",
    adaptations: [
      "Parlama azaltıcı krem okuma zemini",
      "Kısa, sadeleştirilmiş ders cümleleri",
      "Geniş harf/satır aralığı ve yavaş anlatım",
    ],
    flags: ["readable", "spacing", "large", "slow", "captions"],
  },
  {
    id: "adhd",
    title: "Odak desteği (DEHB)",
    shortTitle: "Odak desteği",
    subtitle:
      "Dikkat dağıtan süslemeler gizlenir; dersler adım adım tek odak kartında ilerler.",
    adaptations: [
      "Sade görünüm ve adım adım anlatım",
      "Dikkat dağıtan dekoratif görseller gizlenir",
      "Geniş satır aralığı ile rahat takip",
    ],
    flags: ["focus", "lite", "spacing"],
  },
  {
    id: "motor",
    title: "Dokunma ve klavye kolaylığı (Motor)",
    shortTitle: "Hareket kolaylığı",
    subtitle:
      "Tüm düğmeler 58 px+ geniş dokunma alanına büyür ve klavye kısayol rozetleri görünür olur.",
    adaptations: [
      "Genişletilmiş düğme ve seçenekler",
      "Görünür klavye kısayol ipuçları (Alt+1/2/3)",
      "Daha rahat okunan büyük yazı",
    ],
    flags: ["targets", "large"],
  },
  {
    id: "none",
    title: "Standart görünüm",
    shortTitle: "Standart",
    subtitle:
      "Özel bir erişilebilirlik moduna ihtiyacım yok; dengeli standart arayüzle devam edeyim.",
    adaptations: ["Standart renkler ve dengeli düzen"],
    flags: [],
  },
];

export const managedFlags: Flag[] = [
  "large",
  "spacing",
  "readable",
  "contrast",
  "focus",
  "lite",
  "targets",
  "descriptions",
  "captions",
  "sign",
  "slow",
];

export type PersonalContext = {
  needs: SupportNeed[];
  interests: string[];
  customHobby: string;
  grade?: number;
  goal: string;
  minutes: number;
  completed: boolean;
};

export const emptyContext: PersonalContext = {
  needs: [],
  interests: [],
  customHobby: "",
  grade: undefined,
  goal: "learn",
  minutes: 15,
  completed: false,
};

export function toggleSupportNeed(
  current: SupportNeed[],
  target: SupportNeed,
): SupportNeed[] {
  if (target === "none") return ["none"];
  const withoutNone = current.filter((x) => x !== "none");
  return withoutNone.includes(target)
    ? withoutNone.filter((x) => x !== target)
    : [...withoutNone, target];
}

export function applySupportNeeds(
  needs: SupportNeed[],
  current: Reader,
): Reader {
  const active = needs.filter((n) => n !== "none");
  const next: Reader = {
    ...readerDefaults,
    language: current.language,
  };
  for (const id of active) {
    const profile = supportProfiles.find((p) => p.id === id);
    if (!profile) continue;
    for (const flag of profile.flags) next[flag] = true;
  }
  return next;
}

export function activeNeedsList(needs: SupportNeed[]): SupportProfile[] {
  return needs
    .filter((id) => id !== "none")
    .map((id) => supportProfiles.find((p) => p.id === id))
    .filter((p): p is SupportProfile => !!p);
}

export function describeNeeds(needs: SupportNeed[]): string {
  const list = activeNeedsList(needs);
  if (!list.length)
    return needs.includes("none") ? "Standart görünüm" : "Henüz seçilmedi";
  return list.map((p) => p.shortTitle).join(", ");
}

export function parseContext(raw: string | null): PersonalContext {
  if (!raw) return emptyContext;
  try {
    const data = JSON.parse(raw) as Partial<PersonalContext>;
    const validIds = new Set(supportProfiles.map((p) => p.id));
    const needs = Array.isArray(data.needs)
      ? data.needs.filter((x): x is SupportNeed =>
          validIds.has(x as SupportNeed),
        )
      : [];
    const interests = Array.isArray(data.interests)
      ? data.interests.filter((x): x is string => typeof x === "string")
      : [];
    const grade =
      typeof data.grade === "number" && data.grade >= 1 && data.grade <= 12
        ? data.grade
        : undefined;
    const minutes =
      typeof data.minutes === "number" &&
      [5, 10, 15, 20, 30, 45, 60].includes(data.minutes)
        ? data.minutes
        : 15;
    const goal =
      typeof data.goal === "string" &&
      ["learn", "review", "practice", "exam"].includes(data.goal)
        ? data.goal
        : "learn";
    return {
      needs,
      interests,
      customHobby:
        typeof data.customHobby === "string"
          ? data.customHobby.slice(0, 60)
          : "",
      grade,
      goal,
      minutes,
      completed: Boolean(data.completed),
    };
  } catch {
    return emptyContext;
  }
}
