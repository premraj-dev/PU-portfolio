import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import NeuralVisualization from './NeuralVisualization';

export default function Hero() {
  return (
    <section id="hero" className="hero-section relative flex min-h-screen items-center overflow-hidden">
      <div className="hero-layout relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-gutter py-28 md:py-32 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="hero-copy">
          <p className="hero-eyebrow mb-7 inline-flex max-w-full items-center rounded-full border border-accent/20 bg-accent/5 px-3 py-2 font-mono text-[0.65rem] font-medium uppercase leading-relaxed tracking-[0.12em] text-accent sm:text-xs">
            AI / ML · SOFTWARE ENGINEERING · AUTOMATION
          </p>

          <p className="mb-3 text-lg font-medium tracking-tight text-text-secondary sm:text-xl">
            Hello, I&apos;m Premraj Umap.
          </p>

          <h1 id="main-content" tabIndex={-1} className="hero-heading max-w-3xl font-heading text-[clamp(3rem,6.1vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.065em] text-text-primary">
            Building intelligent systems.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            I connect artificial intelligence, software engineering and industrial automation to solve real-world problems.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary min-h-12 px-5">
              Explore My Work
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a
              href="/premraj_umap_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary min-h-12 px-5"
            >
              View Resume
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-control px-3 font-medium text-text-secondary transition-colors duration-fast hover:text-accent"
            >
              Get in Touch
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <NeuralVisualization />
      </div>
    </section>
  );
}
