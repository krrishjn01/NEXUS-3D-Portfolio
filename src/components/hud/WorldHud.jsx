import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Box,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Cpu,
  Globe,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';
import { ContactPanel } from './ContactPanel';

const SKILL_ICONS = {
  programming: Cpu,
  web: Globe,
  'interactive-3d': Box,
};

export function WorldHud({
  activeZone = 0,
  exploreMode = false,
  onExitExplore,
  onExploreMove,
  onSelectZone,
  selectedTimelineId,
  onSelectTimeline,
  selectedCategoryId,
  onSelectCategory,
  selectedProjectId,
  onSelectProject,
}) {
  if (exploreMode) {
    const bindTouchMove = (dir) => ({
      onPointerDown: (e) => {
        e.preventDefault();
        onExploreMove?.(dir, true);
      },
      onPointerUp: () => onExploreMove?.(dir, false),
      onPointerLeave: () => onExploreMove?.(dir, false),
      onPointerCancel: () => onExploreMove?.(dir, false),
    });

    return (
      <div className="explore-hud">
        <div className="explore-touch-pad" aria-label="Touch Exploration Controls">
          <div className="explore-touch-pad__dpad">
            <button
              type="button"
              className="explore-touch-btn explore-touch-btn--up"
              aria-label="Move forward"
              {...bindTouchMove('forward')}
            >
              <ArrowUp size={16} />
            </button>
            <button
              type="button"
              className="explore-touch-btn explore-touch-btn--left"
              aria-label="Move left"
              {...bindTouchMove('left')}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="explore-touch-btn explore-touch-btn--right"
              aria-label="Move right"
              {...bindTouchMove('right')}
            >
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="explore-touch-btn explore-touch-btn--down"
              aria-label="Move backward"
              {...bindTouchMove('backward')}
            >
              <ArrowDown size={16} />
            </button>
          </div>
          <div className="explore-touch-pad__vert">
            <button
              type="button"
              className="explore-touch-btn"
              aria-label="Ascend"
              {...bindTouchMove('up')}
            >
              <ChevronUp size={16} />
            </button>
            <button
              type="button"
              className="explore-touch-btn"
              aria-label="Descend"
              {...bindTouchMove('down')}
            >
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        <GlassCard className="explore-hud__bar">
          <div className="explore-hud__controls font-mono">
            <Compass size={15} className="explore-hud__icon" />
            <span className="explore-hud__desktop-hint">
              FREE EXPLORATION: WASD / Arrows to move · Space / C up &amp; down · Drag to look
            </span>
            <span className="explore-hud__mobile-hint">
              EXPLORE MODE: Drag 3D space to look · Use pads to move
            </span>
          </div>
          <Button variant="secondary" onClick={onExitExplore}>
            <span>Return to Guided Mode</span>
          </Button>
        </GlassCard>
      </div>
    );
  }

  // Destination 01 — Arrival Nexus
  if (activeZone === 0) {
    const { hero } = portfolioData;
    return (
      <div className="world-hud world-hud--arrival">
        <div className="world-hud__arrival-card">
          <span className="hero__eyebrow font-mono">{hero.eyebrow}</span>
          <h1 className="world-hud__headline font-display">
            <span className="text-gradient">{hero.name}</span>
          </h1>
          <div className="world-hud__role-pill font-mono">{hero.roleBadge}</div>
          <p className="world-hud__tagline">{hero.tagline}</p>
          <p className="world-hud__subheadline">{hero.intro}</p>

          <div className="world-hud__actions">
            <Button variant="primary" onClick={() => onSelectZone(1)}>
              <span>{hero.primaryCta}</span>
              <ArrowRight size={16} />
            </Button>
            <Button variant="secondary" onClick={() => onSelectZone(3)}>
              <span>{hero.secondaryCta}</span>
            </Button>
            <Button variant="secondary" onClick={() => onSelectZone(4)}>
              <span>{hero.contactCta}</span>
            </Button>
          </div>
        </div>

        <button
          type="button"
          className="world-hud__scroll-indicator font-mono"
          onClick={() => onSelectZone(1)}
        >
          <span>SCROLL OR PRESS ↓ TO EXPLORE</span>
          <ChevronDown size={15} className="bounce-subtle" />
        </button>
      </div>
    );
  }

  // Destination 02 — Identity Archive
  if (activeZone === 1) {
    const { about } = portfolioData;
    const activeNode =
      about.timeline.find((t) => t.id === selectedTimelineId) ?? about.timeline[0];

    return (
      <div className="world-hud world-hud--split">
        <GlassCard className="world-hud__panel">
          <span className="world-hud__waypoint-index font-mono">
            {about.index} // {about.title.toUpperCase()}
          </span>
          <h2 className="world-hud__waypoint-title font-display">About Me</h2>
          <p className="world-hud__panel-text">{about.intro}</p>

          <div className="identity-highlights">
            {about.highlights.map((item) => (
              <div key={item.label} className="identity-highlight-item">
                <span className="identity-highlight-label font-mono">{item.label}</span>
                <span className="identity-highlight-value">{item.value}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="world-hud__panel">
          <span className="world-hud__waypoint-index font-mono">
            CHRONICLE TIMELINE // CLICK 3D NODES OR SELECT
          </span>
          <div className="timeline-tabs">
            {about.timeline.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`timeline-tab font-mono ${
                  activeNode.id === item.id ? 'timeline-tab--active' : ''
                }`}
                onClick={() => onSelectTimeline(item.id)}
              >
                {item.tag}
              </button>
            ))}
          </div>
          <h3 className="timeline-detail__title font-display">{activeNode.title}</h3>
          <p className="timeline-detail__org font-mono">{activeNode.organization}</p>
          <p className="world-hud__panel-text">{activeNode.summary}</p>
          <p className="timeline-detail__extra">{activeNode.details}</p>
        </GlassCard>
      </div>
    );
  }

  // Destination 03 — Tech Matrix
  if (activeZone === 2) {
    const { skills } = portfolioData;
    const activeCat =
      skills.categories.find((c) => c.id === selectedCategoryId) ?? skills.categories[0];
    const Icon = SKILL_ICONS[activeCat.id] ?? Code2;

    return (
      <div className="world-hud world-hud--compact">
        <GlassCard className="world-hud__panel world-hud__panel--wide">
          <span className="world-hud__waypoint-index font-mono">
            {skills.index} // {skills.title.toUpperCase()}
          </span>
          <h2 className="world-hud__waypoint-title font-display">
            Select a 3D Crystal Pedestal or Category
          </h2>

          <div className="timeline-tabs">
            {skills.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`timeline-tab font-mono ${
                  activeCat.id === cat.id ? 'timeline-tab--active' : ''
                }`}
                onClick={() => onSelectCategory(cat.id)}
              >
                {cat.label}: {cat.title}
              </button>
            ))}
          </div>

          <div className="skill-panel__header">
            <Icon size={18} style={{ color: activeCat.accent }} />
            <h3 className="skill-panel__title font-display">{activeCat.title}</h3>
          </div>
          <p className="world-hud__panel-text">{activeCat.description}</p>

          <ul className="skills__pill-list" style={{ marginTop: '0.85rem' }}>
            {activeCat.items.map((skill) => (
              <li key={skill} className="skills__pill font-mono">
                {skill}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    );
  }

  // Destination 04 — Project Dimension
  if (activeZone === 3) {
    if (selectedProjectId) return null;
    const { projects } = portfolioData;

    return (
      <div className="world-hud world-hud--compact">
        <GlassCard className="world-hud__panel world-hud__panel--wide">
          <span className="world-hud__waypoint-index font-mono">
            {projects.index} // {projects.title.toUpperCase()}
          </span>
          <h2 className="world-hud__waypoint-title font-display">
            Click a 3D Portal to Inspect
          </h2>
          <p className="world-hud__panel-text">{projects.subtitle}</p>

          <div className="project-quick-list">
            {projects.items.map((proj) => (
              <button
                key={proj.id}
                type="button"
                className="project-quick-btn"
                onClick={() => onSelectProject(proj.id)}
              >
                <span className="font-mono" style={{ color: proj.accent, fontSize: '0.72rem' }}>
                  {proj.portalLabel}
                </span>
                <span className="font-display project-quick-btn__title">{proj.title}</span>
                <span className="project-quick-btn__hint font-mono">
                  <Sparkles size={12} /> Inspect Portal
                </span>
              </button>
            ))}
          </div>
        </GlassCard>
      </div>
    );
  }

  // Destination 05 — Signal Beacon
  return (
    <div className="world-hud world-hud--contact">
      <ContactPanel />
    </div>
  );
}
