import { useEffect, useState } from "react";
import type { App } from "./index";
import {
  games,
  rounds,
  puzzle,
  move,
  directions,
  towers,
  arrows,
  type GameId,
  type Board,
} from "./games";
export function useGames(s: App, top: () => void) {
  const [game, enter] = useState<GameId>(),
    [seed, randomize] = useState(0),
    [level, change] = useState(0);
  const [blocks, stack] = useState([0, 0, 0, 0]),
    [pick, select] = useState(-1);
  const [steps, queue] = useState<number[]>([]),
    [cursor, step] = useState(-1);
  const [note, say] = useState(""),
    [hint, reveal] = useState(false),
    [won, finish] = useState(false);
  const stage = puzzle(level, seed),
    info = games.find((g) => g.id === game);
  const route = [stage.start];
  for (const d of steps)
    route.push(move(route[route.length - 1], d, stage.rocks));
  const position = route[Math.max(0, cursor)] ?? stage.start;
  function visit(tile: number) {
    if (game !== "robot" || won || moving || steps.length >= 12) return;
    const end = route[route.length - 1];
    const d = directions.findIndex(
      (_, i) => tile !== end && move(end, i, stage.rocks) === tile,
    );
    if (d < 0) say("Yolun sonundaki kareye komşu, kayasız bir kare seç.");
    else choose(d);
  }
  const moving = cursor >= 0 && cursor < steps.length && !won;
  const final = level + 1 === rounds;
  function reset() {
    stack([0, 0, 0, 0]);
    select(-1);
    queue([]);
    step(-1);
    say("");
    finish(false);
    reveal(false);
  }
  function play(id: GameId, restart = false) {
    reset();
    randomize(Math.floor(Math.random() * 997));
    enter(id);
    change(restart ? 0 : (s.practice.games[id] ?? 0) % rounds);
    top();
  }
  function succeed(text: string) {
    if (!game) return;
    finish(true);
    say(text);
    s.updatePractice((p) => ({
      ...p,
      games: { ...p.games, [game]: Math.max(p.games[game] ?? 0, level + 1) },
    }));
  }
  useEffect(() => {
    if (cursor < 0 || won || game !== "robot") return;
    if (position === stage.goal) {
      succeed("Bayrağa ulaştın! " + cursor + " komut çalıştı.");
      return;
    }
    if (!moving) {
      say("Bayrağa biraz daha yol var. Komutlarını düzenleyebilirsin.");
      return;
    }
    const timer = setTimeout(() => {
      if (move(position, steps[cursor], stage.rocks) === position) {
        say(
          cursor +
            1 +
            ". komutta yol kapalı. Kayaları ve adanın sınırlarını kontrol et.",
        );
        step(-1);
      } else step(cursor + 1);
    }, 420);
    return () => clearTimeout(timer);
  }, [cursor, won, game, steps]);
  function choose(i: number) {
    if (won || moving || i < 0 || !Number.isInteger(i)) return;
    say("");
    if (game === "orbit" && i < 3) {
      select(i);
      if (i === stage.gate)
        succeed("Doğru geçit! " + stage.prompt + " = " + stage.answer);
      else
        say(
          "Bu geçit " +
            stage.choices[i] +
            " değerinde. " +
            (stage.choices[i] > stage.answer ? "Daha küçük" : "Daha büyük") +
            " bir sonuç ara.",
        );
    }
    if (game === "robot" && i < 4 && steps.length < 12) {
      step(-1);
      queue([...steps, i]);
    }
    if (game === "cubes" && i < 4) {
      select(i);
      stack(blocks.map((v, k) => (i === k ? (v + 1) % 5 : v)));
    }
  }
  function run() {
    if (won || moving) return;
    say("");
    if (game === "robot" && steps.length) step(0);
    if (game === "cubes") {
      const i = blocks.findIndex((v, k) => v !== stage.target[k]);
      if (i < 0)
        succeed(
          "Yapı tamamlandı. Hacmi " +
            blocks.reduce((a, b) => a + b, 0) +
            " birimküp.",
        );
      else
        say(
          towers[i] +
            " kulede " +
            Math.abs(blocks[i] - stage.target[i]) +
            " küp " +
            (blocks[i] > stage.target[i] ? "fazla." : "eksik."),
        );
    }
  }
  const board: Board | undefined = game
    ? { game, stage, position, pick, blocks, won }
    : undefined;
  const choices =
    game === "orbit"
      ? stage.choices.map(String)
      : game === "robot"
        ? directions
        : towers.map((t, i) => t + " · " + blocks[i]);
  const prompt =
    game === "orbit"
      ? stage.prompt + " = ?"
      : game === "robot"
        ? "Bayrağa giden yolu yaz"
        : stage.target.join("   ·   ");
  const detail =
    game === "robot"
      ? (steps.map((d) => arrows[d]).join(" ") || "Henüz komut yok") +
        "   (" +
        steps.length +
        "/12)"
      : game === "cubes"
        ? "Sırasıyla " +
          towers.join(", ") +
          ". Her dokunuş bir küp ekler. Dörtten sonra sıfırlanır."
        : "Soldan sağa üç geçit var. Doğru sonucu seç.";
  const solution =
    game === "orbit"
      ? stage.prompt + " = " + stage.answer
      : game === "robot"
        ? stage.path.map((d) => arrows[d]).join(" ")
        : towers.map((t, i) => t + " " + stage.target[i]).join(", ");
  return {
    game,
    board,
    info,
    level,
    won,
    final,
    choices,
    route,
    visit,
    choose,
    note,
    run,
    moving,
    steps,
    play,
    prompt,
    detail,
    solution,
    hint,
    undo: () => {
      step(-1);
      queue(steps.slice(0, -1));
      say("");
    },
    toggle: () => reveal(!hint),
    reset,
    back: () => {
      reset();
      enter(undefined);
      top();
    },
    next: () => {
      if (!won || !game) return;
      if (final) play(game, true);
      else {
        change(level + 1);
        reset();
        top();
      }
    },
  };
}
export type GamesModel = ReturnType<typeof useGames>;
