import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  EXPLORE_BOUNDS,
  PROJECT_PORTAL_VIEWS,
  WORLD_ZONES,
} from '../../data/worldZones';

const _curvePos = new THREE.Vector3();
const _curveLook = new THREE.Vector3();
const _forward = new THREE.Vector3();
const _right = new THREE.Vector3();
const _euler = new THREE.Euler(0, 0, 0, 'YXZ');

// Mobile-only framing offsets so 3D centerpieces sit cleanly in the upper portrait viewport
const MOBILE_ZONE_OFFSETS = [
  { pos: [0, 0.45, 2.7], look: [0, -0.55, 0] }, // 0: Arrival Nexus
  { pos: [0, 0.25, 2.8], look: [0, -0.35, 0] }, // 1: Identity Archive
  { pos: [0, 0.35, 3.6], look: [0, -0.45, 0] }, // 2: Tech Matrix
  { pos: [0, 0.3, 3.8], look: [0, -0.4, 0] }, // 3: Project Dimension
  { pos: [0, 0.3, 2.8], look: [0, -0.35, 0] }, // 4: Signal Beacon
];

export function CameraRig({
  activeZone = 0,
  exploreMode = false,
  exploreInputRef,
  selectedProjectId = null,
  reducedMotion = false,
}) {
  const size = useThree((state) => state.size);
  const getThree = useThree((state) => state.get);

  const splineProgress = useRef(0);
  const currentLookAt = useRef(new THREE.Vector3(...WORLD_ZONES[0].lookAt));
  const keysPressed = useRef(new Set());
  const isDragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });
  const exploreYaw = useRef(0);
  const explorePitch = useRef(-0.06);

  const isCompactViewport = size.width < 768;

  // Build smooth Catmull-Rom spline curves across all 5 destinations
  const { posCurve, lookCurve } = useMemo(() => {
    const posPoints = WORLD_ZONES.map((z) => new THREE.Vector3(...z.cameraPos));
    const lookPoints = WORLD_ZONES.map((z) => new THREE.Vector3(...z.lookAt));
    return {
      posCurve: new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.45),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.45),
    };
  }, []);

  // Cinematic initial entrance offset
  useEffect(() => {
    if (reducedMotion) return;
    const { camera } = getThree();
    camera.position.set(0, 2.8, 11.5);
    currentLookAt.current.set(0, 0.6, 0);
    camera.lookAt(currentLookAt.current);
  }, [getThree, reducedMotion]);

  // Free Exploration Mode input listeners (WASD/Arrows + drag to look)
  useEffect(() => {
    if (!exploreMode) {
      keysPressed.current.clear();
      isDragging.current = false;
      return undefined;
    }

    const { camera } = getThree();
    _euler.setFromQuaternion(camera.quaternion, 'YXZ');
    exploreYaw.current = _euler.y;
    explorePitch.current = _euler.x;

    const handleKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      keysPressed.current.add(e.code);
    };

    const handleKeyUp = (e) => {
      keysPressed.current.delete(e.code);
    };

    const handlePointerDown = (e) => {
      if (e.target?.tagName !== 'CANVAS') return;
      isDragging.current = true;
      lastPointer.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e) => {
      if (!isDragging.current) return;
      const dx = e.clientX - lastPointer.current.x;
      const dy = e.clientY - lastPointer.current.y;
      lastPointer.current = { x: e.clientX, y: e.clientY };

      exploreYaw.current -= dx * 0.0035;
      explorePitch.current = THREE.MathUtils.clamp(
        explorePitch.current - dy * 0.003,
        -0.85,
        0.75
      );
    };

    const handlePointerUp = () => {
      isDragging.current = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [exploreMode, getThree]);

  // Instant snap for reduced-motion accessibility
  useEffect(() => {
    if (!reducedMotion || exploreMode) return;

    const { camera } = getThree();

    if (selectedProjectId && PROJECT_PORTAL_VIEWS[selectedProjectId]) {
      const portalView = PROJECT_PORTAL_VIEWS[selectedProjectId];
      const zPullback = isCompactViewport ? 2.4 : 0;
      camera.position.set(
        portalView.cameraPos[0],
        portalView.cameraPos[1],
        portalView.cameraPos[2] + zPullback
      );
      currentLookAt.current.set(...portalView.lookAt);
      camera.lookAt(currentLookAt.current);
      return;
    }

    const zone = WORLD_ZONES[activeZone] ?? WORLD_ZONES[0];
    const mobileOffset = isCompactViewport
      ? MOBILE_ZONE_OFFSETS[activeZone] ?? MOBILE_ZONE_OFFSETS[0]
      : { pos: [0, 0, 0], look: [0, 0, 0] };

    camera.position.set(
      zone.cameraPos[0] + mobileOffset.pos[0],
      zone.cameraPos[1] + mobileOffset.pos[1],
      zone.cameraPos[2] + mobileOffset.pos[2]
    );
    currentLookAt.current.set(
      zone.lookAt[0] + mobileOffset.look[0],
      zone.lookAt[1] + mobileOffset.look[1],
      zone.lookAt[2] + mobileOffset.look[2]
    );
    camera.lookAt(currentLookAt.current);
  }, [activeZone, exploreMode, getThree, isCompactViewport, reducedMotion, selectedProjectId]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const cam = state.camera;

    // Free Exploration Mode movement (keyboard + mobile touch D-pad)
    if (exploreMode) {
      const moveSpeed = 7.5 * dt;
      _euler.set(explorePitch.current, exploreYaw.current, 0, 'YXZ');
      cam.quaternion.slerp(new THREE.Quaternion().setFromEuler(_euler), 0.22);

      cam.getWorldDirection(_forward);
      _forward.y = 0;
      _forward.normalize();
      _right.crossVectors(_forward, cam.up).normalize();

      const keys = keysPressed.current;
      const touch = exploreInputRef?.current;

      if (keys.has('KeyW') || keys.has('ArrowUp') || touch?.forward) {
        cam.position.addScaledVector(_forward, moveSpeed);
      }
      if (keys.has('KeyS') || keys.has('ArrowDown') || touch?.backward) {
        cam.position.addScaledVector(_forward, -moveSpeed);
      }
      if (keys.has('KeyD') || keys.has('ArrowRight') || touch?.right) {
        cam.position.addScaledVector(_right, moveSpeed);
      }
      if (keys.has('KeyA') || keys.has('ArrowLeft') || touch?.left) {
        cam.position.addScaledVector(_right, -moveSpeed);
      }
      if (keys.has('Space') || keys.has('KeyE') || touch?.up) {
        cam.position.y += moveSpeed * 0.7;
      }
      if (keys.has('KeyC') || keys.has('KeyQ') || touch?.down) {
        cam.position.y -= moveSpeed * 0.7;
      }

      cam.position.x = THREE.MathUtils.clamp(cam.position.x, EXPLORE_BOUNDS.minX, EXPLORE_BOUNDS.maxX);
      cam.position.y = THREE.MathUtils.clamp(cam.position.y, EXPLORE_BOUNDS.minY, EXPLORE_BOUNDS.maxY);
      cam.position.z = THREE.MathUtils.clamp(cam.position.z, EXPLORE_BOUNDS.minZ, EXPLORE_BOUNDS.maxZ);
      return;
    }

    if (reducedMotion) return;

    // Project Portal Zoom-In Focus
    if (selectedProjectId && PROJECT_PORTAL_VIEWS[selectedProjectId]) {
      const portalView = PROJECT_PORTAL_VIEWS[selectedProjectId];
      const zPullback = isCompactViewport ? 2.4 : 0;
      const parallaxX = isCompactViewport ? 0 : state.pointer.x * 0.16;
      const parallaxY = isCompactViewport ? 0 : state.pointer.y * 0.1;

      cam.position.x = THREE.MathUtils.damp(cam.position.x, portalView.cameraPos[0] + parallaxX, 4.2, dt);
      cam.position.y = THREE.MathUtils.damp(cam.position.y, portalView.cameraPos[1] + parallaxY, 4.2, dt);
      cam.position.z = THREE.MathUtils.damp(cam.position.z, portalView.cameraPos[2] + zPullback, 4.2, dt);

      currentLookAt.current.x = THREE.MathUtils.damp(currentLookAt.current.x, portalView.lookAt[0], 4.8, dt);
      currentLookAt.current.y = THREE.MathUtils.damp(currentLookAt.current.y, portalView.lookAt[1], 4.8, dt);
      currentLookAt.current.z = THREE.MathUtils.damp(currentLookAt.current.z, portalView.lookAt[2], 4.8, dt);

      cam.lookAt(currentLookAt.current);
      return;
    }

    // Guided Spline Flight along CatmullRomCurve3
    const targetT = activeZone / (WORLD_ZONES.length - 1);
    splineProgress.current = THREE.MathUtils.damp(splineProgress.current, targetT, 2.6, dt);
    const clampedT = THREE.MathUtils.clamp(splineProgress.current, 0, 1);

    posCurve.getPointAt(clampedT, _curvePos);
    lookCurve.getPointAt(clampedT, _curveLook);

    const mobileOffset = isCompactViewport
      ? MOBILE_ZONE_OFFSETS[activeZone] ?? MOBILE_ZONE_OFFSETS[0]
      : { pos: [0, 0, 0], look: [0, 0, 0] };

    const parallaxX = isCompactViewport ? 0 : state.pointer.x * 0.32;
    const parallaxY = isCompactViewport ? 0 : state.pointer.y * 0.18;

    cam.position.x = THREE.MathUtils.damp(
      cam.position.x,
      _curvePos.x + mobileOffset.pos[0] + parallaxX,
      4.2,
      dt
    );
    cam.position.y = THREE.MathUtils.damp(
      cam.position.y,
      _curvePos.y + mobileOffset.pos[1] + parallaxY,
      4.2,
      dt
    );
    cam.position.z = THREE.MathUtils.damp(
      cam.position.z,
      _curvePos.z + mobileOffset.pos[2],
      4.2,
      dt
    );

    currentLookAt.current.x = THREE.MathUtils.damp(
      currentLookAt.current.x,
      _curveLook.x + mobileOffset.look[0] + parallaxX * 0.25,
      4.8,
      dt
    );
    currentLookAt.current.y = THREE.MathUtils.damp(
      currentLookAt.current.y,
      _curveLook.y + mobileOffset.look[1] + parallaxY * 0.15,
      4.8,
      dt
    );
    currentLookAt.current.z = THREE.MathUtils.damp(
      currentLookAt.current.z,
      _curveLook.z + mobileOffset.look[2],
      4.8,
      dt
    );

    cam.lookAt(currentLookAt.current);
  });

  return null;
}
