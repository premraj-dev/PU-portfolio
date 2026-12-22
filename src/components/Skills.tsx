import { motion, useReducedMotion } from 'framer-motion';
import {
  BrainCircuit,
  Blocks,
  Cloud,
  Code2,
  Cpu,
  Factory,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/skills';
import SectionHeading from './SectionHeading';

const SKILL_ICONS: Record<(typeof SKILL_GROUPS)[number]['title'], LucideIcon> = {
  'Artificial Intelligence': BrainCircuit,
  Programming: Code2,
  'Software Engineering': Blocks,
  'Industrial Automation': Factory,
  'Embedded Systems': Cpu,
  'Development and Deployment': Cloud,
};

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="section-space border-t border-border/10"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="03 / TECHNICAL TOOLKIT"
          title="Tools for creation."
          titleId="skills-heading"
          description="A practical toolkit shaped by documented projects, internships, and hands-on prototyping."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = SKILL_ICONS[group.title];

            return (
              <motion.article
                key={group.title}
                className="card-interactive rounded-card border border-border/10 bg-card p-5 shadow-card sm:p-6"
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
                <div className="mb-5 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-control border border-accent/20 bg-accent/10 text-accent"
                  >
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <h3 className="type-heading-3 text-primary">{group.title}</h3>
                </div>

                <ul
                  className="flex flex-wrap gap-2"
                  aria-label={`${group.title} skills`}
                >
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-pill border border-border/10 bg-surface px-3 py-1.5 text-xs leading-5 text-secondary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
