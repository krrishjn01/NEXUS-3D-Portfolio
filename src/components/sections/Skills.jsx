import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';

export function Skills() {
  const { skills } = portfolioData;

  return (
    <Section id="skills">
      <SectionHeading index={skills.index} title={skills.title} subtitle={skills.subtitle} />

      <div className="skills__grid">
        {skills.categories.map((category) => (
          <GlassCard key={category.title} className="skills__card">
            <h3 className="skills__category-title font-display">{category.title}</h3>
            <ul className="skills__pill-list">
              {category.items.map((skill) => (
                <li key={skill} className="skills__pill font-mono">
                  {skill}
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}
