import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function Research() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="research"
      className="section-space border-t border-border/10"
      aria-labelledby="research-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="04 / RESEARCH & INNOVATION"
          title="Exploring what comes next."
          titleId="research-heading"
        />

        <motion.article
          aria-labelledby="research-title"
          className="max-w-4xl rounded-card border border-border/10 bg-card p-5 shadow-card sm:p-8"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: 'easeOut' }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-2 sm:gap-4">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-control border border-accent/20 bg-accent/10 text-accent"
              >
                <BookOpen size={20} strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  Conference presentation
                </p>
                <h3 id="research-title" className="type-heading-2 text-primary">
                  Statistical Method for Interpretable Machine Learning Models
                </h3>
              </div>
            </div>

            <span className="w-fit shrink-0 rounded-pill border border-accent/25 bg-accent/10 px-3 py-1.5 font-mono text-xs font-medium text-accent">
              Presented
            </span>
          </div>

          <dl className="mt-7 grid gap-5 border-t border-border/10 pt-5 sm:grid-cols-2 sm:gap-8">
            <div>
              <dt className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                Research focus
              </dt>
              <dd className="text-sm leading-relaxed text-secondary">
                Applying statistical methods to improve machine-learning model
                interpretability and transparency.
              </dd>
            </div>
            <div>
              <dt className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                Conference
              </dt>
              <dd className="text-sm leading-relaxed text-secondary">
                National Level Students Conference on IT, Commerce and Management
              </dd>
            </div>
          </dl>

          <p className="mt-6 border-t border-border/10 pt-4 text-sm leading-relaxed text-muted">
            The portfolio records a conference presentation, but does not document a
            publication date, author list, formal abstract, DOI, or official paper URL.
            No publication status is implied.
          </p>
        </motion.article>
      </div>
    </section>
  );
}
