import React from 'react';
import type { Project } from '../types';
import { ExternalLinkIcon, GitHubIcon } from './Icons';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="project-card">
      <div className="project-card-header">
        <div className="project-tag-row">
          <span className="project-badge">{project.categoryLabel}</span>
          <div className="project-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
                title="Live Website"
              >
                <span>Live Demo</span>
                <ExternalLinkIcon size={12} />
              </a>
            )}
            {project.guideUrl && (
              <a
                href={project.guideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
                title="Integration Guide"
              >
                <span>Guide</span>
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
