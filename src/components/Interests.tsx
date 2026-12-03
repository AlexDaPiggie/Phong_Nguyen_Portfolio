import { interestsData } from '../data/interests';

export const Interests = () => (
  <section className="w loves" aria-label="Interests">
    {interestsData.map(({ title, text }) => (
      <div className="love" key={title}>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    ))}
  </section>
);
