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
  calibratedWidth,
  payload,
  pqrHeader,
  parsePqr,
  copyChunks,
  pqrSize,
  type Packet,
  type Journal,
  type FileData,
} from "./src/optical";
import { drawCodes } from "./src/optical-display";
import { mediaModes } from "./src/use-optical";

test("Lesson mode is video-only and preserves the existing mode indexes", () => {
  assert.deepEqual(mediaModes(false), ["Sıkıştır", "Orijinal", "En küçük"]);
  assert.deepEqual(mediaModes(true), [...mediaModes(false), "Ders videosu"]);
});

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
test("PQR1 keeps the exact media and board settings across chunk boundaries", async () => {
  const { file, bytes } = await fixture(524288 + 31);
  for (const binary of [false, true]) {
    const config = { lanes: 4 as const, width: 1350, fps: 30, binary };
    const header = pqrHeader(file, config);
    assert.equal(header.length, 64);
    const saved = Buffer.concat([header, bytes]);
    assert.equal(saved.subarray(0, 4).toString(), "PQR1");
    assert.deepEqual(parsePqr(saved.subarray(0, pqrSize), saved.length), {
      config,
      hash: file.hash,
    });
    const chunks: Uint8Array[] = [];
    await copyChunks(
      source(saved),
      async (b) => {
        chunks.push(b);
      },
      pqrSize,
    );
    assert.equal(chunks.length, 2);
    assert.ok(Buffer.concat(chunks).equals(bytes));
    assert.throws(() => parsePqr(header, saved.length - 1));
    assert.throws(() => parsePqr(header.slice(0, 10), saved.length));
    for (const [i, v] of [
      [0, 0],
      [4, 3],
      [5, 31],
      [6, 2],
      [8, 255],
      [48, 1],
    ]) {
      const bad = header.slice();
      bad[i] = v;
      assert.throws(() => parsePqr(bad, saved.length));
    }
  }
  await assert.rejects(
    copyChunks({ ...source(bytes), size: bytes.length + 1 }, async () => {}),
  );
});
function capture(corrupt = false, journal?: Journal) {
  let rank = 0,
    resumed = 0,
    loss: number | undefined,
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
      resumed = r.resumed;
      loss = r.loss;
    },
    (value) => {
      complete = value;
    },
    (e) => {
      error = e;
    },
    journal,
  );
  return {
    receiver,
    state: () => ({ rank, resumed, loss, complete, error, discard }),
  };
}

test("EA2 carries more bytes in the same module grid, rejects corruption and repairs whole lost frames", async () => {
  for (const width of density) {
    const normal = { ...initial, width, lanes: 4 as const },
      fast = { ...normal, binary: true };
    const { file, bytes } = await fixture(131 * payload(fast) + 83);
    assert.equal(3 * payload(fast), 4 * width);
    const next = fountain(file, fast),
      first = await next(0);
    assert.ok(first instanceof Uint8Array);
    assert.equal(
      drawCodes([first]).width,
      drawCodes([await fountain(file, normal)(0)]).width,
    );
    const { receiver, state } = capture();
    for (const index of [3, 10, 45, 50, 105, first.length - 1]) {
      const bad = first.slice();
      bad[index] ^= 1;
      await receiver.push(bad);
    }
    assert.equal(state().rank, 0);
    const groups = new Set<number>();
    for (let i = 0; i < 4; i++) {
      const row = await next(i);
      assert.ok(row instanceof Uint8Array);
      groups.add(new DataView(row.buffer).getUint32(40));
    }
    assert.equal(groups.size, 4);
    for (let i = 0; i < 600 && !state().complete; i += 4) {
      if (i % 16 === 4) continue;
      for (let j = 3; j >= 0; j--) await receiver.push(await next(i + j));
      if (i === 28) assert.equal(state().loss, 25);
    }
    assert.deepEqual(await state().complete?.read(0, file.size), bytes);
  }
});
test("A new scan restores incomplete equations, isolates other files, and clears verified packets", async () => {
  let key = "";
  const entries: Packet[] = [];
  const journal: Journal = {
    async open(next) {
      if (key !== next) {
        key = next;
        entries.length = 0;
      }
    },
    async load(from) {
      return entries.slice(from, from + 13);
    },
    async save(i, p) {
      entries[i] = p;
    },
    async clear() {
      entries.length = 0;
    },
  };
  for (const binary of [false, true]) {
    const config = { ...initial, binary };
    const { file } = await fixture(150000);
    const next = fountain(file, config);
    const first = capture(false, journal);
    for (let i = 0; i < 73; i++) await first.receiver.push(await next(i));
    first.receiver.stop();
    assert.equal(entries.length, 73);
    const second = capture(false, journal);
    await second.receiver.push(await next(73));
    assert.equal(second.state().resumed, 73);
    for (let i = 74; i < plan(file.size, config).first; i++)
      await second.receiver.push(await next(i));
    assert.equal(second.state().complete?.hash, file.hash);
    assert.equal(entries.length, 0);
    const third = capture(false, journal);
    await third.receiver.push(await next(0));
    third.receiver.stop();
    const other = capture(false, journal);
    await other.receiver.push(
      await fountain((await fixture(30000)).file, config)(0),
    );
    assert.equal(other.state().resumed, 0);
    await other.receiver.forget();
    assert.equal(entries.length, 0);
  }
});
test("Automatic density respects the space per QR", () => {
  assert.equal(calibratedWidth(720, 1), 1350);
  assert.equal(calibratedWidth(720, 4), 240);
  assert.equal(calibratedWidth(1200, 4), 810);
});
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
