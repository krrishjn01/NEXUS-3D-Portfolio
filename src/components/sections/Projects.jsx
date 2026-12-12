import React from 'react';
import { Code2, ExternalLink } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';

export function Projects() {
  const { projects } = portfolioData;

  return (
    <Section id="projects">
      <SectionHeading
        index={projects.index}
        title={projects.title}
        subtitle={projects.subtitle}
      />

      <div className="projects__grid">
        {projects.items.map((project) => (
          <GlassCard
            key={project.id}
            as="article"
            className={`projects__card ${project.featured ? 'projects__card--featured' : ''}`}
          >
            <div className="projects__preview" aria-hidden="true">
              <span className="projects__tag font-mono">{project.tag}</span>
            </div>

            <div className="projects__body">
              <h3 className="projects__title font-display">{project.title}</h3>
              <p className="projects__description">{project.description}</p>

              <ul className="projects__stack">
                {project.stack.map((tech) => (
                  <li key={tech} className="projects__stack-item font-mono">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="projects__links">
                <a href={project.liveUrl} className="projects__link">
                  <ExternalLink size={15} />
                  <span>Live Demo</span>
                </a>
                <a href={project.repoUrl} className="projects__link">
                  <Code2 size={15} />
                  <span>Source</span>
                </a>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}
