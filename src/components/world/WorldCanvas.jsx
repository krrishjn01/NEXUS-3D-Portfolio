import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { AmbientParticles } from '../canvas/AmbientParticles';
import { CameraRig } from './CameraRig';
import { WorldEnvironment } from './WorldEnvironment';
import { ArrivalZone } from './zones/ArrivalZone';
import { IdentityZone } from './zones/IdentityZone';
import { SkillsZone } from './zones/SkillsZone';
import { ProjectsZone } from './zones/ProjectsZone';
import { ContactZone } from './zones/ContactZone';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

function WorldLighting() {
  return (
    <>
      {/* Rich obsidian-violet & electric-blue atmospheric fill */}
      <hemisphereLight args={['#6366f1', '#070b18', 0.62]} />
      <ambientLight intensity={0.24} color="#1e1b4b" />

      {/* Key directional light with soft shadows */}
      <directionalLight
        position={[8, 12, 6]}
        intensity={1.75}
        color="#22d3ee"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-near={1}
        shadow-camera-far={45}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />

      {/* Deep violet rim light */}
      <directionalLight position={[-9, 5, -10]} intensity={1.65} color="#8b5cf6" />

      {/* Procedural studio reflections for metallic & optical-glass surfaces */}
      <Environment resolution={128}>
        <Lightformer
          form="ring"
          intensity={2.8}
          color="#22d3ee"
          scale={5}
          position={[0, 5, -1]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#3b82f6"
          scale={[1.4, 8, 1]}
          position={[6, 1, -2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#8b5cf6"
          scale={[1.4, 8, 1]}
          position={[-6, -0.5, -2]}
          target={[0, 0, 0]}
        />
        {/* Soft front-hemisphere fill so +Z facing metallic surfaces do not reflect pure black */}
        <Lightformer
          form="rect"
          intensity={1.15}
          color="#1e3a8a"
          scale={[12, 6, 1]}
          position={[0, 2, 8]}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}

export function WorldCanvas({
  activeZone = 0,
  exploreMode = false,
  exploreInputRef,
  selectedTimelineId,
  onSelectTimeline,
  selectedCategoryId,
  onSelectCategory,
  selectedProjectId,
  onSelectProject,
  onEnterWorld,
}) {
  const reducedMotion = usePrefersReducedMotion();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(max-width: 767px)');
    const handleChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return (
    <div
      className="world-canvas-container"
      style={{ touchAction: exploreMode ? 'none' : 'pan-y' }}
      aria-hidden="true"
    >
      <Suspense fallback={<div className="world-canvas-fallback" />}>
        <Canvas
          shadows="soft"
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 0.85, 6.2], fov: isMobile ? 50 : 44, near: 0.1, far: 170 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
          }}
        >
          <color attach="background" args={['#05070e']} />
          <fogExp2 attach="fog" args={['#060916', 0.015]} />

          <WorldLighting />
          <CameraRig
            activeZone={activeZone}
            exploreMode={exploreMode}
            exploreInputRef={exploreInputRef}
            selectedProjectId={selectedProjectId}
            reducedMotion={reducedMotion}
          />
          <WorldEnvironment reducedMotion={reducedMotion} />

          {/* Destination 01: Arrival Nexus */}
          <ArrivalZone
            reducedMotion={reducedMotion}
            isMobile={isMobile}
            onEnterWorld={onEnterWorld}
          />

          {/* Destination 02: Identity Archive */}
          <IdentityZone
            selectedTimelineId={selectedTimelineId}
            onSelectTimeline={onSelectTimeline}
            reducedMotion={reducedMotion}
          />

          {/* Destination 03: Tech Matrix */}
          <SkillsZone
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={onSelectCategory}
            reducedMotion={reducedMotion}
          />

          {/* Destination 04: Project Dimension */}
          <ProjectsZone
            selectedProjectId={selectedProjectId}
            onSelectProject={onSelectProject}
            reducedMotion={reducedMotion}
          />

          {/* Destination 05: Signal Beacon */}
          <ContactZone isActive={activeZone === 4} reducedMotion={reducedMotion} />

          {/* Persistent starfield & floating particles along the curved world */}
          <AmbientParticles reducedMotion={reducedMotion} isMobile={isMobile} />
          <group position={[0, 0, -40]}>
            <AmbientParticles reducedMotion={reducedMotion} isMobile={isMobile} />
          </group>
          <group position={[0, 0, -76]}>
            <AmbientParticles reducedMotion={reducedMotion} isMobile={isMobile} />
          </group>
        </Canvas>
      </Suspense>
    </div>
  );
}
