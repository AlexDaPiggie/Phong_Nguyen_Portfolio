import React from 'react';
import { skillsData } from '../data/skills';
import { CodeIcon, CpuIcon, ServerIcon } from './Icons';

export const Skills: React.FC = () => {
  const renderCategoryIcon = (type: string) => {
    switch (type) {
      case 'code':
        return <CodeIcon size={18} className="icon-dark" />;
      case 'cpu':
        return <CpuIcon size={18} className="icon-dark" />;
      case 'server':
        return <ServerIcon size={18} className="icon-dark" />;
      default:
        return <CodeIcon size={18} className="icon-dark" />;
    }
  };

  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Capabilities</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-desc">
            Technologies, frameworks, and tools used across production applications and research.
          </p>
        </div>

        <div className="skills-grid">
          {skillsData.map((cat, idx) => (
            <div className="skill-category-card" key={idx}>
              <div className="skill-category-header">
                <span className="category-icon-wrapper">
                  {renderCategoryIcon(cat.icon)}
                </span>
                <h3 className="category-title">{cat.title}</h3>
              </div>
              <div className="skill-chips">
                {cat.skills.map((skill, sIdx) => (
                  <span className="skill-chip" key={sIdx}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
