import React, { useState } from 'react';
import { profileData } from '../data/profile';
import {
  EmailIcon,
  PhoneIcon,
  LocationIcon,
  DownloadIcon,
  LinkedInIcon,
  GitHubIcon,
  CopyIcon,
  CheckIcon,
  ExternalLinkIcon,
} from './Icons';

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
    <section className="section section-alt" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Get In Touch</span>
          <h2 className="section-title">Contact Information</h2>
          <p className="section-desc">
            Available for software engineering, AI/ML engineering, and data science internships.
          </p>
        </div>

        <div className="contact-card">
          <div className="contact-header">
            <h3 className="contact-heading">Let's connect</h3>
            <p className="contact-subtext">
              {profileData.availability}
            </p>
          </div>

          <div className="contact-info-grid">
            <div className="contact-info-item">
              <span className="info-icon-wrapper">
                <EmailIcon size={18} className="icon-dark" />
              </span>
              <div className="info-content">
                <div className="info-label">Email</div>
                <a href={`mailto:${profileData.email}`} className="info-value" title={profileData.email}>
                  {profileData.email}
                </a>
              </div>
              <button className="copy-btn" onClick={copyEmail} title="Copy email to clipboard">
                {copied ? (
                  <>
                    <CheckIcon size={13} /> Copied
                  </>
                ) : (
                  <>
                    <CopyIcon size={13} /> Copy
                  </>
                )}
              </button>
            </div>

            <div className="contact-info-item">
              <span className="info-icon-wrapper">
                <PhoneIcon size={18} className="icon-dark" />
              </span>
              <div className="info-content">
                <div className="info-label">Phone</div>
                <a href={`tel:${profileData.phone}`} className="info-value">
                  {profileData.phone}
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <span className="info-icon-wrapper">
                <LocationIcon size={18} className="icon-dark" />
              </span>
              <div className="info-content">
                <div className="info-label">Location</div>
                <span className="info-value">{profileData.location}</span>
              </div>
            </div>
          </div>

          <div className="contact-actions-grid">
            <a
              href="/CV_PhongNguyen.pdf"
              download="CV_PhongNguyen.pdf"
              className="action-card"
            >
              <div className="action-card-icon">
                <DownloadIcon size={20} className="icon-dark" />
              </div>
              <div className="action-card-text">
                <strong>Download Resume</strong>
                <span>CV_PhongNguyen.pdf</span>
              </div>
              <DownloadIcon size={15} className="action-arrow" />
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="action-card"
            >
              <div className="action-card-icon">
                <LinkedInIcon size={20} className="icon-dark" />
              </div>
              <div className="action-card-text">
                <strong>Connect on LinkedIn</strong>
                <span>View Profile</span>
              </div>
              <ExternalLinkIcon size={15} className="action-arrow" />
            </a>

            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="action-card"
            >
              <div className="action-card-icon">
                <GitHubIcon size={20} className="icon-dark" />
              </div>
              <div className="action-card-text">
                <strong>Explore GitHub</strong>
                <span>@AlexDaPiggie</span>
              </div>
              <ExternalLinkIcon size={15} className="action-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
