import { useEffect, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import SeoMeta from '../components/SeoMeta';
import ThemeToggle from '../components/ThemeToggle';
import { PROJECT_CATALOG } from '../data/projectCatalog';
import {
  PROJECT_CASE_STUDIES,
  type ArchitectureNode,
  type ProjectCaseStudy,
} from '../data/projectCaseStudies';
import {
  createStructuredData,
  getCanonicalUrl,
  PERSON_ID,
  SITE_ORIGIN,
} from '../lib/seo';

function ArchitectureDiagram({
  slug,
  title,
  nodes,
  note,
  directed = true,
}: {
  slug: string;
  title: string;
  nodes: ArchitectureNode[];
  note: string;
  directed?: boolean;
}) {
  const width = 1000;
  const nodeWidth = 162;
  const nodeHeight = 86;
  const margin = 40;
  const gap = nodes.length > 1
    ? (width - margin * 2 - nodes.length * nodeWidth) / (nodes.length - 1)
    : 0;
  const markerId = `${slug}-architecture-arrow`;

  return (
    <figure className="case-study-architecture">
      <div className="case-study-architecture__canvas">
        <svg
          viewBox={`0 0 ${width} 190`}
          role="img"
          aria-labelledby={`${slug}-architecture-title ${slug}-architecture-description`}
          className="case-study-architecture__svg"
        >
          <title id={`${slug}-architecture-title`}>{title} architecture</title>
          <desc id={`${slug}-architecture-description`}>
            {nodes.map((node) => [node.title, node.detail].filter(Boolean).join(', ')).join('; ')}.
            {' '}{note}
          </desc>
          <defs>
            <marker
              id={markerId}
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="rgb(var(--color-accent))" />
            </marker>
          </defs>

          {nodes.slice(0, -1).map((_, index) => {
            const x1 = margin + (index + 1) * nodeWidth + index * gap + 5;
            const x2 = margin + (index + 1) * (nodeWidth + gap) - 7;
            return (
              <line
                key={`${slug}-edge-${index}`}
                x1={x1}
                y1="95"
                x2={x2}
                y2="95"
                stroke="rgb(var(--color-accent) / 0.55)"
                strokeWidth="2"
                strokeDasharray={directed ? undefined : '5 5'}
                markerEnd={directed ? `url(#${markerId})` : undefined}
              />
            );
          })}

          {nodes.map((node, index) => {
            const x = margin + index * (nodeWidth + gap);
            return (
              <g key={`${slug}-node-${index}`}>
                <rect
                  x={x}
                  y="52"
                  width={nodeWidth}
                  height={nodeHeight}
                  rx="14"
                  fill="rgb(var(--color-bg-50))"
                  stroke="rgb(var(--color-border) / 0.16)"
                />
                <text
                  x={x + nodeWidth / 2}
                  y={node.detail ? '88' : '101'}
                  textAnchor="middle"
                  className="case-study-architecture__node-title"
                >
                  {node.title}
                </text>
                {node.detail && (
                  <text
                    x={x + nodeWidth / 2}
                    y="111"
                    textAnchor="middle"
                    className="case-study-architecture__node-detail"
                  >
                    {node.detail}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="case-study-architecture__note">{note}</figcaption>
    </figure>
  );
}

function CaseStudySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="case-study-section min-w-0 rounded-card border border-border/10 bg-card p-5 shadow-card sm:p-7"
    >
      <h2 id={`${id}-heading`} className="type-heading-3 mb-5">
        {title}
      </h2>
      {children}
    </section>
  );
}

function ExternalProjectLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-secondary min-h-11"
    >
      {children}
    </a>
  );
}

function ScreenshotSection({
  projectTitle,
  study,
}: {
  projectTitle: string;
  study: ProjectCaseStudy;
}) {
  if (study.screenshots?.length) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {study.screenshots.map((screenshot) => (
          <figure key={screenshot.src} className="overflow-hidden rounded-control border border-border/10">
            <img
              src={screenshot.src}
              alt={screenshot.alt}
              className="h-auto w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="px-4 py-3 text-sm text-secondary">
              {screenshot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div
      className="case-study-screenshot-placeholder"
      role="img"
      aria-label={`Screenshot unavailable for ${projectTitle}. ${study.screenshotNote}`}
    >
      <div aria-hidden="true" className="case-study-screenshot-placeholder__mark">
        <span />
        <span />
        <span />
      </div>
      <p className="font-medium text-primary">No public screenshot available</p>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-secondary">
        {study.screenshotNote}
      </p>
    </div>
  );
}

export default function ProjectCaseStudy() {
  const { slug = '' } = useParams();
  const project = PROJECT_CATALOG.find((item) => item.id === slug);
  const study = PROJECT_CASE_STUDIES[slug];

  useEffect(() => {
    if (!project || !study) return undefined;

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project, study]);

  if (!project || !study) {
    const path = `/projects/${encodeURIComponent(slug)}`;
    const title = 'Project not found | Premraj Umap';
    const description = 'This project has no published case-study page.';

    return (
      <>
        <SeoMeta
          title={title}
          description={description}
          path={path}
          robots="noindex,nofollow"
          structuredData={createStructuredData({
            '@type': 'WebPage',
            name: title,
            description,
            url: getCanonicalUrl(path),
          })}
        />
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24">
          <p className="mb-3 font-mono text-xs tracking-[0.16em] text-accent">PROJECT CASE STUDY</p>
          <h1 id="main-content" tabIndex={-1} className="type-heading-1 mb-4">Project not found.</h1>
          <p className="mb-8 text-secondary">
            This project has no published case-study page.
          </p>
          <Link to="/#projects" className="btn btn-primary w-fit">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to projects
          </Link>
        </main>
      </>
    );
  }

  const currentIndex = PROJECT_CATALOG.findIndex((item) => item.id === project.id);
  const previousProject = PROJECT_CATALOG[currentIndex - 1];
  const nextProject = PROJECT_CATALOG[currentIndex + 1];
  const path = `/projects/${project.id}`;
  const canonicalUrl = getCanonicalUrl(path);
  const title = `${project.title} Case Study | Premraj Umap`;
  const structuredData = createStructuredData(
    {
      '@type': 'CreativeWork',
      '@id': `${canonicalUrl}#creativework`,
      url: canonicalUrl,
      name: project.title,
      description: project.description,
      creator: { '@id': PERSON_ID },
      mainEntityOfPage: canonicalUrl,
      about: project.category,
      keywords: [project.category, ...project.techStack],
    },
    [
      { name: 'Home', url: `${SITE_ORIGIN}/` },
      { name: 'Selected work', url: `${SITE_ORIGIN}/#projects` },
      { name: project.title, url: canonicalUrl },
    ],
  );

  return (
    <>
      <SeoMeta
        title={title}
        description={project.description}
        path={path}
        pageType="article"
        structuredData={structuredData}
      />
      <div className="min-h-screen bg-bg text-primary">
      <header className="sticky top-0 z-30 border-b border-border/10 bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-gutter">
          <Link
            to="/#hero"
            aria-label="PU — Home"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-lg font-heading font-bold tracking-tight"
          >
            PU
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/#projects"
              className="btn btn-ghost min-h-11 gap-2 px-3 text-sm"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span className="hidden xs:inline">All projects</span>
              <span className="xs:hidden">Projects</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-gutter pb-20 pt-10 md:pb-28 md:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center text-sm text-secondary">
          <Link
            to="/#projects"
            className="inline-flex min-h-11 items-center rounded-control transition-colors hover:text-accent"
          >
            Selected work
          </Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page" className="min-w-0 break-words text-primary">{project.title}</span>
        </nav>

        <section className="mb-12 border-b border-border/10 pb-12 md:mb-16 md:pb-16">
          <div className="mb-5 flex flex-wrap gap-2">
            <span className="pill-badge border border-border/10 bg-surface text-secondary">
              {project.category}
            </span>
            <span className="pill-badge border border-accent/25 bg-accent/10 text-accent">
              {project.status}
            </span>
          </div>

          <h1 id="main-content" tabIndex={-1} className="type-display mb-6 max-w-5xl">{project.title}</h1>
          <p className="type-body mb-8 max-w-3xl text-secondary">{project.description}</p>

          <ul className="mb-8 flex flex-wrap gap-2" aria-label="Verified technology stack">
            {project.techStack.map((technology) => (
              <li key={technology} className="tech-pill">{technology}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <ExternalProjectLink href={project.githubUrl}>
                <Github size={16} aria-hidden="true" />
                GitHub
              </ExternalProjectLink>
            )}
            {project.additionalGithubLinks?.map((link) => (
              <ExternalProjectLink key={link.url} href={link.url}>
                <Github size={16} aria-hidden="true" />
                {link.label}
              </ExternalProjectLink>
            ))}
            {project.demoUrl && (
              <ExternalProjectLink href={project.demoUrl}>
                Live demo
                <ExternalLink size={15} aria-hidden="true" />
              </ExternalProjectLink>
            )}
            {!project.githubUrl && !project.demoUrl && !project.additionalGithubLinks?.length && (
              <p className="self-center text-sm text-secondary">
                No public repository or demo is available for this private project.
              </p>
            )}
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-2">
          <CaseStudySection id="problem" title="Problem">
            <p className="leading-relaxed text-secondary">{study.problem}</p>
          </CaseStudySection>

          <CaseStudySection id="solution" title="Proposed solution">
            <p className="leading-relaxed text-secondary">{study.solution}</p>
          </CaseStudySection>

          <div className="min-w-0 lg:col-span-2">
            <CaseStudySection id="architecture" title="System architecture">
              <ArchitectureDiagram
                slug={project.id}
                title={project.title}
                nodes={study.architecture.nodes}
                note={study.architecture.note}
                directed={study.architecture.directed}
              />
            </CaseStudySection>
          </div>

          <CaseStudySection id="development-process" title="Development process">
            {study.developmentProcess.length ? (
              <ol className="case-study-list">
                {study.developmentProcess.map((step, index) => (
                  <li key={step}>
                    <span className="case-study-list__number">{String(index + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="leading-relaxed text-secondary">{study.processNote}</p>
            )}
            {study.processNote && study.developmentProcess.length > 0 && (
              <p className="mt-4 text-sm leading-relaxed text-secondary">{study.processNote}</p>
            )}
          </CaseStudySection>

          <CaseStudySection id="features" title="Key features">
            <ul className="case-study-feature-list">
              {study.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </CaseStudySection>

          <div className="min-w-0 lg:col-span-2">
            <CaseStudySection id="challenges" title="Technical challenges & resolutions">
              {study.technicalChallenges.length ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {study.technicalChallenges.map((item) => (
                    <article key={item.title} className="rounded-control border border-border/10 bg-surface p-4">
                      <h3 className="mb-3 font-semibold">{item.title}</h3>
                      <p className="mb-4 text-sm leading-relaxed text-secondary">
                        <strong className="text-primary">Challenge:</strong> {item.challenge}
                      </p>
                      <p className="text-sm leading-relaxed text-secondary">
                        <strong className="text-primary">Documented resolution:</strong> {item.resolution}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="leading-relaxed text-secondary">{study.challengeNote}</p>
              )}
            </CaseStudySection>
          </div>

          <div className="min-w-0 lg:col-span-2">
            <CaseStudySection id="results" title="Verified results & impact">
              <p className="leading-relaxed text-secondary">{study.results}</p>
              {study.metrics && (
                <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-control border border-border/10 bg-surface p-4">
                      <dt className="text-sm text-secondary">{metric.label}</dt>
                      <dd className="mt-2 text-2xl font-semibold tracking-tight">{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {study.resultsNote && (
                <p className="mt-5 border-l-2 border-accent/40 pl-4 text-sm leading-relaxed text-secondary">
                  {study.resultsNote}
                </p>
              )}
            </CaseStudySection>
          </div>

          <div className="min-w-0 lg:col-span-2">
            <CaseStudySection id="screenshots" title="Project screenshots">
              <ScreenshotSection projectTitle={project.title} study={study} />
            </CaseStudySection>
          </div>

          <div className="min-w-0 lg:col-span-2">
            <CaseStudySection id="project-links" title="Project links">
              <div className="flex flex-wrap gap-3">
                {project.githubUrl ? (
                  <ExternalProjectLink href={project.githubUrl}>
                    <Github size={16} aria-hidden="true" />
                    GitHub repository
                  </ExternalProjectLink>
                ) : (
                  <p className="self-center text-sm text-secondary">
                    No public repository is available.
                  </p>
                )}
                {project.additionalGithubLinks?.map((link) => (
                  <ExternalProjectLink key={link.url} href={link.url}>
                    <Github size={16} aria-hidden="true" />
                    {link.label}
                  </ExternalProjectLink>
                ))}
                {project.demoUrl ? (
                  <ExternalProjectLink href={project.demoUrl}>
                    Live demo
                    <ExternalLink size={15} aria-hidden="true" />
                  </ExternalProjectLink>
                ) : (
                  <p className="self-center text-sm text-secondary">No public live demo is available.</p>
                )}
              </div>
            </CaseStudySection>
          </div>
        </div>

        <nav aria-label="Project case studies" className="mt-10 grid gap-4 border-t border-border/10 pt-8 sm:grid-cols-2">
          {previousProject ? (
            <Link
              to={`/projects/${previousProject.id}`}
              className="project-case-study-nav group rounded-card border border-border/10 bg-card p-5 transition-colors hover:border-accent/35"
            >
              <span className="mb-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-secondary">
                <ArrowLeft size={14} aria-hidden="true" />
                Previous project
              </span>
              <span className="block font-semibold text-primary group-hover:text-accent">
                {previousProject.title}
              </span>
            </Link>
          ) : <span aria-hidden="true" />}

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.id}`}
              className="project-case-study-nav group rounded-card border border-border/10 bg-card p-5 text-left transition-colors hover:border-accent/35 sm:text-right"
            >
              <span className="mb-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-secondary">
                Next project
                <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="block font-semibold text-primary group-hover:text-accent">
                {nextProject.title}
              </span>
            </Link>
          ) : <span aria-hidden="true" />}
        </nav>

        <div className="mt-8">
          <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-accent">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to selected work
          </Link>
        </div>
      </main>
      </div>
    </>
  );
}
