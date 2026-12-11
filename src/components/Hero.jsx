import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WalkingMIllustration from './WalkingMIllustration';
import ScrollIndicator from './ScrollIndicator';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onExploreClick, onTalkClick }) {
  const sectionRef = useRef(null);
  const copyColRef = useRef(null);
  const visualColRef = useRef(null);
  const underlinePathRef = useRef(null);
  const underlineAccentRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Animated editorial underline & motion trail under "extraordinary."
      if (underlinePathRef.current) {
        const len = underlinePathRef.current.getTotalLength();
        gsap.set(underlinePathRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(underlinePathRef.current, {
          strokeDashoffset: 0,
          duration: 0.95,
          delay: 0.68,
          ease: 'power2.inOut',
        });
      }

      if (underlineAccentRef.current) {
        const len2 = underlineAccentRef.current.getTotalLength();
        gsap.set(underlineAccentRef.current, {
          strokeDasharray: len2,
          strokeDashoffset: len2,
        });
        gsap.to(underlineAccentRef.current, {
          strokeDashoffset: 0,
          duration: 0.75,
          delay: 0.9,
          ease: 'power2.out',
        });
      }

      // Subtle 2D ScrollTrigger parallax on desktop without sticky-transform conflicts
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });

        tl.to(copyColRef.current, { y: -22, ease: 'none' }, 0).to(
          visualColRef.current,
          { y: -14, ease: 'none' },
          0
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollInvitation = () => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: Math.max(180, maxScroll),
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] w-full bg-[#F5EBD5] overflow-x-clip"
    >
      {/* Subtle Tactile Warm Paper Texture & Editorial Atmospheric Accents */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-28 top-12 h-[420px] w-[420px] rounded-full bg-[#D9DFC9]/45 blur-3xl" />
        <div className="absolute -left-24 bottom-24 h-[340px] w-[340px] rounded-full bg-[#E9B95E]/15 blur-3xl" />
      </div>

      {/* Hero Viewport Frame */}
      <div className="relative z-10 flex min-h-[100svh] flex-col justify-between pt-20 pb-5 sm:pt-24 sm:pb-7 lg:pt-24 lg:pb-8">
        <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 sm:px-6 lg:px-10">
          <div className="grid w-full grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN: Oversized Editorial Typography + Description + CTAs */}
            <div
              ref={copyColRef}
              className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start text-left"
            >
              {/* Subtle Studio Category Pill */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mb-4 sm:mb-5 inline-flex items-center gap-2.5 rounded-full bg-[#D9DFC9]/65 px-3.5 py-1.5 ring-1 ring-[#173E2D]/12"
              >
                <span className="h-2 w-2 rounded-full bg-[#173E2D] animate-pulse-dot" />
                <span className="text-[0.6875rem] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#173E2D]">
                  Creative Technology &amp; Growth Studio
                </span>
              </motion.div>

              {/* Oversized Line-by-Line Animated Headline */}
              <h1
                id="hero-heading"
                className="w-full tracking-[-0.035em] text-[#252820]"
              >
                <span className="sr-only">Onmimi Co Studio — </span>
                <span className="block overflow-hidden pb-0.5">
                  <motion.span
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block text-[clamp(2.15rem,4.7vw,4.5rem)] font-extrabold leading-[1.06]"
                  >
                    Ideas deserve to be
                  </motion.span>
                </span>

                <span className="relative mt-0.5 inline-block overflow-visible pb-2.5 sm:pb-3.5">
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.36,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="font-display-serif block text-[clamp(2.55rem,5.75vw,5.3rem)] font-bold italic leading-[1.03] tracking-[-0.025em] text-[#173E2D]"
                    >
                      extraordinary.
                    </motion.span>
                  </span>

                  {/* Tasteful Animated Editorial Underline & Motion Trail */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 420 26"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-0.5 left-0 h-4 w-[95%] sm:h-5"
                  >
                    <path
                      ref={underlinePathRef}
                      d="M 4 15 Q 155 4 412 13"
                      stroke="#D98B5F"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <path
                      ref={underlineAccentRef}
                      d="M 44 22 Q 190 14 340 19"
                      stroke="#E9B95E"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      opacity="0.86"
                    />
                  </svg>
                </span>
              </h1>

              {/* Supporting Description */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.78, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 sm:mt-5 max-w-[34rem] text-[0.98rem] sm:text-lg lg:text-[1.15rem] font-normal leading-[1.65] text-[#252820]/80"
              >
                We dream, design and develop digital experiences that move
                businesses forward.
              </motion.p>

              {/* Primary & Secondary CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 sm:mt-8 flex w-full flex-col sm:flex-row sm:w-auto items-stretch sm:items-center gap-3.5 sm:gap-4"
              >
                {/* Primary CTA: Explore Our Universe */}
                <motion.button
                  type="button"
                  onClick={() => {
                    handleScrollInvitation();
                    onExploreClick?.();
                  }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-[#173E2D] px-6 py-3.5 sm:px-7 sm:py-4 text-[0.9375rem] font-semibold tracking-[-0.01em] text-[#F5EBD5] shadow-[0_12px_26px_-12px_rgba(23,62,45,0.42)] transition-all duration-300 hover:bg-[#1E4F39] hover:shadow-[0_16px_30px_-12px_rgba(23,62,45,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D] cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F5EBD5]/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative">Explore Our Universe</span>
                  <span
                    aria-hidden="true"
                    className="relative inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F5EBD5]/15 text-[#E9B95E] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                  >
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
                </motion.button>

                {/* Secondary CTA: Let's Talk */}
                <motion.button
                  type="button"
                  onClick={onTalkClick}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FAF4E6] px-6 py-3.5 sm:px-7 sm:py-4 text-[0.9375rem] font-semibold tracking-[-0.01em] text-[#173E2D] ring-1 ring-[#173E2D]/20 shadow-[0_8px_18px_-12px_rgba(37,40,32,0.12)] transition-all duration-300 hover:bg-[#E7ECD9]/80 hover:ring-[#173E2D]/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D] cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#D98B5F] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125"
                  />
                  <span>Let&apos;s Talk</span>
                </motion.button>
              </motion.div>
            </div>

            {/* RIGHT COLUMN: Original 3D Walking M Cartoon Illustration */}
            <div
              ref={visualColRef}
              className="order-1 lg:order-2 lg:col-span-5 flex items-center justify-center"
            >
              <WalkingMIllustration />
            </div>
          </div>
        </div>

        {/* Bottom Scroll Invitation Bar */}
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-4 sm:px-6 lg:px-10">
          <ScrollIndicator onScrollClick={handleScrollInvitation} />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.15 }}
            className="hidden sm:flex items-center gap-2.5 text-xs font-medium text-[#52574A]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D98B5F]" />
            <span>Founded by Sam &amp; Vamshi</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
