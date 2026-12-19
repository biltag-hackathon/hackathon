import { useEffect, useState, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber/native";
import { StyleSheet, View } from "react-native";

function FirstFrame({ done }: { done: () => void }) {
  const handle = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (handle.current !== null) cancelAnimationFrame(handle.current);
    },
    [],
  );
  useFrame((state) => {
    if (handle.current !== null) return;
    handle.current = requestAnimationFrame(() => {
      if (state.gl.info.render.calls > 0) {
        // Expo queues commands on the GL thread. Wait for its first batch before
        // removing the drawing, even when shader compilation takes several frames.
        const gl = state.gl.getContext();
        if (gl.getError() !== gl.CONTEXT_LOST_WEBGL)
          handle.current = requestAnimationFrame(done);
      } else {
        handle.current = null;
        state.invalidate();
      }
    });
  });
  return null;
}
// Native GL context creation can lag behind the React commit, especially on a cold start.
export function Viewport({
  camera,
  children,
  preview,
}: {
  camera: { position: [number, number, number]; fov: number };
  children: ReactNode;
  preview: ReactNode;
}) {
  // Let the screen settle before iOS attaches the native drawable to its window.
  const [mounted, mount] = useState(false);
  useEffect(() => {
    const handle = requestAnimationFrame(() => mount(true));
    return () => cancelAnimationFrame(handle);
  }, []);
  const [ready, set] = useState(false),
    [timeout, expire] = useState(false);
  useEffect(() => {
    if (ready) return;
    const timer = setTimeout(() => expire(true), 8000);
    return () => clearTimeout(timer);
  }, [ready]);
  if (!mounted) return <>{preview}</>;
  if (timeout && !ready) throw new Error("3D sahne açılamadı");
  return (
    <>
      <Canvas style={{ flex: 1 }} flat frameloop="demand" camera={camera}>
        {children}
        {!ready && <FirstFrame done={() => set(true)} />}
      </Canvas>
      {!ready && (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: "#182949" }]}>
          {preview}
        </View>
      )}
    </>
  );
}
