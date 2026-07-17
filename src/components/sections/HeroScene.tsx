"use client";

import { Component, useRef, useMemo, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import type { Mesh } from "three";

function BlobShape() {
  const meshRef = useRef<Mesh>(null);
  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  useFrame((_, delta) => {
    if (!meshRef.current || prefersReducedMotion) return;
    meshRef.current.rotation.x += delta * 0.15;
    meshRef.current.rotation.y += delta * 0.2;
  });

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.6}
      rotationIntensity={prefersReducedMotion ? 0 : 0.6}
      floatIntensity={prefersReducedMotion ? 0 : 1.2}
    >
      <mesh ref={meshRef} scale={1.6}>
        <icosahedronGeometry args={[1, 8]} />
        <MeshDistortMaterial
          color="#a78bfa"
          speed={prefersReducedMotion ? 0 : 2}
          distort={0.4}
          radius={1}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>
    </Float>
  );
}

// Everything the blob's reflections need comes from these lights — no HDRI
// environment map fetched from an external CDN, so it can't break on a slow
// connection, blocked CDN, or ad-blocker.
function Lights() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 3, 3]} intensity={1.4} color="#f9a8d4" />
      <directionalLight position={[-3, -2, 2]} intensity={0.8} color="#7dd3fc" />
      <pointLight position={[0, 3, 3]} intensity={0.6} color="#ffffff" />
    </>
  );
}

// WebGL can fail to initialize in some environments (remote desktops, disabled
// hardware acceleration, restrictive browser settings). This keeps a canvas
// failure from taking down the rest of the page — the hero text and CSS
// gradient blobs still render fine without it.
class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function HeroScene() {
  return (
    <div
      className="pointer-events-none absolute right-[-8%] top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 sm:block lg:h-[520px] lg:w-[520px]"
      aria-hidden="true"
    >
      <CanvasErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 45 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true }}
        >
          <Lights />
          <BlobShape />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
