import { Suspense, lazy, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECT_CATEGORIES, PROJECTS_DATA } from '../data/projectsData';
import { PORTFOLIO_ARTWORKS } from './illustrations/PortfolioArtworks';

const ProjectDetailModal = lazy(() => import('./ProjectDetailModal'));

const ASYMMETRIC_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-12',
];

/**
 * Mission 03 — Refined Editorial Portfolio (Selected Explorations).
 * Uses neutral descriptive titles and an understated "Independent Exploration"
 * label, working category filters, and an accessible detail modal.
 */
export default function WorkSection() {
  const [selectedCategory, setSelectedCategory] = useState('All Work');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Work') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const isAllWork = selectedCategory === 'All Work';

  return (
    <section
      id="work"
      aria-labelledby="work-intro-heading"
      className="scroll-mt-24 relative z-10 w-full bg-[#F5EBD5] pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16"
    >
      {/* Top Hairline Divider */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="h-px w-full bg-[#173E2D]/10" />
      </div>

      {/* SECTION INTRODUCTION */}
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-18 lg:px-10 lg:pt-22">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10 border-b border-[#173E2D]/10">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 inline-flex items-center gap-2.5 rounded-full bg-[#D9DFC9]/65 px-3.5 py-1.5 ring-1 ring-[#173E2D]/12"
            >
              <span className="h-2 w-2 rounded-full bg-[#173E2D]" />
              <span className="text-[0.6875rem] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#173E2D]">
                SELECTED EXPLORATIONS
              </span>
            </motion.div>

            <motion.h2
              id="work-intro-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.2rem,4.7vw,4.2rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#252820]"
            >
              Imagination.{' '}
              <span className="font-display-serif italic font-bold text-[#173E2D]">
                Built with purpose.
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:pb-1"
          >
            <p className="max-w-md text-base sm:text-lg leading-[1.65] text-[#252820]/80">
              A collection of creative explorations where design, technology and
              imagination come together.
            </p>
          </motion.div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="pt-7 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-3.5 py-2 text-xs sm:text-[0.8125rem] font-semibold tracking-[-0.01em] transition-colors duration-250 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173E2D] ${
                    isActive
                      ? 'text-[#F5EBD5]'
                      : 'bg-[#FAF4E6]/85 text-[#252820]/75 ring-1 ring-[#173E2D]/12 hover:bg-[#D9DFC9]/65 hover:text-[#173E2D]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-full bg-[#173E2D] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium text-[#52574A]">
            {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? 'Exploration' : 'Explorations'}
          </span>
        </div>

        {/* Asymmetric Editorial Project Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const Artwork = PORTFOLIO_ARTWORKS[project.id];
              const isPanoramic = isAllWork && idx === 4;
              const colSpan = isAllWork
                ? ASYMMETRIC_SPANS[idx] || 'lg:col-span-6'
                : 'lg:col-span-8 lg:col-start-3';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ backgroundColor: project.cardBg }}
                  className={`${colSpan} group relative flex flex-col overflow-hidden rounded-[1.75rem] lg:rounded-[2.15rem] border border-[#173E2D]/12 shadow-[0_18px_46px_-22px_rgba(23,62,45,0.14)] transition-shadow duration-400 hover:shadow-[0_26px_56px_-20px_rgba(23,62,45,0.22)] ${
                    isPanoramic ? 'lg:grid lg:grid-cols-12 lg:items-center' : ''
                  }`}
                >
                  {/* Visual Artwork Stage */}
                  <div
                    className={`relative overflow-hidden ${
                      isPanoramic
                        ? 'lg:col-span-7 lg:h-full min-h-[250px] sm:min-h-[310px]'
                        : 'aspect-[16/10.5] w-full'
                    }`}
                  >
                    <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                      {Artwork ? <Artwork /> : null}
                    </div>
                  </div>

                  {/* Editorial Card Copy */}
                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                      isPanoramic ? 'lg:col-span-5 lg:p-10' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.13em] text-[#52574A]">
                          {project.projectType}
                        </span>
                        <span
                          style={{ backgroundColor: project.badgeBg }}
                          className="inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold text-[#173E2D] ring-1 ring-[#173E2D]/10"
                        >
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-[#252820]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-[0.95rem] leading-[1.6] text-[#252820]/78">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#173E2D]/10 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="group/btn inline-flex items-center gap-2.5 text-sm font-semibold text-[#173E2D] transition-colors hover:text-[#D98B5F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D] cursor-pointer"
                      >
                        <span>Explore Project</span>
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#173E2D] text-[#F5EBD5] transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:bg-[#1E4F39]">
                          <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                            <path
                              d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </button>

                      <span className="font-display-serif text-xl italic font-bold text-[#173E2D]/35">
                        {project.number}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Restrained Portfolio Ending Transition */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-16 text-center font-display-serif text-xl sm:text-2xl italic font-semibold text-[#173E2D]/85"
        >
          Every great project starts with a possibility.
        </motion.p>
      </div>

      {/* Project Detail Modal */}
      <Suspense fallback={null}>
        <ProjectDetailModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </Suspense>
    </section>
  );
}
