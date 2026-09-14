import React from 'react';
import { profileData } from '../data/profile';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-left">
          <strong>{profileData.name}</strong> • Computer Science Undergrad @ De Anza College
        </div>

        <div className="footer-right">
          <span>© {currentYear} • Built with Vite, React & TypeScript</span>
          <a href="#hero" className="back-to-top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};
