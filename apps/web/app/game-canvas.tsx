import { Canvas } from "@react-three/fiber";
import { GameScene, type GameSceneProps } from "@esitai/shared/src/game-scene";

export default function GameCanvas(props: GameSceneProps) {
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      gl={{ antialias: true }}
      frameloop="demand"
      camera={{ position: [0, 5.7, 10], fov: 34 }}
    >
      <GameScene {...props} />
    </Canvas>
  );
}
