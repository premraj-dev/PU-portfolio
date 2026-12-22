import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const root = process.cwd();
const outputDirectory = resolve(root, 'dist');
const vite = await createServer({
  configFile: resolve(root, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function replaceMeta(html, attribute, key, value) {
  const pattern = new RegExp(
    `<meta\\s+${attribute}="${escapeRegex(key)}"\\s+content="[^"]*"\\s*/?>`,
    'i',
  );
  if (!pattern.test(html)) {
    throw new Error(`Missing ${attribute} metadata for "${key}" in dist/index.html`);
  }

  return html.replace(
    pattern,
    `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`,
  );
}

try {
  const [
    { PROJECT_CATALOG },
    { PROJECT_CASE_STUDIES },
    {
      SITE_ORIGIN,
      SOCIAL_IMAGE_URL,
      PERSON_ID,
      getCanonicalUrl,
      createStructuredData,
      normalizeMetaDescription,
    },
  ] = await Promise.all([
    vite.ssrLoadModule('/src/data/projectCatalog.ts'),
    vite.ssrLoadModule('/src/data/projectCaseStudies.ts'),
    vite.ssrLoadModule('/src/lib/seo.ts'),
  ]);
  const template = await readFile(resolve(outputDirectory, 'index.html'), 'utf8');
  const projects = PROJECT_CATALOG.filter(
    (project) => PROJECT_CASE_STUDIES[project.id] && project.caseStudyUrl === `/projects/${project.id}`,
  );

  const sitemapUrls = [new URL('/', SITE_ORIGIN).href];

  for (const project of projects) {
    if (!/^[a-z0-9-]+$/.test(project.id)) {
      throw new Error(`Unsafe project slug in SEO route generation: ${project.id}`);
    }

    const path = `/projects/${project.id}`;
    const canonicalUrl = getCanonicalUrl(path);
    const title = `${project.title} Case Study | Premraj Umap`;
    const pageDescription = normalizeMetaDescription(project.description);
    const schema = createStructuredData(
      {
        '@type': 'CreativeWork',
        '@id': `${canonicalUrl}#creativework`,
        url: canonicalUrl,
        name: project.title,
        description: pageDescription,
        creator: { '@id': PERSON_ID },
        mainEntityOfPage: canonicalUrl,
        about: project.category,
        keywords: [project.category, ...project.techStack],
      },
      [
        { name: 'Home', url: new URL('/', SITE_ORIGIN).href },
        { name: 'Selected work', url: new URL('/#projects', SITE_ORIGIN).href },
        { name: project.title, url: canonicalUrl },
      ],
    );

    let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    html = replaceMeta(html, 'name', 'description', pageDescription);
    html = replaceMeta(html, 'name', 'robots', 'index,follow,max-image-preview:large');
    html = replaceMeta(html, 'property', 'og:title', title);
    html = replaceMeta(html, 'property', 'og:description', pageDescription);
    html = replaceMeta(html, 'property', 'og:url', canonicalUrl);
    html = replaceMeta(html, 'property', 'og:type', 'article');
    html = replaceMeta(html, 'property', 'og:site_name', 'Premraj Umap');
    html = replaceMeta(html, 'property', 'og:image', SOCIAL_IMAGE_URL);
    html = replaceMeta(
      html,
      'property',
      'og:image:alt',
      'Premraj Umap — AI, Software Engineering & Industrial Automation',
    );
    html = replaceMeta(html, 'name', 'twitter:card', 'summary_large_image');
    html = replaceMeta(html, 'name', 'twitter:title', title);
    html = replaceMeta(html, 'name', 'twitter:description', pageDescription);
    html = replaceMeta(html, 'name', 'twitter:image', SOCIAL_IMAGE_URL);
    html = replaceMeta(
      html,
      'name',
      'twitter:image:alt',
      'Premraj Umap — AI, Software Engineering & Industrial Automation',
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    );
    html = html.replace(
      /<script type="application\/ld\+json" id="seo-jsonld">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" id="seo-jsonld">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
    );

    const routeDirectory = resolve(outputDirectory, 'projects', project.id);
    await mkdir(routeDirectory, { recursive: true });
    await writeFile(resolve(routeDirectory, 'index.html'), html, 'utf8');
    sitemapUrls.push(canonicalUrl);
  }

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapUrls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap, 'utf8');

  console.log(`Generated SEO metadata pages for ${projects.length} case studies and sitemap.xml.`);
} finally {
  await vite.close();
}
