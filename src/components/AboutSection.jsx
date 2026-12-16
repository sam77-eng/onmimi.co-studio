import { motion } from 'framer-motion';
import {
  APPROACH_STAGES,
  FOUNDERS_DATA,
  OUR_STORY_PARAGRAPHS,
  PHILOSOPHY_CARDS,
} from '../data/foundersData';

function FounderPortrait({ founder }) {
  if (founder.photoSrc) {
    return (
      <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[1.5rem] bg-[#EBDDBB] ring-1 ring-[#173E2D]/12 shadow-[0_18px_40px_-18px_rgba(23,62,45,0.22)]">
        <img
          src={founder.photoSrc}
          alt={founder.photoAlt}
          width={800}
          height={880}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`${founder.name} portrait placeholder awaiting official photograph`}
      className="relative flex aspect-[4/4.4] w-full flex-col items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#EFE5CE] p-6 text-center ring-1 ring-[#173E2D]/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        style={{ backgroundColor: founder.accentColor }}
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-[0.1] blur-2xl"
      />
      <div className="relative z-10 flex flex-col items-center">
        <div
          style={{ borderColor: founder.accentColor }}
          className="flex h-24 w-24 items-center justify-center rounded-full border-2 bg-[#FAF4E6] shadow-sm"
        >
          <span className="font-display-serif italic text-3xl font-bold text-[#173E2D]">
            {founder.initials}
          </span>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#FAF4E6] px-3.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#173E2D] ring-1 ring-[#173E2D]/12">
          <span
            style={{ backgroundColor: founder.accentColor }}
            className="h-1.5 w-1.5 rounded-full"
          />
          Official Portrait Pending
        </span>
        <p className="mt-2 max-w-[14rem] text-xs leading-relaxed text-[#52574A]">
          Real photograph of {founder.name} will be framed here once provided.
        </p>
      </div>
    </div>
  );
}

/**
 * Mission 04 — Founders & Story: The People Behind the Ideas.
 * Implements Introduction, Founders (Bhukya Sam & Jurru Vanshi), Our Story,
 * How We Think (4 philosophy cards), Our Approach (4 stages), and Connect.
 */
export default function AboutSection({ onSocialPlaceholderClick }) {
  return (
    <section
      id="about"
      aria-labelledby="about-intro-heading"
      className="scroll-mt-24 relative z-10 w-full bg-[#F5EBD5] pt-8 sm:pt-12 pb-20 sm:pb-28"
    >
      {/* Hairline Divider */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="h-px w-full bg-[#173E2D]/10" />
      </div>

      {/* =================================================================== */}
      {/* SECTION 01 — INTRODUCTION                                           */}
      {/* =================================================================== */}
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-18 lg:px-10 lg:pt-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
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
                THE PEOPLE BEHIND THE IDEAS
              </span>
            </motion.div>

            <motion.h2
              id="about-intro-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.2rem,4.7vw,4.2rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#252820]"
            >
              Two minds.{' '}
              <span className="font-display-serif italic font-bold text-[#173E2D]">
                One creative universe.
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
              Onmimi.Co is an independent international Creative Technology &amp;
              Growth Studio founded by Bhukya Sam and Vamshi (Jurru Vamshi),
              partnering with startups, founders, e-commerce brands, creators,
              and growing businesses worldwide.
            </p>
          </motion.div>
        </div>

        {/* ================================================================= */}
        {/* SECTION 02 — FOUNDERS (Side-by-side Desktop, Stacked Mobile)      */}
        {/* ================================================================= */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-10">
          {FOUNDERS_DATA.map((founder, idx) => (
            <motion.article
              key={founder.id}
              aria-labelledby={`founder-name-${founder.id}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ backgroundColor: founder.cardBg }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#173E2D]/13 p-6 sm:p-8 lg:p-9 shadow-[0_22px_54px_-22px_rgba(23,62,45,0.16)]"
            >
              <div>
                <FounderPortrait founder={founder} />

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ backgroundColor: founder.badgeBg }}
                    className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-[#173E2D] ring-1 ring-[#173E2D]/10"
                  >
                    <span
                      style={{ backgroundColor: founder.accentColor }}
                      className="h-1.5 w-1.5 rounded-full"
                    />
                    {founder.role}
                  </span>

                  <span className="font-display-serif text-2xl italic font-bold text-[#173E2D]/35">
                    {founder.number}
                  </span>
                </div>

                <h3
                  id={`founder-name-${founder.id}`}
                  className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#252820]"
                >
                  {founder.name}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-[1.68] text-[#252820]/82">
                  {founder.description}
                </p>

                {/* Expertise Tags */}
                <div className="mt-6">
                  <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#52574A]">
                    Core Expertise
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2 list-none p-0 m-0">
                    {founder.expertise.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full bg-[#F5EBD5]/90 px-3 py-1.5 text-xs font-medium text-[#252820] ring-1 ring-[#173E2D]/10"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* SECTION 06 — CONNECT WITH THE FOUNDERS */}
              <div className="mt-7 pt-5 border-t border-[#173E2D]/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52574A]">
                  Connect
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  {founder.githubUrl && (
                    <a
                      href={founder.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${founder.githubLabel} (opens in a new tab)`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAF4E6] px-4 py-2 text-xs font-semibold text-[#173E2D] ring-1 ring-[#173E2D]/18 transition-colors hover:bg-[#D9DFC9]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173E2D]"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3.5 w-3.5 shrink-0"
                      >
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      <span>{founder.githubLabel}</span>
                    </a>
                  )}

                  {founder.instagramUrl ? (
                    <a
                      href={founder.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Connect with ${founder.name} on Instagram (${founder.instagramHandle}, opens in a new tab)`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#173E2D] px-4 py-2 text-xs font-semibold text-[#F5EBD5] transition-colors hover:bg-[#1E4F39] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173E2D]"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-3.5 w-3.5 shrink-0"
                      >
                        <rect
                          x="2.75"
                          y="2.75"
                          width="18.5"
                          height="18.5"
                          rx="5.5"
                          stroke="currentColor"
                          strokeWidth="1.9"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="4.25"
                          stroke="currentColor"
                          strokeWidth="1.9"
                        />
                        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                      </svg>
                      <span>Instagram · {founder.instagramHandle}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSocialPlaceholderClick?.(founder.name)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAF4E6] px-4 py-2 text-xs font-semibold text-[#173E2D] ring-1 ring-[#173E2D]/16 transition-colors hover:bg-[#D9DFC9]/65 cursor-pointer"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D98B5F]" />
                      <span>Instagram · Handle Pending</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* ================================================================= */}
        {/* SECTION 03 — OUR STORY                                            */}
        {/* ================================================================= */}
        <div className="mt-20 sm:mt-28 rounded-[2rem] lg:rounded-[2.5rem] bg-[#FAF4E6] border border-[#173E2D]/12 p-6 sm:p-10 lg:p-14 shadow-[0_24px_60px_-24px_rgba(23,62,45,0.12)]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#D98B5F]">
                OUR STORY
              </p>
              <h3 className="mt-3 text-[clamp(1.85rem,3.4vw,2.9rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#252820]">
                Built on curiosity.{' '}
                <span className="font-display-serif italic font-bold text-[#173E2D]">
                  Driven by possibility.
                </span>
              </h3>

              {/* Subtle 3D-Inspired Dual-Mind Studio Sculpture */}
              <div className="mt-8 flex items-center gap-5">
                <div className="relative flex h-24 w-36 items-center">
                  <div
                    style={{
                      background:
                        'radial-gradient(circle at 32% 28%, #347656 0%, #173E2D 65%, #0B2217 100%)',
                    }}
                    className="animate-float-slow h-16 w-16 rounded-full shadow-[0_14px_26px_-10px_rgba(23,62,45,0.35)]"
                  />
                  <div
                    style={{
                      background:
                        'radial-gradient(circle at 32% 28%, #F7C7AB 0%, #D98B5F 60%, #A35830 100%)',
                    }}
                    className="animate-float-reverse -ml-5 h-16 w-16 rounded-full shadow-[0_14px_26px_-10px_rgba(217,139,95,0.4)] ring-4 ring-[#FAF4E6]"
                  />
                  <div
                    style={{
                      background:
                        'radial-gradient(circle at 32% 28%, #FFF5D4 0%, #E9B95E 65%, #B88224 100%)',
                    }}
                    className=" -ml-3 h-7 w-7 rounded-full shadow-sm ring-2 ring-[#FAF4E6]"
                  />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52574A]">
                  Creativity + Technology
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {OUR_STORY_PARAGRAPHS.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`leading-[1.72] ${
                    idx === 0
                      ? 'text-lg sm:text-xl font-semibold text-[#173E2D]'
                      : 'text-base sm:text-[1.0625rem] text-[#252820]/82'
                  }`}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* SECTION 04 — HOW WE THINK                                         */}
        {/* ================================================================= */}
        <div className="mt-20 sm:mt-28">
          <div className="max-w-2xl">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#D98B5F]">
              HOW WE THINK
            </p>
            <h3 className="mt-2 text-[clamp(1.85rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#252820]">
              Different minds.{' '}
              <span className="font-display-serif italic font-bold text-[#173E2D]">
                Shared standards.
              </span>
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_CARDS.map((card, idx) => (
              <motion.article
                key={card.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                style={{ backgroundColor: card.bg }}
                className="flex flex-col justify-between rounded-[1.75rem] border border-[#173E2D]/13 p-6 sm:p-7 shadow-[0_14px_34px_-18px_rgba(23,62,45,0.14)] transition-shadow duration-300 hover:shadow-[0_22px_44px_-18px_rgba(23,62,45,0.2)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display-serif text-3xl italic font-bold text-[#173E2D]">
                      {card.number}
                    </span>
                    <span
                      style={{ backgroundColor: card.accent }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                  </div>
                  <h4 className="mt-5 text-xl font-extrabold tracking-[-0.02em] text-[#252820]">
                    {card.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#252820]/80">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* ================================================================= */}
        {/* SECTION 05 — OUR APPROACH                                         */}
        {/* ================================================================= */}
        <div className="mt-20 sm:mt-28">
          <div className="max-w-2xl">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#D98B5F]">
              OUR APPROACH
            </p>
            <h3 className="mt-2 text-[clamp(1.85rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#252820]">
              From the first spark to{' '}
              <span className="font-display-serif italic font-bold text-[#173E2D]">
                something extraordinary.
              </span>
            </h3>
          </div>

          <div className="relative mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Subtle Dashed Journey Connector on Desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute left-12 right-12 top-11 h-px border-t-2 border-dashed border-[#173E2D]/18"
            />

            {APPROACH_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 rounded-[1.75rem] bg-[#FAF4E6] border border-[#173E2D]/12 p-6 sm:p-7 shadow-[0_14px_34px_-20px_rgba(23,62,45,0.14)]"
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{ backgroundColor: stage.accent }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-[#FAF4E6] shadow-sm"
                  >
                    {stage.step}
                  </span>
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#52574A]">
                    Stage {stage.step}
                  </span>
                </div>

                <h4 className="mt-5 text-xl font-extrabold tracking-[-0.02em] text-[#252820]">
                  {stage.title}
                </h4>
                <p className="mt-2 text-sm leading-[1.65] text-[#252820]/80">
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
