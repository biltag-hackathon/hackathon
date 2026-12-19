export type SupportNeed =
  "deaf" | "low_vision" | "dyslexia" | "adhd" | "motor" | "none";

export const supportNeedIds: SupportNeed[] = [
  "deaf",
  "low_vision",
  "dyslexia",
  "adhd",
  "motor",
  "none",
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

export function parseContext(raw: string | null): PersonalContext {
  if (!raw) return emptyContext;
  try {
    const data = JSON.parse(raw) as Partial<PersonalContext>;
    const validIds = new Set<string>(supportNeedIds);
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
