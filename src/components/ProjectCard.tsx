import React from 'react';
import type { Project } from '../types';
import { ExternalLinkIcon, GitHubIcon } from './Icons';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="project-card">
      {project.displayUrl && (
        <div className="project-preview-bar">
          <div className="preview-window-dots">
            <span className="window-dot"></span>
            <span className="window-dot"></span>
            <span className="window-dot"></span>
          </div>
          <div className="preview-url-box">
            https://{project.displayUrl}
          </div>
          <span className="preview-live-badge">Live System</span>
        </div>
      )}

      <div className="project-card-header">
        <div className="project-tag-row">
          <div className="badge-group">
            <span className="project-badge">{project.categoryLabel}</span>
            {project.keyMetric && (
              <span className="metric-badge">{project.keyMetric}</span>
            )}
          </div>

          <div className="project-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn primary-live-btn"
                title={project.liveLabel ?? 'Open Live Website'}
              >
                <span>{project.liveLabel ?? 'Live Demo'}</span>
                <ExternalLinkIcon size={12} />
              </a>
            )}
            {project.guideUrl && (
              <a
                href={project.guideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
                title={project.guideLabel ?? 'Club Guide'}
              >
                <span>{project.guideLabel ?? 'Guide'}</span>
                <ExternalLinkIcon size={12} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
                title="Source Code on GitHub"
              >
                <GitHubIcon size={13} />
                <span>GitHub</span>
              </a>
            )}
            {project.notebookUrl && (
              <a
                href={project.notebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
                title="Kaggle Notebook"
              >
                <span>Kaggle</span>
                <ExternalLinkIcon size={12} />
              </a>
            )}
          </div>
        </div>

        <h3 className="project-card-title">{project.title}</h3>
      </div>

      <p className="project-card-desc">{project.description}</p>

      <ul className="project-bullets">
        {project.bullets.map((bullet, idx) => (
          <li key={idx} className="project-bullet-item">
            {bullet}
          </li>
        ))}
      </ul>

      <div className="project-tech-stack">
        {project.techStack.map((tech, idx) => (
          <span className="tech-chip" key={idx}>
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
};
