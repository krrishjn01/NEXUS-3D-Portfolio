import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';

export function About() {
  const { about } = portfolioData;

  return (
    <Section id="about">
      <SectionHeading index={about.index} title={about.title} subtitle={about.subtitle} />

      <div className="about__grid">
        <div className="about__narrative">
          {about.paragraphs.map((paragraph, idx) => (
            <p key={idx} className="about__paragraph">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="about__highlights">
          {about.highlights.map((item) => (
            <GlassCard key={item.label} className="about__highlight-card">
              <span className="about__highlight-label font-mono">{item.label}</span>
              <span className="about__highlight-value font-display">{item.value}</span>
            </GlassCard>
          ))}
        </div>
      </div>
    </Section>
  );
}
