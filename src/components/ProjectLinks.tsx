import type { Project } from '../types';

export const ProjectLinks = ({ project }: { project: Project }) => {
  const links = [
    [project.liveUrl, project.liveLabel ?? 'Live demo'],
    [project.guideUrl, project.guideLabel ?? 'Guide'],
    [project.githubUrl, 'Code'],
    [project.notebookUrl, 'Kaggle'],
  ].filter((link): link is [string, string] => Boolean(link[0]));

  return (
    <p className="plinks">
      {links.map(([url, label]) => (
        <a key={label} href={url} target="_blank" rel="noopener noreferrer">
          {label}
          <span className="sr-only"> - {project.title}</span>
        </a>
      ))}
    </p>
  );
};
