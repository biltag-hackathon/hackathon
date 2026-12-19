import test from "node:test";
import assert from "node:assert/strict";
import {
  ids,
  labs,
  measure,
  resultText,
  comparison,
  validSetting,
  validRun,
  validPack,
  start,
  problem,
  finish,
  feedback,
  guidance,
  type Setting,
} from "./src/lab";
import { restoreLab } from "./src/use-lab";

test("Ölçümler birim ve ondalık ayırıcılarıyla gösterilir", () => {
  assert.equal(resultText("fall", [0, 0]), "1,01 s");
  assert.equal(measure("fall", [2, 1]), 2 * measure("fall", [0, 1]));
  assert.equal(resultText("solution", [1, 1]), "4 g/L");
  assert.equal(resultText("leaf", [3, 1]), "16 birim");
  assert.equal(resultText("circuit", [1, 1]), "0,3 A");
  assert.equal(resultText("circuit", [1, 1], false), "0 A");
  assert.match(comparison("circuit", 0, [0, 1], [1, 1]), /0,3 A azaldı/);
  assert.match(comparison("fall", 0, [0, 0], [2, 0]), /arttı/);
});
test("Sekiz görevde tüm geçerli ölçüm çiftleri yalnızca istenen ayarı değiştirir", () => {
  for (const id of ids) {
    const [a, b] = labs[id].controls;
    const settings = a.values.flatMap((_, x) =>
      b.values.map((_, y): Setting => [x, y]),
    );
    for (const axis of [0, 1] as const)
      for (const first of settings)
        for (const setting of settings) {
          const run = {
            ...start(id, axis),
            prediction: 0,
            first,
            setting,
            second: setting,
          };
          const possible =
            first[axis] !== setting[axis] &&
            first[1 - axis] === setting[1 - axis] &&
            !(id === "leaf" && axis === 1 && first[0] === 0);
          assert.equal(validRun(run), possible);
          if (possible) {
            assert.equal(problem(run), null);
            const direction =
              axis === 0 && (id === "solution" || id === "circuit") ? -1 : 1;
            assert.equal(
              Math.sign(measure(id, setting) - measure(id, first)),
              direction * Math.sign(setting[axis] - first[axis]),
            );
          }
        }
  }
});
test("Hatalı ayar öğrenciye açıklanır", () => {
  const run = { ...start("fall"), prediction: 0, first: [0, 0] as Setting };
  assert.equal(problem(run), "same");
  assert.equal(problem({ ...run, setting: [0, 1] }), "fixed");
  assert.equal(problem({ ...run, setting: [2, 1] }), "both");
  assert.match(guidance({ ...run, setting: [2, 1] }), /İki ayar/);
  assert.equal(problem({ ...start("circuit"), closed: false }), "open");
  assert.equal(problem({ ...start("leaf", 1), setting: [0, 0] }), "dark");
  assert.equal(validSetting("fall", [0, 2]), false);
  assert.equal(validSetting("fall", [1.2, 1]), false);
});
test("Defter eksik deneyi puanlamaz ve geçersiz ayarları geri yüklemez", () => {
  const draft = { ...start("fall"), prediction: 0, first: [0, 0] as Setting };
  const second: Setting = [2, 0];
  assert.throws(() => finish(draft, labs.fall, 0, 42));
  const report = finish(
    { ...draft, setting: second, second },
    labs.fall,
    0,
    42,
  );
  assert.equal(report.pre, false);
  assert.equal(report.post, true);
  assert.match(feedback(report, labs.fall)[0], /Uzar/);
  const journal = restoreLab(
    JSON.stringify({
      drafts: [draft, null, { ...draft, first: [7, 0] }, start("circuit", 1)],
      history: [{ ...report, second: [0, 0] }, report],
    }),
  );
  assert.deepEqual(journal.history, [report]);
  assert.deepEqual(journal.drafts, [draft]);
  assert.equal(
    restoreLab(JSON.stringify({ history: Array(25).fill(report), drafts: [] }))
      .history.length,
    24,
  );
});
test("Dört ek kart ve yanıtlar doğrulanır", () => {
  assert.equal(validPack(labs), true);
  const pack = structuredClone(labs);
  pack.leaf.after.correct = 3;
  assert.equal(validPack(pack), false);
  assert.equal(validPack({ fall: labs.fall }), false);
  assert.equal(
    restoreLab(
      JSON.stringify({
        pack: labs,
        history: [],
        drafts: [start("circuit", 1)],
      }),
    ).drafts.length,
    1,
  );
});
