import React from "react";
import { LabStudio, Glass, Face } from "./lab-studio";
import { Fillet, Aura } from "./render-kit";
import { Ball, Block, Drum } from "./lab-scene";
import type { BenchSceneProps } from "./workshop-art";
import { materials } from "./workshop";

const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
const colors = ["#31e8bf", "#ffba32", "#ef5f93", "#afaaff"];
function Ring({
  r,
  y,
  color,
  size = 0.034,
}: {
  r: number;
  y: number;
  color: string;
  size?: number;
}) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
      <torusGeometry args={[r, size, 8, 48]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
export function BenchScene({
  mix,
  angle,
  frame: t,
  result: r,
}: BenchSceneProps) {
  const h = r.fill ? 0.17 + r.fill * 2.15 : 0,
    oil = h * r.oilFraction;
  const magic = r.effect === "smile" || r.effect === "wave",
    water = "#b7ecff";
  const twirl = (1 - t) * Math.PI * 3;
  return (
    <>
      <LabStudio accent="#2cced6" radius={3.06} base={-1.83} />
      <group
        rotation={[0, angle + 0.18, 0]}
        position={[0, -1.135, 0]}
        scale={0.966}
      >
        <Aura floor at={[0, -0.505, 0]} size={[5, 4.7]} c="#020d23" />
        <Fillet
          at={[0, -0.343, 0]}
          size={[3.24, 0.41, 2.81]}
          c="#bddcef"
          r={0.14}
        />
        <Fillet
          at={[0, -0.223, 0]}
          size={[3.18, 0.21, 2.73]}
          c="#effaff"
          r={0.12}
        />
        <Face at={[0, -0.297, 1.425]} value={r.reading} />
        <Fillet
          at={[-1.136, -0.28, 1.39]}
          size={[0.265, 0.16, 0.1]}
          c="#2179b6"
        />
        <Fillet
          at={[1.136, -0.28, 1.39]}
          size={[0.265, 0.16, 0.1]}
          c="#ff9222"
        />
        <Drum pos={[0, -0.07, 0]} r={1.23} h={0.16} color="#395778" />
        <Ring r={1.208} y={0} color="#6fedee" />
        <Glass h={2.61} r={1.045} />
        {seq(10).map((i) => (
          <Block
            key={i}
            pos={[0, 0.31 + i * 0.22, 1.06]}
            size={[i % 2 ? 0.18 : 0.36, 0.024, 0.02]}
            color="#eefcff"
          />
        ))}
        {h > oil && (
          <Drum
            pos={[0, (h - oil) / 2 + 0.04, 0]}
            r={1}
            h={h - oil}
            color={r.color}
            opacity={0.92}
          />
        )}
        {oil > 0 && (
          <Drum
            pos={[0, h - oil / 2 + 0.04, 0]}
            r={1}
            h={oil}
            color="#ffc136"
            opacity={0.96}
          />
        )}
        {h > 0 && (
          <Ring
            y={h + 0.04}
            r={0.978}
            color={oil ? "#ffe290" : "#adfbff"}
            size={0.016}
          />
        )}
        {r.dyes.length > 1 &&
          (!mix.mixed || t < 1) &&
          seq(14).map((i) => {
            const a = i * 2.4 + twirl;
            return (
              <Ball
                key={"dye" + i}
                pos={[
                  0.8 * Math.cos(a),
                  h + 0.06 + 0.05 * Math.sin(a),
                  0.8 * Math.sin(a),
                ]}
                color={materials[r.dyes[i % r.dyes.length]].color}
                r={0.09}
              />
            );
          })}
        {r.grains.map((k, j) =>
          seq(3).map((i) => {
            const a = i * 2.1 + j * 0.87 + twirl;
            const y =
              materials[k].kind === "float" && r.volume
                ? h + 0.1
                : 0.15 + (j % 3) * 0.12 + Math.sin(t * Math.PI) * 0.65;
            return (
              <Ball
                key={k + i}
                pos={[Math.cos(a) * 0.78, y, Math.sin(a) * 0.78]}
                color={materials[k].color}
                r={0.115}
              />
            );
          }),
        )}
        <group position={[-2.14, 0, 0.1]} rotation={[0, 0.18, 0]}>
          <Fillet at={[0, -0.43, 0]} size={[1.43, 0.16, 0.67]} c="#ecfaff" />
          {[-1, 1].map((d) => (
            <Fillet
              key={d}
              at={[d * 0.648, 0.014, 0.15]}
              size={[0.056, 0.848, 0.079]}
              c="#5986be"
            />
          ))}
          <Aura at={[0, -0.5, 0]} floor c="#070d23" size={[2.5, 1.16]} />
          {seq(3).map((i) => (
            <group key={i} position={[(i - 1) * 0.44, 0, 0]}>
              <Glass y={-0.29} h={1.83} r={0.187} />
              <Drum
                pos={[0, 0.13 + i * 0.08, 0]}
                r={0.154}
                h={0.8 + i * 0.16}
                color={colors[i]}
              />
              <Ring y={1.5} r={0.19} color={water} />
            </group>
          ))}
          <Block
            pos={[0, 0.37, 0.22]}
            size={[1.45, 0.13, 0.12]}
            color="#a9d5e9"
          />
        </group>
        <group position={[2.25, 0, 0.25]}>
          <Aura floor at={[0, -0.5, 0]} size={[2, 1.8]} c="#020b33" />
          <mesh position={[0, 0.09, 0]}>
            <sphereGeometry args={[0.643, 40, 24]} />
            <meshStandardMaterial
              color="#acf7ff"
              transparent
              opacity={0.22}
              roughness={0.1}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0, 0.092, 0]} rotation={[Math.PI, 0, 0]}>
            <sphereGeometry args={[0.61, 40, 20, 0, 2 * Math.PI, 0, 1.85]} />
            <meshStandardMaterial
              color="#904bf1"
              emissive="#7325e5"
              emissiveIntensity={0.48}
            />
          </mesh>
          <Drum pos={[0, 0.253, 0]} r={0.588} h={0.025} color="#d094ff" />
          <Glass y={0.658} h={0.82} r={0.205} />
          <Drum pos={[0, 1.424, 0]} r={0.171} h={0.29} color="#ff984a" />
          <Ring r={0.218} y={1.49} color="#91dbff" />
        </group>
        {(r.effect === "smile" || r.effect === "foam") &&
          seq(16).map((i) => (
            <Ball
              key={i}
              pos={[
                0.76 * Math.cos(i * 2 + twirl),
                h + 0.08 + ((i * 0.39 + t * 1.8) % 1) * (2.9 - h),
                0.76 * Math.sin(i * 2 + twirl),
              ]}
              r={0.06 + (i % 4) * 0.039}
              color="#c2fff5"
            />
          ))}
        {magic &&
          seq(21).map((i) => {
            const a = i * 2.4 + t,
              rad = (1 - (1 - t) ** 3) * (1.3 + (i % 4) * 0.34);
            return (
              <Block
                key={i}
                pos={[
                  rad * Math.cos(a),
                  2.64 + Math.sin(a * 4) * rad * 0.43,
                  rad * Math.sin(a),
                ]}
                size={[0.09, 0.18, 0.08]}
                tilt={a}
                color={colors[i % 4]}
              />
            );
          })}
        {r.effect === "wave" &&
          seq(3).map((i) => (
            <Ring
              key={i}
              y={2.5 + 0.29 * i}
              r={(1.25 + i * 0.5) * (0.2 + 0.8 * t)}
              color={colors[i]}
              size={0.055}
            />
          ))}
        {r.effect === "smile" && (
          <group
            rotation={[0, 0.14 - angle, 0]}
            position={[0, 2.92 - (1 - t) ** 2, 0]}
          >
            {[-1, 0, 1].map((i) => (
              <Ball
                key={i}
                pos={[i * 0.48, i === 0 ? 0.18 : 0, 0]}
                r={i === 0 ? 0.58 : 0.46}
                color="#fffbee"
              />
            ))}
            {[-1, 1].map((i) => (
              <group key={i}>
                <Ball pos={[i * 0.22, 0.21, 0.55]} r={0.078} color="#132b45" />
                <Ball pos={[i * 0.5, 0.01, 0.46]} r={0.088} color="#ff77aa" />
                <Ball
                  pos={[i * 0.203, 0.233, 0.627]}
                  r={0.018}
                  color="#ffffff"
                />
              </group>
            ))}
            <mesh
              position={[0, 0.092, 0.579]}
              rotation={[0, 0, Math.PI + 0.18]}
            >
              <torusGeometry args={[0.143, 0.035, 12, 36, Math.PI - 0.36]} />
              <meshBasicMaterial color="#172747" />
            </mesh>
          </group>
        )}
      </group>
    </>
  );
}
