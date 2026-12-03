import { skillsData } from '../data/skills';

export const Skills = () => (
  <section className="w list">
    <h2>Skills</h2>
    {skillsData.map(({ title, skills }) => (
      <div className="love" key={title}>
        <h3>{title}</h3>
        <p>{skills.join(', ')}</p>
      </div>
    ))}
  </section>
);
