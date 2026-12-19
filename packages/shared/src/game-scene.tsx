import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, BoxGeometry } from "three";
import { palette, type Board } from "./games";
import { Orbit } from "./orbit";
import {
  Aura,
  Batch,
  Fillet,
  Lights,
  Motion,
  rand,
  seq,
  sides,
  Sky,
  type XYZ,
} from "./render-kit";
export type GameSceneProps = {
  ambient?: boolean;
  board: Board;
  reduced: boolean;
  choose: (i: number) => void;
  route: number[];
  visit: (i: number) => void;
};
function Palm({ at, scale = 1 }: { at: XYZ; scale?: number }) {
  return (
    <group position={at} scale={scale}>
      <mesh scale={[1.02, 0.48, 0.87]}>
        <dodecahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#ffda86" flatShading />
      </mesh>
      <mesh position={[0.1, 0.91, 0]} rotation={[0, 0, -0.16]}>
        <cylinderGeometry args={[0.09, 0.16, 1.2, 9]} />
        <meshStandardMaterial color="#a65a39" />
      </mesh>
      {seq(7).map((i) => (
        <group
          key={i}
          position={[0.21, 1.51, 0]}
          rotation={[0, i * 2.4, i % 2 ? 0.33 : -0.24]}
        >
          <mesh position={[0.49, 0, 0]} scale={[0.65, 0.105, 0.26]}>
            <dodecahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              color={i % 2 ? "#73d748" : "#159a59"}
              flatShading
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
function Bot({ position, still }: { position: number; still: boolean }) {
  const g = useRef<Group>(null),
    x = (position % 4) - 1.5,
    z = Math.floor(position / 4) - 1.5;
  const origin = useRef<XYZ>([x, 0, z]);
  useFrame(({ clock }, dt) => {
    const bot = g.current;
    if (!bot) return;
    const k = still ? 1 : 1 - Math.exp(-Math.min(dt, 0.08) * 18);
    bot.position.x += (x - bot.position.x) * k;
    bot.position.z += (z - bot.position.z) * k;
    bot.rotation.z = (bot.position.x - x) * 0.34;
    bot.position.y = still
      ? 0
      : 0.03 * Math.sin(clock.elapsedTime * 3) +
        0.24 *
          Math.sin(
            Math.min(1, Math.hypot(x - bot.position.x, z - bot.position.z)) *
              Math.PI,
          );
  });
  return (
    <group ref={g} position={origin.current}>
      <Aura floor at={[0, 0.045, 0]} c="#08224b" size={[1.34, 1.18]} />
      <group rotation={[-0.53, 0, 0]} position={[0, 0.38, 0]}>
        <Fillet size={[0.48, 0.48, 0.44]} c="#176bea" r={0.15} />
        <Fillet
          at={[0, 0.42, 0]}
          size={[0.78, 0.59, 0.57]}
          c="#f4ffff"
          r={0.2}
        />
        <Fillet
          at={[0, 0.43, 0.22]}
          size={[0.66, 0.42, 0.22]}
          c="#10203d"
          r={0.12}
        />
        <Fillet at={[0, 0.77, 0]} size={[0.04, 0.23, 0.04]} c="#192943" />
        <Fillet
          at={[0, 0.91, 0]}
          size={[0.14, 0.14, 0.14]}
          r={0.07}
          c="#ff781b"
          lit={0.45}
        />
        {sides.map((d) => (
          <group key={d}>
            <Fillet
              at={[d * 0.137, 0.47, 0.335]}
              size={[0.08, 0.155, 0.045]}
              c="#4effff"
              lit={1.1}
            />
            <Fillet
              at={[d * 0.365, 0.41, 0]}
              size={[0.14, 0.23, 0.25]}
              c="#1865e4"
            />
            <Fillet
              at={[d * 0.318, 0, 0]}
              size={[0.151, 0.32, 0.23]}
              c="#e2faff"
            />
            <Fillet
              at={[d * 0.145, -0.226, 0.04]}
              size={[0.22, 0.16, 0.29]}
              c="#172951"
            />
          </group>
        ))}
      </group>
    </group>
  );
}
function Island({ board: b, route, visit, reduced }: GameSceneProps) {
  const waves = useMemo(
    () =>
      seq(97).map((i) => ({
        at: [(rand(i) - 0.5) * 14, -0.54, (rand(i + 400) - 0.5) * 9] as XYZ,
        size: [0.09 + 0.45 * rand(i + 45), 0.014, 0.045] as XYZ,
        c: i % 4 ? "#77ebf4" : "#c7faff",
      })),
    [],
  );
  return (
    <>
      <Sky top="#168ecd" bottom="#08acba" accent="#6beaff" mode={2} />
      <group rotation={[0.45, 0, 0]} position={[0, -0.25, 0]}>
        <Batch parts={waves} round lit />
        <Aura at={[0, -0.56, 0]} size={[9, 8]} c="#00337e" floor />
        <Palm at={[-3.76, -0.55, -0.94]} scale={0.92} />
        <Palm at={[3.61, -0.52, 1.49]} scale={0.85} />
        <Palm at={[-4.62, -0.54, 1.97]} scale={0.54} />
        <Palm at={[4.7, -0.5, -1.85]} scale={0.57} />
        <Fillet
          at={[0, -0.5, 0]}
          size={[4.78, 0.1, 4.71]}
          c="#bafff6"
          r={0.22}
        />
        <Fillet at={[0, -0.42, 0]} size={[4.61, 0.21, 4.55]} c="#ffcf78" />
        <Fillet at={[0, -0.27, 0]} size={[4.27, 0.37, 4.27]} c="#a46543" />
        <Fillet at={[0, -0.124, 0]} size={[4.2, 0.144, 4.2]} c="#218652" />
        {seq(16).map((i) => {
          const goal = i === b.stage.goal,
            rock = b.stage.rocks.includes(i);
          return (
            <group
              key={i}
              position={[(i % 4) - 1.5, 0, Math.floor(i / 4) - 1.5]}
              onClick={(e) => {
                e.stopPropagation();
                visit(i);
              }}
            >
              <Fillet
                at={[0, -0.052, 0]}
                size={[0.963, 0.155, 0.963]}
                c={
                  goal
                    ? "#ffc944"
                    : (i + Math.floor(i / 4)) % 2
                      ? "#71ce5a"
                      : "#ade75c"
                }
              />
              {rock && (
                <>
                  <Aura
                    at={[0, 0.031, 0]}
                    size={[1.5, 1.28]}
                    floor
                    c="#173353"
                  />
                  {[0, 1].map((k) => (
                    <mesh
                      key={k}
                      position={[
                        k ? 0.24 : -0.08,
                        k ? 0.12 : 0.29,
                        k ? 0.17 : -0.08,
                      ]}
                      rotation={[0.12, i, 0.32]}
                    >
                      <dodecahedronGeometry args={[k ? 0.23 : 0.439]} />
                      <meshStandardMaterial
                        color={k ? "#738695" : "#505e79"}
                        flatShading
                      />
                    </mesh>
                  ))}
                </>
              )}
              {route.includes(i) && (
                <mesh position={[0, 0.041, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <circleGeometry args={[0.138, 24]} />
                  <meshBasicMaterial color="#0a4997" />
                </mesh>
              )}
              {goal && (
                <>
                  <Fillet
                    at={[-0.23, 0.55, 0]}
                    size={[0.067, 1.1, 0.067]}
                    c="#513744"
                  />
                  <Fillet
                    at={[0.06, 0.9, 0]}
                    size={[0.62, 0.39, 0.088]}
                    c="#fb3c3d"
                  />
                  <Fillet
                    at={[-0.23, 1.15, 0]}
                    size={[0.145, 0.145, 0.145]}
                    c="#ffb222"
                  />
                </>
              )}
            </group>
          );
        })}
        <Bot position={b.position} still={reduced} />
      </group>
    </>
  );
}
function Brick({
  y,
  color,
  still,
}: {
  y: number;
  color: string;
  still: boolean;
}) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (ref.current)
      ref.current.position.y +=
        (y - ref.current.position.y) *
        (still ? 1 : 1 - Math.exp(-Math.min(dt, 0.08) * 17));
  });
  return (
    <group ref={ref} position={[0, y + (still ? 0 : 0.5), 0]}>
      <Fillet size={[1, 1, 1]} c={color} r={0.107} />
      <Fillet
        at={[0, 0, 0.505]}
        size={[0.67, 0.67, 0.012]}
        c={color}
        lit={0.18}
      />
      {sides.map((d) => (
        <mesh key={d} position={[d * 0.222, 0.505, 0]}>
          <cylinderGeometry args={[0.138, 0.138, 0.068, 20]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
    </group>
  );
}
function Towers({ board: b, choose, reduced }: GameSceneProps) {
  return (
    <>
      <Sky top="#171949" bottom="#4145a2" accent="#527afa" />
      <group position={[0, -1.54, 0]} rotation={[0, -0.19, 0]}>
        <gridHelper
          args={[38, 38, "#868cf9", "#5659ad"]}
          position={[0, -0.72, 0]}
        />
        <Aura
          floor
          at={[0, -0.71, 0]}
          size={[15, 6.6]}
          c="#101144"
          opacity={1}
        />
        <Fillet
          at={[0, -0.425, 0]}
          size={[7.81, 0.34, 2.72]}
          c="#192352"
          r={0.17}
        />
        <Fillet
          at={[0, -0.26, 0]}
          size={[7.84, 0.078, 2.74]}
          c="#8cf2ff"
          lit={0.75}
        />
        <Fillet
          at={[0, -0.131, 0]}
          size={[7.9, 0.24, 2.8]}
          c="#c3d9f7"
          r={0.12}
        />
        {b.blocks.map((n, i) => {
          const color = palette[i];
          return (
            <group
              key={i}
              position={[(i - 1.5) * 1.86, 0, 0]}
              onClick={(e) => {
                e.stopPropagation();
                choose(i);
              }}
            >
              <Fillet at={[0, 0.04, 0]} size={[1.6, 0.145, 1.75]} c="#263661" />
              <Fillet
                at={[0, 0.145, 0]}
                size={[1.43, 0.1, 1.57]}
                c={color}
                lit={0.21}
              />
              <Aura
                floor
                at={[0, 0.2, 0]}
                size={[1.85, 1.85]}
                c="#17183d"
                opacity={0.55}
              />
              {seq(n).map((j) => (
                <Brick
                  key={j}
                  y={0.71 + j * 1.034}
                  color={color}
                  still={reduced}
                />
              ))}
              {seq(b.stage.target[i]).map((j) => (
                <React.Fragment key={j}>
                  {j >= n && (
                    <mesh position={[0, 0.71 + j * 1.034, 0]}>
                      <boxGeometry args={[1, 1, 1]} />
                      <meshBasicMaterial
                        color={color}
                        transparent
                        opacity={0.14}
                        depthWrite={false}
                      />
                      <lineSegments>
                        <edgesGeometry args={[cube]} />
                        <lineBasicMaterial color={color} />
                      </lineSegments>
                    </mesh>
                  )}
                  <Fillet
                    at={[
                      (j - (b.stage.target[i] - 1) * 0.5) * 0.264,
                      0.023,
                      1.096,
                    ]}
                    size={[0.183, 0.075, 0.2]}
                    c={j < n ? color : "#283565"}
                  />
                </React.Fragment>
              ))}
            </group>
          );
        })}
      </group>
    </>
  );
}

const cube = new BoxGeometry();
function Confetti({ still }: { still: boolean }) {
  const group = useRef<Group>(null);
  const time = useRef(0);
  useFrame((_, dt) => {
    if (!group.current || still) return;
    time.current = Math.min(1, time.current + Math.min(0.08, dt) * 0.85);
    group.current.position.y =
      -5 * time.current * time.current + 6 * time.current - 1;
    group.current.rotation.z = time.current * 0.18;
  });
  const pieces = useMemo(
    () =>
      seq(77).map((i) => ({
        at: [
          (i % 2 ? 1 : -1) * (2.3 + rand(i) * 2.4),
          rand(i + 8) * 4.7 - 2,
          1.5,
        ] as XYZ,
        rot: [i, 0, i * 1.45] as XYZ,
        size: [0.092, 0.206, 0.024] as XYZ,
        c: palette[i % 4],
      })),
    [],
  );
  return (
    <group ref={group}>
      <Batch parts={pieces} lit />
    </group>
  );
}
export function GameScene(props: GameSceneProps) {
  const { board: b, reduced } = props;
  const [active, wake] = React.useState(true);
  React.useEffect(() => {
    if (props.ambient !== false || reduced) return;
    wake(true);
    const timeout = setTimeout(() => wake(false), 1450);
    return () => clearTimeout(timeout);
  }, [b.pick, b.won, b.position, b.blocks, props.ambient, reduced]);
  return (
    <>
      <Lights />
      <Motion still={reduced || !active} />
      {b.game === "orbit" ? (
        <Orbit board={b} choose={props.choose} still={reduced} />
      ) : b.game === "robot" ? (
        <Island {...props} />
      ) : (
        <Towers {...props} />
      )}
      {b.won && <Confetti still={reduced} />}
    </>
  );
}
