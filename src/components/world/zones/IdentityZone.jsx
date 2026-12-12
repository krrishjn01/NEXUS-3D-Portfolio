import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { portfolioData } from '../../../data/portfolioData';

const NODE_HEIGHTS = [1.95, 1.3, 0.65];

export function IdentityZone({
  selectedTimelineId,
  onSelectTimeline,
  reducedMotion = false,
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const nodeRefs = useRef([]);
  const haloRef = useRef(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (haloRef.current) {
      haloRef.current.rotation.z -= dt * 0.12;
    }

    nodeRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      mesh.rotation.y += dt * (0.45 + idx * 0.12);
      mesh.position.y = NODE_HEIGHTS[idx] + Math.sin(t * 1.3 + idx * 1.4) * 0.05;
    });
  });

  const timeline = portfolioData.about.timeline;

  return (
    <group position={[-2.2, 0, -20]}>
      {/* Stepped octagonal obsidian archive sanctuary deck */}
      <group position={[0, -1.65, 0]}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[3.7, 4.05, 0.24, 8]} />
          <meshStandardMaterial color="#070c18" roughness={0.34} metalness={0.86} />
        </mesh>
        <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[2.35, 2.6, 0.12, 8]} />
          <meshStandardMaterial color="#0b1328" roughness={0.28} metalness={0.88} />
        </mesh>
        <mesh position={[0, -0.46, 0]}>
          <cylinderGeometry args={[2.3, 0.78, 0.58, 8]} />
          <meshStandardMaterial color="#050811" roughness={0.42} metalness={0.85} />
        </mesh>
        <mesh position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.2, 2.28, 8]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.15} />
        </mesh>
      </group>

      {/* Curved obsidian archive walls with recessed glowing data-rack bays */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 3.15, 0.85, -1.2]} rotation={[0, -side * 0.34, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.78, 5.2, 2.4]} />
            <meshStandardMaterial color="#070c1a" roughness={0.34} metalness={0.86} />
          </mesh>
          {/* Architectural buttress ribs */}
          <mesh position={[-side * 0.42, 0, -0.85]} castShadow>
            <boxGeometry args={[0.25, 5.0, 0.28]} />
            <meshStandardMaterial color="#101b38" roughness={0.36} metalness={0.68} />
          </mesh>
          <mesh position={[-side * 0.42, 0, 0.85]} castShadow>
            <boxGeometry args={[0.25, 5.0, 0.28]} />
            <meshStandardMaterial color="#101b38" roughness={0.36} metalness={0.68} />
          </mesh>
          {/* Glowing data-rack light bands */}
          {[-1.1, -0.35, 0.4, 1.15].map((yOffset, rIdx) => (
            <mesh key={rIdx} position={[-side * 0.4, yOffset, 0]}>
              <boxGeometry args={[0.04, 0.1, 1.45]} />
              <meshStandardMaterial
                color={side < 0 ? '#22d3ee' : '#8b5cf6'}
                emissive={side < 0 ? '#22d3ee' : '#8b5cf6'}
                emissiveIntensity={1.2}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Overhead sanctuary arch & rotating archive halo */}
      <mesh position={[0, 3.65, -1.55]} castShadow>
        <boxGeometry args={[6.8, 0.4, 0.75]} />
        <meshStandardMaterial color="#0a1226" roughness={0.3} metalness={0.88} />
      </mesh>
      <mesh ref={haloRef} position={[0, 3.05, -0.8]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.65, 0.025, 12, 64]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1.0} />
      </mesh>

      {/* Suspended translucent holographic archive slab (left midground) */}
      <mesh position={[-2.15, 1.45, -1.15]} rotation={[0.06, 0.24, 0]}>
        <boxGeometry args={[1.25, 2.0, 0.06]} />
        <meshPhysicalMaterial
          color="#0e1b38"
          transparent
          opacity={0.28}
          roughness={0.1}
          metalness={0.2}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[-2.15, 2.43, -1.15]} rotation={[0.06, 0.24, 0]}>
        <boxGeometry args={[1.25, 0.04, 0.08]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.3} />
      </mesh>

      {/* Clean, unobstructed 3D Timeline Nodes & Labels (centered in upper-middle viewport) */}
      <group position={[-1.35, 0, -0.45]}>
        {timeline.map((item, idx) => {
          const isSelected = selectedTimelineId === item.id;
          const isHovered = hoveredId === item.id;
          const active = isSelected || isHovered;
          const yPos = NODE_HEIGHTS[idx];
          const accent = idx === 0 ? '#f8fafc' : idx === 1 ? '#22d3ee' : '#d946ef';
          const ringColor = idx === 0 ? '#e0f2fe' : accent;
          const labelColor = active ? (idx === 0 ? '#f8fafc' : accent) : '#f8fafc';

          return (
            <group key={item.id}>
              <group
                ref={(el) => {
                  nodeRefs.current[idx] = el;
                }}
                position={[0, yPos, 0]}
                scale={active ? 1.24 : 1}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredId(item.id);
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  setHoveredId(null);
                  document.body.style.cursor = 'auto';
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTimeline(item.id);
                }}
              >
                <mesh>
                  <octahedronGeometry args={[0.24, 0]} />
                  <meshStandardMaterial
                    color="#0b142c"
                    emissive={accent}
                    emissiveIntensity={active ? 2.8 : 1.7}
                    roughness={0.16}
                    metalness={0.85}
                  />
                </mesh>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.38, 0.014, 12, 48]} />
                  <meshStandardMaterial
                    color={ringColor}
                    emissive={ringColor}
                    emissiveIntensity={active ? 2.2 : 1.15}
                  />
                </mesh>
              </group>

              {/* Controlled local light spill & soft halo around each diamond */}
              <pointLight
                position={[0, yPos, 0.28]}
                color={accent}
                intensity={active ? 2.4 : 1.25}
                distance={2.6}
                decay={2}
              />

              <Text
                position={[0.62, yPos, 0]}
                anchorX="left"
                anchorY="middle"
                fontSize={0.14}
                maxWidth={3.6}
                lineHeight={1.25}
                color={labelColor}
              >
                {`${item.tag} — ${item.title}`}
              </Text>
            </group>
          );
        })}
      </group>

      <pointLight position={[0.5, 1.2, 0.4]} intensity={2.6} distance={8} color="#3b82f6" />
    </group>
  );
}
