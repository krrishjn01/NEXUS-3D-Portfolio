import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { portfolioData } from '../../../data/portfolioData';

const PEDESTAL_LAYOUT = [
  { pos: [-1.85, -0.35, -0.35], height: 1.15, crystalY: 0.98 },
  { pos: [0, -0.1, -1.35], height: 1.65, crystalY: 1.22 },
  { pos: [1.85, -0.35, -0.35], height: 1.15, crystalY: 0.98 },
];

export function SkillsZone({
  selectedCategoryId,
  onSelectCategory,
  reducedMotion = false,
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const crystalRefs = useRef([]);
  const outerGantryRef = useRef(null);
  const innerGantryRef = useRef(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (outerGantryRef.current) {
      outerGantryRef.current.rotation.z += dt * 0.08;
    }
    if (innerGantryRef.current) {
      innerGantryRef.current.rotation.z -= dt * 0.14;
    }

    crystalRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      mesh.rotation.y += dt * (0.42 + idx * 0.1);
      mesh.rotation.x += dt * 0.16;
      mesh.position.y = PEDESTAL_LAYOUT[idx].crystalY + Math.sin(t * 1.4 + idx * 1.2) * 0.08;
    });
  });

  const categories = portfolioData.skills.categories;

  return (
    <group position={[2.4, 0, -40]}>
      {/* Hexagonal Tech Matrix Sci-Fi Laboratory Platform */}
      <group position={[0, -1.65, 0]}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[3.95, 4.3, 0.24, 6]} />
          <meshStandardMaterial color="#070c18" roughness={0.32} metalness={0.86} />
        </mesh>
        <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[2.75, 2.98, 0.1, 6]} />
          <meshStandardMaterial color="#0b1328" roughness={0.28} metalness={0.88} />
        </mesh>
        <mesh position={[0, -0.48, 0]}>
          <cylinderGeometry args={[2.5, 0.85, 0.58, 6]} />
          <meshStandardMaterial color="#050811" roughness={0.42} metalness={0.85} />
        </mesh>
        <mesh position={[0, 0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.6, 2.7, 6]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Laboratory Perimeter Machinery Pillars & Server Consoles */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 3.55, 0.75, -1.1]} rotation={[0, -side * 0.42, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.72, 4.8, 1.8]} />
            <meshStandardMaterial color="#080d1c" roughness={0.34} metalness={0.86} />
          </mesh>
          {/* Overhead cantilever gantry arm */}
          <mesh position={[-side * 0.9, 2.1, 0]} rotation={[0, 0, side * 0.2]} castShadow>
            <boxGeometry args={[1.9, 0.28, 0.65]} />
            <meshStandardMaterial color="#0c152b" roughness={0.28} metalness={0.9} />
          </mesh>
          {/* Diagnostic console screen panel */}
          <mesh position={[-side * 0.39, 0.1, 0]}>
            <boxGeometry args={[0.04, 1.25, 1.1]} />
            <meshStandardMaterial
              color={side < 0 ? '#22d3ee' : '#8b5cf6'}
              emissive={side < 0 ? '#22d3ee' : '#8b5cf6'}
              emissiveIntensity={0.65}
              transparent
              opacity={0.42}
            />
          </mesh>
        </group>
      ))}

      {/* Overhead Rotating Laboratory Gantry & Scanner Rings */}
      <mesh ref={outerGantryRef} position={[0, 2.95, -0.8]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.1, 0.08, 12, 64]} />
        <meshStandardMaterial color="#0b1328" roughness={0.28} metalness={0.9} />
      </mesh>
      <mesh ref={innerGantryRef} position={[0, 2.75, -0.8]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.35, 0.028, 12, 64]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={1.15}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Three Interactive Crystalline Containment Pedestals */}
      {categories.map((cat, idx) => {
        const layout = PEDESTAL_LAYOUT[idx];
        const isSelected = selectedCategoryId === cat.id;
        const isHovered = hoveredId === cat.id;
        const active = isSelected || isHovered;

        return (
          <group
            key={cat.id}
            position={[layout.pos[0], -1.65 + layout.height * 0.5 + 0.16, layout.pos[2]]}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(cat.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHoveredId(null);
              document.body.style.cursor = 'auto';
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectCategory(cat.id);
            }}
          >
            {/* Mechanical pedestal housing */}
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.56, 0.7, layout.height, 6]} />
              <meshStandardMaterial color="#0a1226" roughness={0.28} metalness={0.88} />
            </mesh>
            {/* Glowing emitter collar */}
            <mesh position={[0, layout.height * 0.5 + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.42, 0.52, 6]} />
              <meshStandardMaterial
                color={cat.accent}
                emissive={cat.accent}
                emissiveIntensity={active ? 2.1 : 1.1}
              />
            </mesh>

            {/* Volumetric holographic projection cone */}
            <mesh position={[0, layout.height * 0.5 + 0.85, 0]}>
              <cylinderGeometry args={[0.62, 0.32, 1.65, 16, 1, true]} />
              <meshBasicMaterial
                color={cat.accent}
                transparent
                opacity={active ? 0.14 : 0.06}
                depthWrite={false}
              />
            </mesh>

            {/* Floating 3D crystalline cluster */}
            <group
              ref={(el) => {
                crystalRefs.current[idx] = el;
              }}
              position={[0, layout.crystalY, 0]}
              scale={active ? 1.22 : 1}
            >
              <mesh castShadow>
                {idx === 0 && <dodecahedronGeometry args={[0.4, 0]} />}
                {idx === 1 && <icosahedronGeometry args={[0.4, 0]} />}
                {idx === 2 && <torusKnotGeometry args={[0.28, 0.095, 64, 12]} />}
                <meshStandardMaterial
                  color="#0a1530"
                  emissive={cat.accent}
                  emissiveIntensity={active ? 1.9 : 1.1}
                  roughness={0.18}
                  metalness={0.86}
                />
              </mesh>
              <mesh rotation={[Math.PI / 3, 0, 0]}>
                <torusGeometry args={[0.58, 0.014, 12, 48]} />
                <meshStandardMaterial
                  color={cat.accent}
                  emissive={cat.accent}
                  emissiveIntensity={active ? 1.8 : 0.8}
                />
              </mesh>
            </group>

            <Text
              position={[0, layout.crystalY + 0.82, 0]}
              anchorX="center"
              anchorY="middle"
              fontSize={0.17}
              color={active ? '#f8fafc' : '#94a3b8'}
            >
              {cat.title}
            </Text>

            <pointLight
              position={[0, layout.crystalY, 0.5]}
              intensity={active ? 2.5 : 1.2}
              distance={5}
              color={cat.accent}
            />
          </group>
        );
      })}
    </group>
  );
}
