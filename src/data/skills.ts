export type SkillGroup = {
  title: string;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Artificial Intelligence',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'Generative AI',
      'RAG',
      'Multi-Agent Systems',
      'OpenCV',
      'Scikit-learn',
      'LangGraph',
    ],
  },
  {
    title: 'Programming',
    skills: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Software Engineering',
    skills: [
      'Frontend Development',
      'Backend Development',
      'REST APIs',
      'Database Management',
      'Git',
      'React',
      'FastAPI',
      'Flask',
      'SQLite',
    ],
  },
  {
    title: 'Industrial Automation',
    skills: [
      'ERP Integration',
      'Workflow Automation',
      'Browser Automation',
      'Playwright',
    ],
  },
  {
    title: 'Embedded Systems',
    skills: [
      'Arduino',
      'IoT',
      'Embedded Systems',
      'Sensor Integration',
      'Circuit Interfacing',
    ],
  },
  {
    title: 'Development and Deployment',
    skills: ['GitHub', 'Testing', 'Debugging', 'Deployment', 'Docker', 'AWS', 'Render'],
  },
];
