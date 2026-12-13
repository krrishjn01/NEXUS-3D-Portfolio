import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { QuantumCore } from '../../canvas/QuantumCore';

const CABLE_ANGLES = [0.4, 1.1, 2.0, 2.7, 3.6, 4.4, 5.2];
const HOLO_SCREEN_ANGLES = [-0.65, -0.22, 0.22, 0.65];

export function ArrivalZone({ reducedMotion = false, isMobile = false, onEnterWorld }) {
  const [hovered, setHovered] = useState(false);
  const emitterRingRef = useRef(null);
  const outerRingRef = useRef(null);

  const cableGeometries = useMemo(() => {
    return CABLE_ANGLES.map((angle) => {
      const r1 = 1.65;
      const r2 = 3.85;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(angle) * r1, 0.14, Math.sin(angle) * r1),
        new THREE.Vector3(Math.cos(angle) * 2.5, 0.02, Math.sin(angle) * 2.5),
        new THREE.Vector3(Math.cos(angle + 0.12) * r2, -0.14, Math.sin(angle + 0.12) * r2),
      ]);
      return new THREE.TubeGeometry(curve, 16, 0.045, 8, false);
    });
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);

    if (emitterRingRef.current) {
      emitterRingRef.current.rotation.z += dt * 0.16;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= dt * 0.08;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central QuantumCore centerpiece */}
      <group
        position={[0, isMobile ? 0.55 : 0.42, 0]}
        scale={isMobile ? 0.82 : 1}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (onEnterWorld) onEnterWorld();
        }}
      >
        <QuantumCore reducedMotion={reducedMotion} />
      </group>

      {/* Stepped Circular Containment Dais (Reference Image 2) */}
      <group position={[0, -1.65, 0]}>
        <mesh position={[0, -0.08, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[3.7, 4.1, 0.22, 32]} />
          <meshStandardMaterial color="#080e1e" roughness={0.22} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[2.45, 2.75, 0.14, 32]} />
          <meshStandardMaterial color="#0c152e" roughness={0.18} metalness={0.92} />
        </mesh>
        <mesh position={[0, 0.19, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.55, 1.75, 0.1, 32]} />
          <meshStandardMaterial color="#101c3b" roughness={0.16} metalness={0.92} />
        </mesh>

        {/* Glowing cyan containment ring on the dais */}
        <mesh position={[0, 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.45, 1.54, 48]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={hovered ? 2.4 : 1.85}
          />
        </mesh>
        <mesh position={[0, 0.155, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.32, 2.38, 48]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.45} />
        </mesh>

        {/* Thick floor power cables snaking out from the dais */}
        {cableGeometries.map((geo, idx) => (
          <mesh key={idx} geometry={geo} castShadow>
            <meshStandardMaterial color="#0a0f1e" roughness={0.45} metalness={0.75} />
          </mesh>
        ))}

        {/* Angled floor console terminal */}
        <group position={[1.85, 0.55, 1.45]} rotation={[0, -0.7, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.75, 0.72, 0.35]} />
            <meshStandardMaterial color="#0a1225" roughness={0.3} metalness={0.88} />
          </mesh>
          <mesh position={[0, 0.38, 0.05]} rotation={[-0.55, 0, 0]}>
            <boxGeometry args={[0.68, 0.42, 0.04]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={0.95}
              transparent
              opacity={0.75}
            />
          </mesh>
        </group>

        {/* Heavy curved hydraulic support arm on the left (Reference Image 2) */}
        <group position={[-2.95, 2.25, -0.9]} rotation={[0, 0.35, -0.18]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.58, 4.8, 0.85]} />
            <meshStandardMaterial color="#080e1d" roughness={0.32} metalness={0.88} />
          </mesh>
          <mesh position={[0.32, 0, 0.18]}>
            <cylinderGeometry args={[0.07, 0.07, 4.4, 10]} />
            <meshStandardMaterial color="#182544" roughness={0.25} metalness={0.92} />
          </mesh>
          <mesh position={[0.32, 0, -0.18]}>
            <cylinderGeometry args={[0.07, 0.07, 4.4, 10]} />
            <meshStandardMaterial color="#182544" roughness={0.25} metalness={0.92} />
          </mesh>
          {/* Upper curved cantilever arm connecting to overhead emitter */}
          <mesh position={[1.35, 2.15, 0.45]} rotation={[0, 0, -0.35]} castShadow>
            <boxGeometry args={[2.8, 0.45, 0.68]} />
            <meshStandardMaterial color="#0b1328" roughness={0.28} metalness={0.9} />
          </mesh>
        </group>

        {/* Overhead Circular Emitter Turret & Curved Holographic Screens (Reference Image 2) */}
        <group position={[0, 4.35, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[2.35, 1.95, 0.55, 32]} />
            <meshStandardMaterial color="#0a1225" roughness={0.28} metalness={0.9} />
          </mesh>
          <mesh ref={outerRingRef} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.22, 0]}>
            <torusGeometry args={[2.15, 0.06, 12, 64]} />
            <meshStandardMaterial color="#162240" roughness={0.25} metalness={0.92} />
          </mesh>
          <mesh ref={emitterRingRef} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}>
            <torusGeometry args={[1.62, 0.045, 12, 64]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.85} />
          </mesh>
          {/* Central emitter nozzle pointing down toward the QuantumCore */}
          <mesh position={[0, -0.58, 0]}>
            <cylinderGeometry args={[0.36, 0.16, 0.55, 16]} />
            <meshStandardMaterial color="#0f1b38" roughness={0.24} metalness={0.92} />
          </mesh>
          {/* Subtle vertical containment beam */}
          <mesh position={[0, -1.65, 0]}>
            <cylinderGeometry args={[0.04, 0.22, 1.8, 12]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.18} depthWrite={false} />
          </mesh>

          {/* Curved Holographic Telemetry Screens */}
          {HOLO_SCREEN_ANGLES.map((angle, idx) => {
            const radius = 2.35;
            return (
              <group
                key={idx}
                position={[Math.sin(angle) * radius, -0.65, Math.cos(angle) * radius]}
                rotation={[0.18, angle, 0]}
              >
                <mesh>
                  <planeGeometry args={[0.92, 0.58]} />
                  <meshBasicMaterial
                    color="#22d3ee"
                    transparent
                    opacity={0.16}
                    side={THREE.DoubleSide}
                    depthWrite={false}
                  />
                </mesh>
                <mesh position={[0, 0.29, 0]}>
                  <boxGeometry args={[0.94, 0.02, 0.02]} />
                  <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.5} />
                </mesh>
                <mesh position={[0, -0.29, 0]}>
                  <boxGeometry args={[0.94, 0.02, 0.02]} />
                  <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1.2} />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* Laboratory Rear Window / Framing Bay */}
        <group position={[0, 2.1, -4.15]}>
          <mesh position={[-3.2, -0.2, 0]} castShadow>
            <boxGeometry args={[0.6, 4.4, 0.7]} />
            <meshStandardMaterial color="#080d1c" roughness={0.34} metalness={0.86} />
          </mesh>
          <mesh position={[3.2, -0.2, 0]} castShadow>
            <boxGeometry args={[0.6, 4.4, 0.7]} />
            <meshStandardMaterial color="#080d1c" roughness={0.34} metalness={0.86} />
          </mesh>
          <mesh position={[0, 2.0, 0]} castShadow>
            <boxGeometry args={[7.0, 0.45, 0.75]} />
            <meshStandardMaterial color="#0b1328" roughness={0.3} metalness={0.88} />
          </mesh>
        </group>

        <pointLight
          position={[0, 0.85, 0]}
          intensity={hovered ? 3.8 : 2.8}
          distance={9}
          color="#22d3ee"
        />
      </group>
    </group>
  );
}
