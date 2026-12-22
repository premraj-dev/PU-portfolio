import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  GraduationCap,
  Trophy,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { ACHIEVEMENTS, LEADERSHIP_ROLES } from '../data/achievements';
import SectionHeading from './SectionHeading';

const ACHIEVEMENT_ICONS: Record<string, LucideIcon> = {
  Finalist: Trophy,
  'College-Level Finalist': Award,
  '3rd Rank in FY Class': Award,
};

const LEADERSHIP_ICONS: Record<string, LucideIcon> = {
  'Technical Head': Zap,
  'Team Leader': Users,
};

export default function Education() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="section-space border-t border-border/10"
      aria-labelledby="education-section-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="06 / EDUCATION & RECOGNITION"
          title="Foundations and milestones."
          titleId="education-section-heading"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <section
            id="education-details"
            className="lg:col-span-5"
            aria-labelledby="education-heading"
          >
            <h3 id="education-heading" className="type-heading-3 mb-5 text-primary">
              Education
            </h3>
            <div className="relative pl-7">
              <span
                aria-hidden="true"
                className="absolute bottom-8 left-[0.4375rem] top-2 w-px bg-gradient-to-b from-accent/70 via-border/20 to-transparent"
              />
              <motion.article
                className="relative"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: 'easeOut' }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-7 top-6 grid h-4 w-4 place-items-center rounded-full border-[3px] border-bg bg-accent ring-1 ring-accent/40"
                />
                <div className="rounded-card border border-border/10 bg-card p-5 shadow-card sm:p-6">
                  <div className="mb-4 flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-control border border-accent/20 bg-accent/10 text-accent"
                    >
                      <GraduationCap size={20} strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
                        Bachelor of Science
                      </p>
                      <p className="mt-1 text-sm font-medium leading-snug text-primary">
                        Artificial Intelligence &amp; Machine Learning
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-secondary">
                    MAEER’s MIT Arts, Commerce &amp; Science College, Alandi (D), Pune
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-pill border border-border/10 bg-surface px-3 py-1.5 font-mono text-xs text-secondary">
                      2024–2027 · In progress
                    </span>
                    <span className="rounded-pill border border-accent/25 bg-accent/10 px-3 py-1.5 font-mono text-xs font-medium text-accent">
                      9.54 / 10 CGPA
                    </span>
                  </div>
                </div>
              </motion.article>
            </div>
          </section>

          <section
            id="achievements"
            className="lg:col-span-7"
            aria-labelledby="achievements-heading"
          >
            <h3 id="achievements-heading" className="type-heading-3 mb-5 text-primary">
              Achievement highlights
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {ACHIEVEMENTS.map((achievement, index) => {
                const Icon = ACHIEVEMENT_ICONS[achievement.title];

                return (
                  <motion.article
                    key={achievement.title}
                    className="card-interactive rounded-card border border-border/10 bg-card p-5 shadow-card"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.4,
                      delay: shouldReduceMotion ? 0 : index * 0.05,
                      ease: 'easeOut',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="mb-4 grid h-10 w-10 place-items-center rounded-control border border-accent/20 bg-accent/10 text-accent"
                    >
                      <Icon size={19} strokeWidth={1.8} />
                    </span>
                    <h4 className="font-heading text-sm font-semibold text-primary">
                      {achievement.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-secondary">
                      {achievement.detail}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            <div id="leadership" className="mt-8">
              <h4 className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted">
                Leadership
              </h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {LEADERSHIP_ROLES.map((role, index) => {
                  const Icon = LEADERSHIP_ICONS[role.title];

                  return (
                    <motion.article
                      key={role.title}
                      className="card-interactive rounded-card border border-border/10 bg-card p-5 shadow-card"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.4,
                        delay: shouldReduceMotion ? 0 : index * 0.05,
                        ease: 'easeOut',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="mb-4 grid h-10 w-10 place-items-center rounded-control border border-accent/20 bg-accent/10 text-accent"
                      >
                        <Icon size={19} strokeWidth={1.8} />
                      </span>
                      <h5 className="font-heading text-sm font-semibold text-primary">
                        {role.title}
                      </h5>
                      <p className="mt-1 text-sm leading-relaxed text-secondary">
                        {role.detail}
                      </p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        <section
          id="certifications"
          className="mt-12 border-t border-border/10 pt-8"
          aria-labelledby="certifications-heading"
        >
          <div className="mb-5">
            <h3 id="certifications-heading" className="type-heading-3 text-primary">
              Certifications
            </h3>
          </div>
          <div className="flex items-start gap-4 rounded-card border border-dashed border-border/20 bg-surface/50 p-5 sm:p-6">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-control border border-border/10 bg-card text-muted"
            >
              <BadgeCheck size={19} strokeWidth={1.8} />
            </span>
            <div>
              <h4 className="font-heading text-sm font-semibold text-primary">
                No verified certificate records available
              </h4>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-secondary">
                The current portfolio materials do not include certificate documents
                or verifiable issuer, issue-date, and credential-link details. No
                certificate previews or credentials are displayed.
              </p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
