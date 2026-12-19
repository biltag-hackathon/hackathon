import test from "node:test";
import assert from "node:assert/strict";
import { sha256 } from "@noble/hashes/sha2";
import { fromByteArray } from "base64-js";
import {
  Receiver,
  fountain,
  inspect,
  density,
  initial,
  plan,
  type FileData,
} from "./src/optical";
import { drawCodes } from "./src/optical-display";

function source(bytes: Uint8Array) {
  return {
    size: bytes.length,
    read: async (o: number, n: number) => bytes.slice(o, o + n),
  };
}
async function fixture(length: number) {
  const bytes = Uint8Array.from(
    { length },
    (_, i) => ((i * 97) ^ (i >>> 5)) & 255,
  );
  bytes.set([0xff, 0xd8, 0xff]);
  const file = source(bytes);
  return { bytes, file: { ...file, ...(await inspect(file)) } };
}
function capture(corrupt = false) {
  let rank = 0,
    complete: FileData | undefined,
    error: unknown,
    discard = false;
  const receiver = new Receiver(
    async (info) => {
      const data = new Uint8Array(info.size);
      return {
        async write(offset, value) {
          data.set(value, offset);
        },
        async finish() {
          if (corrupt) data[11] ^= 1;
          return source(data);
        },
        discard() {
          discard = true;
        },
      };
    },
    (r) => {
      rank = r.rank;
    },
    (value) => {
      complete = value;
    },
    (e) => {
      error = e;
    },
  );
  return { receiver, state: () => ({ rank, complete, error, discard }) };
}
test("Fountain repairs missing, duplicated, reordered and foreign optical packets at every density", async () => {
  for (const width of density) {
    const { bytes, file } = await fixture(72 * width + 19);
    const next = fountain(file, { ...initial, width });
    const second = fountain((await fixture(80)).file, initial);
    const { state, receiver } = capture();
    const first = await next(1);
    await receiver.push(first.slice(0, -1) + (first.endsWith("a") ? "b" : "a"));
    assert.equal(state().rank, 0);
    await receiver.push(first);
    await receiver.push(first);
    await receiver.push(await second(0));
    assert.equal(state().rank, 1);
    for (let i = 69; i >= 0; i--)
      if (i % 3 === 0) await receiver.push(await next(i));
    assert(!state().complete);
    for (let i = 81; i < 380 && !state().complete; i++)
      if (i % 7 !== 1) await receiver.push(await next(i));
    assert.equal(state().rank, 73);
    assert.deepEqual(await state().complete?.read(0, file.size), bytes);
    assert.equal(state().error, undefined);
  }
});
test("Joining mid-stream on only one visible lane can recover all groups", async () => {
  for (const groups of [1, 2, 3, 4, 5, 6, 9, 12])
    for (const skip of [2, 4, 8, 16]) {
      const { file } = await fixture(24 * groups * initial.width);
      const next = fountain(file, initial);
      const { first } = plan(file.size, initial);
      const { receiver, state } = capture();
      for (
        let i = first + 13;
        i < first + groups * skip * 100 && !state().complete;
        i += skip
      )
        await receiver.push(await next(i));
      assert.equal(state().complete?.hash, file.hash, "groups " + groups);
    }
});
test("Corruption after reception fails full SHA-256 verification and discards output", async () => {
  const { file } = await fixture(25);
  const { receiver, state } = capture(true);
  await receiver.push(await fountain(file, initial)(0));
  assert.ok(state().error);
  assert.ok(state().discard);
  assert(!state().complete);
});
test("QR rasterizer supports 1, 2 and 4 lanes, 2 to 30 fps and all payload sizes", async () => {
  const { file } = await fixture(9999);
  for (const lanes of [1, 2, 4] as const)
    for (const width of density) {
      const frame = await fountain(file, { ...initial, width, lanes })(0);
      const draw = drawCodes(Array(lanes).fill(frame));
      assert.equal(draw.width, draw.height * (lanes === 2 ? 2 : 1));
      assert.equal(draw.data.length, draw.width * draw.height * 4);
      assert.equal(draw.data[0], 255);
    }
  assert.ok(
    plan(10000000, { ...initial, fps: 2 }).seconds >
      plan(10000000, { ...initial, fps: 30 }).seconds,
  );
});
test("Original media above the prototype limit can be read in chunks", async () => {
  const { bytes, file } = await fixture(9 * 1024 * 1024 + 27);
  assert.equal(file.hash, fromByteArray(sha256(bytes)));
  const stream = fountain(file, initial);
  assert.notEqual(
    await stream(0),
    await stream(plan(file.size, initial).first - 1),
  );
});
