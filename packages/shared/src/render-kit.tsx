import React, { useMemo, useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  AdditiveBlending,
  Color,
  DoubleSide,
  Group,
  InstancedMesh,
  Object3D,
  type Vector3Tuple,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type XYZ = Vector3Tuple;
export const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
export const sides = [-1, 1];
export const rand = (n: number) => {
  const x = Math.sin(n * 181.43 + 2.3) * 12454;
  return x - Math.floor(x);
};
export function Fillet({
  size,
  at = [0, 0, 0],
  c,
  r = 0.065,
  metal = 0.08,
  lit = 0,
}: {
  size: XYZ;
  at?: XYZ;
  c: string;
  r?: number;
  metal?: number;
  lit?: number;
}) {
  const [x, y, z] = size;
  const geo = useMemo(
    () => new RoundedBoxGeometry(x, y, z, 2, r),
    [x, y, z, r],
  );
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo} position={at}>
      <meshStandardMaterial
        color={c}
        roughness={0.36}
        metalness={metal}
        emissive={c}
        emissiveIntensity={lit}
      />
    </mesh>
  );
}
// A single draw call for repeating details (stars, lamps, confetti, etc.).
export type Part = { at: XYZ; size: XYZ; c: string; rot?: XYZ };
export function Batch({
  parts,
  lit = false,
  round = false,
}: {
  parts: Part[];
  lit?: boolean;
  round?: boolean;
}) {
  const mesh = useRef<InstancedMesh>(null);
  const invalidate = useThree((s) => s.invalidate);
  React.useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const o = new Object3D(),
      color = new Color();
    parts.forEach(({ at, size, c, rot }, i) => {
      o.position.set(...at);
      o.scale.set(...size);
      o.rotation.set(...(rot ?? ([0, 0, 0] as XYZ)));
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, color.set(c));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere();
    invalidate();
  }, [parts, invalidate]);
  if (!parts.length) return null;
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, parts.length]}>
      {round ? <sphereGeometry args={[0.5, 10, 8]} /> : <boxGeometry />}
      {lit ? <meshBasicMaterial /> : <meshStandardMaterial roughness={0.48} />}
    </instancedMesh>
  );
}
const vertexShader = `varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy*2.,.9999,1.);}`;
const fragmentShader = `varying vec2 vUv;
uniform vec3 upper,lower,accent;
uniform float style;
float hash(vec2 p){return fract(sin(dot(p,vec2(43.14,97.23)))*4213.15);}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
void main(){
 vec2 uv=vUv;
 vec3 col=mix(lower,upper,smoothstep(0.,1.,uv.y));
 float halo=0.;
 if(style==1.){
 vec2 p=uv*vec2(5.,4.);
 float gas=noise(p)*.52+noise(p*2.)*.29+noise(p*4.)*.13+noise(p*8.)*.06;
 float band=1.-smoothstep(.0,.56,abs(uv.y-.28-uv.x*.48+.28*(gas-.5)));
 col+=accent*pow(band*(.4+gas),3.)*.56+vec3(.01,.1,.21)*pow(1.-uv.x,5.);
 }else if(style==2.){
 vec2 p=uv*vec2(37.,62.);
 float field=noise(p+noise(p*.5)*2.);
 float wave=1.-smoothstep(.01,.085,abs(field-.52));
 col+=accent*(.09*wave+.26*field)+.21*vec3(.1,.65,.6)*(1.-length(uv-.5));
 }else{
 halo=exp(-5.*dot((uv-vec2(.52,.48))*vec2(1.58,1.),(uv-vec2(.52,.48))*vec2(1.58,1.)));
 col+=accent*halo*.55;
 }
 col*=1.-.43*dot(uv-.5,uv-.5);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`;
export function Sky({
  top,
  bottom,
  accent,
  mode = 0,
}: {
  top: string;
  bottom: string;
  accent: string;
  mode?: number;
}) {
  const uniforms = useMemo(
    () => ({
      upper: { value: new Color(top) },
      lower: { value: new Color(bottom) },
      accent: { value: new Color(accent) },
      style: { value: mode },
    }),
    [top, bottom, accent, mode],
  );
  return (
    <mesh frustumCulled={false} renderOrder={-100}>
      <planeGeometry />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
export function Aura({
  at,
  size,
  c,
  opacity = 0.75,
  floor = false,
}: {
  at: XYZ;
  size: [number, number];
  c: string;
  opacity?: number;
  floor?: boolean;
}) {
  const uniforms = useMemo(
    () => ({ tint: { value: new Color(c) }, opacity: { value: opacity } }),
    [c, opacity],
  );
  return (
    <mesh
      position={at}
      rotation={[floor ? -Math.PI / 2 : 0, 0, 0]}
      scale={[size[0], size[1], 1]}
    >
      <planeGeometry />
      <shaderMaterial
        transparent
        depthWrite={false}
        side={DoubleSide}
        blending={floor ? undefined : AdditiveBlending}
        uniforms={uniforms}
        vertexShader="varying vec2 p;void main(){p=(uv-.5)*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
        fragmentShader={`varying vec2 p;uniform vec3 tint;uniform float opacity;
 void main(){float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(tint,opacity*a*a*a);
 #include <colorspace_fragment>
 }`}
      />
    </mesh>
  );
}
export function Lights() {
  return (
    <>
      <hemisphereLight args={["#fff8f3", "#879ddb", 1.52]} />
      <directionalLight
        position={[-4, 8, 5]}
        intensity={2.18}
        color="#fff0db"
      />
      <directionalLight
        position={[3, 4, -4]}
        intensity={2.68}
        color="#abedff"
      />
    </>
  );
}
export function Float({
  children,
  still = false,
  amount = 0.065,
}: {
  children: React.ReactNode;
  still?: boolean;
  amount?: number;
}) {
  const g = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (g.current)
      g.current.position.y = still
        ? 0
        : amount * Math.sin(clock.elapsedTime * 2.6);
  });
  return <group ref={g}>{children}</group>;
}
// Demand rendering pauses entirely when animation is disabled.
export function Motion({ still }: { still: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => invalidate(), 1000 / 30);
    return () => clearInterval(timer);
  }, [still, invalidate]);
  return null;
}
