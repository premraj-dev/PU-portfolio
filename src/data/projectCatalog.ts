export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  techStack: string[];
  githubUrl?: string;
  additionalGithubLinks?: { label: string; url: string }[];
  demoUrl?: string;
  caseStudyUrl: string;
  caseStudyLabel?: string;
  imageUrl?: string;
  previewLabel?: string;
  layout?: string;
};

export const PROJECT_FILTERS = [
  'All Projects',
  'Artificial Intelligence',
  'Machine Learning',
  'Industrial Automation',
  'Software Engineering',
  'Embedded Systems',
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export const PROJECT_CATALOG: Project[] = [
  {
    id: 'trustshield-ai',
    title: 'TrustShield AI',
    description:
      'An in-development identity verification and fraud-risk platform built around document OCR and risk analysis.',
    category: 'Artificial Intelligence',
    status: 'In development',
    techStack: ['React', 'FastAPI', 'SQLModel', 'Scikit-learn', 'PostgreSQL', 'JWT', 'OCR'],
    githubUrl: 'https://github.com/premraj-dev/trustshield-ai',
    caseStudyUrl: '/projects/trustshield-ai',
    caseStudyLabel: 'Read case study',
    previewLabel: 'No public screenshot supplied.',
    layout: 'xl:col-span-7',
  },
  {
    id: 'nexus-ai',
    title: 'Nexus AI',
    description:
      'A decision-support prototype that routes straightforward questions directly and applies structured debate and retrieval to harder requests.',
    category: 'Artificial Intelligence',
    status: 'Prototype',
    techStack: ['Python', 'LangGraph', 'Groq API', 'Pydantic', 'Streamlit', 'SQLite'],
    githubUrl: 'https://github.com/premraj-dev/Nexus-AI',
    demoUrl: 'https://nexus-pro-ai.streamlit.app/',
    caseStudyUrl: '/projects/nexus-ai',
    caseStudyLabel: 'Read case study',
    previewLabel: 'No public screenshot supplied.',
    layout: 'xl:col-span-5',
  },
  {
    id: 'nutricore-ai',
    title: 'NutriCore AI',
    description:
      'A nutrition recommendation engine that uses gradient-boosted models to estimate personalized daily targets.',
    category: 'Machine Learning',
    status: 'Implemented',
    techStack: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'NumPy', 'Docker'],
    githubUrl: 'https://github.com/premraj-dev/NutriCore_AI',
    demoUrl: 'https://nutricore-iui0.onrender.com',
    caseStudyUrl: '/projects/nutricore-ai',
    caseStudyLabel: 'Read case study',
    previewLabel: 'No public screenshot supplied.',
    layout: 'xl:col-span-5',
  },
  {
    id: 'crypto-price-prediction',
    title: 'Crypto Price Prediction System',
    description:
      'A machine-learning practice project that trains regression models on historical crypto data and plots next-day prediction outputs.',
    category: 'Machine Learning',
    status: 'Implemented',
    techStack: ['Python', 'Pandas', 'NumPy', 'yFinance', 'Scikit-learn', 'Matplotlib', 'Joblib'],
    githubUrl: 'https://github.com/premraj-dev/crypto-price-prediction',
    caseStudyUrl: '/projects/crypto-price-prediction',
    caseStudyLabel: 'Read case study',
    previewLabel: 'The original README image is unavailable; no screenshot is shown.',
    layout: 'xl:col-span-7',
  },
  {
    id: 'vaxicare',
    title: 'VaxiCare',
    description:
      'A vaccination follow-up prototype combining parent and ASHA workflows with an ML-backed risk API.',
    category: 'Machine Learning',
    status: 'Prototype',
    techStack: [
      'React',
      'TypeScript',
      'Express',
      'FastAPI',
      'Scikit-learn',
      'Supabase',
    ],
    githubUrl: 'https://github.com/premraj-dev/vaxicare-frontend',
    additionalGithubLinks: [
      { label: 'ML API', url: 'https://github.com/premraj-dev/vaxicare-ml-api' },
    ],
    demoUrl: 'https://vaxicare-frontend.onrender.com',
    caseStudyUrl: '/projects/vaxicare',
    caseStudyLabel: 'Read case study',
    previewLabel: 'No public screenshot supplied.',
    layout: 'xl:col-span-7',
  },
  {
    id: 'nagrik',
    title: 'Nagrik',
    description:
      'A prototype benefits navigator using synthetic information and deterministic eligibility rules; it is not an official government eligibility service.',
    category: 'Software Engineering',
    status: 'Prototype',
    techStack: ['React', 'TypeScript', 'Vite', 'Wouter', 'Express 5', 'Zod', 'Tailwind CSS'],
    githubUrl: 'https://github.com/premraj-dev/Nagrik',
    demoUrl: 'https://premraj-dev.github.io/Nagrik/',
    caseStudyUrl: '/projects/nagrik',
    caseStudyLabel: 'Read case study',
    previewLabel: 'No public screenshot supplied.',
    layout: 'xl:col-span-5',
  },
  {
    id: 'industrial-work-order-automation',
    title: 'Industrial Work Order Automation',
    description:
      'Internal operational workflow automation using browser automation and REST API integrations. Company and system details are intentionally withheld.',
    category: 'Industrial Automation',
    status: 'Implemented',
    techStack: ['Python', 'Playwright', 'REST APIs'],
    caseStudyUrl: '/projects/industrial-work-order-automation',
    caseStudyLabel: 'Read sanitized case study',
    previewLabel: 'Private work; preview intentionally withheld.',
    layout: 'md:col-span-2 xl:col-span-12',
  },
];
