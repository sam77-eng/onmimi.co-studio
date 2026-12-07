import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const LAB_EXPERIMENTS = [
  {
    id: 'gravity',
    label: '01 · Gravity Drift',
    caption: 'Move your cursor across the studio canvas to shift 3D clay depth.',
    accent: '#D98B5F',
    stageBg: '#FAF4E6',
  },
  {
    id: 'kinetic',
    label: '02 · Kinetic Type',
    caption: 'Hover or tap the studio letterforms to feel editorial elasticity.',
    accent: '#173E2D',
    stageBg: '#E9EEE1',
  },
  {
    id: 'alchemy',
    label: '03 · Color Alchemy',
    caption: 'Select a palette mood to shift the studio light & material balance.',
    accent: '#E9B95E',
    stageBg: '#F7EED7',
  },
];

const PALETTE_SWATCHES = [
  { name: 'Forest', hex: '#173E2D' },
  { name: 'Terracotta', hex: '#D98B5F' },
  { name: 'Butter', hex: '#E9B95E' },
  { name: 'Sage', hex: '#D9DFC9' },
];

/**
 * Mission 03 — Section 04: The Creative Lab.
 * An interactive, restrained digital playground featuring pointer-reactive 3D-inspired
 * geometric clay objects, kinetic letterforms, and palette harmony experiments.
 */
export default function CreativeLabSection() {
  const [activeExp, setActiveExp] = useState('gravity');
  const [activeTint, setActiveTint] = useState('#173E2D');
  const [pulseCount, setPulseCount] = useState(0);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 22 });

  const layerSlowX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const layerSlowY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const layerFastX = useTransform(smoothX, [-1, 1], [24, -24]);
  const layerFastY = useTransform(smoothY, [-1, 1], [18, -18]);
  const stageTiltX = useTransform(smoothY, [-1, 1], [3, -3]);
  const stageTiltY = useTransform(smoothX, [-1, 1], [-4, 4]);

  const currentExp =
    LAB_EXPERIMENTS.find((e) => e.id === activeExp) || LAB_EXPERIMENTS[0];

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="creative-lab"
      aria-labelledby="creative-lab-heading"
      className="relative z-10 w-full bg-[#F5EBD5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 inline-flex items-center gap-2.5 rounded-full bg-[#D9DFC9]/65 px-3.5 py-1.5 ring-1 ring-[#173E2D]/12"
            >
              <span className="h-2 w-2 rounded-full bg-[#E9B95E]" />
              <span className="text-[0.6875rem] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#173E2D]">
                CREATIVE LAB
              </span>
            </motion.div>

            <motion.h2
              id="creative-lab-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.1rem,4.4vw,3.9rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#252820]"
            >
              Curiosity creates{' '}
              <span className="font-display-serif italic font-bold text-[#173E2D]">
                extraordinary things.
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
              We experiment, explore and imagine new possibilities at the
              intersection of creativity and technology.
            </p>
          </motion.div>
        </div>

        {/* Interactive Playground Stage */}
        <motion.div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          animate={{ backgroundColor: currentExp.stageBg }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1200 }}
          className="relative overflow-hidden rounded-[2rem] lg:rounded-[2.5rem] border border-[#173E2D]/14 p-6 sm:p-10 lg:p-12 shadow-[0_26px_60px_-24px_rgba(23,62,45,0.16)]"
        >
          <div
            aria-hidden="true"
            className="paper-grain pointer-events-none absolute inset-0 opacity-60"
          />

          {/* Top Controls: Experiment Mode Switcher */}
          <div className="relative z-20 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {LAB_EXPERIMENTS.map((exp) => {
                const isSelected = exp.id === activeExp;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setActiveExp(exp.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-[#173E2D] text-[#F5EBD5] shadow-sm'
                        : 'bg-[#F5EBD5]/90 text-[#252820]/75 ring-1 ring-[#173E2D]/12 hover:bg-[#D9DFC9]/70 hover:text-[#173E2D]'
                    }`}
                  >
                    {exp.label}
                  </button>
                );
              })}
            </div>

            {/* Interactive Palette Mood Swatches */}
            <div className="flex items-center gap-2.5">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-[#52574A]">
                Material
              </span>
              {PALETTE_SWATCHES.map((sw) => (
                <button
                  key={sw.name}
                  type="button"
                  aria-label={`Set studio material tint to ${sw.name}`}
                  onClick={() => setActiveTint(sw.hex)}
                  style={{ backgroundColor: sw.hex }}
                  className={`h-6 w-6 rounded-full transition-transform duration-200 cursor-pointer ring-2 ${
                    activeTint === sw.hex
                      ? 'scale-115 ring-[#173E2D] ring-offset-2 ring-offset-[#FAF4E6]'
                      : 'ring-[#173E2D]/20 hover:scale-110'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Center Interactive Visual Canvas */}
          <motion.div
            style={{
              rotateX: stageTiltX,
              rotateY: stageTiltY,
              transformStyle: 'preserve-3d',
            }}
            className="relative z-10 my-8 sm:my-10 flex min-h-[280px] sm:min-h-[340px] items-center justify-center"
          >
            {/* Orbit Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-56 w-56 sm:h-72 sm:w-72 rounded-full border border-dashed border-[#173E2D]/18 animate-spin-slow"
            />

            {/* Floating 3D Clay Sphere (Left) */}
            <motion.div
              style={{ x: layerSlowX, y: layerSlowY }}
              className="pointer-events-none absolute left-2 sm:left-12 top-6 sm:top-10"
            >
              <div
                style={{
                  background: `radial-gradient(circle at 32% 28%, #FFF5D4 0%, #E9B95E 52%, #B98324 100%)`,
                }}
                className="animate-float-slow h-12 w-12 sm:h-16 sm:w-16 rounded-full shadow-[0_14px_28px_-10px_rgba(23,62,45,0.22)]"
              />
            </motion.div>

            {/* Floating 3D Terracotta Pill (Right) */}
            <motion.div
              style={{ x: layerFastX, y: layerFastY }}
              className="pointer-events-none absolute right-3 sm:right-14 bottom-6 sm:bottom-10"
            >
              <div
                style={{
                  background: `radial-gradient(circle at 30% 30%, #F6C6AA 0%, #D98B5F 55%, #A35830 100%)`,
                }}
                className="animate-float-reverse h-8 w-20 sm:h-10 sm:w-24 -rotate-12 rounded-full shadow-[0_14px_28px_-10px_rgba(23,62,45,0.22)]"
              />
            </motion.div>

            {/* Interactive Kinetic Centerpiece */}
            {activeExp === 'kinetic' ? (
              <div className="flex items-center justify-center gap-4 sm:gap-7 select-none">
                {['O', 'M', 'C'].map((letter, idx) => (
                  <motion.button
                    key={letter}
                    type="button"
                    whileHover={{ y: -14, rotate: idx % 2 === 0 ? -6 : 6, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      color: idx === 1 ? activeTint : '#173E2D',
                    }}
                    className="font-display-serif italic text-7xl sm:text-8xl lg:text-[7.5rem] font-bold leading-none drop-shadow-[0_16px_24px_rgba(23,62,45,0.14)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D]"
                  >
                    {letter}
                  </motion.button>
                ))}
              </div>
            ) : (
              <motion.button
                type="button"
                onClick={() => setPulseCount((c) => c + 1)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                aria-label="Interact with studio 3D sculpture"
                className="group relative flex h-44 w-44 sm:h-52 sm:w-52 items-center justify-center rounded-full bg-[#F5EBD5] shadow-[0_24px_50px_-18px_rgba(23,62,45,0.25)] ring-1 ring-[#173E2D]/12 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D]"
              >
                <motion.div
                  key={pulseCount}
                  initial={{ scale: 0.9, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ backgroundColor: activeTint }}
                  className="flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-[2rem] shadow-inner transition-colors duration-400"
                >
                  <span className="font-display-serif italic text-4xl sm:text-5xl font-bold text-[#F5EBD5]">
                    M
                  </span>
                </motion.div>

                <span className="absolute -bottom-3 rounded-full bg-[#173E2D] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#F5EBD5] shadow-sm">
                  Tap to Remix
                </span>
              </motion.button>
            )}
          </motion.div>

          {/* Bottom Caption */}
          <div className="relative z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-4 border-t border-[#173E2D]/10 text-xs text-[#52574A]">
            <p className="font-medium text-[#252820]/80">{currentExp.caption}</p>
            <span className="font-semibold uppercase tracking-[0.14em] text-[#173E2D]/70">
              OnMimi.Co Lab · Study {pulseCount > 0 ? `#0${(pulseCount % 9) + 1}` : '#01'}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
