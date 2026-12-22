export type Experience = {
  role: string;
  company: string;
  startDate: string;
  startLabel: string;
  endDate?: string;
  endLabel: string;
  description: string;
  responsibilities: string[];
  contributions: string[];
  technologies: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    role: 'AI & Automation Developer - Apprentice',
    company: 'Kailash Vahan Pvt. Ltd.',
    startDate: '2026-09-02',
    startLabel: '02 Sep 2026',
    endLabel: 'Present',
    description:
      'Developing automation and integrations for internal business operations. Company systems and process details are intentionally kept private.',
    responsibilities: [
      'Automate ERP/MRP workflows using Python, Playwright, and REST API integrations.',
      'Support system integration, database management, data synchronization, and transaction validation.',
    ],
    contributions: [
      'Automated operational processes to reduce repetitive manual effort.',
      'Added synchronization and transaction checks to support reliable processing.',
    ],
    technologies: [
      'Python',
      'Playwright',
      'REST APIs',
      'ERP / MRP workflows',
      'Database management',
      'Testing',
    ],
  },
  {
    role: 'Machine Learning Intern',
    company: 'InTrainz | IT Services',
    startDate: '2026-01-01',
    startLabel: 'Jan 2026',
    endDate: '2026-03-01',
    endLabel: 'Mar 2026',
    description:
      'Applied machine-learning fundamentals to practical, data-driven project work.',
    responsibilities: [
      'Explore supervised and unsupervised learning methods.',
      'Work across exploratory data analysis, preprocessing, model training, and evaluation.',
    ],
    contributions: [
      'Built hands-on ML project workflows covering data preparation through model evaluation.',
    ],
    technologies: ['Python', 'Scikit-learn', 'EDA', 'Data preprocessing', 'Model evaluation'],
  },
  {
    role: 'FabLab Intern',
    company: 'Vigyan Ashram | Education',
    startDate: '2025-02-27',
    startLabel: '27 Feb 2025',
    endDate: '2025-03-31',
    endLabel: '31 Mar 2025',
    description:
      'Completed a one-month, in-person FabLab internship focused on Arduino and IoT-based development.',
    responsibilities: [
      'Work on hardware implementation, circuit interfacing, and sensor integration.',
      'Contribute to prototype development and practical technical planning.',
    ],
    contributions: [
      'Applied Arduino and IoT concepts to hands-on prototypes in a maker environment.',
    ],
    technologies: ['Arduino', 'IoT', 'Embedded systems', 'Circuit and sensor integration'],
  },
];
