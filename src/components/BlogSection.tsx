import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from './SectionHeading';

type Blog = {
  id: string;
  name: string;
  type: string;
  description: string;
  content: string;
  created_at: string;
};

export default function BlogSection() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const { hash } = useLocation();
  const { ref: sentinelRef, isVisible: isNearViewport } =
    useScrollReveal<HTMLDivElement>(0, '800px 0px');
  const shouldLoadBlogs = isNearViewport || hash === '#blog';

  useEffect(() => {
    if (!shouldLoadBlogs) return undefined;

    let active = true;
    const controller = new AbortController();
    let timeoutId: number | undefined;

    async function fetchBlogs() {
      try {
        const { supabase } = await import('../lib/supabaseClient');
        if (!active) return;
        timeoutId = window.setTimeout(() => controller.abort(), 8_000);

        const { data, error } = await supabase
          .from('blogs')
          .select('id, name, type, description, content, created_at')
          .order('created_at', { ascending: false })
          .abortSignal(controller.signal);

        if (!active) return;

        if (error) {
          console.error('Unable to load published articles.', error);
          setLoadError(true);
        } else {
          setBlogs((data ?? []) as Blog[]);
        }
      } catch (error) {
        if (!active) return;
        console.error('Unable to load published articles.', error);
        setLoadError(true);
      } finally {
        if (timeoutId !== undefined) window.clearTimeout(timeoutId);
        if (active) setLoading(false);
      }
    }

    void fetchBlogs();
    return () => {
      active = false;
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [shouldLoadBlogs]);

  if (loading) {
    return <div id="blog" ref={sentinelRef} aria-hidden="true" className="h-px" />;
  }
  if (!loadError && blogs.length === 0) return null;

  if (loadError) {
    return (
      <section id="blog" className="section-space border-t border-border/10">
        <div className="mx-auto max-w-7xl px-6">
          <p
            className="rounded-control border border-border/10 bg-surface px-4 py-3 text-sm text-secondary"
            role="status"
          >
            Technical articles are temporarily unavailable.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="blog" className="section-space border-t border-border/10" aria-labelledby="blog-heading">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="TECHNICAL WRITING"
          title="Notes from building."
          titleId="blog-heading"
          titleClassName="mb-0"
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {blogs.map((blog) => {
            const wordCount = blog.content.trim().split(/\s+/).filter(Boolean).length;
            const readingTime = Math.max(1, Math.ceil(wordCount / 200));

            return (
            <Link
              to={`/blog/${blog.id}`}
              key={blog.id}
              className="card-interactive flex flex-col rounded-card border border-border/10 bg-card p-5 shadow-card sm:p-6"
            >
              <span className="mb-3 w-fit rounded-pill border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                {blog.type}
              </span>
              <h3 className="mb-3 font-heading text-lg font-semibold text-primary">
                {blog.name}
              </h3>
              <p className="line-clamp-3 text-sm leading-relaxed text-secondary">
                {blog.description}
              </p>
              <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted">
                <time dateTime={blog.created_at}>
                  {new Date(blog.created_at).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </time>
                <span aria-hidden="true">·</span>
                <span>{readingTime} min read</span>
              </p>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
