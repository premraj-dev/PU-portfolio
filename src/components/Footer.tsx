import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { FOOTER_NAVIGATION } from '../data/siteNavigation';

export default function Footer() {
  return (
    <footer className="border-t border-border/10 bg-bg">
      <div className="mx-auto max-w-7xl px-gutter py-8 md:py-10">
        <div className="grid gap-8 md:grid-cols-[1.1fr_auto_1fr] md:items-center">
          <a
            href="#hero"
            className="flex min-h-12 items-center gap-3 rounded-control focus-visible:outline-offset-4"
            aria-label="PU — Home"
          >
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-control border border-accent/20 bg-accent/10 font-heading text-sm font-bold text-accent"
            >
              PU
            </span>
            <span>
              <span className="block font-heading font-semibold text-primary">Premraj Umap</span>
              <span className="mt-0.5 block text-xs text-secondary">
                Designed to build. Built to solve.
              </span>
            </span>
          </a>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-2 gap-y-1 md:justify-center">
            {FOOTER_NAVIGATION.map((item) => (
              <a
                key={item.to}
                href={`#${item.to}`}
                className="inline-flex min-h-11 items-center rounded-control px-3 text-sm text-secondary transition-colors duration-fast hover:text-accent focus-visible:outline-offset-2"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm md:justify-end">
            <a
              href="https://github.com/premraj-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-control text-secondary transition-colors duration-fast hover:text-accent focus-visible:outline-offset-2"
            >
              <Github size={17} aria-hidden="true" />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href="https://www.linkedin.com/in/premraj-umap-028035375"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-control text-secondary transition-colors duration-fast hover:text-accent focus-visible:outline-offset-2"
            >
              <Linkedin size={17} aria-hidden="true" />
              LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href="mailto:thepremraj01@gmail.com"
              className="inline-flex min-h-11 items-center gap-2 rounded-control text-secondary transition-colors duration-fast hover:text-accent focus-visible:outline-offset-2"
            >
              <Mail size={17} aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-border/10 pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Premraj Umap. All rights reserved.</p>
          <a
            href="#hero"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-control text-secondary transition-colors duration-fast hover:text-accent focus-visible:outline-offset-2"
          >
            Back to top
            <ArrowUp size={15} aria-hidden="true" />
            <span className="sr-only">of page</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
