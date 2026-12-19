import { BenchScene } from "@esitai/shared/src/workshop-scene";
import type { BenchSceneProps } from "@esitai/shared/src/workshop-art";
import { Viewport } from "./viewport";
import type { ReactNode } from "react";
import { LabScene } from "@esitai/shared/src/lab-scene";
import type { SceneProps } from "@esitai/shared/src/lab-figure";
export default function LabCanvas({
  preview,
  ...props
}: (SceneProps | BenchSceneProps) & { preview: ReactNode }) {
  return (
    <Viewport preview={preview} camera={{ position: [3, 3, 9], fov: 36 }}>
      {"mix" in props ? <BenchScene {...props} /> : <LabScene {...props} />}
    </Viewport>
  );
}
