import { motion } from 'framer-motion';

/**
 * Tactile scroll invitation anchored cleanly at the bottom of the hero viewport.
 * Smoothly scrolls to explore the hero motion stage on click.
 */
export default function ScrollIndicator({ onScrollClick }) {
  return (
    <motion.button
      type="button"
      onClick={onScrollClick}
      aria-label="Scroll down to explore"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: 2 }}
      className="group inline-flex items-center gap-3.5 rounded-full px-3 py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D] cursor-pointer"
    >
      {/* Animated Vertical Scroll Pill Track */}
      <span
        aria-hidden="true"
        className="relative flex h-9 w-5 items-start justify-center rounded-full border border-[#173E2D]/35 bg-[#FAF4E6]/70 p-1 transition-colors duration-300 group-hover:border-[#173E2D]"
      >
        <motion.span
          animate={{ y: [0, 14, 0], opacity: [1, 0.45, 1] }}
          transition={{
            duration: 1.9,
            repeat: Infinity,
            ease: [0.45, 0, 0.55, 1],
          }}
          className="h-2 w-2 rounded-full bg-[#173E2D]"
        />
      </span>

      <span className="flex flex-col">
        <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#173E2D]/75 transition-colors group-hover:text-[#173E2D]">
          Scroll to explore
        </span>
        <span className="text-xs font-medium text-[#52574A]">
          Motion &amp; studio rhythm
        </span>
      </span>
    </motion.button>
  );
}
