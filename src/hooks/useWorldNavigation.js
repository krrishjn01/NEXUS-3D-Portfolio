import { useCallback, useEffect, useRef, useState } from 'react';
import { WORLD_ZONES } from '../data/worldZones';

const TRANSITION_LOCK_MS = 850;
const WHEEL_THRESHOLD = 28;
const TOUCH_THRESHOLD = 44;

export function useWorldNavigation() {
  const [activeZone, setActiveZone] = useState(0);
  const [exploreMode, setExploreMode] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const lastTransitionRef = useRef(0);
  const touchStartYRef = useRef(null);

  const canNavigate = useCallback(() => {
    const now = Date.now();
    if (now - lastTransitionRef.current < TRANSITION_LOCK_MS) {
      return false;
    }
    lastTransitionRef.current = now;
    return true;
  }, []);

  const goToZone = useCallback((index) => {
    setSelectedProjectId(null);
    setExploreMode(false);
    lastTransitionRef.current = Date.now();
    setActiveZone(Math.max(0, Math.min(WORLD_ZONES.length - 1, index)));
  }, []);

  const nextZone = useCallback(() => {
    if (!canNavigate()) return;
    setSelectedProjectId(null);
    setActiveZone((prev) => Math.min(WORLD_ZONES.length - 1, prev + 1));
  }, [canNavigate]);

  const prevZone = useCallback(() => {
    if (!canNavigate()) return;
    setSelectedProjectId(null);
    setActiveZone((prev) => Math.max(0, prev - 1));
  }, [canNavigate]);

  const toggleExploreMode = useCallback(() => {
    setSelectedProjectId(null);
    setExploreMode((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleWheel = (event) => {
      if (exploreMode || selectedProjectId) return;
      if (Math.abs(event.deltaY) < WHEEL_THRESHOLD) return;
      if (event.deltaY > 0) {
        nextZone();
      } else {
        prevZone();
      }
    };

    const handleKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (event.key === 'Escape') {
        if (selectedProjectId) {
          setSelectedProjectId(null);
          return;
        }
        if (exploreMode) {
          setExploreMode(false);
          return;
        }
      }

      if (exploreMode) return;

      switch (event.key) {
        case 'ArrowDown':
        case 'PageDown':
          event.preventDefault();
          nextZone();
          break;
        case 'ArrowUp':
        case 'PageUp':
          event.preventDefault();
          prevZone();
          break;
        case 'Home':
          event.preventDefault();
          goToZone(0);
          break;
        case 'End':
          event.preventDefault();
          goToZone(WORLD_ZONES.length - 1);
          break;
        default:
          break;
      }
    };

    const handleTouchStart = (event) => {
      if (exploreMode || selectedProjectId) return;
      const target = event.target;
      if (
        target?.closest?.(
          '.world-hud__panel, .world-hud__arrival-card, .contact-hud-card, .project-modal, .navbar-wrapper, .zone-rail, .explore-hud, input, textarea, select, button, a'
        )
      ) {
        touchStartYRef.current = null;
        return;
      }
      if (event.touches.length === 1) {
        touchStartYRef.current = event.touches[0].clientY;
      }
    };

    const handleTouchEnd = (event) => {
      if (exploreMode || selectedProjectId) return;
      if (touchStartYRef.current === null || event.changedTouches.length === 0) {
        return;
      }
      const deltaY = touchStartYRef.current - event.changedTouches[0].clientY;
      touchStartYRef.current = null;

      if (Math.abs(deltaY) < TOUCH_THRESHOLD) return;
      if (deltaY > 0) {
        nextZone();
      } else {
        prevZone();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [exploreMode, goToZone, nextZone, prevZone, selectedProjectId]);

  return {
    activeZone,
    exploreMode,
    selectedProjectId,
    setSelectedProjectId,
    setExploreMode,
    toggleExploreMode,
    goToZone,
    nextZone,
    prevZone,
    totalZones: WORLD_ZONES.length,
  };
}
