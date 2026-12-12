import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function QuantumCore({ reducedMotion = false }) {
  const parallaxGroupRef = useRef(null);
  const innerCoreRef = useRef(null);
  const innerAccentRef = useRef(null);
  const outerShellRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y += dt * 0.36;
      innerCoreRef.current.rotation.x += dt * 0.18;
    }

    if (innerAccentRef.current) {
      innerAccentRef.current.rotation.y -= dt * 0.24;
      innerAccentRef.current.rotation.z += dt * 0.15;
    }

    if (outerShellRef.current) {
      outerShellRef.current.rotation.y += dt * 0.11;
      outerShellRef.current.rotation.x -= dt * 0.06;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += dt * 0.22;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= dt * 0.17;
    }

    // Smooth pointer-responsive parallax with frame-rate independent damping
    if (parallaxGroupRef.current) {
      const targetRotY = state.pointer.x * 0.38;
      const targetRotX = -state.pointer.y * 0.28;
      const targetPosX = state.pointer.x * 0.16;
      const targetPosY = state.pointer.y * 0.12;

      parallaxGroupRef.current.rotation.y = THREE.MathUtils.damp(
        parallaxGroupRef.current.rotation.y,
        targetRotY,
        4.5,
        dt
      );
      parallaxGroupRef.current.rotation.x = THREE.MathUtils.damp(
        parallaxGroupRef.current.rotation.x,
        targetRotX,
        4.5,
        dt
      );
      parallaxGroupRef.current.position.x = THREE.MathUtils.damp(
        parallaxGroupRef.current.position.x,
        targetPosX,
        4.5,
        dt
      );
      parallaxGroupRef.current.position.y = THREE.MathUtils.damp(
        parallaxGroupRef.current.position.y,
        targetPosY,
        4.5,
        dt
      );
    }
  });

  const coreAssembly = (
    <group ref={parallaxGroupRef}>
      {/* Internal electric-blue and violet lighting for the core */}
      <pointLight position={[0.35, 0.3, 0.35]} intensity={3.6} distance={5.5} color="#38bdf8" />
      <pointLight position={[-0.35, -0.3, -0.3]} intensity={3.0} distance={5.5} color="#8b5cf6" />

      {/* Inner glowing geometric core */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.56, 0]} />
        <meshStandardMaterial
          color="#0a193d"
          emissive="#38bdf8"
          emissiveIntensity={2.1}
          roughness={0.14}
          metalness={0.88}
          flatShading
        />
      </mesh>

      {/* Intersecting violet geometric lattice around the inner core */}
      <mesh ref={innerAccentRef} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <icosahedronGeometry args={[0.66, 0]} />
        <meshStandardMaterial
          color="#1e1142"
          emissive="#8b5cf6"
          emissiveIntensity={1.65}
          wireframe
        />
      </mesh>

      {/* Polished optical-glass faceted outer shell with bright cyan/violet reflections */}
      <mesh ref={outerShellRef}>
        <icosahedronGeometry args={[1.28, 1]} />
        <meshPhysicalMaterial
          color="#0b1836"
          transparent
          opacity={0.22}
          depthWrite={false}
          roughness={0.01}
          metalness={0.12}
          ior={1.52}
          reflectivity={1}
          clearcoat={1}
          clearcoatRoughness={0.01}
          iridescence={0.55}
          iridescenceIOR={1.38}
          envMapIntensity={2.35}
          flatShading
        />
      </mesh>

      {/* Orbital Ring 1 (Luminous Cyan) */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 3.1, 0.38, 0]}>
        <torusGeometry args={[1.8, 0.008, 16, 128]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={2.0}
          metalness={0.92}
          roughness={0.1}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Orbital Ring 2 (Luminous Violet) */}
      <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.8, -0.52, 0.42]}>
        <torusGeometry args={[2.08, 0.007, 16, 128]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={1.85}
          metalness={0.92}
          roughness={0.12}
          transparent
          opacity={0.86}
        />
      </mesh>
    </group>
  );

  if (reducedMotion) {
    return coreAssembly;
  }

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.22}
      floatIntensity={0.5}
      floatingRange={[-0.1, 0.1]}
    >
      {coreAssembly}
    </Float>
  );
}
