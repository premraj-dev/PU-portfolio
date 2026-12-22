import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projectCatalog';

function statusStyle(status: string): string {
  switch (status) {
    case 'Implemented':
      return 'border-success/25 bg-success/10 text-success';
    case 'Prototype':
      return 'border-accent-secondary/25 bg-accent-secondary/10 text-accent-secondary';
    case 'In development':
      return 'border-accent/30 bg-accent/10 text-accent';
    default:
      return 'border-border/10 bg-surface text-secondary';
  }
}

function ProjectPreview({ project }: { project: Project }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  if (project.imageUrl && !imageUnavailable) {
    return (
      <figure className="project-preview project-preview--image">
        <img
          src={project.imageUrl}
          alt={`Unverified preview image associated with ${project.title}`}
          className="project-preview__image"
          loading="lazy"
          decoding="async"
          onError={() => setImageUnavailable(true)}
        />
        <figcaption className="project-preview__caption">
          CMS image · screenshot provenance unverified
        </figcaption>
      </figure>
    );
  }

  return (
    <div
      className="project-preview"
      role="img"
      aria-label={`Preview placeholder for ${project.title}. ${project.previewLabel ?? 'No original screenshot supplied.'}`}
    >
      <div className="project-preview__art" aria-hidden="true">
        <span className="project-preview__ring project-preview__ring--outer" />
        <span className="project-preview__ring project-preview__ring--inner" />
        <span className="project-preview__node project-preview__node--one" />
        <span className="project-preview__node project-preview__node--two" />
        <span className="project-preview__node project-preview__node--three" />
      </div>
      <div className="project-preview__caption">
        <span className="project-preview__eyebrow">PROJECT PREVIEW</span>
        <span>
          {imageUnavailable
            ? 'The provided image could not be loaded; placeholder shown.'
            : project.previewLabel ?? 'No original screenshot supplied.'}
        </span>
      </div>
    </div>
  );
}

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const isExternalCaseStudy = /^https?:\/\//i.test(project.caseStudyUrl);
  const isInternalCaseStudy = project.caseStudyUrl.startsWith('/projects/');
  const caseStudyContent = (
    <>
      {project.caseStudyLabel ?? 'Case study'}
      <ArrowUpRight size={16} aria-hidden="true" />
    </>
  );

  return (
    <motion.div
      className={`min-w-0 ${project.layout ?? 'xl:col-span-6'}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.4,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.05, 0.18),
        ease: 'easeOut',
      }}
    >
      <article className="project-card glass-card glass-card-hover group flex h-full min-w-0 flex-col overflow-hidden">
        <ProjectPreview project={project} />

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="pill-badge border border-border/10 bg-surface text-secondary">
              {project.category}
            </span>
            <span className={`pill-badge border ${statusStyle(project.status)}`}>
              {project.status}
            </span>
          </div>

          <h3 className="type-heading-3 mb-2">{project.title}</h3>
          <p className="mb-5 flex-1 text-sm leading-relaxed text-secondary">
            {project.description}
          </p>

          {project.techStack.length > 0 ? (
            <ul
              className="mb-5 flex flex-wrap gap-2"
              aria-label={`${project.title} technology stack`}
            >
              {project.techStack.map((technology) => (
                <li key={technology} className="tech-pill">
                  {technology}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mb-5 text-xs text-muted">Technology stack not provided.</p>
          )}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/10 pt-4">
            {isInternalCaseStudy ? (
              <Link
                to={project.caseStudyUrl}
                className="project-card__action inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary"
              >
                {caseStudyContent}
              </Link>
            ) : (
              <a
                href={project.caseStudyUrl}
                target={isExternalCaseStudy ? '_blank' : undefined}
                rel={isExternalCaseStudy ? 'noopener noreferrer' : undefined}
                className="project-card__action inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary"
              >
                {caseStudyContent}
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__action inline-flex min-h-11 items-center gap-1.5 text-sm text-secondary"
                aria-label={`${project.title} on GitHub`}
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            {project.additionalGithubLinks?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__action inline-flex min-h-11 items-center gap-1.5 text-sm text-secondary"
              >
                <Github size={16} aria-hidden="true" />
                <span>{link.label}</span>
              </a>
            ))}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__action inline-flex min-h-11 items-center gap-1.5 text-sm text-secondary"
              >
                <span>Live demo</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    </motion.div>
  );
}
