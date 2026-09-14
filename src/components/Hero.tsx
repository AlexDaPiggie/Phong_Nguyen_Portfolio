import React from 'react';
import { profileData } from '../data/profile';

export const Hero: React.FC = () => {
  return (
    <header className="hero" id="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="status-dot"></span>
            Open to Software & AI/ML Internships
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="highlight-text">{profileData.name}</span>
          </h1>

          <p className="hero-subtitle">
            Computer Science student at <strong>De Anza College (4.0 GPA)</strong> building
            production <strong>RAG pipelines, Computer Vision systems, and Machine Learning models</strong>.
          </p>

          <div className="hero-meta">
            <span className="meta-item">
              <span className="meta-icon">📍</span> {profileData.location}
            </span>
            <span className="meta-item">
              <span className="meta-icon">✉️</span>{' '}
              <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
            </span>
            <span className="meta-item">
              <span className="meta-icon">📞</span>{' '}
              <a href={`tel:${profileData.phone}`}>{profileData.phone}</a>
            </span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              GitHub ↗
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-avatar-wrapper">
          <div className="avatar-frame">
            <img
              src="/phong.jpg"
              alt={profileData.name}
              className="hero-avatar"
            />
          </div>
          <div className="avatar-caption">
            <strong>Hoai Phong Nguyen</strong>
            <span>De Anza CS • 4.0 GPA</span>
          </div>
        </div>
      </div>
    </header>
  );
};
