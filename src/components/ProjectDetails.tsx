import type { Project } from '../types';

export const ProjectDetails = ({ project }: { project: Project }) => (
  <details>
    <summary>
      Details<span className="sr-only"> - {project.title}</span>
    </summary>
    <ul>
      {project.bullets.map((bullet) => (
        <li key={bullet}>{bullet}</li>
      ))}
    </ul>
  </details>
);
