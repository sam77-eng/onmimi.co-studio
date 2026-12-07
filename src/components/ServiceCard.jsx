import { motion } from 'framer-motion';
import { SERVICE_ILLUSTRATIONS } from './illustrations/ServiceIllustrations';

/**
 * Individual signature service card for Mission 02 — The Creative Universe.
 * Uses a solid warm paper background tint so stacked cards cleanly occlude
 * cards behind them during ScrollTrigger pinning.
 */
export default function ServiceCard({ service, onExploreService, isMobile = false }) {
  const Illustration = SERVICE_ILLUSTRATIONS[service.id];

  const cardInner = (
    <article
      aria-labelledby={`service-title-${service.id}`}
      style={{ backgroundColor: service.cardBg }}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.75rem] lg:rounded-[2.25rem] border border-[#173E2D]/14 p-6 sm:p-8 lg:p-8 xl:p-11 shadow-[0_26px_60px_-20px_rgba(23,62,45,0.16),0_4px_16px_-6px_rgba(37,40,32,0.06)]"
    >
      {/* Subtle Paper Grain & Warm Corner Highlight Inside Card */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        style={{ backgroundColor: service.accentColor }}
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-[0.08] blur-3xl"
      />

      {/* Top Metadata Strip (Remains visible when card peeks behind next stacked card) */}
      <div className="relative z-10 flex items-center justify-between gap-4 pb-4 lg:pb-5 border-b border-[#173E2D]/10">
        <div className="flex items-center gap-3">
          <span
            style={{ backgroundColor: service.badgeBg }}
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#173E2D] ring-1 ring-[#173E2D]/10"
          >
            <span
              style={{ backgroundColor: service.accentColor }}
              className="h-1.5 w-1.5 rounded-full"
            />
            {service.category}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="font-display-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold italic leading-none tracking-[-0.03em] text-[#173E2D]/22 select-none"
        >
          {service.number}
        </span>
      </div>

      {/* Main Two-Column Content Grid */}
      <div className="relative z-10 mt-4 lg:mt-5 grid flex-1 grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8 xl:gap-10">
        {/* Left: Oversized Number + Headline + Description + Services + Explore Link */}
        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start text-left">
          <div className="flex items-baseline gap-3.5">
            <span className="font-display-serif text-4xl sm:text-5xl lg:text-[3rem] xl:text-[3.5rem] font-bold italic leading-none tracking-[-0.03em] text-[#173E2D]">
              {service.number}
            </span>
            <span className="h-[2px] w-8 rounded-full bg-[#D98B5F]/75" />
          </div>

          <h3
            id={`service-title-${service.id}`}
            className="mt-2.5 text-[clamp(1.5rem,2.55vw,2.4rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#252820]"
          >
            {service.headline}
          </h3>

          <p className="mt-3 max-w-xl text-sm sm:text-base lg:text-[0.98rem] xl:text-[1.03rem] leading-[1.58] text-[#252820]/78">
            {service.description}
          </p>

          {/* 6-Item Discipline List */}
          <ul className="mt-4 lg:mt-5 grid w-full max-w-xl grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0 m-0">
            {service.services.map((item) => (
              <li
                key={item}
                style={{ backgroundColor: service.pillBg }}
                className="flex items-center gap-2.5 rounded-xl px-3.5 py-1.5 xl:py-2 text-[0.82rem] sm:text-sm font-medium text-[#252820] ring-1 ring-[#173E2D]/10"
              >
                <span
                  style={{ backgroundColor: service.accentColor }}
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Explore Action Link */}
          <div className="mt-5 xl:mt-6">
            <button
              type="button"
              onClick={() => onExploreService?.(service)}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#173E2D] px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-[-0.01em] text-[#F5EBD5] shadow-[0_10px_22px_-10px_rgba(23,62,45,0.45)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#1E4F39] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D] cursor-pointer"
            >
              <span>{service.exploreLabel}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="h-3.5 w-3.5 text-[#E9B95E] transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Right: Bespoke 3D Cartoon Illustration */}
        <div className="order-1 lg:order-2 lg:col-span-5 flex items-center justify-center">
          <div className="w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[380px]">
            {Illustration ? <Illustration /> : null}
          </div>
        </div>
      </div>
    </article>
  );

  if (isMobile) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
      >
        {cardInner}
      </motion.div>
    );
  }

  return cardInner;
}
