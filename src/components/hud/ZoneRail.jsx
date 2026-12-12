import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { WORLD_ZONES } from '../../data/worldZones';

export function ZoneRail({ activeZone = 0, onSelectZone, onPrev, onNext }) {
  return (
    <aside className="zone-rail" aria-label="3D World Destinations">
      <button
        type="button"
        className="zone-rail__arrow"
        onClick={onPrev}
        disabled={activeZone === 0}
        aria-label="Previous destination"
      >
        <ChevronUp size={16} />
      </button>

      <ol className="zone-rail__list">
        {WORLD_ZONES.map((zone, idx) => {
          const isActive = idx === activeZone;
          return (
            <li key={zone.id}>
              <button
                type="button"
                className={`zone-rail__dot ${isActive ? 'zone-rail__dot--active' : ''}`}
                onClick={() => onSelectZone(idx)}
                aria-label={`Go to ${zone.label}: ${zone.subtitle}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="zone-rail__dot-core" />
                <span className="zone-rail__tooltip font-mono">
                  {zone.index} · {zone.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <button
        type="button"
        className="zone-rail__arrow"
        onClick={onNext}
        disabled={activeZone === WORLD_ZONES.length - 1}
        aria-label="Next destination"
      >
        <ChevronDown size={16} />
      </button>
    </aside>
  );
}
