import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Lab } from "@esitai/shared/src/use-lab";

export function useGraphics(lite: boolean) {
  const [supported, set] = useState(false);
  useEffect(() => {
    if (lite) return;
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      set(!!gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      set(false);
    }
  }, [lite]);
  return { supported: supported && !lite, failed: () => set(false) };
}

export function useTurntable(m: Lab) {
  const first = useRef(0);
  if (!m.view3d) return {};
  return {
    onPointerDown(e: PointerEvent<HTMLDivElement>) {
      if (!e.isPrimary || e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      first.current = m.angle - e.clientX * 0.014;
    },
    onPointerMove(e: PointerEvent<HTMLDivElement>) {
      if (e.currentTarget.hasPointerCapture(e.pointerId))
        m.rotate(first.current + e.clientX * 0.014);
    },
    style: { touchAction: "pan-y", cursor: "grab" },
  };
}
