import {
  PROJECT_CATALOG,
  type Project,
  type ProjectFilter,
} from '../data/projectCatalog';

export type DatabaseProject = {
  id?: string;
  title?: string | null;
  description?: string | null;
  tech_stack?: string[] | null;
  image_url?: string | null;
  project_url?: string | null;
  github_url?: string | null;
  status?: string | null;
  category?: string | null;
};

function safeExternalUrl(value: string | null | undefined): string | undefined {
  const url = value?.trim();
  if (!url || /\[[^\]]+\]/.test(url)) return undefined;

  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:'
      ? parsedUrl.href
      : undefined;
  } catch {
    return undefined;
  }
}

function normalizeTitle(title: string | null | undefined): string {
  return title?.toLowerCase().replace(/[^a-z0-9]/g, '') ?? '';
}

function normalizeStatus(value: string | null | undefined, fallback: string): string {
  const status = value?.trim();
  if (!status) return fallback;

  switch (status.toLowerCase()) {
    case 'completed':
    case 'implemented':
    case 'deployed':
      return 'Implemented';
    case 'in development':
    case 'in progress':
      return 'In development';
    case 'prototype':
      return 'Prototype';
    case 'planned':
      return 'Planned';
    default:
      return status;
  }
}

function normalizeCategory(value: string | null | undefined, fallback: string): string {
  const category = value?.trim();
  if (!category || /^(ml\/ai|ai\/ml)$/i.test(category)) return fallback;
  return category;
}

function toAdditionalProject(record: DatabaseProject): Project | null {
  const title = record.title?.trim();
  if (!title) return null;

  const githubUrl = safeExternalUrl(record.github_url);
  const category = normalizeCategory(record.category, 'Unclassified');

  return {
    id: `supabase-${record.id || normalizeTitle(title)}`,
    title,
    description: record.description?.trim() || 'A project description has not been provided.',
    category,
    status: normalizeStatus(record.status, 'Status not supplied'),
    techStack: Array.isArray(record.tech_stack)
      ? record.tech_stack.filter((item): item is string => typeof item === 'string' && !!item.trim())
      : [],
    githubUrl,
    demoUrl: safeExternalUrl(record.project_url),
    imageUrl: safeExternalUrl(record.image_url),
    caseStudyUrl: githubUrl ? `${githubUrl.replace(/\/$/, '')}#readme` : '#contact',
    caseStudyLabel: githubUrl ? 'Case study' : 'Request case study',
    previewLabel: 'No verified screenshot supplied.',
    layout: 'xl:col-span-6',
  };
}

export function getProjectsForFilter(
  databaseProjects: DatabaseProject[],
  filter: ProjectFilter,
): Project[] {
  const recordsByTitle = new Map(
    databaseProjects.map((record) => [normalizeTitle(record.title), record]),
  );

  const curated = PROJECT_CATALOG.map((project) => {
    const record = recordsByTitle.get(normalizeTitle(project.title));
    if (!record) return project;

    return {
      ...project,
      status: normalizeStatus(record.status, project.status),
      category: normalizeCategory(record.category, project.category),
      githubUrl: safeExternalUrl(record.github_url) ?? project.githubUrl,
      demoUrl: safeExternalUrl(record.project_url) ?? project.demoUrl,
      imageUrl: safeExternalUrl(record.image_url),
    };
  });

  const knownTitles = new Set(PROJECT_CATALOG.map((project) => normalizeTitle(project.title)));
  const additional = databaseProjects
    .filter((record) => !knownTitles.has(normalizeTitle(record.title)))
    .map(toAdditionalProject)
    .filter((project): project is Project => project !== null);

  return [...curated, ...additional].filter((project) => {
    if (filter === 'All Projects') return true;
    if (project.category === filter) return true;
    return (
      project.category === 'ML/AI' &&
      (filter === 'Artificial Intelligence' || filter === 'Machine Learning')
    );
  });
}
