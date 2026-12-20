import type { Raw } from "./types";
import { g1 } from "./g1";
import { g2 } from "./g2";
import { g3 } from "./g3";
import { g4 } from "./g4";
import { g5 } from "./g5";
import { g6 } from "./g6";
import { g7 } from "./g7";
import { g8 } from "./g8";

export const gradeContent: [number, Raw[]][] = [
  [1, g1],
  [2, g2],
  [3, g3],
  [4, g4],
  [5, g5],
  [6, g6],
  [7, g7],
  [8, g8],
];
// Topic id → unit title, so curriculum.ts can place each topic.
export const placement: Record<string, string> = Object.fromEntries(
  gradeContent.flatMap(([, rows]) => rows.map((r) => [r[0], r[2]])),
);
