import React, { useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { WORLD_ZONES } from '../../data/worldZones';

export function Navbar({
  activeZone = 0,
  exploreMode = false,
  onToggleExplore,
  onSelectZone,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (index) => {
    if (onSelectZone) {
      onSelectZone(index);
    }
    setMobileOpen(false);
  };

  const handleExplore = () => {
    if (onToggleExplore) {
      onToggleExplore();
    }
    setMobileOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar glass-surface" aria-label="Primary 3D World Navigation">
        <button
          type="button"
          className="navbar__brand font-display navbar__brand-btn"
          onClick={() => handleSelect(0)}
        >
          <span className="navbar__brand-mark font-mono">{portfolioData.brand.initials}</span>
          <span className="navbar__brand-name">{portfolioData.brand.name}</span>
        </button>

        <ul className="navbar__links">
          {WORLD_ZONES.map((zone, idx) => {
            const isActive = !exploreMode && idx === activeZone;
            return (
              <li key={zone.id}>
                <button
                  type="button"
                  className={`navbar__link navbar__link-btn ${isActive ? 'navbar__link--active' : ''}`}
                  onClick={() => handleSelect(idx)}
                  aria-current={isActive ? 'step' : undefined}
                >
                  {zone.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="navbar__actions">
          <button
            type="button"
            className={`navbar__explore-btn font-mono ${exploreMode ? 'navbar__explore-btn--active' : ''}`}
            onClick={handleExplore}
          >
            <Compass size={14} />
            <span>{exploreMode ? 'Exit Explore' : 'Explore Mode'}</span>
          </button>

          <button
            type="button"
            className="navbar__cta"
            onClick={() => handleSelect(WORLD_ZONES.length - 1)}
          >
            Signal Beacon
          </button>
        </div>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="navbar__mobile-menu glass-surface">
          <ul className="navbar__mobile-links">
            {WORLD_ZONES.map((zone, idx) => {
              const isActive = !exploreMode && idx === activeZone;
              return (
                <li key={zone.id}>
                  <button
                    type="button"
                    className={`navbar__mobile-link navbar__link-btn ${isActive ? 'navbar__link--active' : ''}`}
                    onClick={() => handleSelect(idx)}
                  >
                    <span className="font-mono" style={{ marginRight: '0.6rem', opacity: 0.7 }}>
                      {zone.index}
                    </span>
                    {zone.label}
                  </button>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                className="navbar__mobile-link navbar__link-btn"
                onClick={handleExplore}
              >
                <Compass size={14} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                {exploreMode ? 'Return to Guided Mode' : 'Enter Explore Mode'}
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
