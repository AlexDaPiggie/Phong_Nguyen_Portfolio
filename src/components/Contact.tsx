import React, { useState } from 'react';
import { profileData } from '../data/profile';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email: ', err);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Get In Touch</span>
          <h2 className="section-title">Contact Information</h2>
          <p className="section-desc">
            Available for software engineering, AI/ML engineering, and data science internships.
          </p>
        </div>

        <div className="contact-card">
          <div className="contact-main">
            <h3 className="contact-heading">Let's connect</h3>
            <p className="contact-subtext">
              I am actively seeking software and AI/ML internship opportunities in the San Francisco Bay Area or remote.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="info-icon">✉️</span>
                <div>
                  <div className="info-label">Email</div>
                  <a href={`mailto:${profileData.email}`} className="info-value">
                    {profileData.email}
                  </a>
                </div>
                <button className="copy-btn" onClick={copyEmail}>
                  {copied ? 'Copied! ✓' : 'Copy'}
                </button>
              </div>

              <div className="contact-info-item">
                <span className="info-icon">📞</span>
                <div>
                  <div className="info-label">Phone</div>
                  <a href={`tel:${profileData.phone}`} className="info-value">
                    {profileData.phone}
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="info-icon">📍</span>
                <div>
                  <div className="info-label">Location</div>
                  <span className="info-value">{profileData.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-actions-panel">
            <a
              href="/CV_PhongNguyen.pdf"
              download="CV_PhongNguyen.pdf"
              className="action-card resume-action-card"
            >
              <div className="action-card-icon">📄</div>
              <div className="action-card-text">
                <strong>Download Official Resume</strong>
                <span>PDF format (CV_PhongNguyen.pdf)</span>
              </div>
              <span className="action-arrow">↓</span>
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="action-card"
            >
              <div className="action-card-icon">💼</div>
              <div className="action-card-text">
                <strong>Connect on LinkedIn</strong>
                <span>View professional network</span>
              </div>
              <span className="action-arrow">↗</span>
            </a>

            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="action-card"
            >
              <div className="action-card-icon">💻</div>
              <div className="action-card-text">
                <strong>Explore GitHub Repositories</strong>
                <span>github.com/AlexDaPiggie</span>
              </div>
              <span className="action-arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
