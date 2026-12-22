import { lazy, Suspense, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navigation from './components/Navigation';
import SeoMeta from './components/SeoMeta';
import Hero from './components/Hero';
import CredibilityStrip from './components/CredibilityStrip';
import About from './components/About';
import Experience from './components/Experience';
import ProjectsSection from './components/ProjectsSection';
import BlogSection from './components/BlogSection';
import Research from './components/Research';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import {
  createStructuredData,
  PERSON_ID,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
  WEBSITE_ID,
} from './lib/seo';

const ProtectedRoute = lazy(() => import('./components/ProtectedRoute'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const ProjectCaseStudy = lazy(() => import('./pages/ProjectCaseStudy'));

// Main portfolio page component
function MainPortfolio() {
  const { hash, pathname } = useLocation();
  const initialLocation = useRef({ hash, pathname });

  useEffect(() => {
    const { hash: initialHash, pathname: initialPathname } = initialLocation.current;
    if (initialPathname !== '/' || !initialHash) return undefined;

    const targetId = initialHash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView();
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <SeoMeta
        title={SITE_TITLE}
        description={SITE_DESCRIPTION}
        path="/"
        structuredData={createStructuredData({
          '@type': 'ProfilePage',
          '@id': `${SITE_URL}#profile`,
          url: SITE_URL,
          name: SITE_TITLE,
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: { '@id': PERSON_ID },
        })}
      />
      <Navigation />
      <main>
        <Hero />
        <CredibilityStrip />
        <About />
        <Experience />
        <ProjectsSection />
        <BlogSection />
        <Research />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Suspense fallback={<main id="main-content" tabIndex={-1} className="sr-only" role="status">Loading page</main>}>
          <Routes>
            <Route path="/" element={<MainPortfolio />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </Router>
    </ThemeProvider>
  );
}
