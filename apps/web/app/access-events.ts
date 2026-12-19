export type AccessTab = "sign" | "speak" | "simple";

export const openAccessEvent = "esitai:erisim-ac";

/** Erişim asistanını verilen metinle açar (ör. "Bu bölümü işaretle izle"). */
export function openAccessPanel(text: string, tab: AccessTab = "sign") {
  window.dispatchEvent(new CustomEvent(openAccessEvent, { detail: { text, tab } }));
}
