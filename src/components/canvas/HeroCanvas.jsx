import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { QuantumCore } from './QuantumCore';
import { AmbientParticles } from './AmbientParticles';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

function SceneLighting() {
  return (
    <>
      {/* Low ambient fill so glass edges and inner core retain high-contrast depth */}
      <ambientLight intensity={0.12} color="#0f172a" />

      {/* Grazing cyan and violet rim lights (no white front fill to avoid surface scattering) */}
      <directionalLight position={[5, 3, -2]} intensity={1.6} color="#22d3ee" />
      <directionalLight position={[-5, -2.5, -2.5]} intensity={1.4} color="#8b5cf6" />

      {/* Crisp procedural studio reflections for the optical-glass facets */}
      <Environment resolution={128}>
        <Lightformer
          form="ring"
          intensity={2.1}
          color="#22d3ee"
          scale={4.5}
          position={[0, 4.5, -1]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#22d3ee"
          scale={[1.1, 7, 1]}
          position={[5.5, 0.5, -1.5]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#8b5cf6"
          scale={[1.1, 7, 1]}
          position={[-5.5, -0.5, -1.5]}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}

export function HeroCanvas() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="hero-canvas-wrapper" aria-hidden="true">
      <div className="hero-canvas-glow" />
      <Suspense fallback={<div className="hero-canvas-fallback" />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.4], fov: 42, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <SceneLighting />
          <QuantumCore reducedMotion={reducedMotion} />
          <AmbientParticles reducedMotion={reducedMotion} />
        </Canvas>
      </Suspense>
    </div>
  );
}
