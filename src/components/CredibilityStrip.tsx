export default function CredibilityStrip() {
  return (
    <section aria-label="Academic record" className="border-y border-border/10 bg-bg-50/30">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-5 px-gutter py-7 sm:grid-cols-[0.8fr_1.2fr] sm:gap-10 md:py-8">
        <div className="flex items-baseline gap-4">
          <span className="font-heading text-5xl font-semibold tracking-[-0.06em] text-accent sm:text-6xl">
            9.54
          </span>
          <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-text-secondary sm:text-sm">
            CGPA
          </span>
        </div>

        <div className="border-t border-border/15 pt-5 sm:border-l sm:border-t-0 sm:pl-10 sm:pt-0">
          <p className="font-medium text-text-primary sm:text-lg">
            B.Sc. Artificial Intelligence and Machine Learning
          </p>
          <p className="mt-1 text-sm text-text-secondary">
            MIT Arts, Commerce and Science College, Alandi
          </p>
        </div>
      </div>
    </section>
  );
}
