"use client";

import { Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";

interface SceneCanvasProps {
  children: ReactNode;
}

export default function SceneCanvas({ children }: SceneCanvasProps) {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 0, 6], fov: 32 }}
      shadows="soft"
      dpr={[1, 2]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
        outputColorSpace: SRGBColorSpace,
      }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}