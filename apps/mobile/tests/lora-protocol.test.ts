import test from "node:test";
import assert from "node:assert/strict";
import { sha256 } from "@noble/hashes/sha2";
import {
  createLoraReader,
  toHex,
  type LoraEvent,
} from "../src/screens/lora-protocol";

const enc = new TextEncoder();
const join = (...parts: Uint8Array[]) => {
  const out = new Uint8Array(parts.reduce((a, p) => a + p.length, 0));
  let o = 0;
  for (const p of parts) (out.set(p, o), (o += p.length));
  return out;
};
function run(stream: Uint8Array, step: number) {
  const events: LoraEvent[] = [];
  const r = createLoraReader((e) => events.push(e));
  for (let i = 0; i < stream.length; i += step)
    r.push(stream.slice(i, i + step));
  return events;
}
// Payload deliberately contains newlines, "{", "BITTI" and "BASLA" text.
const payload = enc.encode(
  'PQR1\n{"durum":"x"}\nBITTI\nBASLA 1 a b\n' + "z".repeat(300),
);
const hash = toHex(sha256(payload));
const status = enc.encode(
  '{"durum":"aliniyor","ad":"ders.pqr","boyut":20480,"alinan":61,"toplam":103,"atlama":1}\n',
);
const transfer = join(
  enc.encode(`BASLA ${payload.length} ders.pqr ${hash}\n`),
  payload,
  enc.encode("\nBITTI\n"),
);

for (const step of [1, 7, 20, 244, 5000])
  test("status + file survive " + step + "-byte notifications", () => {
    const ev = run(join(status, transfer, status), step);
    const st = ev.filter((e) => e.type === "status");
    assert.equal(st.length, 2);
    const files = ev.filter((e) => e.type === "file");
    assert.equal(files.length, 1);
    const f = files[0];
    assert.ok(f.type === "file");
    assert.deepEqual(f.file.bytes, payload);
    assert.equal(f.file.hash, hash);
    assert.equal(f.file.name, "ders.pqr");
    assert.equal(ev.filter((e) => e.type === "error").length, 0);
  });

test("rejects a declared size over 64 KiB", () => {
  const ev = run(enc.encode(`BASLA 65537 a.pqr ${"0".repeat(64)}\n`), 20);
  assert.equal(ev[0].type, "error");
  assert.equal(ev.filter((e) => e.type === "start").length, 0);
});

test("accepts exactly 64 KiB", () => {
  const big = new Uint8Array(65536).fill(7);
  const ev = run(
    join(
      enc.encode(`BASLA 65536 b.pqr ${toHex(sha256(big))}\n`),
      big,
      enc.encode("\nBITTI\n"),
    ),
    244,
  );
  assert.equal(ev.filter((e) => e.type === "file").length, 1);
});

test("wrong trailer is an error, not a file", () => {
  const bad = join(
    enc.encode(`BASLA ${payload.length} d.pqr ${hash}\n`),
    payload,
    enc.encode("\nBOZUK\n"),
  );
  const ev = run(bad, 20);
  assert.equal(ev.filter((e) => e.type === "file").length, 0);
  assert.equal(ev.filter((e) => e.type === "error").length, 1);
});

test("HATA line is reported", () => {
  const ev = run(enc.encode("HATA dosya henuz tamamlanmadi\n"), 20);
  assert.deepEqual(ev, [
    { type: "error", message: "dosya henuz tamamlanmadi" },
  ]);
});

test("reset drops a half transfer", () => {
  const events: LoraEvent[] = [];
  const r = createLoraReader((e) => events.push(e));
  r.push(transfer.slice(0, 120));
  assert.equal(r.busy, true);
  r.reset();
  r.push(status);
  assert.equal(r.busy, false);
  assert.equal(events.filter((e) => e.type === "status").length, 1);
});
