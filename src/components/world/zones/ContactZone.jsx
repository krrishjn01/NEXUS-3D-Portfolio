import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';

const PYLON_ANGLES = [
  Math.PI / 4,
  (3 * Math.PI) / 4,
  (5 * Math.PI) / 4,
  (7 * Math.PI) / 4,
];

const SKYLINE_TOWERS = [
  { pos: [-11.5, 2.5, -18], size: [1.6, 13, 1.6], accent: '#3b82f6' },
  { pos: [-8.5, 1.2, -19], size: [1.3, 9.5, 1.3], accent: '#22d3ee' },
  { pos: [-6.0, 0.2, -20], size: [1.1, 7.2, 1.1], accent: '#f59e0b' },
  { pos: [6.0, 0.4, -20], size: [1.1, 7.6, 1.1], accent: '#f59e0b' },
  { pos: [8.6, 1.4, -19], size: [1.3, 10.0, 1.3], accent: '#22d3ee' },
  { pos: [11.6, 2.8, -18], size: [1.7, 13.5, 1.7], accent: '#8b5cf6' },
];

const TERRAIN_RIDGES = [
  { pos: [-7.5, -1.6, -7], scale: [3.2, 1.4, 2.4], rotY: 0.4 },
  { pos: [7.5, -1.6, -7], scale: [3.4, 1.5, 2.4], rotY: -0.4 },
  { pos: [-9.2, -1.4, -13], scale: [4.0, 2.1, 3.0], rotY: 0.25 },
  { pos: [9.2, -1.4, -13], scale: [4.0, 2.0, 3.0], rotY: -0.25 },
];

export function ContactZone({ isActive = false, reducedMotion = false }) {
  const beaconCrystalRef = useRef(null);
  const ringOneRef = useRef(null);
  const plasmaCoreRef = useRef(null);

  const ringSegments = useMemo(() => {
    const count = 24;
    return Array.from({ length: count }, (_, idx) => (idx / count) * Math.PI * 2);
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (beaconCrystalRef.current) {
      beaconCrystalRef.current.rotation.y += dt * 0.45;
      beaconCrystalRef.current.position.y = 0.8 + Math.sin(t * 1.4) * 0.1;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += dt * 0.28;
    }
    if (plasmaCoreRef.current) {
      plasmaCoreRef.current.rotation.y -= dt * 0.18;
    }
  });

  return (
    <group position={[0, 0, -80]}>
      {/* Monumental Octagonal Signal Beacon Platform */}
      <group position={[0, -1.65, 0]}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[3.9, 4.3, 0.26, 8]} />
          <meshStandardMaterial color="#070c18" roughness={0.32} metalness={0.86} />
        </mesh>
        <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[2.55, 2.85, 0.14, 8]} />
          <meshStandardMaterial color="#0b1328" roughness={0.28} metalness={0.88} />
        </mesh>
        <mesh position={[0, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.4, 2.5, 8]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={isActive ? 1.7 : 1.0}
          />
        </mesh>
      </group>

      {/* Central Signal Beacon Tower & Four Converging Relay Pylons */}
      <mesh position={[0, -0.65, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.82, 1.7, 8]} />
        <meshStandardMaterial color="#0b142b" roughness={0.26} metalness={0.9} />
      </mesh>

      {PYLON_ANGLES.map((angle, idx) => {
        const radius = 2.35;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const accent = idx % 2 === 0 ? '#22d3ee' : '#8b5cf6';

        return (
          <group key={idx} position={[x, -0.35, z]} rotation={[0, -angle, 0]}>
            <mesh rotation={[0, 0, 0.22]} castShadow>
              <boxGeometry args={[0.28, 2.8, 0.36]} />
              <meshStandardMaterial color="#091022" roughness={0.3} metalness={0.88} />
            </mesh>
            <mesh position={[-0.16, 0.1, 0]} rotation={[0, 0, 0.22]}>
              <boxGeometry args={[0.03, 2.0, 0.05]} />
              <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.3} />
            </mesh>
          </group>
        );
      })}

      {/* Rotating Telemetry Ring & Pulsing Beacon Crystal */}
      <mesh ref={ringOneRef} position={[0, 0.8, 0]} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[1.45, 0.018, 14, 72]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.4} />
      </mesh>
      <mesh ref={beaconCrystalRef} position={[0, 0.8, 0]}>
        <octahedronGeometry args={[0.46, 0]} />
        <meshStandardMaterial
          color="#0e1c42"
          emissive={isActive ? '#22d3ee' : '#8b5cf6'}
          emissiveIntensity={isActive ? 2.1 : 1.3}
          roughness={0.16}
          metalness={0.9}
        />
      </mesh>

      {/* Colossal Orbital Ring Megastructure & Glowing Energy Core (Reference Image 4) */}
      <group position={[0, 3.6, -21]}>
        <mesh>
          <torusGeometry args={[12.5, 0.78, 18, 96]} />
          <meshStandardMaterial color="#0a1020" roughness={0.38} metalness={0.88} />
        </mesh>
        <mesh>
          <torusGeometry args={[11.7, 0.08, 12, 96]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
        </mesh>
        {/* Architectural rib segments & warm/cyan beacon lights around the colossal ring */}
        {ringSegments.map((angle, idx) => (
          <group
            key={idx}
            position={[Math.cos(angle) * 12.5, Math.sin(angle) * 12.5, 0]}
            rotation={[0, 0, angle]}
          >
            <mesh>
              <boxGeometry args={[1.15, 0.45, 1.15]} />
              <meshStandardMaterial color="#111a33" roughness={0.32} metalness={0.9} />
            </mesh>
            <mesh position={[-0.58, 0, 0.35]}>
              <boxGeometry args={[0.08, 0.18, 0.12]} />
              <meshStandardMaterial
                color={idx % 3 === 0 ? '#f59e0b' : '#22d3ee'}
                emissive={idx % 3 === 0 ? '#f59e0b' : '#22d3ee'}
                emissiveIntensity={1.6}
              />
            </mesh>
          </group>
        ))}

        {/* Glowing plasma star/energy core suspended inside the giant ring */}
        <group ref={plasmaCoreRef}>
          <mesh>
            <sphereGeometry args={[1.35, 32, 32]} />
            <meshBasicMaterial color="#e0f2fe" />
          </mesh>
          <mesh>
            <sphereGeometry args={[2.1, 32, 32]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} depthWrite={false} />
          </mesh>
          <mesh>
            <torusGeometry args={[3.4, 0.06, 12, 64]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} />
          </mesh>
        </group>

        <pointLight position={[0, 0, 4]} intensity={4.0} distance={36} color="#38bdf8" />
      </group>

      {/* Futuristic Sci-Fi Skyline Towers flanking the Megastructure Ring */}
      {SKYLINE_TOWERS.map((tower, idx) => (
        <group key={idx} position={tower.pos}>
          <mesh>
            <boxGeometry args={tower.size} />
            <meshStandardMaterial color="#070b16" roughness={0.45} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0, tower.size[2] * 0.5 + 0.03]}>
            <boxGeometry args={[0.1, tower.size[1] * 0.72, 0.03]} />
            <meshStandardMaterial color={tower.accent} emissive={tower.accent} emissiveIntensity={1.1} />
          </mesh>
        </group>
      ))}

      {/* Dark faceted terrain ridges flanking the reflective channel */}
      {TERRAIN_RIDGES.map((ridge, idx) => (
        <mesh key={idx} position={ridge.pos} scale={ridge.scale} rotation={[0, ridge.rotY, 0]}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#060912" roughness={0.75} metalness={0.35} flatShading />
        </mesh>
      ))}

      <Sparkles
        count={32}
        scale={4.8}
        size={1.7}
        speed={reducedMotion ? 0 : 0.3}
        opacity={0.6}
        color="#22d3ee"
        position={[0, 0.9, 0]}
      />

      <pointLight position={[0, 1.0, 0]} intensity={isActive ? 3.2 : 2.0} distance={9} color="#22d3ee" />
    </group>
  );
}
