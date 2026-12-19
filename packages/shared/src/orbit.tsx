import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, Group } from "three";
import { type Board, palette } from "./games";
import {
  Aura,
  Batch,
  Fillet,
  Float,
  rand,
  seq,
  sides,
  Sky,
  type XYZ,
} from "./render-kit";

function Planet({
  at,
  r,
  c,
  ring = false,
}: {
  at: XYZ;
  r: number;
  c: string;
  ring?: boolean;
}) {
  return (
    <group position={at} rotation={[0.24, 0.02, 0.26]}>
      <Aura at={[0, 0, -0.18]} size={[r * 4.6, r * 4.6]} c={c} />
      <mesh>
        <sphereGeometry args={[r, 64, 42]} />
        <shaderMaterial
          uniforms={{ tint: { value: new Color(c) } }}
          vertexShader="varying vec3 n; varying vec2 v;void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
          fragmentShader={`varying vec3 n;varying vec2 v;uniform vec3 tint;
 void main(){
 vec3 N=normalize(n);
 float f=v.y+.012*sin(17.*v.x+6.*v.y)+.005*cos(56.*v.x);
 float bands=.71+.14*sin(f*37.)+.08*cos(f*103.)+.045*sin(f*243.);
 float day=smoothstep(-.36,.84,dot(N,normalize(vec3(.7,.6,.2))));
 vec3 col=mix(vec3(.014,.009,.064),tint*bands,day)+pow(1.-max(0.,N.z),3.)*(tint+vec3(.18,.22,.4));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}
        />
      </mesh>
      {ring &&
        [1.22, 1.31, 1.53, 1.62].map((s, i) => (
          <mesh key={s} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry
              args={[r * s, r * (s + (i === 1 ? 0.19 : 0.035)), 96]}
            />
            <meshBasicMaterial
              color={i === 1 ? "#ffc698" : "#ffd7ee"}
              side={2}
              transparent
              opacity={i === 1 ? 0.72 : 0.52}
            />
          </mesh>
        ))}
    </group>
  );
}
const digits = [
  "abcdef",
  "bc",
  "abdeg",
  "abcdg",
  "bcfg",
  "acdfg",
  "acdefg",
  "abc",
  "abcdefg",
  "abcdfg",
];
function NumberLights({ value }: { value: number }) {
  const parts = useMemo(() => {
    const str = String(value);
    return str.split("").flatMap((d, i) =>
      Array.from(digits[Number(d)], (s) => {
        const [x, y] = (
          {
            a: [0, 1],
            b: [1, 0.5],
            c: [1, -0.5],
            d: [0, -1],
            e: [-1, -0.5],
            f: [-1, 0.5],
            g: [0, 0],
          } as Record<string, number[]>
        )[s];
        return {
          at: [
            (i - (str.length - 1) / 2) * 0.58 + x * 0.207,
            y * 0.393,
            0.04,
          ] as XYZ,
          size: (x ? [0.099, 0.337, 0.06] : [0.35, 0.1, 0.06]) as XYZ,
          c: "#f6ffff",
        };
      }),
    );
  }, [value]);
  return <Batch parts={parts} lit />;
}
function Portal({
  i,
  value,
  active,
  won,
  choose,
  still,
}: {
  i: number;
  value: number;
  active: boolean;
  won: boolean;
  choose: () => void;
  still: boolean;
}) {
  const color = active ? (won ? "#60ffbd" : "#ff4c65") : palette[i];
  const rim = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (rim.current && !still)
      rim.current.rotation.z = clock.elapsedTime * (i === 1 ? -0.22 : 0.22);
  });
  return (
    <group
      position={[(i - 1) * 3.17, 0.38, 0]}
      onClick={(e) => {
        e.stopPropagation();
        choose();
      }}
    >
      <Aura at={[0, 0, -0.14]} size={[4.9, 4.9]} c={color} opacity={0.53} />
      <mesh position={[0, 0, -0.02]}>
        <circleGeometry args={[1.19, 72]} />
        <meshBasicMaterial color="#0b153b" transparent opacity={0.83} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.115, 0.119, 14, 72]} />
        <meshStandardMaterial
          color={color}
          metalness={0.28}
          roughness={0.25}
          emissive={color}
          emissiveIntensity={0.64}
        />
      </mesh>
      {[0.974, 1.12, 1.324].map((r, k) => (
        <mesh key={r} position={[0, 0, k === 1 ? 0.12 : 0]}>
          <torusGeometry args={[r, 0.014, 6, 80]} />
          <meshBasicMaterial color={k === 1 ? "#fcffff" : color} />
        </mesh>
      ))}
      <group ref={rim}>
        {seq(4).map((k) => (
          <group key={k} rotation={[0, 0, k * Math.PI * 0.5 + 0.44]}>
            <Fillet
              at={[1.16, 0, 0.03]}
              size={[0.35, 0.31, 0.31]}
              c="#29375e"
              metal={0.36}
            />
            <Fillet
              at={[1.17, 0, 0.19]}
              size={[0.17, 0.17, 0.05]}
              c={color}
              lit={1.3}
            />
          </group>
        ))}
      </group>
      <NumberLights value={value} />
    </group>
  );
}
function Craft({ board: b, still }: { board: Board; still: boolean }) {
  const g = useRef<Group>(null);
  useFrame(({ clock }, dt) => {
    const ship = g.current;
    if (!ship) return;
    const x = b.pick < 0 ? 0 : (b.pick - 1) * 3.17;
    const k = still ? 1 : 1 - Math.exp(-Math.min(dt, 0.08) * 7);
    ship.position.x += (x - ship.position.x) * k;
    ship.position.z += ((b.won ? -1.36 : 0.84) - ship.position.z) * k;
    ship.position.y += ((b.won ? 0.51 : -1.69) - ship.position.y) * k;
    ship.rotation.z = (ship.position.x - x) * 0.16;
    ship.rotation.x =
      0.65 + (still ? 0 : 0.07 * Math.cos(clock.elapsedTime * 2));
  });
  return (
    <group ref={g} position={[0, -1.69, 0.84]}>
      <Float still={still}>
        <mesh scale={[0.36, 1.04, 0.32]}>
          <sphereGeometry args={[1, 32, 24]} />
          <meshStandardMaterial
            color="#e1edff"
            metalness={0.21}
            roughness={0.32}
          />
        </mesh>
        <mesh position={[0, 0.33, 0.22]} scale={[0.25, 0.45, 0.19]}>
          <sphereGeometry args={[1, 28, 18]} />
          <meshStandardMaterial
            color="#174077"
            metalness={0.44}
            roughness={0.16}
            emissive="#137fac"
            emissiveIntensity={0.36}
          />
        </mesh>
        <Fillet size={[0.12, 0.46, 0.14]} at={[0, -0.3, 0.29]} c="#fd602b" />
        {sides.map((d) => (
          <group key={d}>
            <group position={[d * 0.51, -0.18, 0]} rotation={[0, 0, -d * 0.73]}>
              <Fillet size={[0.35, 1.18, 0.14]} c="#ff5934" r={0.07} />
              <Fillet
                at={[0, 0.27, 0.07]}
                size={[0.36, 0.11, 0.03]}
                c="#fff5dc"
              />
            </group>
            <Fillet
              at={[d * 0.71, -0.51, 0]}
              size={[0.21, 0.73, 0.23]}
              c="#b3cbec"
            />
            <Fillet
              at={[d * 0.71, -0.88, 0]}
              size={[0.18, 0.12, 0.21]}
              c="#66efff"
              lit={1.8}
            />
            <Aura at={[d * 0.71, -1, 0.02]} size={[0.7, 1.24]} c="#3edcff" />
          </group>
        ))}
        <Fillet at={[0, -0.78, 0]} size={[0.55, 0.22, 0.49]} c="#414774" />
        <mesh rotation={[0, 0, Math.PI]} position={[0, -1.13, 0]}>
          <coneGeometry args={[0.18, 0.65, 18]} />
          <meshBasicMaterial color="#fffedf" />
        </mesh>
        <Aura at={[0, -1.14, 0]} size={[1.45, 2]} c="#ff9854" />
      </Float>
    </group>
  );
}
export function Orbit({
  board: b,
  still,
  choose,
}: {
  board: Board;
  still: boolean;
  choose: (i: number) => void;
}) {
  const stars = useMemo(
    () =>
      seq(490).map((i) => {
        const d = 0.009 + 0.045 * rand(3 * i) ** 4;
        return {
          at: [
            rand(i + 4) * 22 - 11,
            rand(i + 78) * 13 - 6.5,
            -6 - rand(i) * 4,
          ] as XYZ,
          size: [d, d, d] as XYZ,
          c: ["#cbebff", "#8c95ff", "#ffeece"][i % 3],
        };
      }),
    [],
  );
  return (
    <>
      <Sky top="#100e39" bottom="#0a173a" accent="#8946ed" mode={1} />
      <group rotation={[-0.518, 0, 0]}>
        <Batch parts={stars} lit />
        <Planet at={[-5.48, 3.75, -3.5]} r={1.69} c="#ce72f8" ring />
        <Planet at={[5.2, 2.96, -2.6]} r={0.84} c="#21d6ff" />
        {sides.map((d) => (
          <group key={d} rotation={[0, 0, d * 0.58]}>
            {seq(6).map((i) => (
              <mesh key={i} position={[d * (2.26 + 0.48 * i), -4, -1]}>
                <boxGeometry args={[0.018, 4.65, 0.01]} />
                <meshBasicMaterial color="#8e83ff" transparent opacity={0.41} />
              </mesh>
            ))}
          </group>
        ))}
        {b.stage.choices.map((value, i) => (
          <Portal
            key={i}
            i={i}
            active={b.pick === i}
            value={value}
            won={b.won}
            still={still}
            choose={() => choose(i)}
          />
        ))}
        <Craft board={b} still={still} />
      </group>
    </>
  );
}
