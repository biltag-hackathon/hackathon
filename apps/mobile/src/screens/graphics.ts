import { createElement, useMemo } from "react";
import { PanResponder } from "react-native";
import type { Lab } from "@esitai/shared/src/use-lab";
export function useTurntable({ rotate, view3d }: Lab) {
  const responder = useMemo(() => {
    let dx = 0;
    return PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, g) =>
        Math.abs(g.dx) > 6 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
      onPanResponderGrant: () => {
        dx = 0;
      },
      onPanResponderMove: (_, g) => {
        const delta = g.dx - dx;
        dx = g.dx;
        rotate((a) => a + delta * 0.016);
      },
    });
  }, [rotate]);
  return view3d ? responder.panHandlers : {};
}

// Only evaluate the native renderer inside the error boundary on 3D-capable devices.
export function LabCanvas(
  props: React.ComponentProps<typeof import("./lab-canvas").default>,
) {
  const module: typeof import("./lab-canvas") = require("./lab-canvas");
  return createElement(module.default, props);
}
export function GameCanvas(
  props: React.ComponentProps<typeof import("./game-canvas").default>,
) {
  const module: typeof import("./game-canvas") = require("./game-canvas");
  return createElement(module.default, props);
}
