import { educationData } from '../data/education';

export const Education = () => (
  <section className="w list">
    <h2>Education</h2>
    {educationData.map((school) => (
      <div className="love" key={school.institution}>
        <h3>{school.institution}</h3>
        <div className="school">
          <p>{school.degree}</p>
          <p className="meta">
            {school.period}, {school.location}. GPA {school.gpa}
          </p>
          <ul>
            {school.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </div>
    ))}
  </section>
);
