import { requireOptionalNativeModule } from "expo";
import { File, FileMode, Paths } from "expo-file-system";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";
import type { ImagePickerAsset } from "expo-image-picker";
import { randomUUID } from "expo-crypto";
import type { Info, Sink } from "@esitai/shared/src/optical";
import type { Asset, Mode } from "@esitai/shared/src/use-optical";
export const encoder = requireOptionalNativeModule<{
  convert: (uri: string, id: string) => Promise<string>;
  cancel: (id: string) => void;
}>("EsitVideo");
export type Local = { uri: string };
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
  let output: File;
  if (choice.type === "video") {
    if (!encoder)
      throw Error("Video sıkıştırmak için EşitAI cihaz sürümünü kullan.");
    const id = randomUUID(),
      cancel = () => encoder.cancel(id);
    signal.addEventListener("abort", cancel, { once: true });
    try {
      output = new File(await encoder.convert(choice.uri, id));
    } finally {
      signal.removeEventListener("abort", cancel);
    }
  } else {
    const max = Math.max(choice.width, choice.height);
    const resize =
      choice.width > choice.height ? { width: 1280 } : { height: 1280 };
    const result = await manipulateAsync(
      choice.uri,
      max > 1280 ? [{ resize }] : [],
      { format: SaveFormat.JPEG, compress: 0.72 },
    );
    output = new File(result.uri);
  }
  if (
    mode === 0 &&
    source.size <= output.size &&
    /\.(png|jpe?g|webp|mp4|mov|webm)$/i.test(source.uri)
  ) {
    output.delete();
    return media(source, false);
  }
  return media(output, true);
}
