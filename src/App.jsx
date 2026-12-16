import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import WorkSection from './components/WorkSection';
import FoundersTransitionSection from './components/FoundersTransitionSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import NotFound from './components/NotFound';

const CreativeLabSection = lazy(() => import('./components/CreativeLabSection'));

export default function App() {
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const showNotice = (target, detail) => {
    setNotice({
      id: Date.now(),
      label: target,
      detail,
    });
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const isNotFound =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '/index.html';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F5EBD5] text-[#252820]">
        <Navbar />

        {isNotFound ? (
          <NotFound />
        ) : (
          <main>
            <Hero onTalkClick={() => scrollToSection('contact')} />
            <ServicesSection onExploreService={() => scrollToSection('work')} />
            <WorkSection />
            <Suspense fallback={null}>
              <CreativeLabSection />
            </Suspense>
            <FoundersTransitionSection />
            <AboutSection
              onSocialPlaceholderClick={(founderName) =>
                showNotice(
                  `${founderName} · Instagram`,
                  'Official Instagram handle will be linked once confirmed by the founders.'
                )
              }
            />
            <ContactSection />
          </main>
        )}

        <Footer />

      {/* Lightweight Interactive Studio Cue for Pending Configurable Details */}
      <AnimatePresence>
        {notice && (
          <motion.div
            key={notice.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-4 left-4 sm:left-auto sm:right-6 z-50 mx-auto sm:mx-0 max-w-sm rounded-2xl bg-[#173E2D] px-4 py-3 text-sm text-[#F5EBD5] shadow-[0_18px_40px_-12px_rgba(23,62,45,0.48)] ring-1 ring-[#F5EBD5]/15"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E9B95E]" />
                <div>
                  <p className="font-semibold text-[#F5EBD5]">{notice.label}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#F5EBD5]/80">
                    {notice.detail}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setNotice(null)}
                className="rounded-full p-1 text-[#F5EBD5]/70 transition-colors hover:bg-[#F5EBD5]/10 hover:text-[#F5EBD5] cursor-pointer"
              >
                <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
