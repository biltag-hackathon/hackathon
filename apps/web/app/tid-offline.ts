"use client";
import { createStore, get, set, keys } from "idb-keyval";

/*
 * İşaret videolarını cihaza kaydeder: internet varken indirilen video
 * IndexedDB'de saklanır, internet yokken oradan oynatılır. Bakanlık sitesi
 * tarayıcıdan doğrudan kaydetmeye izin vermediği için video, uygulamanın
 * arka ucundaki köprüden (/v1/tid/video) alınır.
 */

const store = typeof indexedDB === "undefined" ? undefined : createStore("esitai-tid", "videolar");
const pattern = /\/vidz_proc\/(\d+)\/degiske\/([\d-]+)_cr_0\.5\.mp4$/;
const urls = new Map<string, string>();

export const tidApi = () =>
  process.env.NEXT_PUBLIC_API_URL ??
  (["localhost", "127.0.0.1"].includes(location.hostname) ? "http://127.0.0.1:8100" : undefined);

/** Cihazda kayıtlı videonun oynatılabilir adresi; yoksa undefined. */
export async function savedSource(url: string): Promise<string | undefined> {
  if (!store) return undefined;
  const ready = urls.get(url);
  if (ready) return ready;
  const blob = await get<Blob>(url, store).catch(() => undefined);
  if (!blob) return undefined;
  const local = URL.createObjectURL(blob);
  urls.set(url, local);
  return local;
}

export async function savedSet(): Promise<Set<string>> {
  if (!store) return new Set();
  return new Set(((await keys(store).catch(() => [])) as string[]).map(String));
}

/** Verilen videoları cihaza kaydeder. Dönen sayı: kayıtlı video sayısı. */
export async function saveVideos(
  list: string[],
  progress: (done: number, total: number) => void,
): Promise<{ saved: number; failed: number }> {
  const api = tidApi();
  if (!store || !api) return { saved: 0, failed: list.length };
  const unique = [...new Set(list)];
  const have = await savedSet();
  let done = 0;
  let failed = 0;
  progress(0, unique.length);
  const queue = [...unique];
  const worker = async () => {
    for (let url = queue.shift(); url; url = queue.shift()) {
      if (!have.has(url)) {
        const m = url.match(pattern);
        try {
          if (!m) throw new Error("adres");
          const r = await fetch(`${api}/v1/tid/video/${m[1]}/${m[2]}`);
          if (!r.ok) throw new Error(String(r.status));
          await set(url, await r.blob(), store);
        } catch {
          failed++;
        }
      }
      progress(++done, unique.length);
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  return { saved: unique.length - failed, failed };
}
