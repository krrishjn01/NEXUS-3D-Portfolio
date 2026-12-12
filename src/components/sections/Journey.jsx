import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';

export function Journey() {
  const { journey } = portfolioData;

  return (
    <Section id="journey">
      <SectionHeading
        index={journey.index}
        title={journey.title}
        subtitle={journey.subtitle}
      />

      <div className="journey__timeline">
        {journey.items.map((item, idx) => (
          <div key={idx} className="journey__item">
            <div className="journey__marker" aria-hidden="true" />
            <GlassCard className="journey__card">
              <span className="journey__period font-mono">{item.period}</span>
              <h3 className="journey__title font-display">{item.title}</h3>
              <p className="journey__org">{item.organization}</p>
              <p className="journey__desc">{item.description}</p>
            </GlassCard>
          </div>
        ))}
      </div>
    </Section>
  );
}
