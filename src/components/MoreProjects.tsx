import { projectsData } from '../data/projects';
import { ProjectDetails } from './ProjectDetails';
import { ProjectLinks } from './ProjectLinks';

const rest = ['logistic-regression-cpp', 'watch-price-prediction', 'titanic-kaggle', 'fashion-mnist'].map(
  (id) => projectsData.find((p) => p.id === id)!,
);

export const MoreProjects = () => (
  <section className="w more">
    <h2>More projects</h2>
    {rest.map((p) => (
      <article className="row" key={p.id}>
        <p className="metric">
          <b>{p.metric.value}</b>
          <span>{p.metric.caption}</span>
        </p>
        <div>
          <h3>{p.title}</h3>
          <ProjectLinks project={p} />
        </div>
        <div>
          <p>{p.summary}</p>
          <p className="tech">{p.techStack.join(', ')}</p>
          <ProjectDetails project={p} />
        </div>
      </article>
    ))}
  </section>
);
