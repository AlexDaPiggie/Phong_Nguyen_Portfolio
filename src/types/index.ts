export interface Project {
  id: string;
  title: string;
  category: 'all' | 'rag' | 'cv' | 'ml' | 'systems';
  categoryLabel: string;
  keyMetric?: string;
  displayUrl?: string;
  description: string;
  bullets: string[];
  techStack: string[];
  liveUrl?: string;
  guideUrl?: string;
  githubUrl: string;
  notebookUrl?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  gpa: string;
  highlights: string[];
}

export interface ProfileInfo {
  name: string;
  preferredName?: string;
  title: string;
  targetRole?: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  summaryBullets: string[];
  stats?: {
    label: string;
    value: string;
  }[];
}
