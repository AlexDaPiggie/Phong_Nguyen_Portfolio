import React from 'react';
import { profileData } from '../data/profile';
import { CodeIcon, CpuIcon, ServerIcon } from './Icons';

export const About: React.FC = () => {
  return (
    <section className="section" id="about">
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
              Hands-on experience developing full-stack AI web applications, RAG pipelines,
              and low-latency assistants with hybrid search (vector + BM25) and reciprocal rank fusion.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <CpuIcon size={20} className="icon-dark" />
            </div>
            <h3 className="about-card-title">Machine Learning & Vision</h3>
            <p className="about-card-text">
              Proven results in deep learning and classical ML: Top 2% in Kaggle’s Titanic competition,
              fine-tuning EfficientNet & CLIP on Modal GPU serverless, and 0.94 R² price prediction.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <CodeIcon size={20} className="icon-dark" />
            </div>
            <h3 className="about-card-title">Systems & First Principles</h3>
            <p className="about-card-text">
              Built machine learning libraries from scratch in pure C++ using standard math libraries,
              bridged to Python with pybind11 for hyperparameter optimization.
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
