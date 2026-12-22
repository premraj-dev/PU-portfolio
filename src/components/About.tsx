import { motion, useReducedMotion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const profileDetails = [
  {
    label: 'Academic background',
    title: 'B.Sc. Artificial Intelligence & Machine Learning',
    detail: 'MAEER’s MIT Arts, Commerce & Science College, Alandi · 2024–2027',
  },
  {
    label: 'Engineering interests',
    title: 'Intelligent applications',
    detail: 'AI/ML, software development, and industrial automation',
  },
  {
    label: 'Research interests',
    title: 'Interpretable machine learning',
    detail: 'Computer vision and generative AI systems',
  },
  {
    label: 'Personal values',
    title: 'Curiosity and clear reasoning',
    detail: 'Reliable engineering and technology with practical value',
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="section-space border-t border-border/10"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="05 / BEHIND THE WORK"
          title="Curiosity meets engineering."
          titleId="about-heading"
          titleClassName="mb-0"
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            className="space-y-5 lg:col-span-7"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' }}
          >
            <p className="type-body text-secondary">
              I’m Premraj Umap, a B.Sc. Artificial Intelligence &amp; Machine Learning
              student at MAEER’s MIT Arts, Commerce &amp; Science College, Alandi. I’m
              interested in AI/ML, software development, and industrial automation —
              especially building intelligent systems for practical engineering and
              business challenges.
            </p>
            <p className="type-body text-secondary">
              Across projects and internships, I’ve worked on machine-learning
              workflows, web and backend applications, API integration, and industrial
              automation. I enjoy connecting software and data to real-world systems,
              with reliability and usefulness in view.
            </p>
            <p className="type-body text-secondary">
              My career direction is to grow as an AI/ML and software engineering
              professional, developing reliable intelligent applications with clear,
              practical value.
            </p>
          </motion.div>

          <motion.aside
            aria-label="Academic background, interests, and values"
            className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: 'easeOut',
            }}
          >
            {profileDetails.map((detail) => (
              <article
                key={detail.label}
                className="rounded-card border border-border/10 bg-card p-5 shadow-card"
              >
                <h3 className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
                  {detail.label}
                </h3>
                <p className="font-medium leading-snug text-primary">{detail.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-secondary">{detail.detail}</p>
              </article>
            ))}
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
