import { useEffect, useState } from 'react';
import { profileData } from '../data/profile';

export const About = () => {
  const [copy, setCopy] = useState<'Copy email' | 'Copied' | 'Copy failed'>('Copy email');

  useEffect(() => {
    if (copy === 'Copy email') return;
    const timer = setTimeout(() => setCopy('Copy email'), 2000);
    return () => clearTimeout(timer);
  }, [copy]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopy('Copied');
    } catch {
      setCopy('Copy failed');
    }
  };

  return (
    <section className="w me" id="contact">
      <img src="/phong.jpg" alt={profileData.name} loading="lazy" />
      <div>
        <h2>Hello, I'm {profileData.preferredName}.</h2>
        <p>{profileData.about}</p>
        <p className="mail">
          <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
          <button type="button" onClick={copyEmail} aria-live="polite">
            {copy}
          </button>
        </p>
        <p className="plinks">
          <a href={profileData.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="/CV_PhongNguyen.pdf" download>Resume</a>
        </p>
      </div>
    </section>
  );
};
