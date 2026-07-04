"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, MeshTransmissionMaterial } from "@react-three/drei";

import type { Group, Mesh } from "three";
import type * as THREE from "three";

interface MonolithProps {
  scrollProgress?: number;
}

const BODY_COLOR = "#050506";
const CORE_COLOR = "#0a0a0d";
const GROOVE_COLOR = "#D6B25E";

export default function Monolith({ scrollProgress = 0 }: MonolithProps) {
  const groupRef = useRef<Group>(null);
  const grooveRef = useRef<Mesh>(null);

  const bodyDimensions = useMemo(
    () => ({
      width: 1.05,
      height: 2.75,
      depth: 0.9,
    }),
    []
  );

  const coreDimensions = useMemo(
    () => ({
      width: bodyDimensions.width * 0.82,
      height: bodyDimensions.height * 0.9,
      depth: bodyDimensions.depth * 0.8,
    }),
    [bodyDimensions]
  );

  const grooveDimensions = useMemo(
    () => ({
      width: 0.018,
      height: bodyDimensions.height * 0.78,
      depth: 0.014,
      z: bodyDimensions.depth / 2 + 0.006,
    }),
    [bodyDimensions]
  );

  useFrame((state) => {
    const group = groupRef.current;
    const groove = grooveRef.current;

    if (!group) return;

    const t = state.clock.getElapsedTime();

    group.position.y = Math.sin(t * 0.32) * 0.11;
    group.rotation.y = t * 0.05 + scrollProgress * 0.35;
    group.rotation.x = Math.sin(t * 0.2) * 0.03 + scrollProgress * 0.12;

    const breathe = 1 + Math.sin(t * 0.45) * 0.007;

    group.scale.set(
      breathe,
      1 + Math.sin(t * 0.45) * 0.004,
      breathe
    );

    if (groove) {
      const material = groove.material as THREE.MeshStandardMaterial;

      material.emissiveIntensity =
        0.12 + Math.sin(t * 0.8) * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      <RoundedBox
        args={[
          bodyDimensions.width,
          bodyDimensions.height,
          bodyDimensions.depth,
        ]}
        radius={0.11}
        smoothness={12}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={BODY_COLOR}
          metalness={0.55}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.045}
          reflectivity={1}
          envMapIntensity={2.4}
          ior={1.52}
          transmission={0.06}
          thickness={0.6}
          sheen={0.4}
          sheenColor="#c9a86a"
          sheenRoughness={0.6}
          attenuationColor="#0b0812"
          attenuationDistance={1.4}
        />
      </RoundedBox>

      <RoundedBox
        args={[
          coreDimensions.width,
          coreDimensions.height,
          coreDimensions.depth,
        ]}
        radius={0.08}
        smoothness={8}
      >
        <MeshTransmissionMaterial
          color={CORE_COLOR}
          thickness={0.5}
          roughness={0.06}
          transmission={0.92}
          ior={1.4}
          chromaticAberration={0.015}
          anisotropy={0.08}
          distortion={0.04}
          distortionScale={0.08}
          temporalDistortion={0.015}
          clearcoat={1}
          clearcoatRoughness={0.08}
          samples={6}
          resolution={256}
        />
      </RoundedBox>

      <mesh
        ref={grooveRef}
        position={[0, 0, grooveDimensions.z]}
      >
        <boxGeometry
          args={[
            grooveDimensions.width,
            grooveDimensions.height,
            grooveDimensions.depth,
          ]}
        />

        <meshStandardMaterial
          color={GROOVE_COLOR}
          emissive={GROOVE_COLOR}
          emissiveIntensity={0.12}
          metalness={0.3}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}