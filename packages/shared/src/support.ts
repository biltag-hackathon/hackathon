import { defaults as readerDefaults, type Flag, type Reader } from "./reader";
import type { SupportNeed } from "./support-context";

// Kişisel ortam durumu ilk açılışta gerekir; küçük dosyada tutulur.
export {
  emptyContext,
  parseContext,
  supportNeedIds,
  type PersonalContext,
  type SupportNeed,
} from "./support-context";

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
