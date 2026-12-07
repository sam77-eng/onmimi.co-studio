import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES_DATA } from '../data/servicesData';
import ServiceCard from './ServiceCard';

gsap.registerPlugin(ScrollTrigger);

/**
 * Mission 02 — The Creative Universe (Stacked Scrolling Services Experience).
 * Desktop (>=1024px): Pins the card deck stage with GSAP ScrollTrigger and stacks
 * each card (01 -> 05) smoothly over the previous one while scaling earlier cards back.
 * Tablet & Mobile (<1024px) or reduced-motion: Renders naturally stacked cards.
 */
export default function ServicesSection({ onExploreService }) {
  const sectionRef = useRef(null);
  const pinStageRef = useRef(null);
  const cardRefs = useRef([]);
  const scrollTriggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPrefersReduced(e.matches);
    setPrefersReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      setActiveIndex(0);
      return;
    }

    let cancelled = false;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const cards = cardRefs.current.filter(Boolean);
      if (cards.length < 2 || !pinStageRef.current) return;

      const getEnterY = () => Math.max(window.innerHeight * 0.95, 760);

      // Build a paused timeline FIRST so it never auto-plays before ScrollTrigger binds
      const tl = gsap.timeline({ paused: true });

      // Ensure exact initial stacked layout at progress = 0 (Card 01 active, 02..05 below viewport)
      cards.forEach((card, idx) => {
        gsap.set(card, {
          y: idx === 0 ? 0 : getEnterY(),
          scale: 1,
          opacity: 1,
          transformOrigin: '50% 0%',
          zIndex: (idx + 1) * 10,
          pointerEvents: idx === 0 ? 'auto' : 'none',
        });
      });

      const HOLD = 0.2;
      const TRANSITION = 1.0;
      const STEP = HOLD + TRANSITION; // 1.2 per chapter

      for (let i = 1; i < cards.length; i++) {
        const stepLabel = `card-${i}`;
        tl.to({}, { duration: HOLD });
        tl.addLabel(stepLabel);

        // Incoming card enters cleanly from below viewport over the previous card
        tl.fromTo(
          cards[i],
          { y: getEnterY },
          {
            y: 0,
            duration: TRANSITION,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          stepLabel
        );

        // Earlier cards subtly scale down and tuck behind from the top edge
        for (let prev = 0; prev < i; prev++) {
          const depth = i - prev;
          const peekY = -(Math.min(depth, 3) * 12);
          const backScale = Math.max(0.88, 1 - depth * 0.032);
          const backOpacity = Math.max(0.38, 1 - depth * 0.14);

          tl.to(
            cards[prev],
            {
              y: peekY,
              scale: backScale,
              opacity: backOpacity,
              duration: TRANSITION,
              ease: 'power2.inOut',
            },
            stepLabel
          );
        }
      }

      // Brief final rest on Card 05 before releasing pin
      tl.to({}, { duration: 0.25 });

      const syncActiveFromTimeline = () => {
        const t = tl.time();
        // Flip active chapter as the incoming card reaches halfway up (0.5 into transition)
        let current = 0;
        for (let i = 1; i < cards.length; i++) {
          const midpoint = (i - 1) * STEP + HOLD + TRANSITION * 0.5;
          if (t >= midpoint) {
            current = i;
          }
        }
        setActiveIndex((prev) => (prev !== current ? current : prev));
        cards.forEach((card, idx) => {
          card.style.pointerEvents = idx === current ? 'auto' : 'none';
        });
      };

      const st = ScrollTrigger.create({
        animation: tl,
        trigger: pinStageRef.current,
        start: 'top top',
        end: () => `+=${Math.max(window.innerHeight * 3.6, 2600)}`,
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: syncActiveFromTimeline,
        onRefresh: syncActiveFromTimeline,
      });

      scrollTriggerRef.current = st;
      tl.eventCallback('onUpdate', syncActiveFromTimeline);
      syncActiveFromTimeline();

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }

      return () => {
        st.kill();
        tl.kill();
        scrollTriggerRef.current = null;
      };
    });

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, [prefersReduced]);

  const handleChapterJump = (index) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    // Total duration = 4 * 1.2 + 0.25 = 5.05; settled times for Cards 01..05:
    const settledTimes = [0, 1.2, 2.4, 3.6, 4.8];
    const targetProgress = Math.min(1, (settledTimes[index] ?? 0) / 5.05);
    const targetY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="scroll-mt-24 relative z-10 w-full bg-[#F5EBD5] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-24 lg:pb-20"
    >
      {/* Subtle Top Editorial Divider */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="h-px w-full bg-[#173E2D]/10" />
      </div>

      {/* SECTION INTRODUCTION */}
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 sm:pt-18 sm:pb-12 lg:px-10 lg:pt-20 lg:pb-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 inline-flex items-center gap-2.5 rounded-full bg-[#D9DFC9]/65 px-3.5 py-1.5 ring-1 ring-[#173E2D]/12"
            >
              <span className="h-2 w-2 rounded-full bg-[#D98B5F]" />
              <span className="text-[0.6875rem] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#173E2D]">
                WHAT WE DO
              </span>
            </motion.div>

            <motion.h2
              id="services-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.2rem,4.6vw,4.1rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#252820]"
            >
              We make things{' '}
              <span className="font-display-serif italic font-bold text-[#173E2D]">
                happen.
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
              Different disciplines. One creative universe. Everything your brand
              needs to move forward.
            </p>
          </motion.div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* DESKTOP STACKED PINNED CARD DECK (>=1024px)                         */}
      {/* =================================================================== */}
      {!prefersReduced && (
        <div
          ref={pinStageRef}
          className="hidden lg:flex relative min-h-[100svh] w-full flex-col justify-center overflow-hidden pt-20 pb-5"
        >
          <div className="mx-auto w-full max-w-6xl xl:max-w-7xl px-6 lg:px-10">
            {/* Interactive Chapter Progress Bar */}
            <div className="mb-9 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {SERVICES_DATA.map((service, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleChapterJump(idx)}
                      aria-label={`Jump to ${service.number} ${service.category}`}
                      aria-current={isActive ? 'step' : undefined}
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-[#173E2D] text-[#F5EBD5] shadow-sm'
                          : 'bg-[#FAF4E6]/80 text-[#252820]/65 ring-1 ring-[#173E2D]/12 hover:bg-[#D9DFC9]/65 hover:text-[#173E2D]'
                      }`}
                    >
                      <span>{service.number}</span>
                      <span className="hidden xl:inline">{service.category}</span>
                    </button>
                  );
                })}
              </div>

              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#173E2D]/75">
                Chapter {SERVICES_DATA[activeIndex]?.number} / 05
              </div>
            </div>

            {/* Card Stack Viewport Container */}
            <div className="relative h-[515px] xl:h-[565px] w-full">
              {SERVICES_DATA.map((service, idx) => (
                <div
                  key={service.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  style={{
                    zIndex: (idx + 1) * 10,
                  }}
                  className="absolute inset-0 will-change-transform"
                >
                  <ServiceCard
                    service={service}
                    onExploreService={onExploreService}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TABLET, MOBILE, OR REDUCED-MOTION STACKED CARDS                     */}
      {/* =================================================================== */}
      <div
        className={`mx-auto flex max-w-3xl lg:max-w-6xl flex-col gap-6 px-4 sm:gap-8 sm:px-6 lg:px-10 ${
          prefersReduced ? '' : 'lg:hidden'
        }`}
      >
        {SERVICES_DATA.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onExploreService={onExploreService}
            isMobile
          />
        ))}
      </div>
    </section>
  );
}
