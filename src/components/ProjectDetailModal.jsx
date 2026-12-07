import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_ARTWORKS } from './illustrations/PortfolioArtworks';

/**
 * Accessible Project Detail Modal for Mission 03.
 * Displays only verified available visuals, description, design direction,
 * deliverables, and honest independent exploration framing.
 */
export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const Artwork = project ? PORTFOLIO_ARTWORKS[project.id] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#173E2D]/45 p-3 sm:p-6 backdrop-blur-[4px]"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ backgroundColor: project.cardBg }}
            className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-[1.75rem] sm:rounded-[2.25rem] border border-[#173E2D]/15 p-5 sm:p-8 lg:p-10 shadow-[0_32px_80px_-20px_rgba(23,62,45,0.35)] text-[#252820]"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#173E2D]/12">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52574A]">
                  {project.projectType}
                </span>
                <span aria-hidden="true" className="text-[#173E2D]/30">
                  ·
                </span>
                <span
                  style={{ backgroundColor: project.badgeBg }}
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-[#173E2D] ring-1 ring-[#173E2D]/10"
                >
                  {project.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF4E6] px-4 py-2 text-xs font-semibold text-[#173E2D] ring-1 ring-[#173E2D]/18 transition-colors hover:bg-[#D9DFC9]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173E2D] cursor-pointer"
              >
                <span>Close</span>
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

            {/* Header */}
            <div className="mt-6">
              <span className="font-display-serif text-3xl sm:text-4xl italic font-bold text-[#173E2D]/55">
                {project.number}
              </span>
              <h3
                id="case-study-title"
                className="mt-1.5 text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#252820]"
              >
                {project.title}
              </h3>
              <p className="mt-3 max-w-2xl text-base sm:text-lg leading-[1.6] text-[#252820]/82">
                {project.overview}
              </p>
            </div>

            {/* Artwork Showcase */}
            <div className="mt-6 overflow-hidden rounded-2xl sm:rounded-3xl border border-[#173E2D]/12 shadow-[0_16px_36px_-18px_rgba(23,62,45,0.22)]">
              <div className="aspect-[16/10] w-full">
                {Artwork ? <Artwork /> : null}
              </div>
            </div>

            {/* Available Details */}
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#FAF4E6]/85 p-5 ring-1 ring-[#173E2D]/10">
                <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#173E2D]">
                  Design Direction
                </h4>
                <p className="mt-2.5 text-sm sm:text-[0.94rem] leading-[1.65] text-[#252820]/82">
                  {project.designDirection}
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAF4E6]/85 p-5 ring-1 ring-[#173E2D]/10">
                <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#173E2D]">
                  Focus Areas
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2 list-none p-0 m-0">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EBD5] px-3 py-1 text-xs font-medium text-[#252820] ring-1 ring-[#173E2D]/12"
                    >
                      <span
                        style={{ backgroundColor: project.accentColor }}
                        className="h-1.5 w-1.5 rounded-full"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Honest Exploration Note + Back Button */}
            <div className="mt-6 rounded-2xl bg-[#D9DFC9]/60 p-4 sm:p-5 ring-1 ring-[#173E2D]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm leading-relaxed text-[#252820]/82">
                {project.explorationNote}
              </p>

              <button
                type="button"
                onClick={onClose}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#173E2D] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F5EBD5] transition-colors hover:bg-[#1E4F39] cursor-pointer"
              >
                <span>Back to Explorations</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
