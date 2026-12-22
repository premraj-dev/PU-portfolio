export const SITE_ORIGIN = 'https://www.premrajumap.dev';
export const SITE_URL = `${SITE_ORIGIN}/`;
export const SITE_NAME = 'Premraj Umap';
export const SITE_TITLE =
  'Premraj Umap | AI, Software Engineering & Industrial Automation';
export const SITE_DESCRIPTION =
  "Explore Premraj Umap's portfolio featuring artificial intelligence, machine learning, software engineering, industrial automation and real-world engineering projects.";
export const SOCIAL_IMAGE_URL = `${SITE_ORIGIN}/og-image.png`;
export const PERSON_ID = `${SITE_ORIGIN}/#person`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

export type BreadcrumbEntry = {
  name: string;
  url: string;
};

export function getCanonicalUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

export function createStructuredData(
  page: Record<string, unknown>,
  breadcrumbs: BreadcrumbEntry[] = [],
) {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE_NAME,
      url: SITE_URL,
      jobTitle: 'AI/ML Engineering Student',
      sameAs: [
        'https://github.com/premraj-dev',
        'https://www.linkedin.com/in/premraj-umap-028035375',
      ],
      knowsAbout: [
        'Artificial intelligence',
        'Machine learning',
        'Generative AI',
        'Software engineering',
        'Industrial automation',
        'Intelligent agents',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: SITE_TITLE,
      publisher: { '@id': PERSON_ID },
      inLanguage: 'en-IN',
    },
    page,
  ];

  if (breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((breadcrumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: breadcrumb.name,
        item: breadcrumb.url,
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function normalizeMetaDescription(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}
