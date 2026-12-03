import { profileData } from '../data/profile';

export const Header = () => (
  <header className="bar">
    <nav className="w" aria-label="Main">
      <a className="logo" href="#">Phong Nguyen</a>
      <span className="loc">{profileData.location}</span>
      <span className="links">
        <a href={profileData.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={`mailto:${profileData.email}`}>Email</a>
        <a href="/CV_PhongNguyen.pdf" download>Resume</a>
      </span>
    </nav>
  </header>
);
