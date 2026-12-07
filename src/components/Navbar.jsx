import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', href: '#hero', id: 'home' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Our Work', href: '#work', id: 'work' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onNavigateAction }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const threshold = window.innerHeight * 0.38;
      const contactEl = document.getElementById('contact');
      const aboutEl = document.getElementById('about');
      const workEl = document.getElementById('work');
      const servicesEl = document.getElementById('services');

      if (contactEl && contactEl.getBoundingClientRect().top <= threshold) {
        setActiveId('contact');
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= threshold) {
        setActiveId('about');
      } else if (workEl && workEl.getBoundingClientRect().top <= threshold) {
        setActiveId('work');
      } else if (servicesEl && servicesEl.getBoundingClientRect().top <= threshold) {
        setActiveId('services');
      } else if (window.scrollY < 260) {
        setActiveId('home');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    setActiveId(item.id);
    setMobileOpen(false);

    if (item.id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (
      item.id === 'services' ||
      item.id === 'work' ||
      item.id === 'about' ||
      item.id === 'contact'
    ) {
      document.getElementById(item.id)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      return;
    }

    onNavigateAction?.(item.label);
  };

  const handleStartProject = () => {
    setMobileOpen(false);
    setActiveId('contact');
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? 'py-2.5 sm:py-3'
          : 'py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? 'bg-[#FAF4E6]/95 px-4 py-2 sm:px-5 sm:py-2.5 shadow-[0_12px_32px_-12px_rgba(37,40,32,0.12)] ring-1 ring-[#173E2D]/12'
              : 'bg-transparent px-1 py-1'
          }`}
        >
          {/* Left: Official OnMimi.Co Wordmark */}
          <BrandLogo />

          {/* Right: Desktop Navigation Links + Animated Contact Button */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-8">
            <ul className="flex items-center gap-6 xl:gap-7 list-none m-0 p-0">
              {NAV_LINKS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.12 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item)}
                      className={`group relative inline-flex items-center py-1.5 text-[0.9375rem] font-medium tracking-[-0.01em] transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D] ${
                        isActive
                          ? 'text-[#173E2D] font-semibold'
                          : 'text-[#252820]/78 hover:text-[#173E2D]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#D98B5F] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'w-full opacity-100'
                            : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                        }`}
                      />
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            {/* Tasteful Animated Contact CTA Button */}
            <motion.button
              type="button"
              onClick={handleStartProject}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#173E2D] px-5 py-2.5 text-sm font-semibold tracking-[-0.01em] text-[#F5EBD5] shadow-[0_10px_24px_-12px_rgba(23,62,45,0.45)] transition-all duration-300 hover:bg-[#1E4F39] hover:shadow-[0_14px_28px_-12px_rgba(23,62,45,0.52)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#E9B95E] transition-transform duration-300 group-hover:scale-125"
              />
              <span>Start a Project</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path
                  d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2.5">
            <motion.button
              type="button"
              onClick={handleStartProject}
              whileTap={{ scale: 0.96 }}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#173E2D] px-4 py-2 text-xs font-semibold text-[#F5EBD5] shadow-sm cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E9B95E]" />
              <span>Start a Project</span>
            </motion.button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF4E6] text-[#173E2D] ring-1 ring-[#173E2D]/15 shadow-sm transition-colors hover:bg-[#D9DFC9]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173E2D] cursor-pointer"
            >
              <div className="relative h-4 w-5">
                <span
                  className={`absolute left-0 block h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                    mobileOpen ? 'top-[7px] rotate-45' : 'top-[2px]'
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] block h-[2px] w-5 rounded-full bg-current transition-all duration-200 ${
                    mobileOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                    mobileOpen ? 'top-[7px] -rotate-45' : 'top-[12px]'
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 overflow-hidden rounded-3xl bg-[#FAF4E6] p-5 shadow-[0_24px_48px_-14px_rgba(23,62,45,0.18)] ring-1 ring-[#173E2D]/12 lg:hidden"
            >
              <ul className="flex flex-col gap-1 list-none m-0 p-0">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.25 }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#D9DFC9]/65 text-[#173E2D] font-semibold'
                            : 'text-[#252820] hover:bg-[#F5EBD5]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isActive ? 'bg-[#D98B5F]' : 'bg-[#173E2D]/20'
                          }`}
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-4 pt-4 border-t border-[#173E2D]/10">
                <button
                  type="button"
                  onClick={handleStartProject}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#173E2D] px-5 py-3.5 text-sm font-semibold text-[#F5EBD5] shadow-md transition-colors hover:bg-[#1E4F39] cursor-pointer"
                >
                  <span className="h-2 w-2 rounded-full bg-[#E9B95E]" />
                  <span>Start a Project</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
