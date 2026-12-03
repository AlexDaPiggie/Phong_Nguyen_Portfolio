import { projectsData } from '../data/projects';
import { ProjectDetails } from './ProjectDetails';
import { ProjectLinks } from './ProjectLinks';

const featured = projectsData
  .filter((p) => p.featured)
  .sort((a, b) => a.featured! - b.featured!);

export const SelectedWork = () => (
  <section className="band" id="work">
    <div className="w">
      <h2>Selected work</h2>
      {featured.map((p) => {
        const url = p.liveUrl ?? p.githubUrl;
        // The drone's live link is a video, so its picture opens the code.
        const picUrl = p.image?.contain ? p.githubUrl : url;
        return (
          <article className="feature" key={p.id}>
            {p.image && (
              <a
                className={p.image.contain ? 'pic contain' : 'pic'}
                href={picUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={p.image.src} alt={p.image.alt} loading="lazy" />
              </a>
            )}
            <div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <p className="num">
                <b>{p.metric.value}</b>
                <span>{p.metric.caption}</span>
              </p>
              <p className="tech">{p.techStack.join(', ')}</p>
              <ProjectLinks project={p} />
              <ProjectDetails project={p} />
            </div>
          </article>
        );
      })}
    </div>
  </section>
);
