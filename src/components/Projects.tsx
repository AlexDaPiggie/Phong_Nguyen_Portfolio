import React, { useState } from 'react';
import { projectsData } from '../data/projects';
import { ProjectCard } from './ProjectCard';

type FilterType = 'all' | 'rag' | 'cv' | 'ml' | 'systems' | 'robotics';

interface FilterOption {
  id: FilterType;
  label: string;
}

const filterOptions: FilterOption[] = [
  { id: 'all', label: 'All Projects (8)' },
  { id: 'rag', label: 'RAG & GenAI (2)' },
  { id: 'cv', label: 'Computer Vision (2)' },
  { id: 'ml', label: 'Machine Learning (2)' },
  { id: 'systems', label: 'C++ & Systems (1)' },
  { id: 'robotics', label: 'Robotics & Control (1)' },
];

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-desc">
            Production full-stack AI web applications, deep learning vision pipelines, and custom ML engines.
          </p>
        </div>

        <div className="filter-button-group">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              className={`filter-btn ${activeFilter === opt.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="projects-list">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
