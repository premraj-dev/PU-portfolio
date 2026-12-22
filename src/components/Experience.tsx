import { motion, useReducedMotion } from 'framer-motion';
import { EXPERIENCES } from '../data/experiences';
import SectionHeading from './SectionHeading';

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="section-space border-t border-border/10" aria-labelledby="experience-heading">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="02 / PROFESSIONAL JOURNEY"
          title="Learning by building."
          titleId="experience-heading"
          description="Experience across AI and machine learning, workflow automation, and hands-on prototyping."
        />

        <div className="relative mx-auto max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[0.4375rem] top-2 w-px bg-gradient-to-b from-accent/70 via-border/20 to-transparent"
          />

          <ol className="space-y-6 md:space-y-8">
            {EXPERIENCES.map((experience, index) => (
              <motion.li
                key={experience.company}
                className="relative pl-9 sm:pl-12"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: 'easeOut',
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-7 h-4 w-4 rounded-full border-[3px] border-bg bg-accent ring-1 ring-accent/40"
                />

                <article className="rounded-card border border-border/10 bg-card p-5 shadow-card sm:p-7">
                  <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="mb-1 text-sm font-medium text-accent">
                        {experience.company}
                      </p>
                      <h3 className="type-heading-3 text-primary">{experience.role}</h3>
                    </div>
                    <p className="w-fit shrink-0 rounded-pill border border-border/10 bg-surface px-3 py-1.5 font-mono text-xs text-secondary">
                      <time dateTime={experience.startDate}>{experience.startLabel}</time>
                      <span aria-hidden="true"> – </span>
                      {experience.endDate ? (
                        <time dateTime={experience.endDate}>{experience.endLabel}</time>
                      ) : (
                        <span>{experience.endLabel}</span>
                      )}
                    </p>
                  </header>

                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-secondary">
                    {experience.description}
                  </p>

                  <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-8">
                    <div>
                      <h4 className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                        Responsibilities
                      </h4>
                      <ul className="space-y-2 text-sm leading-relaxed text-secondary">
                        {experience.responsibilities.map((responsibility) => (
                          <li key={responsibility} className="flex gap-2">
                            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                        Verified contributions
                      </h4>
                      <ul className="space-y-2 text-sm leading-relaxed text-secondary">
                        {experience.contributions.map((contribution) => (
                          <li key={contribution} className="flex gap-2">
                            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            <span>{contribution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-border/10 pt-4">
                    <h4 className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                      Technologies and methods
                    </h4>
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies and methods">
                      {experience.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-pill border border-border/10 bg-surface px-3 py-1.5 text-xs text-secondary"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
