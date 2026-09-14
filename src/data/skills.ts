import type { SkillCategory } from '../types';

export const skillsData: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: 'code',
    skills: ['Python', 'C++', 'SQL', 'JavaScript', 'HTML / CSS'],
  },
  {
    title: 'AI & Machine Learning',
    icon: 'cpu',
    skills: [
      'Retrieval-Augmented Generation (RAG)',
      'Benchmark LLMs Performance',
      'Embeddings & Vector Databases',
      'Prompt Engineering',
      'PyTorch',
      'Scikit-learn',
      'OpenCV',
      'ChromaDB',
      'BM25 Search',
      'Reciprocal Rank Fusion',
      'Optuna',
      'Hugging Face',
      'Feature Engineering & Selection',
      'EDA',
    ],
  },
  {
    title: 'Backend & Cloud Tools',
    icon: 'server',
    skills: [
      'FastAPI',
      'Supabase (PostgreSQL)',
      'OpenRouter API',
      'Modal (GPU Serverless)',
      'Stripe API',
      'Pydantic',
      'Git',
      'Google Cloud',
      'Basic Docker',
      'Linux',
    ],
  },
];
