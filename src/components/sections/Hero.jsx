import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { Button } from '../ui/Button';
import { HeroCanvas } from '../canvas/HeroCanvas';

export function Hero() {
  const { hero } = portfolioData;

  return (
    <section id="hero" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__eyebrow font-mono">{hero.eyebrow}</span>
          <h1 className="hero__headline font-display">
            <span className="text-gradient">{hero.headline}</span>
          </h1>
          <p className="hero__subheadline">{hero.subheadline}</p>

          <div className="hero__actions">
            <Button href={hero.primaryCta.href} variant="primary">
              <span>{hero.primaryCta.label}</span>
              <ArrowRight size={16} />
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary">
              <span>{hero.secondaryCta.label}</span>
            </Button>
          </div>
        </div>

        <div className="hero__visual">
          <HeroCanvas />
        </div>
      </div>

      <a href="#about" className="hero__scroll-cue font-mono" aria-label="Scroll to About section">
        <span>SCROLL</span>
        <ChevronDown size={16} />
      </a>
    </section>
  );
}
