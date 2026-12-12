import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { WORLD_ZONES } from '../../data/worldZones';

const MAT_ARMOR_DARK = new THREE.MeshStandardMaterial({
  color: '#070b17',
  roughness: 0.34,
  metalness: 0.86,
});

const MAT_ARMOR_MID = new THREE.MeshStandardMaterial({
  color: '#0b1224',
  roughness: 0.26,
  metalness: 0.9,
});

const MAT_CITADEL = new THREE.MeshStandardMaterial({
  color: '#060914',
  roughness: 0.52,
  metalness: 0.74,
});

const DISTANT_CITADELS = [
  { pos: [-19, 1, -12], size: [4.2, 22, 4.2], rotY: 0.16, accent: '#3b82f6' },
  { pos: [20, 2, -18], size: [4.8, 25, 4.4], rotY: -0.22, accent: '#8b5cf6' },
  { pos: [-22, 0, -34], size: [5.0, 26, 4.8], rotY: 0.28, accent: '#22d3ee' },
  { pos: [21, 1.5, -44], size: [4.4, 23, 4.2], rotY: -0.18, accent: '#8b5cf6' },
  { pos: [-20, 1, -58], size: [4.6, 24, 4.6], rotY: 0.22, accent: '#3b82f6' },
  { pos: [22, 0.5, -70], size: [5.2, 27, 4.8], rotY: -0.26, accent: '#22d3ee' },
];

const FLOATING_SHARDS = [
  { pos: [-4.4, 2.5, -11], scale: 0.34, speed: 0.35, accent: '#22d3ee' },
  { pos: [3.4, 2.1, -15], scale: 0.28, speed: -0.28, accent: '#8b5cf6' },
  { pos: [-4.6, 2.7, -29], scale: 0.32, speed: 0.3, accent: '#8b5cf6' },
  { pos: [4.5, 2.3, -33], scale: 0.3, speed: -0.32, accent: '#22d3ee' },
  { pos: [-4.0, 2.5, -47], scale: 0.32, speed: 0.26, accent: '#22d3ee' },
  { pos: [3.8, 2.1, -51], scale: 0.34, speed: -0.3, accent: '#8b5cf6' },
];

function ArchitecturalCorridor() {
  const { segments, bays } = useMemo(() => {
    const anchors = WORLD_ZONES.map((z) => new THREE.Vector3(...z.anchor));
    const curve = new THREE.CatmullRomCurve3(anchors, false, 'catmullrom', 0.45);

    const stepCount = 48;
    const segList = [];
    for (let i = 0; i < stepCount; i += 1) {
      const t1 = i / stepCount;
      const t2 = (i + 1) / stepCount;
      const p1 = curve.getPointAt(t1);
      const p2 = curve.getPointAt(t2);
      const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      const dir = new THREE.Vector3().subVectors(p2, p1);
      const length = dir.length() + 0.1;
      const yaw = Math.atan2(dir.x, dir.z);

      segList.push({
        id: i,
        pos: [mid.x, mid.y - 0.16, mid.z],
        rotY: yaw,
        length,
        hasHexInlay: i % 3 === 1,
      });
    }

    // Reference Image 1: Enclosed ribbed corridor bays with cyan ceiling bars & violet side ribs
    const bayTs = [0.09, 0.15, 0.34, 0.4, 0.59, 0.65, 0.84, 0.9];
    const bayList = bayTs.map((t, idx) => {
      const pt = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t);
      const yaw = Math.atan2(tangent.x, tangent.z);
      return {
        id: idx,
        pos: [pt.x, pt.y + 0.1, pt.z],
        rotY: yaw,
      };
    });

    return { segments: segList, bays: bayList };
  }, []);

  return (
    <group>
      {/* Glossy reflective corridor floor (Reference Images 1 & 3) */}
      <mesh position={[0, -1.86, -44]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[32, 130]} />
        <MeshReflectorMaterial
          blur={[200, 60]}
          resolution={256}
          mixBlur={0.8}
          mixStrength={28}
          roughness={0.2}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#060a16"
          metalness={0.88}
          mirror={0.68}
        />
      </mesh>

      {/* Curved causeway deck with hexagonal violet inlays (Reference Image 1) */}
      {segments.map((seg) => (
        <group key={seg.id} position={seg.pos} rotation={[0, seg.rotY, 0]}>
          <mesh material={MAT_ARMOR_DARK} receiveShadow>
            <boxGeometry args={[3.1, 0.1, seg.length]} />
          </mesh>
          <mesh position={[-1.62, 0.07, 0]} material={MAT_ARMOR_MID} receiveShadow>
            <boxGeometry args={[0.18, 0.16, seg.length]} />
          </mesh>
          <mesh position={[1.62, 0.07, 0]} material={MAT_ARMOR_MID} receiveShadow>
            <boxGeometry args={[0.18, 0.16, seg.length]} />
          </mesh>
          {/* Violet floor edge lines */}
          <mesh position={[-1.25, 0.06, 0]}>
            <boxGeometry args={[0.04, 0.015, seg.length]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.35} />
          </mesh>
          <mesh position={[1.25, 0.06, 0]}>
            <boxGeometry args={[0.04, 0.015, seg.length]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.35} />
          </mesh>
          {/* Hexagonal violet floor inlay */}
          {seg.hasHexInlay && (
            <mesh position={[0, 0.058, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.92, 0.98, 6]} />
              <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.45} />
            </mesh>
          )}
        </group>
      ))}

      {/* Ribbed sci-fi corridor bays (Reference Image 1) */}
      {bays.map((bay) => (
        <group key={bay.id} position={bay.pos} rotation={[0, bay.rotY, 0]}>
          {/* Left & Right curved/angled bulkhead walls with violet rib strips */}
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 4.35, 1.9, 0]} rotation={[0, 0, side * 0.1]}>
              <mesh material={MAT_ARMOR_DARK} castShadow receiveShadow>
                <boxGeometry args={[0.62, 4.9, 3.4]} />
              </mesh>
              {/* Curved-look vertical structural rib */}
              <mesh position={[-side * 0.36, 0, -1.2]} material={MAT_ARMOR_MID}>
                <boxGeometry args={[0.22, 4.4, 0.32]} />
              </mesh>
              <mesh position={[-side * 0.36, 0, 1.2]} material={MAT_ARMOR_MID}>
                <boxGeometry args={[0.22, 4.4, 0.32]} />
              </mesh>
              {/* Violet vertical rib light */}
              <mesh position={[-side * 0.48, 0, -1.2]}>
                <boxGeometry args={[0.03, 3.8, 0.04]} />
                <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.5} />
              </mesh>
              {/* Horizontal violet wall trim lines */}
              <mesh position={[-side * 0.34, 1.45, 0]}>
                <boxGeometry args={[0.03, 0.04, 3.0]} />
                <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.3} />
              </mesh>
              <mesh position={[-side * 0.34, -0.95, 0]}>
                <boxGeometry args={[0.03, 0.04, 3.0]} />
                <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.1} />
              </mesh>
              {/* Overhead pipework conduit */}
              <mesh position={[-side * 0.42, 1.95, 0]} rotation={[Math.PI / 2, 0, 0]} material={MAT_ARMOR_MID}>
                <cylinderGeometry args={[0.09, 0.09, 3.3, 8]} />
              </mesh>
            </group>
          ))}

          {/* Overhead ceiling trusses & dual bright cyan ceiling light bars */}
          <mesh position={[0, 4.45, 0]} material={MAT_ARMOR_MID} castShadow>
            <boxGeometry args={[8.8, 0.4, 0.72]} />
          </mesh>
          <mesh position={[-1.45, 4.18, 0]} rotation={[0, 0, 0.15]}>
            <boxGeometry args={[0.12, 0.06, 2.8]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.8} />
          </mesh>
          <mesh position={[1.45, 4.18, 0]} rotation={[0, 0, -0.15]}>
            <boxGeometry args={[0.12, 0.06, 2.8]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function WorldEnvironment({ reducedMotion = false }) {
  const shardsRef = useRef([]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    shardsRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const spec = FLOATING_SHARDS[idx];
      mesh.rotation.y += dt * spec.speed;
      mesh.rotation.x += dt * spec.speed * 0.5;
      mesh.position.y = spec.pos[1] + Math.sin(t * 0.9 + idx) * 0.14;
    });
  });

  return (
    <group>
      <ArchitecturalCorridor />

      {/* Distant sci-fi citadels */}
      {DISTANT_CITADELS.map((cit, idx) => (
        <group key={idx} position={cit.pos} rotation={[0, cit.rotY, 0]}>
          <mesh material={MAT_CITADEL}>
            <boxGeometry args={cit.size} />
          </mesh>
          <mesh position={[0, cit.size[1] * 0.5 + 2.2, 0]} material={MAT_ARMOR_DARK}>
            <boxGeometry args={[cit.size[0] * 0.6, 4.4, cit.size[2] * 0.6]} />
          </mesh>
          <mesh position={[0, 1.5, cit.size[2] * 0.5 + 0.04]}>
            <boxGeometry args={[0.14, cit.size[1] * 0.65, 0.05]} />
            <meshStandardMaterial
              color={cit.accent}
              emissive={cit.accent}
              emissiveIntensity={0.85}
              transparent
              opacity={0.65}
            />
          </mesh>
        </group>
      ))}

      {/* Subtle floating obsidian shards */}
      {FLOATING_SHARDS.map((shard, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            shardsRef.current[idx] = el;
          }}
          position={shard.pos}
          scale={shard.scale}
          castShadow
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#0c152b"
            emissive={shard.accent}
            emissiveIntensity={0.85}
            roughness={0.14}
            metalness={0.92}
          />
        </mesh>
      ))}
    </group>
  );
}
