import { Viewport } from "./viewport";
import type { ReactNode } from "react";
import { GameScene, type GameSceneProps } from "@esitai/shared/src/game-scene";

export default function GameCanvas({
  preview,
  ...props
}: GameSceneProps & { preview: ReactNode }) {
  return (
    <Viewport preview={preview} camera={{ position: [0, 5.7, 10], fov: 34 }}>
      <GameScene {...props} ambient={false} />
    </Viewport>
  );
}
