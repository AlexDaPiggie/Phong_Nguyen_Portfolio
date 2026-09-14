import React from 'react';
import { educationData } from '../data/education';

export const Education: React.FC = () => {
  return (
    <section className="section section-alt" id="education">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Academics</span>
          <h2 className="section-title">Education & Leadership</h2>
          <p className="section-desc">
            Academic achievements, rigorous coursework, and student leadership roles.
          </p>
        </div>

        <div className="education-timeline">
          {educationData.map((item, idx) => (
            <div className="timeline-card" key={idx}>
              <div className="timeline-card-header">
                <div>
                  <h3 className="institution-name">{item.institution}</h3>
                  <div className="degree-title">{item.degree}</div>
                </div>
                <div className="timeline-meta">
                  <span className="gpa-badge">GPA: {item.gpa}</span>
                  <span className="timeline-period">
                    {item.period} • {item.location}
                  </span>
                </div>
              </div>

              <ul className="timeline-highlights">
                {item.highlights.map((h, hIdx) => (
                  <li key={hIdx}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
