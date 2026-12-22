import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { SITE_NAVIGATION } from '../data/siteNavigation';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const shouldReduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = SITE_NAVIGATION.map((item) => item.to);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const currentSection = visibleSections[0];
        if (currentSection) setActiveSection(currentSection.target.id);
      },
      { threshold: 0, rootMargin: '-80px 0px -65% 0px' }
    );
    const observedSections = new Set<Element>();
    const observeSections = () => {
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && !observedSections.has(section)) {
          observer.observe(section);
          observedSections.add(section);
        }
      });
    };

    observeSections();
    const root = document.getElementById('root');
    const mutationObserver = new MutationObserver(observeSections);
    if (root) mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements =
        mobileMenuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      menuButton?.focus();
    };
  }, [mobileOpen]);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <>
      <motion.nav
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-base ${
          scrolled
            ? 'border-border/10 bg-bg/85 shadow-card backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
        initial={shouldReduceMotion ? false : { y: -24 }}
        animate={{ y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: 'easeOut' }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-gutter">
          <a
            href="#hero"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-lg font-heading font-bold tracking-tight text-text-primary"
            aria-label="PU — Home"
          >
            PU
          </a>

          <div className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex xl:gap-1">
            {SITE_NAVIGATION.map((item) => (
              <a
                key={item.to}
                href={`#${item.to}`}
                aria-current={activeSection === item.to ? 'location' : undefined}
                className={`relative inline-flex min-h-11 items-center whitespace-nowrap rounded-control px-2 text-xs font-medium transition-colors duration-fast xl:px-2.5 xl:text-sm ${
                  activeSection === item.to
                    ? 'text-accent'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.label}
                {activeSection === item.to && (
                  <motion.div
                    className="absolute bottom-0 left-2 right-2 h-0.5 rounded-pill bg-accent"
                    layoutId="nav-indicator"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 400, damping: 32 }
                    }
                  />
                )}
              </a>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <a
              href="/premraj_umap_resume.pdf"
              download="Premraj_Umap_Resume.pdf"
              className="btn btn-secondary min-h-11 whitespace-nowrap text-sm"
            >
              <Download size={14} />
              Resume
            </a>
            <ThemeToggle />
          </div>

          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className="btn btn-ghost h-11 w-11 min-h-11 p-0"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-bg/95 px-gutter backdrop-blur-xl lg:hidden"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          >
            <div ref={mobileMenuRef} className="contents">
              <button
                ref={closeButtonRef}
                type="button"
                className="btn btn-ghost absolute right-4 top-4 h-12 w-12 min-h-12 p-0 sm:right-6 sm:top-5"
                onClick={closeMobileMenu}
                aria-label="Close menu"
              >
                  <X size={24} aria-hidden="true" />
              </button>
              <nav aria-label="Mobile" className="flex max-h-[75vh] flex-col items-center gap-1 overflow-y-auto">
                {SITE_NAVIGATION.map((item, i) => (
                  <motion.a
                    key={item.to}
                    href={`#${item.to}`}
                    onClick={closeMobileMenu}
                    aria-current={activeSection === item.to ? 'location' : undefined}
                    className="flex min-h-12 items-center rounded-control px-5 text-xl font-heading font-semibold text-text-secondary transition-colors duration-fast hover:text-text-primary sm:text-2xl"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : i * 0.025,
                      duration: shouldReduceMotion ? 0 : 0.2,
                    }}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
              <a
                href="/premraj_umap_resume.pdf"
                download="Premraj_Umap_Resume.pdf"
                className="btn btn-secondary mt-6 min-h-12"
              >
                <Download size={18} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
