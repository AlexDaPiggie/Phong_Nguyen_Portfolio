import React, { useState } from 'react';
import { DownloadIcon } from './Icons';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar" id="navbar">
      <div className="container nav-container">
        <a href="#hero" className="nav-logo" onClick={closeMenu}>
          Phong Nguyen
        </a>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <a href="#about" onClick={closeMenu}>
              About
            </a>
          </li>
          <li>
            <a href="#skills" onClick={closeMenu}>
              Skills
            </a>
          </li>
          <li>
            <a href="#education" onClick={closeMenu}>
              Education
            </a>
          </li>
          <li>
            <a href="#projects" onClick={closeMenu}>
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <a
            href="/CV_PhongNguyen.pdf"
            download="CV_PhongNguyen.pdf"
            className="btn btn-sm btn-primary"
          >
            <DownloadIcon size={14} />
            Resume
          </a>
          <button
            className="mobile-toggle"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </nav>
  );
};
