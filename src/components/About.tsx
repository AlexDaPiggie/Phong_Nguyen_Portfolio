import React from 'react';
import { profileData } from '../data/profile';
import { CodeIcon, CpuIcon, ServerIcon } from './Icons';

export const About: React.FC = () => {
  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Background</span>
          <h2 className="section-title">Summary & Philosophy</h2>
          <p className="section-desc">
            Focused on building clean, practical engineering solutions with verified benchmarks.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-card-icon">
              <ServerIcon size={20} className="icon-dark" />
            </div>
            <h3 className="about-card-title">Production AI & RAG</h3>
            <p className="about-card-text">
              Building full-stack AI apps and fast RAG pipelines with hybrid search.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <CpuIcon size={20} className="icon-dark" />
            </div>
            <h3 className="about-card-title">Machine Learning & Vision</h3>
            <p className="about-card-text">
              Training and fine-tuning computer vision and deep learning models on cloud GPUs.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <CodeIcon size={20} className="icon-dark" />
            </div>
            <h3 className="about-card-title">Systems & First Principles</h3>
            <p className="about-card-text">
              Implementing ML algorithms from scratch in C++ with pybind11 Python bindings.
            </p>
          </div>
        </div>

        <div className="summary-list-card">
          <h4 className="summary-list-title">Core Highlights</h4>
          <ul className="summary-bullets">
            {profileData.summaryBullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
