import { useEffect, useMemo, useState } from 'react';
import type { ProjectFilter } from '../data/projectCatalog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProjectCard from './ProjectCard';
import ProjectFilters from './ProjectFilters';
import SectionHeading from './SectionHeading';
import { getProjectsForFilter, type DatabaseProject } from '../lib/projectFeed';

export default function ProjectsSection() {
  const [databaseProjects, setDatabaseProjects] = useState<DatabaseProject[]>([]);
  const [feedUnavailable, setFeedUnavailable] = useState(false);
  const [feedLoading, setFeedLoading] = useState(false);
  const [filter, setFilter] = useState<ProjectFilter>('All Projects');
  const { ref: sectionRef, isVisible: shouldLoadProjects } =
    useScrollReveal<HTMLElement>(0, '800px 0px');

  useEffect(() => {
    if (!shouldLoadProjects) return undefined;

    let cancelled = false;
    const controller = new AbortController();
    let timeoutId: number | undefined;

    async function fetchProjects() {
      try {
        const { supabase } = await import('../lib/supabaseClient');
        if (cancelled) return;
        timeoutId = window.setTimeout(() => controller.abort(), 8_000);

        const { data, error } = await supabase
          .from('projects')
          .select('id,title,description,tech_stack,image_url,project_url,github_url,status,category')
          .order('created_at', { ascending: false })
          .abortSignal(controller.signal);

        if (cancelled) return;
        if (error) {
          console.error('Unable to load additional projects from Supabase.', error);
          setFeedUnavailable(true);
          return;
        }

        setDatabaseProjects((data ?? []) as DatabaseProject[]);
      } catch (error) {
        if (!cancelled) {
          console.error('Unable to load additional projects from Supabase.', error);
          setFeedUnavailable(true);
        }
      } finally {
        if (timeoutId !== undefined) window.clearTimeout(timeoutId);
        if (!cancelled) setFeedLoading(false);
      }
    }

    setFeedLoading(true);
    void fetchProjects();
    return () => {
      cancelled = true;
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [shouldLoadProjects]);

  const filteredProjects = useMemo(
    () => getProjectsForFilter(databaseProjects, filter),
    [databaseProjects, filter],
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-space border-t border-border/10"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="01 / SELECTED WORK"
          title="Ideas into impact."
          titleId="projects-heading"
          description="A selection of engineering projects combining artificial intelligence, software development and real-world automation."
        />

        <ProjectFilters selected={filter} onChange={setFilter} />

        {feedUnavailable && (
          <p className="mb-6 rounded-control border border-border/10 bg-surface px-4 py-3 text-sm text-secondary" role="status">
            The live project feed is unavailable. Showing the verified portfolio catalog.
          </p>
        )}

        <p className="sr-only" aria-live="polite">
          Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}.
        </p>

        {filteredProjects.length === 0 ? (
          <div className="rounded-card border border-border/10 bg-card px-6 py-12 text-center">
            <h3 className="type-heading-3 mb-2">No verified projects in this category yet.</h3>
            <p className="text-sm text-secondary">
              Check back as more work is documented.
            </p>
          </div>
        ) : (
          <div
            id="project-results"
            className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-12"
            aria-busy={feedLoading}
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
