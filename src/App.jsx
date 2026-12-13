import React, { useCallback, useRef, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { WorldCanvas } from './components/world/WorldCanvas';
import { WorldHud } from './components/hud/WorldHud';
import { ZoneRail } from './components/hud/ZoneRail';
import { ProjectDetailModal } from './components/hud/ProjectDetailModal';
import { useWorldNavigation } from './hooks/useWorldNavigation';
import { portfolioData } from './data/portfolioData';

function App() {
  const {
    activeZone,
    exploreMode,
    selectedProjectId,
    setSelectedProjectId,
    setExploreMode,
    toggleExploreMode,
    goToZone,
    nextZone,
    prevZone,
  } = useWorldNavigation();

  const [selectedTimelineId, setSelectedTimelineId] = useState(
    portfolioData.about.timeline[0].id
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    portfolioData.skills.categories[0].id
  );

  const exploreInputRef = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    up: false,
    down: false,
  });

  const handleExploreMove = useCallback((dir, active) => {
    exploreInputRef.current[dir] = active;
  }, []);

  const handleSelectProject = (projectId) => {
    setExploreMode(false);
    if (activeZone !== 3) {
      goToZone(3);
    }
    setSelectedProjectId(projectId);
  };

  return (
    <div className="world-shell">
      <WorldCanvas
        activeZone={activeZone}
        exploreMode={exploreMode}
        exploreInputRef={exploreInputRef}
        selectedTimelineId={selectedTimelineId}
        onSelectTimeline={setSelectedTimelineId}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={setSelectedCategoryId}
        selectedProjectId={selectedProjectId}
        onSelectProject={handleSelectProject}
        onEnterWorld={() => goToZone(1)}
      />

      <Navbar
        activeZone={activeZone}
        exploreMode={exploreMode}
        onToggleExplore={toggleExploreMode}
        onSelectZone={goToZone}
      />

      <main className="world-overlay">
        <WorldHud
          activeZone={activeZone}
          exploreMode={exploreMode}
          onExitExplore={() => setExploreMode(false)}
          onExploreMove={handleExploreMove}
          onSelectZone={goToZone}
          selectedTimelineId={selectedTimelineId}
          onSelectTimeline={setSelectedTimelineId}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={setSelectedCategoryId}
          selectedProjectId={selectedProjectId}
          onSelectProject={handleSelectProject}
        />
      </main>

      <ProjectDetailModal
        projectId={selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
      />

      {!exploreMode && (
        <ZoneRail
          activeZone={activeZone}
          onSelectZone={goToZone}
          onPrev={prevZone}
          onNext={nextZone}
        />
      )}
    </div>
  );
}

export default App;
