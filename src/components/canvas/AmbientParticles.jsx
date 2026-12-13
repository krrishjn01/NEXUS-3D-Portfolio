import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';

// Deterministic pseudo-random generator for stable starfield positions across renders
function createSeededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

export function AmbientParticles({ reducedMotion = false, isMobile = false }) {
  const starfieldRef = useRef(null);

  const starPositions = useMemo(() => {
    const count = isMobile ? 75 : 130;
    const positions = new Float32Array(count * 3);
    const rand = createSeededRandom(42);

    for (let i = 0; i < count; i += 1) {
      const radius = 6.5 + rand() * 7.5;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }

    return positions;
  }, [isMobile]);

  useFrame((_, delta) => {
    if (reducedMotion || !starfieldRef.current) return;
    const dt = Math.min(delta, 0.05);
    starfieldRef.current.rotation.y += dt * 0.018;
  });

  return (
    <group>
      {/* Subtle near-core floating particles */}
      <Sparkles
        count={isMobile ? 16 : 34}
        scale={5}
        size={isMobile ? 1.35 : 1.6}
        speed={reducedMotion ? 0 : 0.25}
        opacity={isMobile ? 0.38 : 0.52}
        color="#22d3ee"
      />

      {/* Sparse background starfield */}
      <points ref={starfieldRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#94a3b8"
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
