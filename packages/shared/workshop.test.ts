import test from "node:test";
import assert from "node:assert/strict";
import {
  add,
  materials,
  materialIds,
  fresh,
  observe,
  separate,
  validMix,
  emptyMass,
  doses,
  type Mix,
} from "./src/workshop";
import { benchDrawing } from "./src/workshop-art";
import { restoreLab } from "./src/use-lab";
test("Every shelf material can be combined and rendered with every other material", () => {
  assert.equal(materialIds.length, 36);
  for (const a of materialIds)
    for (const b of materialIds) {
      const first = add(fresh(), a, materials[a].density ? 20 : 1)!;
      const mix = {
        ...add(first, b, materials[b].density ? 20 : 1)!,
        mixed: true,
      };
      assert.ok(validMix(mix));
      const result = observe(mix);
      assert.match(result.color, /^#[a-f0-9]{6}$/i);
      assert.equal(result.effect === "wave", false);
      assert.doesNotMatch(
        benchDrawing({ mix, result, frame: 0.5, angle: 0 }),
        /NaN|Infinity|undefined/,
      );
    }
});
test("Doses respect capacity and the scale can tare a partially filled beaker", () => {
  let mix = fresh(6);
  assert.equal(observe(mix).reading, 82.4);
  mix.tare = emptyMass;
  for (const n of [1, 0.1, 0.1, 0.01, 0.01, 0.01, 0.01, 0.01])
    mix = add(mix, "salt", n)!;
  assert.equal(observe(mix).reading, 1.25);
  assert.equal(observe(mix).solved, true);
  mix.tare = 83.65;
  assert.equal(observe(add(mix, "oil", 20)!).reading, 18.2);
  assert.equal(add(mix, "water", -1), null);
  assert.ok(doses("water").includes(0.05));
  const full = { ...fresh(), contents: { water: 250 } };
  assert.equal(add(full, "salt", 0.01), null);
  assert.equal(add(full, "water", 0.05), null);
});
test("Fictional effects use the gentle version when grade is unknown or young", () => {
  const mix = { ...fresh(1), contents: { moon: 1, star: 1 } };
  assert.equal(observe(mix).effect, "none");
  for (const g of [undefined, 0, 1, 6, 13])
    assert.equal(observe({ ...mix, mixed: true }, g).effect, "smile");
  for (const g of [7, 12])
    assert.equal(observe({ ...mix, mixed: true }, g).effect, "wave");
  assert.equal(observe({ ...mix, mixed: true }).solved, true);
  assert.equal(
    observe({ ...mix, mixed: true, contents: { lemon: 1, baking: 1 } }, 12)
      .effect,
    "foam",
  );
});
test("Settling, pigments and separation have different observable outcomes", () => {
  const mix = { ...fresh(2), contents: { water: 20, oil: 5 }, mixed: true };
  assert.equal(observe(mix).layered, false);
  assert.equal(observe({ ...mix, seconds: 10 }).solved, true);
  assert.equal(
    observe({ ...mix, contents: { ...mix.contents, soap: 1 }, seconds: 10 })
      .layered,
    false,
  );
  assert.equal(
    observe({ ...mix, mission: 3, contents: { cabbage: 1, lemon: 5 } }).solved,
    true,
  );
  assert.equal(
    observe({ ...mix, mission: 4, contents: { blue: 1, yellow: 1 } }).solved,
    true,
  );
  const grains = { ...fresh(5), contents: { sand: 1, iron: 1 } };
  assert.ok(observe(separate(grains, true)!).solved);
  assert.deepEqual(
    separate(
      { ...grains, contents: { ...grains.contents, water: 2, salt: 1 } },
      false,
    )!.contents,
    { water: 2, salt: 1 },
  );
  assert.equal(separate(mix, true), null);
});
test("Journal keeps valid mixtures only and loads old experiment notebooks", () => {
  const load = (bench: unknown) =>
    restoreLab(
      JSON.stringify({
        drafts: [],
        history: [],
        bench,
        mixtures: [
          { time: 1, mix: bench },
          ...Array(15).fill({ time: 2, mix: fresh() }),
        ],
      }),
    );
  assert.deepEqual(restoreLab('{"drafts":[],"history":[]}').bench, fresh());
  for (const item of [
    { contents: null },
    { ...fresh(), contents: { bad: 1 } },
    { ...fresh(), temperature: -55 },
    { ...fresh(), mission: 180 },
    { ...fresh(), contents: { salt: 999 } },
  ]) {
    assert.equal(validMix(item as Mix), false);
    assert.deepEqual(load(item).bench, fresh());
    assert.equal(load(item).mixtures[0].time, 2);
  }
  assert.equal(load(fresh()).mixtures.length, 12);
});
test("Boyalar karışınca birleşir ve kurgusal sıcaklık göstergesi banyoya yanıt verir", () => {
  const paint = { ...fresh(), contents: { yellow: 5, blue: 5 } };
  assert.notEqual(
    observe(paint).color,
    observe({ ...paint, mixed: true }).color,
  );
  const tint = { ...fresh(), contents: { dawn: 5 } };
  assert.equal(
    new Set(
      [10, 22, 40].map(
        (temperature) => observe({ ...tint, temperature }).color,
      ),
    ).size,
    3,
  );
});
