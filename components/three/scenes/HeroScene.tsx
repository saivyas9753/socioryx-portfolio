"use client";

import { ContactShadows, Environment } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import Monolith from "@/components/three/objects/Monolith";

export default function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.12} color="#ffffff" />

      <directionalLight
        position={[5, 6.5, 4.5]}
        intensity={2.6}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-radius={8}
      />

      <directionalLight
        position={[-4, 2.5, -5]}
        intensity={0.7}
        color="#bcd4ff"
      />

      <pointLight
        position={[-4.6, 0.6, -2.4]}
        intensity={6.5}
        color="#A78BFA"
        distance={12}
        decay={2}
      />

      <pointLight
        position={[2.4, -2.2, 1.6]}
        intensity={3.6}
        color="#D6B25E"
        distance={9}
        decay={2}
      />

      <directionalLight
        position={[0, 6, 0.5]}
        intensity={0.6}
        color="#f2efff"
      />

      <Environment preset="city" />

      <Monolith />

      <ContactShadows
        position={[0, -1.7, 0]}
        opacity={0.5}
        scale={6}
        blur={2.8}
        far={4}
        color="#000000"
      />

      <EffectComposer>
        <Bloom
          luminanceThreshold={0.92}
          luminanceSmoothing={0.3}
          intensity={0.22}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
}