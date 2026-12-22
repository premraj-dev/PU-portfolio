export type Achievement = {
  title: string;
  detail: string;
};

export type LeadershipRole = {
  title: string;
  detail: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Finalist',
    detail: 'MIT India Hackathon · Innovative Product-Based Model',
  },
  {
    title: 'College-Level Finalist',
    detail: 'Smart India Hackathon',
  },
  {
    title: '3rd Rank in FY Class',
    detail: 'Academic topper',
  },
];

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    title: 'Technical Head',
    detail: 'Scitect Club · MIT ACS College, Pune',
  },
  {
    title: 'Team Leader',
    detail: 'FabLab Internship Training · Vigyan Ashram FabLab',
  },
];
