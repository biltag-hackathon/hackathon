import { requireOptionalNativeModule } from "expo";
import { Directory, File, FileMode, Paths } from "expo-file-system";
import { Platform } from "react-native";
import { shareAsync } from "expo-sharing";
import {
  copyChunks,
  identify,
  parsePqr,
  pqrHeader,
  pqrSize,
  type Config,
} from "@esitai/shared/src/optical";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";
import type { ImagePickerAsset } from "expo-image-picker";
import { randomUUID } from "expo-crypto";
import type { Info, Sink, Journal, Packet } from "@esitai/shared/src/optical";
import { openDatabaseAsync } from "expo-sqlite";
let journalDB: ReturnType<typeof openDatabaseAsync> | undefined;
export function nativeJournal(): Journal {
  let db: Awaited<ReturnType<typeof openDatabaseAsync>>;
  return {
    async open(key) {
      db = await (journalDB ??= openDatabaseAsync("esitai-optical.db"));
      await db.execAsync(
        "PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS packets (idx INTEGER PRIMARY KEY, value BLOB NOT NULL)",
      );
      if (
        (
          await db.getFirstAsync<{ value: string }>(
            "SELECT value FROM packets WHERE idx=-1",
          )
        )?.value !== key
      ) {
        await db.execAsync("DELETE FROM packets");
        await db.runAsync("INSERT INTO packets VALUES(-1,?)", key);
      }
    },
    async load(offset) {
      const rows = await db.getAllAsync<{ value: Packet }>(
        "SELECT value FROM packets WHERE idx>=? ORDER BY idx LIMIT 64",
        offset,
      );
      return rows.map((r) => r.value);
    },
    async save(i, packet) {
      await db.runAsync(
        "INSERT OR REPLACE INTO packets VALUES (?,?)",
        i,
        packet,
      );
    },
    async clear() {
      if (db) await db.execAsync("DELETE FROM packets");
    },
  };
}
import type { Asset, Mode } from "@esitai/shared/src/use-optical";
export const encoder = requireOptionalNativeModule<{
  binaryQR?: boolean;
  lessonVideo?: boolean;
  convert: (uri: string, id: string) => Promise<string>;
  cancel: (id: string) => void;
}>("EsitVideo");
export type Local = { uri: string };
export async function nativeOpenPqr(
  uri: string,
  signal: AbortSignal,
  progress: (n: number) => void,
): Promise<Asset<Local>> {
  const file = new File(uri);
  const input = media(
    file,
    file.uri.startsWith(Paths.cache.uri.replace(/\/?$/, "/")),
  );
  try {
    const pqr = parsePqr(await input.read(0, pqrSize), input.size);
    const ext = identify(
      await input.read(pqrSize, Math.min(16, input.size - pqrSize)),
    );
    const output = await nativeSink({
      ext,
      hash: pqr.hash,
      size: input.size - pqrSize,
    });
    let offset = 0;
    try {
      await copyChunks(
        input,
        async (part) => {
          if (signal.aborted) throw Error("İptal");
          await output.write(offset, part);
          offset += part.length;
        },
        pqrSize,
        progress,
      );
      return { ...(await output.finish()), pqr };
    } catch (e) {
      output.discard();
      throw e;
    }
  } finally {
    input.release();
  }
}
export async function savePqr(
  asset: Local & Info,
  config: Config,
  progress: (n: number) => void,
) {
  const name = "EsitAI-" + randomUUID() + ".pqr";
  const android = Platform.OS === "android";
  const folder = android ? await Directory.pickDirectoryAsync() : Paths.cache;
  const file = folder.createFile(name, "application/octet-stream");
  let keep = false;
  try {
    // A separate file handle keeps the running broadcast's read offset intact.
    const input = media(new File(asset.uri), false);
    try {
      const out = file.open(FileMode.WriteOnly);
      try {
        await out.writeBytes(pqrHeader(asset, config));
        await copyChunks(input, (part) => out.writeBytes(part), 0, progress);
      } finally {
        out.close();
      }
    } finally {
      input.release();
    }
    if (android) {
      keep = true;
      return "PQR seçtiğin klasöre kaydedildi.";
    }
    await shareAsync(file.uri, {
      UTI: "public.data",
      dialogTitle: "PQR dosyasını kaydet",
    });
    return "";
  } finally {
    if (!keep && file.exists) file.delete();
  }
}
function media(file: File, temporary: boolean): Asset<Local> {
  const handle = file.open(FileMode.ReadOnly);
  return {
    uri: file.uri,
    size: file.size,
    async read(offset, length) {
      handle.offset = offset;
      return handle.readBytes(length);
    },
    release() {
      handle.close();
      if (temporary && file.exists) file.delete();
    },
  };
}
export async function nativeSink(info: Info): Promise<Sink<Asset<Local>>> {
  const file = new File(Paths.cache, "EsitAI-" + randomUUID() + "." + info.ext);
  file.create();
  const handle = file.open(FileMode.ReadWrite);
  let result: Asset<Local> | undefined,
    closed = false;
  return {
    async write(offset, data) {
      handle.offset = offset;
      await handle.writeBytes(data);
    },
    async finish() {
      handle.close();
      closed = true;
      result = media(file, true);
      return result;
    },
    discard() {
      if (!closed) handle.close();
      if (result) result.release();
      else if (file.exists) file.delete();
    },
  };
}
export async function nativePrepare(
  choice: ImagePickerAsset,
  mode: Mode,
  signal: AbortSignal,
) {
  const source = new File(choice.uri);
  if (mode === 1) return media(source, false);
  const small = mode === 2;
  let output: File;
  if (choice.type === "video") {
    if (!encoder)
      throw Error("Video sıkıştırmak için EşitAI cihaz sürümünü kullan.");
    if (mode === 3 && !encoder.lessonVideo)
      throw Error("Ders videosu için güncel EşitAI cihaz sürümünü kullan.");
    const id =
        (mode === 3 ? "lesson-" : small ? "compact-" : "") + randomUUID(),
      cancel = () => encoder.cancel(id);
    signal.addEventListener("abort", cancel, { once: true });
    try {
      output = new File(await encoder.convert(choice.uri, id));
      if (!output.exists || !output.size) {
        if (output.exists) output.delete();
        throw Error("Video hazırlanamadı. Orijinal modunu dene.");
      }
    } finally {
      signal.removeEventListener("abort", cancel);
    }
  } else {
    const max = Math.max(choice.width, choice.height);
    const limit = small ? 800 : 1280;
    const resize =
      choice.width > choice.height ? { width: limit } : { height: limit };
    const result = await manipulateAsync(
      choice.uri,
      max > limit ? [{ resize }] : [],
      { format: SaveFormat.JPEG, compress: small ? 0.56 : 0.72 },
    );
    output = new File(result.uri);
  }
  if (
    source.size <= output.size &&
    /\.(png|jpe?g|webp|mp4|mov|webm)$/i.test(source.uri)
  ) {
    output.delete();
    return media(source, false);
  }
  return media(output, true);
}
