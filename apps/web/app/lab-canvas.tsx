import { BenchScene } from "@esitai/shared/src/workshop-scene";
import type { BenchSceneProps } from "@esitai/shared/src/workshop-art";
import { Canvas } from "@react-three/fiber";
import { LabScene } from "@esitai/shared/src/lab-scene";
import type { SceneProps } from "@esitai/shared/src/lab-figure";
export default function LabCanvas(props: SceneProps | BenchSceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true }}
      camera={{ position: [3, 3, 9], fov: 36 }}
      flat
      frameloop="demand"
    >
      {"mix" in props ? <BenchScene {...props} /> : <LabScene {...props} />}
    </Canvas>
  );
}
