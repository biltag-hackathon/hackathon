import React from "react";
import { LabStudio, Glass } from "./lab-studio";
import { Fillet, Aura, Batch, seq, type XYZ } from "./render-kit";
import { measure, values } from "./lab";
import type { SceneProps } from "./lab-figure";

const ink = "#24434b";
export function Block({
  pos,
  size,
  color,
  tilt = 0,
}: {
  pos: XYZ;
  size: XYZ;
  color: string;
  tilt?: number;
}) {
  return (
    <group position={pos} rotation={[0, 0, tilt]}>
      <Fillet
        size={size}
        c={color}
        r={Math.min(0.076, Math.min(...size) / 3)}
      />
    </group>
  );
}
export function Drum({
  pos,
  r,
  h,
  color,
  opacity = 1,
}: {
  pos: XYZ;
  r: number;
  h: number;
  color: string;
  opacity?: number;
}) {
  return (
    <mesh position={pos}>
      <cylinderGeometry args={[r, r, h, 40]} />
      <meshStandardMaterial
        color={color}
        transparent={opacity < 1}
        depthWrite={opacity === 1}
        opacity={opacity}
      />
    </mesh>
  );
}
export function Ball({
  pos,
  r,
  color,
  glow = 0,
}: {
  pos: XYZ;
  r: number;
  color: string;
  glow?: number;
}) {
  return (
    <mesh position={pos}>
      <sphereGeometry args={[r, 28, 20]} />
      <meshStandardMaterial
        roughness={0.35}
        color={color}
        emissive={color}
        emissiveIntensity={glow}
      />
    </mesh>
  );
}

export function LabScene({ run, frame, angle }: SceneProps) {
  const { id, setting, closed } = run,
    [x, y] = values(id, setting),
    result = measure(id, setting, closed);
  return (
    <>
      <LabStudio
        accent={
          {
            fall: "#46b4ff",
            leaf: "#31d5aa",
            solution: "#a990ff",
            circuit: "#ffa25b",
          }[id]
        }
        radius={2.48}
        base={-1.723}
      />
      <group rotation={[0, angle, 0]} position={[0, -1.48, 0]} scale={1.06}>
        <Drum
          pos={[0, -0.011, 0]}
          r={2.12}
          h={0.082}
          color={id === "fall" && setting[1] === 1 ? "#8883ad" : "#a8c9e7"}
        />
        <Aura
          at={[0, 0.039, 0]}
          size={[5.2, 4.36]}
          floor
          c="#172548"
          opacity={0.66}
        />
        {id === "fall" ? (
          <>
            <Fillet at={[-1.1, 0.15, 0]} size={[0.61, 0.23, 0.7]} c="#233960" />
            <Fillet
              at={[-1.1, 3.37, 0]}
              size={[0.33, 0.128, 0.33]}
              c="#ffc04c"
            />
            <Aura
              floor
              at={[0, 0.183, 0]}
              size={[1.3, 1.2]}
              c="#451d24"
              opacity={0.78 - 0.45 * (1 - frame)}
            />
            <Batch
              lit
              parts={seq(13).map((i) => ({
                at: [0, 0.45 + (((2.75 * x) / 20) * i) / 13, 0],
                size: [0.042, 0.068, 0.042],
                c: "#fff4ad",
              }))}
            />
            <Drum pos={[0, 0.09, 0]} r={0.9} h={0.08} color="#6789a4" />
            <Drum pos={[0, 0.15, 0]} r={0.63} h={0.05} color="#fff2ca" />
            <Block
              pos={[-1.1, 1.68, 0]}
              size={[0.24, 3.3, 0.24]}
              color="#145795"
            />
            {seq(11).map((i) => (
              <Block
                key={i}
                pos={[-1.03, 0.38 + i * 0.275, 0.14]}
                size={[i % 5 ? 0.16 : 0.32, 0.027, 0.03]}
                color="#fffae5"
              />
            ))}
            <Block
              pos={[-0.56, 0.38 + (2.75 * x) / 20, -0.24]}
              size={[1.2, 0.075, 0.12]}
              color={ink}
            />
            <Ball
              pos={[0, 0.45 + ((2.75 * x) / 20) * (1 - frame ** 2), 0]}
              r={0.27}
              color="#ff6029"
            />
            <Aura
              at={[1.35, 1.98, -0.94]}
              size={[2.6, 2.6]}
              c={setting[1] ? "#c0bcff" : "#48e1ff"}
            />
            <mesh position={[1.35, 1.98, -0.64]}>
              <sphereGeometry args={[0.63, 56, 36]} />
              <shaderMaterial
                uniforms={{ moon: { value: setting[1] } }}
                vertexShader="varying vec3 n;varying vec3 p;void main(){p=normal;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
                fragmentShader={`varying vec3 n;varying vec3 p;uniform float moon;
              void main(){
              vec3 q=normalize(p);
              float h=sin(7.*q.x+1.3*sin(7.*q.y))+cos(q.z*9.)+.36*sin(11.*q.y+q.x*12.)+.19*cos(q.x*25.+q.z*26.);
              vec3 c=mix(vec3(.012,.2,.69),vec3(.08,.64,.24),smoothstep(.16,.22,h));
              if(abs(q.y)>.88)c=vec3(.88,.97,1.);
              if(moon>.5)c=vec3(.52,.55,.71)*(.83+.16*h);
              vec3 N=normalize(n);
              gl_FragColor=vec4(c*(.42+.87*max(0.,dot(N,normalize(vec3(-1.,1.,.8)))))+.4*pow(1.-abs(N.z),2.),1.);
              #include <colorspace_fragment>
              }`}
              />
            </mesh>
          </>
        ) : id === "solution" ? (
          <>
            <Drum pos={[0, 0.1, 0]} r={1.09} h={0.12} color="#b3c1df" />
            <Drum
              pos={[0, 0.16 + x * 1.28, 0]}
              r={1.03}
              h={2.56 * x}
              color="#5e21d8"
              opacity={Math.min(0.91, 0.47 + result * 0.039)}
            />
            <Glass h={3.02} r={1.09} y={0.06} />
            <Drum
              pos={[0, 0.17 + 2.56 * x, 0]}
              r={1.026}
              h={0.017}
              color="#bd97fa"
              opacity={0.66}
            />
            {seq(10).map((i) => (
              <Block
                key={i}
                pos={[0.24, 0.41 + i * 0.256, 1.07]}
                size={[i % 2 ? 0.33 : 0.17, 0.032, 0.042]}
                color={ink}
              />
            ))}
            {seq(y * 7).map((i) => (
              <Ball
                key={i}
                pos={[
                  0.74 * Math.cos(2.4 * i + frame * 4),
                  0.26 +
                    (0.5 + 0.48 * Math.sin(2.73 * i + frame * 6)) *
                      (2.56 * x - 0.2),
                  0.74 * Math.sin(2.4 * i + frame * 4),
                ]}
                r={0.065}
                color="#ffd7ff"
              />
            ))}
          </>
        ) : id === "leaf" ? (
          <>
            <mesh position={[0, 0.48, 0]}>
              <cylinderGeometry args={[0.96, 0.71, 0.85, 40]} />
              <meshStandardMaterial color="#ea6235" />
            </mesh>
            <Drum pos={[0, 0.9, 0]} r={1} h={0.18} color="#ff9866" />
            <Drum pos={[0, 1, 0]} r={0.88} h={0.05} color="#5b402f" />
            <Batch
              round
              parts={seq(27).map((i) => ({
                at: [
                  Math.sin(i * 2.4) * (0.28 + (i % 6) * 0.092),
                  1.034,
                  Math.cos(i * 2.4) * (0.28 + (i % 6) * 0.092),
                ],
                size: [0.146, 0.093, 0.11],
                c: i % 2 ? "#86442c" : "#ba7750",
              }))}
            />
            <Aura
              at={[1.46, 2.94, -0.73]}
              size={[2.84, 2.84]}
              c="#ffbd28"
              opacity={x / 114}
            />
            <Drum pos={[0, 1.8, 0]} r={0.058} h={1.66} color="#196946" />
            {seq(y).map((i) => (
              <group
                key={i}
                position={[0, 1.35 + i * 0.57, 0]}
                rotation={[0, i * 0.68 - 0.25, i % 2 ? 0.54 : 2.6]}
              >
                <mesh scale={[0.91, 0.16, 0.51]} position={[0.85, 0, 0]}>
                  <sphereGeometry args={[1, 24, 14]} />
                  <meshStandardMaterial color={x ? "#39d65c" : "#27614a"} />
                </mesh>
                <Block
                  pos={[0.83, 0.115, 0]}
                  size={[1.43, 0.028, 0.034]}
                  color="#b6e674"
                />
              </group>
            ))}
            <Ball
              pos={[1.46, 2.94, -0.6]}
              r={0.46}
              color={x ? "#ffb52e" : "#8895aa"}
              glow={x / 100}
            />
            <pointLight
              position={[1.46, 2.94, -0.6]}
              color="#ffdf84"
              intensity={x / 10}
            />
            {seq(Math.round(result / 3)).map((i) => (
              <Ball
                key={i}
                pos={[
                  -1.54 + 0.16 * Math.sin(i * 2),
                  1.05 + i * 0.24 + 0.24 * frame,
                  0.38,
                ]}
                r={0.075}
                color="#6bc4be"
              />
            ))}
          </>
        ) : (
          <group rotation={[0.38, 0, 0]} position={[0, 0.77, 0]}>
            <Block pos={[0, 0, 0]} size={[3.84, 0.2, 3.12]} color="#07655f" />
            <Batch
              parts={seq(75).map((i) => ({
                at: [
                  (i % 15) * 0.218 - 1.527,
                  0.101,
                  Math.floor(i / 15) * 0.38 - 0.79,
                ],
                size: [0.036, 0.014, 0.036],
                c: "#66b59e",
              }))}
            />
            {[-1, 1].flatMap((i) =>
              [-1, 1].map((j) => (
                <Drum
                  key={i + ":" + j}
                  pos={[i * 1.78, 0.12, j * 1.38]}
                  r={0.068}
                  h={0.035}
                  color="#fcf7ed"
                />
              )),
            )}
            {[-1, 1].map((i) => (
              <Block
                key={i}
                pos={[i * 1.5, 0.16, 0]}
                size={[0.08, 0.1, 2.47]}
                color="#ffd26b"
              />
            ))}
            <Block pos={[0, 0.16, 1.2]} size={[3, 0.1, 0.09]} color="#ffd26b" />
            <Block
              pos={[-1.31, 0.16, -1.2]}
              size={[0.4, 0.1, 0.1]}
              color="#ffd26b"
            />
            <Block
              pos={[0.61, 0.16, -1.2]}
              size={[1.81, 0.1, 0.1]}
              color="#ffd26b"
            />
            <Block
              pos={[-0.72, closed ? 0.22 : 0.51, -1.2]}
              size={[0.98, 0.12, 0.19]}
              color="#f87b49"
              tilt={closed ? 0 : 0.76}
            />
            <Block
              pos={[0.78, 0.31, -1.2]}
              size={[0.8, 0.38, 0.42]}
              color="#f8d7a0"
            />
            {seq(3).map((i) => (
              <Block
                key={i}
                pos={[0.55 + i * 0.22, 0.31, -1.2]}
                size={[0.065, 0.4, 0.44]}
                color={["#ba572b", "#5a43bc", "#303237"][(i + setting[0]) % 3]}
              />
            ))}
            <Block
              pos={[-0.5, 0.39, 1.14]}
              size={[1.17, 0.58, 0.55]}
              color="#233142"
            />
            {seq(setting[1] + 1).map((i) => (
              <Block
                key={i}
                pos={[-0.88 + i * 0.23, 0.7, 1.14]}
                size={[0.135, 0.03, 0.4]}
                color="#efc752"
              />
            ))}
            <Drum pos={[1.49, 0.39, 0.07]} r={0.48} h={0.54} color="#c7c4b6" />
            {seq(3).map((i) => (
              <Drum
                key={i}
                pos={[1.49, 0.4 + i * 0.106, 0.07]}
                r={0.485}
                h={0.041}
                color="#605771"
              />
            ))}
            <Aura
              at={[1.49, 1.08, 0.025]}
              size={[3.46, 3.46]}
              c="#ffb400"
              opacity={closed ? 0.83 : 0}
            />
            <Ball
              pos={[1.49, 1.08, 0.07]}
              r={0.52}
              color={closed ? "#ffb72a" : "#9fabb5"}
              glow={result * 1.8}
            />
            <pointLight
              position={[1.49, 1.08, 0.07]}
              color="#ffce45"
              intensity={result * 7}
            />
          </group>
        )}
      </group>
    </>
  );
}
