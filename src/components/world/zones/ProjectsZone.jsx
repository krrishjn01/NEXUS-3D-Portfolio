import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { portfolioData } from '../../../data/portfolioData';

const PORTAL_SLOTS = [
  { pos: [-1.85, 0.45, -0.4], rotY: 0.14 },
  { pos: [1.85, 0.45, -0.4], rotY: -0.14 },
];

const CEILING_LIGHT_FRAMES = [
  { z: 1.8, color: '#d946ef' },
  { z: -0.2, color: '#22d3ee' },
  { z: -2.2, color: '#8b5cf6' },
];

function PortalPreview({ projectId, active, reducedMotion }) {
  const previewRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (previewRef.current) {
      previewRef.current.rotation.y += dt * (active ? 0.85 : 0.35);
      previewRef.current.rotation.x += dt * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += dt * (active ? 0.65 : 0.24);
    }
  });

  if (projectId === 'novabuild') {
    return (
      <group position={[0, 0.18, 0]}>
        <mesh ref={ringRef}>
          <torusGeometry args={[0.72, 0.022, 12, 48]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={active ? 1.9 : 1.1} />
        </mesh>
        <group ref={previewRef}>
          <mesh>
            <icosahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial
              color="#0b1838"
              emissive="#22d3ee"
              emissiveIntensity={active ? 1.8 : 1.1}
              roughness={0.2}
              metalness={0.88}
              wireframe
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial
              color="#0f254f"
              emissive="#3b82f6"
              emissiveIntensity={active ? 2.0 : 1.2}
              roughness={0.18}
              metalness={0.9}
            />
          </mesh>
        </group>
      </group>
    );
  }

  return (
    <group position={[0, 0.18, 0]}>
      <mesh ref={ringRef}>
        <torusGeometry args={[0.72, 0.022, 12, 48]} />
        <meshStandardMaterial color="#d946ef" emissive="#d946ef" emissiveIntensity={active ? 1.9 : 1.1} />
      </mesh>
      <group ref={previewRef}>
        {[
          [-0.2, 0.2, 0],
          [0.2, 0.2, 0],
          [-0.2, -0.2, 0],
          [0.2, -0.2, 0],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[0.26, 0.26, 0.26]} />
            <meshStandardMaterial
              color="#151030"
              emissive="#8b5cf6"
              emissiveIntensity={active ? 1.55 : 0.9}
              roughness={0.25}
              metalness={0.85}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export function ProjectsZone({
  selectedProjectId,
  onSelectProject,
  reducedMotion = false,
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const portalRefs = useRef([]);
  const portalLightRefs = useRef([]);

  // One shared emissive border material per portal for smooth, zero-overhead pulsing
  const borderMaterials = useMemo(
    () =>
      portfolioData.projects.items.map((_, idx) => {
        const glowColor = idx === 0 ? '#22d3ee' : '#d946ef';
        return new THREE.MeshStandardMaterial({
          color: glowColor,
          emissive: glowColor,
          emissiveIntensity: 1.9,
          roughness: 0.2,
          metalness: 0.3,
        });
      }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    portalRefs.current.forEach((group, idx) => {
      if (!group) return;
      const project = portfolioData.projects.items[idx];
      const isHovered = hoveredId === project.id || selectedProjectId === project.id;

      // Subtle, slow pulsing glow on portal outlines & ambient frame light
      const pulse = reducedMotion ? 0 : Math.sin(t * 1.4 + idx * 1.2) * 0.35;
      const borderMat = borderMaterials[idx];
      if (borderMat) {
        borderMat.emissiveIntensity = (isHovered ? 2.75 : 1.95) + pulse;
      }

      const light = portalLightRefs.current[idx];
      if (light) {
        light.intensity = (isHovered ? 3.2 : 1.85) + pulse * 0.45;
      }

      if (reducedMotion) return;

      const targetRotY = isHovered ? 0 : PORTAL_SLOTS[idx].rotY;
      const targetScale = isHovered ? 1.05 : 1;

      group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 5, dt);
      group.scale.x = THREE.MathUtils.damp(group.scale.x, targetScale, 5, dt);
      group.scale.y = THREE.MathUtils.damp(group.scale.y, targetScale, 5, dt);
      group.scale.z = THREE.MathUtils.damp(group.scale.z, targetScale, 5, dt);
    });
  });

  const projects = portfolioData.projects.items;

  return (
    <group position={[-1.8, 0, -60]}>
      {/* Glossy Chamber Deck */}
      <group position={[0, -1.65, 0]}>
        <mesh receiveShadow castShadow>
          <boxGeometry args={[9.2, 0.22, 7.6]} />
          <meshStandardMaterial color="#060913" roughness={0.24} metalness={0.88} />
        </mesh>
      </group>

      {/* Chamber Side Walls with Asymmetric Glowing Rectangular Frames (Reference Image 3) */}
      {[-1, 1].map((side) => {
        const wallAccent = side < 0 ? '#d946ef' : '#22d3ee';
        return (
          <group key={side} position={[side * 4.5, 1.35, -0.4]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.35, 5.8, 7.4]} />
              <meshStandardMaterial color="#070a14" roughness={0.28} metalness={0.88} />
            </mesh>
            {/* Glowing rectangular wall light frame */}
            <group position={[-side * 0.2, -0.35, 0]}>
              <mesh position={[0, 1.55, 0]}>
                <boxGeometry args={[0.04, 0.05, 4.4]} />
                <meshStandardMaterial color={wallAccent} emissive={wallAccent} emissiveIntensity={1.9} />
              </mesh>
              <mesh position={[0, -1.55, 0]}>
                <boxGeometry args={[0.04, 0.05, 4.4]} />
                <meshStandardMaterial color={wallAccent} emissive={wallAccent} emissiveIntensity={1.9} />
              </mesh>
              <mesh position={[0, 0, -2.2]}>
                <boxGeometry args={[0.04, 3.15, 0.05]} />
                <meshStandardMaterial color={wallAccent} emissive={wallAccent} emissiveIntensity={1.9} />
              </mesh>
              <mesh position={[0, 0, 2.2]}>
                <boxGeometry args={[0.04, 3.15, 0.05]} />
                <meshStandardMaterial color={wallAccent} emissive={wallAccent} emissiveIntensity={1.9} />
              </mesh>
            </group>
          </group>
        );
      })}

      {/* Chamber Ceiling with Glowing Rectangular Light Frames (Reference Image 3) */}
      <mesh position={[0, 4.25, -0.4]}>
        <boxGeometry args={[9.2, 0.3, 7.4]} />
        <meshStandardMaterial color="#060913" roughness={0.3} metalness={0.88} />
      </mesh>
      {CEILING_LIGHT_FRAMES.map((frame, idx) => (
        <group key={idx} position={[0, 4.06, frame.z]}>
          <mesh position={[0, 0, 0.72]}>
            <boxGeometry args={[4.4, 0.04, 0.05]} />
            <meshStandardMaterial color={frame.color} emissive={frame.color} emissiveIntensity={1.85} />
          </mesh>
          <mesh position={[0, 0, -0.72]}>
            <boxGeometry args={[4.4, 0.04, 0.05]} />
            <meshStandardMaterial color={frame.color} emissive={frame.color} emissiveIntensity={1.85} />
          </mesh>
          <mesh position={[-2.2, 0, 0]}>
            <boxGeometry args={[0.05, 0.04, 1.48]} />
            <meshStandardMaterial color={frame.color} emissive={frame.color} emissiveIntensity={1.85} />
          </mesh>
          <mesh position={[2.2, 0, 0]}>
            <boxGeometry args={[0.05, 0.04, 1.48]} />
            <meshStandardMaterial color={frame.color} emissive={frame.color} emissiveIntensity={1.85} />
          </mesh>
        </group>
      ))}

      {/* Two Interactive 3D Project Portals */}
      {projects.map((project, idx) => {
        const slot = PORTAL_SLOTS[idx];
        const isHovered = hoveredId === project.id;
        const isSelected = selectedProjectId === project.id;
        const active = isHovered || isSelected;
        const glowColor = idx === 0 ? '#22d3ee' : '#d946ef';

        return (
          <group
            key={project.id}
            ref={(el) => {
              portalRefs.current[idx] = el;
            }}
            position={slot.pos}
            rotation={[0, slot.rotY, 0]}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(project.id);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHoveredId(null);
              document.body.style.cursor = 'auto';
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectProject(project.id);
            }}
          >
            {/* Portal pedestal base */}
            <mesh position={[0, -1.62, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.45, 0.24, 0.8]} />
              <meshStandardMaterial color="#091022" roughness={0.28} metalness={0.88} />
            </mesh>

            {/* Outer architectural portal frame */}
            <mesh position={[-1.08, 0, 0]} castShadow>
              <boxGeometry args={[0.2, 3.15, 0.34]} />
              <meshStandardMaterial color="#0a1225" roughness={0.3} metalness={0.88} />
            </mesh>
            <mesh position={[1.08, 0, 0]} castShadow>
              <boxGeometry args={[0.2, 3.15, 0.34]} />
              <meshStandardMaterial color="#0a1225" roughness={0.3} metalness={0.88} />
            </mesh>
            <mesh position={[0, 1.5, 0]} castShadow>
              <boxGeometry args={[2.36, 0.2, 0.36]} />
              <meshStandardMaterial color="#0c152d" roughness={0.28} metalness={0.9} />
            </mesh>

            {/* 4-sided glowing neon portal border (Reference Image 3) */}
            <mesh position={[-0.93, 0, 0.16]} material={borderMaterials[idx]}>
              <boxGeometry args={[0.04, 2.8, 0.04]} />
            </mesh>
            <mesh position={[0.93, 0, 0.16]} material={borderMaterials[idx]}>
              <boxGeometry args={[0.04, 2.8, 0.04]} />
            </mesh>
            <mesh position={[0, 1.38, 0.16]} material={borderMaterials[idx]}>
              <boxGeometry args={[1.9, 0.04, 0.04]} />
            </mesh>
            <mesh position={[0, -1.38, 0.16]} material={borderMaterials[idx]}>
              <boxGeometry args={[1.9, 0.04, 0.04]} />
            </mesh>

            {/* Translucent energy portal field */}
            <mesh position={[0, 0, 0]}>
              <planeGeometry args={[1.82, 2.72]} />
              <meshStandardMaterial
                color={glowColor}
                emissive={glowColor}
                emissiveIntensity={active ? 0.55 : 0.2}
                transparent
                opacity={active ? 0.22 : 0.1}
              />
            </mesh>

            {/* 3D Project Preview Sculpture & Rotating Portal Ring */}
            <PortalPreview
              projectId={project.id}
              active={active}
              reducedMotion={reducedMotion}
            />

            {/* 3D Signage */}
            <Text
              position={[0, -0.82, 0.2]}
              anchorX="center"
              anchorY="middle"
              fontSize={0.13}
              color={glowColor}
            >
              {project.portalLabel}
            </Text>
            <Text
              position={[0, -1.08, 0.2]}
              anchorX="center"
              anchorY="middle"
              fontSize={0.14}
              maxWidth={1.6}
              textAlign="center"
              color="#f8fafc"
            >
              {project.title}
            </Text>

            <pointLight
              ref={(el) => {
                portalLightRefs.current[idx] = el;
              }}
              position={[0, 0.2, 0.9]}
              intensity={active ? 3.2 : 1.85}
              distance={6.8}
              color={glowColor}
            />
          </group>
        );
      })}
    </group>
  );
}
