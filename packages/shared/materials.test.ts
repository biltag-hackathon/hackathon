import test from "node:test";
import assert from "node:assert/strict";
import {
  sectionsFor,
  extractFile,
  draftFrom,
  levelForMaterial,
  transform,
  instructions,
} from "./src/materials";
import { defaults } from "./src/learning";

const material = {
  goal: "Boyalı kısmı kesirle göster.",
  notes: instructions,
  refs: ["Slayt 1"],
};
const topic = {
  title: "Kesirler",
  body: "Kesirler\nBir bütün eş parçalara ayrılır. Boyalı bölüm 3/8 olur. Payda sekizdir. Pay üçtür.",
};
test("normalizes UTF-8 notes locally, keeps source order and never drops long text", async () => {
  const input = {
    name: "ödev.TXT",
    size: 60,
    text: async () => "Başlık\r\nBir örnek.",
    arrayBuffer: async () => {
      throw Error("no server upload");
    },
  };
  const items = sectionsFor(await extractFile(input));
  assert.equal(items[0].text, "Başlık\nBir örnek.");
  assert.equal(draftFrom("Fen", "Suyu anlat", items).topics[0].title, "Başlık");
  const long = "b".repeat(10041);
  const split = sectionsFor({
    sections: [{ ref: "Sayfa 6", text: long }],
    skipped: 0,
  });
  assert.equal(split.map((s) => s.text).join(""), long);
  assert.equal(split[2].ref, "Sayfa 6 · 3. bölüm");
  assert.throws(() => draftFrom("Fen", "", split));
  assert.throws(() => draftFrom("Fen", "Dene", Array(21).fill(items[0])));
  assert.throws(() => sectionsFor({ sections: [], skipped: 1 }));
  await assert.rejects(extractFile({ ...input, size: 10000000 }));
  await assert.rejects(extractFile({ ...input, name: "old.ppt" }));
});
test("three levels adapt summaries, score, time, instructions, speech, quiz and fraction model", () => {
  const p = { ...defaults, goal: "review", interests: ["sports"], minutes: 5 };
  assert.equal(levelForMaterial(topic, p, {}), 0);
  assert.equal(levelForMaterial(topic, p, { parts: 2 }), 1);
  assert.equal(levelForMaterial(topic, p, { parts: 3 }), 2);
  assert.equal(
    levelForMaterial({ title: "Fen", body: "Su buharlaşır." }, p, { parts: 3 }),
    0,
  );
  for (let i = 0; i < 3; i++) {
    const result = transform(topic, material, i, p);
    assert.equal(result.minutes, 5);
    assert.match(result.activity, /şut/);
    assert.match(result.audio, /3 bölü 8/);
    assert.deepEqual(result.bar, { d: 8, n: 3 });
    assert.equal(result.guidance, instructions[i]);
    assert.equal(result.quiz.length, i + 1);
    assert.ok(result.summary.includes("Boyalı bölüm 3/8 olur."));
    for (const [prompt, options, index, text] of result.quiz) {
      assert.ok(topic.body.includes(text));
      assert.ok(prompt.includes("____"));
      assert.ok(text.includes(options[index]));
      assert.equal(new Set(options).size, options.length);
    }
  }
});
test("plain source stays grounded with a short note and no unrelated math examples", () => {
  const text = "Sıcaklık arttığında buharlaşma hızlanır. ".repeat(9);
  const r = transform(
    { title: "Fen", body: text },
    { ...material, notes: ["", "", "Kavramları çiz."] },
    2,
    { ...defaults, interests: ["art"] },
  );
  assert.equal(r.bar, null);
  assert.ok(r.keys.includes("buharlaşma"));
  assert.equal(r.guidance, "Kavramları çiz.");
  assert.ok(r.sms.length <= 140);
  assert.equal(r.quiz.length, 1);
  assert.match(r.links[r.keys.indexOf("buharlaşma")], /hızlanır/);
  assert.match(r.activity, /çizim/);
  assert.equal(
    transform({ title: "A", body: "X" }, material, 0, null).quiz.length,
    0,
  );
});
