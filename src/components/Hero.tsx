import React from 'react';
import { profileData } from '../data/profile';
import {
  LocationIcon,
  EmailIcon,
  PhoneIcon,
  GitHubIcon,
  LinkedInIcon,
} from './Icons';

export const Hero: React.FC = () => {
  return (
    <header className="hero" id="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="target-role-badge">{profileData.targetRole}</div>

          <h1 className="hero-title">
            Hi, I'm <span className="highlight-text">{profileData.name}</span>
          </h1>

          <p className="hero-subtitle">
            Computer Science student at <strong>De Anza College (4.0 GPA)</strong> building
            production <strong>RAG pipelines, Computer Vision systems, and Machine Learning models</strong>.
          </p>

          <div className="hero-meta">
            <span className="meta-item">
              <LocationIcon className="icon-muted" size={15} /> {profileData.location}
            </span>
            <span className="meta-item">
              <EmailIcon className="icon-muted" size={15} />{' '}
              <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
            </span>
            <span className="meta-item">
              <PhoneIcon className="icon-muted" size={15} />{' '}
              <a href={`tel:${profileData.phone}`}>{profileData.phone}</a>
            </span>
          </div>

          <div className="hero-stats-row">
            {profileData.stats.map((stat, idx) => (
              <div className="stat-pill-card" key={idx}>
                <span className="stat-number">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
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
              <GitHubIcon size={15} />
              GitHub
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <LinkedInIcon size={15} />
              LinkedIn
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
