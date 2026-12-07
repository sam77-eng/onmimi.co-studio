import { motion } from 'framer-motion';
import wordmarkLogo from '../assets/onmimi-logo-wordmark.png';

/**
 * Official OnMimi.Co wordmark presented cleanly without capsule framing,
 * preserving the exact spelling, typography, cream lettering, and walking M identity.
 */
export default function BrandLogo({ className = '' }) {
  return (
    <motion.a
      href="#hero"
      aria-label="OnMimi.Co Home"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -1, scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      className={`group inline-flex items-center rounded-xl py-0.5 transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D] ${className}`}
    >
      <img
        src={wordmarkLogo}
        alt="OnMimi.Co"
        width={932}
        height={304}
        decoding="async"
        className="h-10 w-auto sm:h-11 md:h-12 select-none object-contain drop-shadow-[0_4px_10px_rgba(23,62,45,0.08)]"
      />
    </motion.a>
  );
}
