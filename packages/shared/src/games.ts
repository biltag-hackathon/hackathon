export const games = [
  {
    id: "orbit",
    title: "Yörünge Pilotu",
    skill: "Zihinden işlem",
    intro: "Sonucu bul ve uzay gemini doğru halkadan geçir.",
    color: "#704fc3",
    tint: "#efe9ff",
  },
  {
    id: "robot",
    title: "Ada Robotu",
    skill: "Algoritma",
    intro: "Yolu kodla. Kayalara çarpmadan robotu bayrağa ulaştır.",
    color: "#016856",
    tint: "#dcf7ef",
  },
  {
    id: "cubes",
    title: "Küp Atölyesi",
    skill: "Uzamsal düşünme",
    intro: "Planı oku ve renkli kuleleri istenen yüksekliğe çıkar.",
    color: "#9b420c",
    tint: "#ffecd4",
  },
] as const;
export type GameId = (typeof games)[number]["id"];
export const rounds = 5;
export const directions = ["Yukarı", "Sağa", "Aşağı", "Sola"];
export const arrows = ["↑", "→", "↓", "←"];
export const towers = ["Mavi", "Mercan", "Yeşil", "Sarı"];
export const palette = ["#4199ff", "#ff735d", "#1cc392", "#ffbd34"];
export function puzzle(level: number, seed: number) {
  const a = ((seed * 7 + level * 13) % 8) + 2,
    b = ((seed * 3 + level * 5) % 7) + 2;
  const [left, op, right, answer] = (
    [
      [a, "+", b, a + b],
      [a + b, "−", a, b],
      [a, "×", b, a * b],
      [a * b, "÷", b, a],
      [a * 3, "+", b * 2, a * 3 + b * 2],
    ] as const
  )[level];
  const choices = [
    answer === 2 ? answer + 3 : answer - 1,
    answer + 1,
    answer + 2,
  ];
  const gate = (seed + level * 2) % 3;
  choices[gate] = answer;
  const paths = [
    [1, 1, 1, 0, 0, 0],
    [0, 1, 0, 0, 1, 1],
    [1, 0, 1, 2, 1, 0, 0, 0],
    [0, 0, 1, 2, 1, 1, 0, 0],
    [1, 1, 0, 3, 0, 1, 1, 0],
  ];
  const mirror = seed % 2 === 1;
  const path = paths[level].map((d) => (mirror && d % 2 ? 4 - d : d));
  const start = mirror ? 15 : 12,
    goal = mirror ? 0 : 3;
  const clear = [start];
  for (const d of path) clear.push(clear[clear.length - 1] + [-4, 1, 4, -1][d]);
  const rocks = Array.from({ length: 16 }, (_, i) => i)
    .filter((i) => !clear.includes(i))
    .sort((x, y) => ((x * 7 + seed) % 17) - ((y * 7 + seed) % 17))
    .slice(0, level + 3);
  const target = palette.map(
    (_, i) => ((i * 5 + seed + level * 3) % Math.min(4, 2 + level)) + 1,
  );
  return {
    prompt: left + " " + op + " " + right,
    answer,
    gate,
    choices,
    start,
    goal,
    rocks,
    path,
    target,
  };
}
export function move(position: number, d: number, rocks: number[]) {
  const next = position + [-4, 1, 4, -1][d];
  return d < 0 ||
    d > 3 ||
    next < 0 ||
    next > 15 ||
    Math.abs((next % 4) - (position % 4)) > 1 ||
    rocks.includes(next)
    ? position
    : next;
}
export type Board = {
  game: GameId;
  stage: ReturnType<typeof puzzle>;
  position: number;
  pick: number;
  blocks: number[];
  won: boolean;
};
