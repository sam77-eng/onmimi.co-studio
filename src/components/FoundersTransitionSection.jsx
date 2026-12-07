import { motion } from 'framer-motion';

/**
 * Mission 03 — Section 05: Editorial Transition leading into the upcoming Founders chapter.
 * Intentionally stops before implementing the Founders section (Mission 04).
 */
export default function FoundersTransitionSection() {
  return (
    <section
      aria-labelledby="founders-transition-heading"
      className="relative z-10 w-full bg-[#F5EBD5] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 rounded-full bg-[#D9DFC9]/65 px-4 py-1.5 ring-1 ring-[#173E2D]/12"
        >
          <span className="h-2 w-2 rounded-full bg-[#D98B5F]" />
          <span className="text-[0.6875rem] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#173E2D]">
            NEXT CHAPTER
          </span>
        </motion.div>

        <motion.h2
          id="founders-transition-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#252820]"
        >
          Behind every great idea,{' '}
          <span className="font-display-serif italic font-bold text-[#173E2D]">
            there are people who believe in it.
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          whileInView={{ opacity: 1, scaleY: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'top center' }}
          aria-hidden="true"
          className="mx-auto mt-10 flex flex-col items-center gap-2"
        >
          <span className="h-12 w-px bg-gradient-to-b from-[#173E2D]/40 to-[#D98B5F]" />
          <span className="h-2 w-2 rounded-full bg-[#173E2D]" />
        </motion.div>
      </div>
    </section>
  );
}
