import type { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: 'deanza-chatbot',
    title: 'De Anza College AI Assistant Chatbot',
    category: 'rag',
    categoryLabel: 'RAG & GenAI',
    keyMetric: '12 Models Benchmarked • Sub-second Latency',
    displayUrl: 'dachatbot.com',
    description:
      'Full-stack RAG assistant answering student queries on course registration, financial aid, and transfer agreements with sub-second response times.',
    techStack: [
      'FastAPI',
      'Python',
      'RAG',
      'ChromaDB',
      'BM25',
      'OpenRouter',
      'PostgreSQL',
      'SSE',
    ],
    liveUrl: 'https://dachatbot.com',
    guideUrl: 'https://deanzaguide.vercel.app',
    githubUrl: 'https://github.com/AlexDaPiggie/DeAnza_Chatbot_Documentation',
    bullets: [
      'Built hybrid RAG pipeline combining ChromaDB vector search and BM25 keywords via Reciprocal Rank Fusion.',
      'Automated quarterly data scraping pipeline with BeautifulSoup to ingest catalog and website updates.',
      'Benchmarked 12 LLMs on latency, cost, and response quality across 150 student questions using LLM-as-a-judge.',
      'Designed automatic model fallback chains to ensure uninterrupted 24/7 assistant availability.',
    ],
  },
  {
    id: 'linkedin-genai',
    title: 'LinkedIn Job Description Generative AI',
    category: 'rag',
    categoryLabel: 'RAG & GenAI',
    keyMetric: '22 Models Benchmarked • Pydantic Zero-Hallucination',
    displayUrl: 'linkedingenai.com',
    description:
      'Production GenAI web app converting brief prompts and uploaded files into structured, LinkedIn-ready job descriptions.',
    techStack: [
      'Python',
      'FastAPI',
      'Supabase',
      'Stripe API',
      'OpenRouter',
      'Pydantic',
      'Render',
    ],
    liveUrl: 'https://www.linkedingenai.com',
    githubUrl:
      'https://github.com/AlexDaPiggie/LinkedIn_Job_Description_Generator_Documentation',
    bullets: [
      'Enforced strict Pydantic output schemas to eliminate structural formatting errors and hallucinations.',
      'Implemented iterative refine system allowing users to continuously polish generated drafts without data conflicts.',
      'Benchmarked 22 AI models on latency, JSON pass rate, and generation quality using LLM-as-a-judge.',
      'Integrated Supabase authentication, credit quotas tracking, and Stripe payments.',
    ],
  },
  {
    id: 'rolex-finder',
    title: 'Rolex Finder Computer Vision Pipeline',
    category: 'cv',
    categoryLabel: 'Computer Vision',
    keyMetric: '100k+ Images Scraped • Modal L4 GPU',
    displayUrl: 'rolexfinder.onrender.com',
    description:
      'End-to-end computer vision pipeline identifying Rolex models and reference IDs from user photos using deep learning and zero-shot matching.',
    techStack: [
      'Python',
      'PyTorch',
      'OpenCV',
      'FastAPI',
      'CLIP (ViT-B/16)',
      'Grounding DINO',
      'Modal (Serverless GPU)',
      'Basic Docker',
    ],
    liveUrl: 'https://rolexfinder.onrender.com',
    githubUrl:
      'https://github.com/AlexDaPiggie/Rolex_Finder_ComputerVision_Pipeline',
    bullets: [
      'Scraped 100k+ watch images across 15 models; filtered near-duplicates with Perceptual Hashing.',
      'Isolated watches using Grounding DINO zero-shot detection and corrected dial tilt via Canny Edge Detection and PCA.',
      'Fine-tuned EfficientNet-B0 with AdamW and glare-handling augmentations to handle real-world lighting.',
      'Combined EfficientNet with OpenAI CLIP (ViT-B/16) to match cropped dials against a curated design catalog.',
      'Deployed production FastAPI backend serverless on Modal L4 GPU.',
    ],
  },
  {
    id: 'watch-price-prediction',
    title: 'Swiss Watch Price Prediction Pipeline',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    keyMetric: 'Feature Engineering • Optuna Tuned',
    description:
      'End-to-end regression machine learning pipeline to evaluate secondary-market prices of luxury Swiss watches using Extra Trees and Optuna.',
    techStack: [
      'Python',
      'Scikit-learn',
      'Optuna',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
    ],
    githubUrl:
      'https://github.com/AlexDaPiggie/Watch_Price_Prediction_Pipeline',
    bullets: [
      'Extracted price signals from specifications using Regex, TF-IDF keywords, and Ordinal rarity encoding.',
      'Handled price distribution skew between entry and luxury models using log-scale transformations.',
      'Benchmarked Random Forest, XGBoost, and Gradient Boosting; fine-tuned Extra Trees with Optuna.',
    ],
  },
  {
    id: 'logistic-regression-cpp',
    title: 'Logistic Regression ML Library From Scratch in C++',
    category: 'systems',
    categoryLabel: 'C++ & Systems',
    keyMetric: '~98% Accuracy • Zero External ML Deps',
    description:
      'Handcrafted ML library in C++ using only standard math libraries, achieving ~98% accuracy and bridged to Python via pybind11.',
    techStack: [
      'C++',
      'Python',
      'pybind11',
      'Linear Algebra',
      'Gradient Descent',
    ],
    githubUrl:
      'https://github.com/AlexDaPiggie/Logistic_Regression_From_Scratch',
    bullets: [
      'Implemented matrix operations, sigmoid activation, binary cross-entropy, and gradient descent in pure C++.',
      'Achieved ~98% test accuracy on the breast cancer benchmark dataset.',
      'Bridged C++ engine to Python with pybind11 for hyperparameter tuning and evaluation in Python.',
    ],
  },
  {
    id: 'titanic-kaggle',
    title: 'Kaggle’s Titanic Competition: Predict Survival Rate',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    keyMetric: '82.57% Accuracy • 30+ Upvotes on Kaggle',
    description:
      'Competitive ML classification pipeline predicting passenger survival with 82.57% test accuracy and custom Optuna tuning.',
    techStack: [
      'Python',
      'Scikit-learn',
      'Optuna',
      'SciPy',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
    ],
    githubUrl:
      'https://github.com/AlexDaPiggie/Titanic_Survival_Prediction',
    notebookUrl:
      'https://www.kaggle.com',
    bullets: [
      'Engineered passenger titles and socio-economic features with Target Encoding without data leakage.',
      'Benchmarked KNN, Random Forest, XGBoost, and LightGBM; fine-tuned models using custom Optuna objectives.',
      'Published comprehensive Kaggle walkthrough notebook earning 30+ upvotes and 600+ views.',
    ],
  },
  {
    id: 'fashion-mnist',
    title: 'Fashion MNIST - Clothes Classification Model',
    category: 'cv',
    categoryLabel: 'Computer Vision',
    keyMetric: '91% Accuracy • HOG Feature Extraction',
    description:
      'Computer vision classification pipeline on 70,000 fashion articles, achieving 91% test accuracy using classical ML and HOG features.',
    techStack: [
      'Python',
      'Scikit-learn',
      'Optuna',
      'SciPy',
      'NumPy',
      'Pandas',
      'Matplotlib',
    ],
    githubUrl:
      'https://github.com/AlexDaPiggie/Clothes_Classification_Model',
    bullets: [
      'Extracted clothing edge contours and shapes using Histogram of Oriented Gradients (HOG).',
      'Reduced image dimensionality and noise combining PCA with Variance Thresholding.',
      'Benchmarked multiple classifiers and tuned SVM (RBF kernel) with Optuna to achieve 91% accuracy.',
    ],
  },
];
