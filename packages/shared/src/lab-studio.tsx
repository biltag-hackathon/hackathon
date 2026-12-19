import React from "react";
import { Color, DoubleSide } from "three";
import {
  Aura,
  Batch,
  Fillet,
  Lights,
  rand,
  seq,
  Sky,
  type XYZ,
} from "./render-kit";
export function LabStudio({
  accent,
  radius,
  base,
}: {
  accent: string;
  radius: number;
  base: number;
}) {
  return (
    <>
      <Sky top="#071531" bottom="#113c65" accent={accent} />
      <Lights />
      <pointLight position={[0, 3, -3]} intensity={32} color={accent} />
      <group rotation={[0, 0.322, 0]}>
        <gridHelper
          args={[40, 40, "#5892cc", "#2c628a"]}
          position={[0, base - 0.28, 0]}
        />
        <Aura
          at={[0, base - 0.27, 0]}
          size={[radius * 3.7, radius * 3.4]}
          floor
          c="#020519"
          opacity={1}
        />
        {[-1, 1].map((d) => (
          <group key={d} position={[d * 4.5, 0, -3.1]}>
            {seq(7).map((i) => (
              <group key={i} position={[(i - 3) * 0.75, 0, -rand(i) * 1.3]}>
                <Fillet
                  at={[0, base + 0.9, 0]}
                  size={[0.3, 2.4 + rand(i) * 2, 0.31]}
                  c="#183b67"
                />
                <mesh position={[0, base + 1, 0]}>
                  <boxGeometry args={[0.045, 2.27 + rand(i) * 2, 0.34]} />
                  <meshBasicMaterial
                    color={accent}
                    transparent
                    opacity={0.36}
                  />
                </mesh>
              </group>
            ))}
            <Aura at={[0, 0, 1.1]} size={[6, 6]} c={accent} opacity={0.24} />
          </group>
        ))}
        <Batch
          round
          lit
          parts={seq(53).map((i) => {
            const d = 0.019 + rand(i + 29) * 0.064;
            return {
              at: [rand(i) * 14 - 7, rand(i + 7) * 5 - 1.85, -2.5],
              size: [d, d, d],
              c: i % 3 ? accent : "#b3eaff",
            };
          })}
        />
      </group>
      <group position={[0, base, 0]}>
        <mesh>
          <cylinderGeometry args={[radius, radius - 0.06, 0.37, 96]} />
          <meshStandardMaterial
            color="#223357"
            metalness={0.48}
            roughness={0.29}
          />
        </mesh>
        <mesh position={[0, 0.035, 0]}>
          <cylinderGeometry args={[radius + 0.007, radius + 0.007, 0.04, 96]} />
          <meshBasicMaterial color={accent} />
        </mesh>
        <mesh position={[0, 0.194, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius - 0.18, radius - 0.15, 96]} />
          <meshBasicMaterial color={accent} />
        </mesh>
      </group>
    </>
  );
}
export function Glass({ h, r, y = 0 }: { h: number; r: number; y?: number }) {
  return (
    <group position={[0, y, 0]}>
      <mesh position={[0, h * 0.5, 0]} renderOrder={3}>
        <cylinderGeometry args={[r, r, h, 80, 1, true]} />
        <shaderMaterial
          transparent
          side={DoubleSide}
          depthWrite={false}
          uniforms={{ tint: { value: new Color("#befbff") } }}
          vertexShader="varying vec3 n;void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
          fragmentShader={`uniform vec3 tint;varying vec3 n;
 void main(){
 vec3 N=normalize(n);
 float rim=pow(max(0.,1.-abs(N.z)),3.);
 float streak=pow(max(0.,dot(N,normalize(vec3(-.7,.23,.68)))),130.)*.52+
 pow(max(0.,dot(N,normalize(vec3(.85,.16,.47)))),250.)*.72;
 gl_FragColor=vec4(tint,.032+rim*.68+streak);
 #include <colorspace_fragment>
 }`}
        />
      </mesh>
      {[0.06, h].map((a) => (
        <mesh key={a} rotation={[-Math.PI / 2, 0, 0]} position={[0, a, 0]}>
          <torusGeometry args={[r, 0.036, 9, 64]} />
          <meshStandardMaterial
            color="#d8feff"
            metalness={0.24}
            roughness={0.17}
            emissive="#a3f4ff"
            emissiveIntensity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}
export function Face({ at, value }: { at: XYZ; value: number }) {
  const characters = value.toFixed(2).split("");
  const segments = [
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
  const parts = characters.flatMap((s, i) =>
    Array.from(s === "." ? "." : s === "-" ? "g" : segments[+s], (bit) => {
      const [x, y] = (
        {
          a: [0, 1],
          b: [1, 0.5],
          c: [1, -0.5],
          d: [0, -1],
          e: [-1, -0.5],
          f: [-1, 0.5],
          g: [0, 0],
          ".": [0, -1],
        } as Record<string, number[]>
      )[bit];
      return {
        at: [
          (i - (characters.length - 1) * 0.5) * 0.19 + x * 0.06,
          y * 0.096,
          0.035,
        ] as XYZ,
        size: (bit === "."
          ? [0.038, 0.038, 0.02]
          : x
            ? [0.028, 0.083, 0.018]
            : [0.103, 0.023, 0.018]) as XYZ,
        c: "#58ffcb",
      };
    }),
  );
  return (
    <group position={at} rotation={[-0.32, 0, 0]}>
      <Fillet size={[1.64, 0.337, 0.061]} c="#041831" />
      <Batch parts={parts} lit />
    </group>
  );
}
