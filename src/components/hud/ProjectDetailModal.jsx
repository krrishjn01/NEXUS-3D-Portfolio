import React from 'react';
import { ArrowLeft, Code2, ExternalLink } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { Button } from '../ui/Button';

export function ProjectDetailModal({ projectId, onClose }) {
  if (!projectId) return null;

  const project = portfolioData.projects.items.find((p) => p.id === projectId);
  if (!project) return null;

  return (
    <div className="project-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <GlassCard className="project-modal">
        <div className="project-modal__header">
          <span className="project-modal__tag font-mono" style={{ color: project.accent }}>
            {project.portalLabel} // PROJECT BRIEF
          </span>
          <button
            type="button"
            className="project-modal__back font-mono"
            onClick={onClose}
          >
            <ArrowLeft size={14} />
            <span>Back to Gallery (ESC)</span>
          </button>
        </div>

        <h2 id="project-modal-title" className="project-modal__title font-display">
          {project.title}
        </h2>

        <p className="project-modal__desc">{project.description}</p>

        <div className="project-modal__section">
          <span className="project-modal__label font-mono">TECHNOLOGIES</span>
          <ul className="project-modal__stack">
            {project.stack.map((tech) => (
              <li key={tech} className="skills__pill font-mono">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="project-modal__actions">
          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <span>Live Demo</span>
              <ExternalLink size={15} />
            </Button>
          )}

          {project.repoUrl && (
            <Button
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <Code2 size={15} />
              <span>GitHub Repository</span>
            </Button>
          )}

          <Button variant="secondary" onClick={onClose}>
            <ArrowLeft size={15} />
            <span>Back to Gallery</span>
          </Button>
        </div>
      </GlassCard>
    </div>
  );
}
