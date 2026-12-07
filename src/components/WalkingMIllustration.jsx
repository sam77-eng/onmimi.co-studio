import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';

/**
 * Original 3D-shaded cartoon illustration featuring the OnMimi.Co walking M character.
 * Combines tactile clay gradients, sculpted sneakers, articulated GSAP walk cycle,
 * floating 3D geometric satellites, and subtle cursor-driven depth parallax.
 */
export default function WalkingMIllustration({ stageRef }) {
  const rootRef = useRef(null);
  const characterBodyRef = useRef(null);
  const torsoRef = useRef(null);
  const backLegRef = useRef(null);
  const backShoeRef = useRef(null);
  const frontLegRef = useRef(null);
  const frontShoeRef = useRef(null);
  const shadowRef = useRef(null);
  const backFootShadowRef = useRef(null);
  const frontFootShadowRef = useRef(null);
  const sparksRef = useRef(null);
  const speedLinesRef = useRef(null);
  const trailRef = useRef(null);

  // Subtle interactive 3D pointer parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const stageRotateY = useTransform(smoothX, [-1, 1], [-6, 6]);
  const stageRotateX = useTransform(smoothY, [-1, 1], [5, -5]);
  const orbShiftX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const orbShiftY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const chipShiftX = useTransform(smoothX, [-1, 1], [10, -10]);
  const chipShiftY = useTransform(smoothY, [-1, 1], [8, -8]);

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

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Articulated looping walk cycle (no M-letter distortion)
      const walkTl = gsap.timeline({
        repeat: -1,
        defaults: { ease: 'sine.inOut' },
      });

      // Natural unhurried stride cadence: ~2.1s per full 2-step cycle
      const beat = 0.525;

      // Rigid-body vertical bounce & subtle stride lean on unified body so legs stay anchored to stems
      walkTl
        .to(
          characterBodyRef.current,
          {
            y: 4,
            rotation: -1.1,
            transformOrigin: '255px 245px',
            duration: beat,
          },
          0
        )
        .to(
          characterBodyRef.current,
          {
            y: -4,
            rotation: 1.0,
            duration: beat,
          },
          beat
        )
        .to(
          characterBodyRef.current,
          {
            y: 4,
            rotation: 1.5,
            duration: beat,
          },
          beat * 2
        )
        .to(
          characterBodyRef.current,
          {
            y: 0,
            rotation: 0,
            duration: beat,
          },
          beat * 3
        );

      // Front leg (right stem): pure rotation around hip socket inside right M stem (no detachment)
      walkTl
        .to(
          frontLegRef.current,
          {
            rotation: 11,
            transformOrigin: '21px 6px',
            duration: beat,
          },
          0
        )
        .to(
          frontLegRef.current,
          {
            rotation: 19,
            duration: beat,
          },
          beat
        )
        .to(
          frontLegRef.current,
          {
            rotation: -4,
            duration: beat,
          },
          beat * 2
        )
        .to(
          frontLegRef.current,
          {
            rotation: -12,
            duration: beat,
          },
          beat * 3
        );

      // Front sneaker natural heel-strike & toe-off articulation
      walkTl
        .to(frontShoeRef.current, { rotation: 4, transformOrigin: '24px 12px', duration: beat }, 0)
        .to(frontShoeRef.current, { rotation: 10, duration: beat }, beat)
        .to(frontShoeRef.current, { rotation: -7, duration: beat }, beat * 2)
        .to(frontShoeRef.current, { rotation: -4, duration: beat }, beat * 3);

      // Back leg (left stem): 180deg opposite rotation around hip socket inside left M stem
      walkTl
        .to(
          backLegRef.current,
          {
            rotation: -14,
            transformOrigin: '23px 6px',
            duration: beat,
          },
          0
        )
        .to(
          backLegRef.current,
          {
            rotation: -18,
            duration: beat,
          },
          beat
        )
        .to(
          backLegRef.current,
          {
            rotation: 3,
            duration: beat,
          },
          beat * 2
        )
        .to(
          backLegRef.current,
          {
            rotation: 11,
            duration: beat,
          },
          beat * 3
        );

      // Back sneaker natural ankle articulation
      walkTl
        .to(backShoeRef.current, { rotation: -6, transformOrigin: '26px 12px', duration: beat }, 0)
        .to(backShoeRef.current, { rotation: -9, duration: beat }, beat)
        .to(backShoeRef.current, { rotation: 6, duration: beat }, beat * 2)
        .to(backShoeRef.current, { rotation: 3, duration: beat }, beat * 3);

      // Ground shadow & per-foot contact shadow interaction
      walkTl
        .to(shadowRef.current, { scaleX: 1.04, x: 6, opacity: 0.27, transformOrigin: '50% 50%', duration: beat }, 0)
        .to(shadowRef.current, { scaleX: 0.94, x: 0, opacity: 0.19, duration: beat }, beat)
        .to(shadowRef.current, { scaleX: 1.04, x: -6, opacity: 0.27, duration: beat }, beat * 2)
        .to(shadowRef.current, { scaleX: 1, x: 0, opacity: 0.23, duration: beat }, beat * 3);

      walkTl
        .to(frontFootShadowRef.current, { scaleX: 1.15, opacity: 0.26, transformOrigin: '50% 50%', duration: beat }, 0)
        .to(frontFootShadowRef.current, { scaleX: 0.8, opacity: 0.12, duration: beat }, beat)
        .to(frontFootShadowRef.current, { scaleX: 0.72, opacity: 0.1, duration: beat }, beat * 2)
        .to(frontFootShadowRef.current, { scaleX: 1.05, opacity: 0.2, duration: beat }, beat * 3);

      walkTl
        .to(backFootShadowRef.current, { scaleX: 0.72, opacity: 0.1, transformOrigin: '50% 50%', duration: beat }, 0)
        .to(backFootShadowRef.current, { scaleX: 1.08, opacity: 0.22, duration: beat }, beat)
        .to(backFootShadowRef.current, { scaleX: 1.14, opacity: 0.26, duration: beat }, beat * 2)
        .to(backFootShadowRef.current, { scaleX: 0.85, opacity: 0.15, duration: beat }, beat * 3);

      // Energy sparks & trailing speed lines breathe gently with stride
      gsap.to(sparksRef.current, {
        scale: 1.07,
        y: -3.5,
        rotation: 2.5,
        transformOrigin: '20% 80%',
        duration: beat * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(speedLinesRef.current, {
        x: -5,
        opacity: 0.55,
        scaleX: 0.9,
        transformOrigin: '100% 50%',
        duration: beat * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Flowing dashed motion trail
      if (trailRef.current) {
        gsap.to(trailRef.current, {
          strokeDashoffset: -36,
          duration: 2.6,
          repeat: -1,
          ease: 'none',
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      ref={(node) => {
        rootRef.current = node;
        if (stageRef) stageRef.current = node;
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, scale: 0.95, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.95, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{
        perspective: 1100,
      }}
      className="relative mx-auto flex w-full max-w-[275px] sm:max-w-[380px] lg:max-w-[520px] items-center justify-center select-none"
    >
      {/* Floating Studio Micro-Chips (Editorial Depth Inspired by Motion Reference) */}
      <motion.div
        style={{ x: chipShiftX, y: chipShiftY }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -left-2 top-2 sm:left-3 sm:top-9 z-20"
      >
        <div className="animate-float-slow inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#FAF4E6] px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold tracking-[-0.01em] text-[#173E2D] shadow-[0_10px_24px_-12px_rgba(23,62,45,0.14)] ring-1 ring-[#173E2D]/12">
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#D98B5F]" />
          <span>Creative Tech</span>
        </div>
      </motion.div>

      <motion.div
        style={{ x: orbShiftX, y: chipShiftY }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.94, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-4 -right-2 sm:bottom-14 sm:right-2 z-20"
      >
        <div className="animate-float-reverse inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#173E2D] px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold tracking-[-0.01em] text-[#F5EBD5] shadow-[0_10px_24px_-12px_rgba(23,62,45,0.28)] ring-1 ring-[#F5EBD5]/15">
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#E9B95E]" />
          <span>Growth Studio</span>
        </div>
      </motion.div>

      {/* Main 3D Perspective Stage */}
      <motion.div
        style={{
          rotateX: stageRotateX,
          rotateY: stageRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full"
      >
        {/* Subtle Decorative Orbit Ring */}
        <motion.div
          style={{ x: orbShiftX, y: orbShiftY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 sm:inset-8 rounded-full border border-dashed border-[#173E2D]/14 animate-spin-slow"
        />

        {/* Custom 3D Clay Cartoon SVG Illustration */}
        <svg
          viewBox="0 0 540 500"
          role="img"
          aria-label="Playful 3D cartoon illustration of the OnMimi.Co walking M character striding forward in green and cream sneakers"
          className="relative z-10 h-auto w-full overflow-visible drop-shadow-[0_22px_36px_rgba(23,62,45,0.12)]"
        >
          <defs>
            {/* 3D Soft Sage Stage Platform Gradient */}
            <radialGradient id="sageStageGrad" cx="42%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#EFF3E3" />
              <stop offset="58%" stopColor="#D9DFC9" />
              <stop offset="100%" stopColor="#BEC8A8" />
            </radialGradient>

            {/* 3D Butter Yellow Clay Orb */}
            <radialGradient id="butterOrbGrad" cx="32%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#FFF4CC" />
              <stop offset="40%" stopColor="#E9B95E" />
              <stop offset="100%" stopColor="#BC8528" />
            </radialGradient>

            {/* 3D Terracotta Clay Accent */}
            <radialGradient id="terracottaOrbGrad" cx="30%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#F5C3A5" />
              <stop offset="45%" stopColor="#D98B5F" />
              <stop offset="100%" stopColor="#A65A33" />
            </radialGradient>

            {/* 3D Cream Clay Pebble */}
            <radialGradient id="creamOrbGrad" cx="32%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#F5EBD5" />
              <stop offset="100%" stopColor="#D3C19C" />
            </radialGradient>

            {/* 3D Sculpted Forest-Green Clay Body */}
            <linearGradient id="mBodyGrad" x1="18%" y1="8%" x2="86%" y2="92%">
              <stop offset="0%" stopColor="#327354" />
              <stop offset="38%" stopColor="#173E2D" />
              <stop offset="82%" stopColor="#0E2A1E" />
              <stop offset="100%" stopColor="#081C13" />
            </linearGradient>

            {/* Soft Top-Left Specular Sheen on M */}
            <linearGradient id="mSpecularGrad" x1="15%" y1="0%" x2="65%" y2="65%">
              <stop offset="0%" stopColor="#9CD0B4" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#4F9673" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#173E2D" stopOpacity="0" />
            </linearGradient>

            {/* Warm Rim Light on M */}
            <linearGradient id="mRimGrad" x1="85%" y1="10%" x2="25%" y2="90%">
              <stop offset="0%" stopColor="#E9B95E" stopOpacity="0.52" />
              <stop offset="50%" stopColor="#D98B5F" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#173E2D" stopOpacity="0" />
            </linearGradient>

            {/* 3D Cream Clay Legs */}
            <linearGradient id="legCreamGrad" x1="15%" y1="10%" x2="90%" y2="90%">
              <stop offset="0%" stopColor="#FFFDF7" />
              <stop offset="55%" stopColor="#F5EBD5" />
              <stop offset="100%" stopColor="#CEBC97" />
            </linearGradient>

            {/* 3D Sneaker Upper */}
            <linearGradient id="shoeGreenGrad" x1="20%" y1="10%" x2="85%" y2="92%">
              <stop offset="0%" stopColor="#2B674B" />
              <stop offset="50%" stopColor="#173E2D" />
              <stop offset="100%" stopColor="#0A2117" />
            </linearGradient>

            {/* 3D Sneaker Rubber Sole */}
            <linearGradient id="soleCreamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFDF8" />
              <stop offset="65%" stopColor="#F5EBD5" />
              <stop offset="100%" stopColor="#D5C4A1" />
            </linearGradient>

            {/* Motion Trail Swoop Gradient */}
            <linearGradient id="swoopGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#D98B5F" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#D98B5F" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#E9B95E" stopOpacity="0.85" />
            </linearGradient>

            {/* Soft Clay Blur & Drop Shadow Filters */}
            <filter id="softClayShadow" x="-25%" y="-25%" width="150%" height="150%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#173E2D" floodOpacity="0.18" />
            </filter>
            <filter id="orbShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#252820" floodOpacity="0.14" />
            </filter>
            <filter id="specularBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <filter id="groundBlur" x="-30%" y="-40%" width="160%" height="180%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          {/* Background 3D Soft Sage Sculpted Backdrop Disc */}
          <g transform="translate(270, 250)">
            <circle cx="0" cy="0" r="172" fill="url(#sageStageGrad)" opacity="0.72" />
            <ellipse
              cx="-32"
              cy="-45"
              rx="115"
              ry="72"
              transform="rotate(-18)"
              fill="#FFFFFF"
              opacity="0.22"
            />
          </g>

          {/* 3D Floating Butter Yellow Sphere (Top Right) */}
          <g className="animate-float-slow" filter="url(#orbShadow)">
            <circle cx="436" cy="112" r="28" fill="url(#butterOrbGrad)" />
            <ellipse cx="426" cy="100" rx="10" ry="6" transform="rotate(-28 426 100)" fill="#FFF9E6" opacity="0.75" />
          </g>

          {/* 3D Floating Terracotta Pill / Capsule (Left Mid) */}
          <g className="animate-float-reverse" filter="url(#orbShadow)">
            <rect
              x="64"
              y="282"
              width="58"
              height="28"
              rx="14"
              transform="rotate(-22 93 296)"
              fill="url(#terracottaOrbGrad)"
            />
            <ellipse
              cx="84"
              cy="288"
              rx="14"
              ry="4"
              transform="rotate(-22 84 288)"
              fill="#FFE4D4"
              opacity="0.55"
            />
          </g>

          {/* 3D Floating Cream Pebble (Top Left-ish) */}
          <g className="animate-float-reverse" filter="url(#orbShadow)">
            <circle cx="132" cy="128" r="14" fill="url(#creamOrbGrad)" />
            <circle cx="127" cy="123" r="4" fill="#FFFFFF" opacity="0.85" />
          </g>

          {/* Small Terracotta Bead (Bottom Left) */}
          <g className="animate-float-slow" filter="url(#orbShadow)">
            <circle cx="438" cy="286" r="12" fill="url(#terracottaOrbGrad)" />
            <circle cx="434" cy="282" r="3.5" fill="#FFE8DA" opacity="0.75" />
          </g>

          {/* Graceful Curved Motion Trail / Horizon Swoop (Homage to Official Logo Arc) */}
          <path
            d="M 78 398 Q 268 352 466 392"
            fill="none"
            stroke="url(#swoopGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            ref={trailRef}
            d="M 62 412 Q 265 364 476 406"
            fill="none"
            stroke="#173E2D"
            strokeOpacity="0.22"
            strokeWidth="2"
            strokeDasharray="6 12"
            strokeLinecap="round"
          />

          {/* Ground Contact Shadow & Per-Foot Contact Shadows Beneath Walking M */}
          <ellipse
            ref={shadowRef}
            cx="266"
            cy="392"
            rx="102"
            ry="15"
            fill="#173E2D"
            opacity="0.23"
            filter="url(#groundBlur)"
          />
          <ellipse
            ref={backFootShadowRef}
            cx="216"
            cy="386"
            rx="40"
            ry="7"
            fill="#173E2D"
            opacity="0.16"
            filter="url(#groundBlur)"
          />
          <ellipse
            ref={frontFootShadowRef}
            cx="326"
            cy="388"
            rx="42"
            ry="7.5"
            fill="#173E2D"
            opacity="0.2"
            filter="url(#groundBlur)"
          />

          {/* Trailing Speed Lines Behind Left Sneaker (Homage to Official Logo) */}
          <g ref={speedLinesRef} transform="translate(106, 354)">
            <path
              d="M 44 6 L 4 2 Q 0 2 4 6 L 42 12 Z"
              fill="#D98B5F"
              opacity="0.85"
            />
            <path
              d="M 48 20 L 14 22 Q 10 23 14 26 L 46 25 Z"
              fill="#E9B95E"
              opacity="0.9"
            />
          </g>

          {/* ========================================================== */}
          {/* ARTICULATED WALKING M CHARACTER                            */}
          {/* ========================================================== */}
          <g id="walking-m-character" ref={characterBodyRef}>
            {/* BACK LEG (Anchored directly inside bottom of LEFT M stem: x=154..203) */}
            <g ref={backLegRef} transform="translate(157, 252)">
              {/* Sculpted 3D Cream Leg emerging seamlessly from left stem */}
              <path
                d="M 11 0 C 8 24, 9 48, 18 70 C 23 82, 41 77, 38 63 C 34 45, 34 24, 34 0 Z"
                fill="url(#legCreamGrad)"
                stroke="#173E2D"
                strokeOpacity="0.14"
                strokeWidth="1.5"
              />
              {/* Leg Inner Crease Highlight */}
              <path
                d="M 16 14 C 14 32, 16 48, 22 63"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* Back High-Top Sneaker connected cleanly to ankle */}
              <g ref={backShoeRef} transform="translate(-10, 62)">
                {/* Sneaker Drop Shadow */}
                <ellipse cx="38" cy="48" rx="34" ry="7" fill="#173E2D" opacity="0.14" />
                {/* Sneaker Upper */}
                <path
                  d="M 16 14 C 16 6, 42 2, 47 14 L 54 24 C 66 25, 76 30, 76 39 L 12 39 C 10 31, 13 21, 16 14 Z"
                  fill="url(#shoeGreenGrad)"
                />
                {/* Terracotta Heel Counter Accent */}
                <path
                  d="M 13 24 C 18 23, 24 28, 22 39 L 12 39 C 10 33, 11 27, 13 24 Z"
                  fill="#D98B5F"
                />
                {/* Cream Ankle Collar */}
                <path
                  d="M 17 12 C 25 7, 39 7, 45 13"
                  fill="none"
                  stroke="#F5EBD5"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Cream Laces */}
                <path
                  d="M 42 18 L 50 16 M 45 23 L 54 21 M 49 28 L 58 26"
                  stroke="#F5EBD5"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                {/* Cream Toe Cap */}
                <path
                  d="M 59 30 C 69 29, 76 33, 76 39 L 58 39 Z"
                  fill="#FAF4E6"
                  opacity="0.92"
                />
                {/* Chunky Sculpted Cream Rubber Midsole */}
                <rect x="9" y="37" width="69" height="11" rx="5.5" fill="url(#soleCreamGrad)" />
                <path
                  d="M 13 42.5 H 74"
                  stroke="#173E2D"
                  strokeOpacity="0.22"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* FRONT LEG (Anchored directly inside bottom of RIGHT M stem: x=290..346) */}
            <g ref={frontLegRef} transform="translate(297, 254)">
              {/* Sculpted 3D Cream Leg emerging seamlessly from right stem */}
              <path
                d="M 10 0 C 12 26, 17 49, 24 70 C 29 82, 46 77, 42 63 C 37 44, 34 24, 34 0 Z"
                fill="url(#legCreamGrad)"
                stroke="#173E2D"
                strokeOpacity="0.14"
                strokeWidth="1.5"
              />
              {/* Leg Specular Highlight */}
              <path
                d="M 16 14 C 18 32, 22 48, 27 63"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* Front High-Top Sneaker connected cleanly to ankle */}
              <g ref={frontShoeRef} transform="translate(2, 60)">
                {/* Sneaker Upper */}
                <path
                  d="M 14 14 C 15 5, 42 2, 47 13 L 56 23 C 68 23, 79 28, 79 38 L 11 39 C 9 31, 11 21, 14 14 Z"
                  fill="url(#shoeGreenGrad)"
                />
                {/* Butter Yellow Heel Tab */}
                <path
                  d="M 12 24 C 18 23, 23 28, 21 39 L 11 39 C 9 33, 10 27, 12 24 Z"
                  fill="#E9B95E"
                />
                {/* Cream Ankle Collar */}
                <path
                  d="M 16 11 C 24 6, 39 6, 45 12"
                  fill="none"
                  stroke="#F5EBD5"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Cream Laces */}
                <path
                  d="M 43 17 L 51 15 M 46 22 L 55 20 M 50 27 L 59 25"
                  stroke="#F5EBD5"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                {/* Cream Toe Cap */}
                <path
                  d="M 61 29 C 71 28, 79 32, 79 38 L 60 39 Z"
                  fill="#FAF4E6"
                  opacity="0.94"
                />
                {/* Chunky Sculpted Cream Rubber Midsole */}
                <rect x="8" y="36" width="73" height="11.5" rx="5.75" fill="url(#soleCreamGrad)" />
                <path
                  d="M 12 41.8 H 76"
                  stroke="#173E2D"
                  strokeOpacity="0.22"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* SCULPTED 3D WALKING "M" TORSO (Slight Dynamic Forward Lean) */}
            <g ref={torsoRef} filter="url(#softClayShadow)">
              {/* Main Sculpted Rounded M Path */}
              <path
                id="m-torso-shape"
                d="
                  M 176 286
                  C 158 286, 148 273, 152 254
                  L 184 128
                  C 189 108, 206 96, 224 98
                  C 241 100, 250 112, 258 134
                  L 272 178
                  L 304 128
                  C 316 108, 333 98, 352 102
                  C 371 106, 380 123, 375 144
                  L 346 266
                  C 341 286, 326 296, 308 292
                  C 291 289, 283 274, 287 254
                  L 302 194
                  L 273 240
                  C 264 254, 246 254, 239 238
                  L 220 192
                  L 204 258
                  C 199 277, 189 286, 176 286
                  Z
                "
                fill="url(#mBodyGrad)"
              />

              {/* Soft Top-Left 3D Clay Specular Layer */}
              <path
                d="
                  M 176 286
                  C 158 286, 148 273, 152 254
                  L 184 128
                  C 189 108, 206 96, 224 98
                  C 241 100, 250 112, 258 134
                  L 272 178
                  L 304 128
                  C 316 108, 333 98, 352 102
                  C 371 106, 380 123, 375 144
                  L 346 266
                  C 341 286, 326 296, 308 292
                  C 291 289, 283 274, 287 254
                  L 302 194
                  L 273 240
                  C 264 254, 246 254, 239 238
                  L 220 192
                  L 204 258
                  C 199 277, 189 286, 176 286
                  Z
                "
                fill="url(#mSpecularGrad)"
              />

              {/* Subtle Golden Rim Light Along Right Edge */}
              <path
                d="
                  M 346 105
                  C 365 110, 374 126, 369 147
                  L 340 264
                  C 336 280, 324 290, 310 288
                "
                fill="none"
                stroke="url(#mRimGrad)"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Glossy Clay Highlight Streaks on Arches */}
              <path
                d="M 196 130 C 201 114, 213 108, 224 111"
                fill="none"
                stroke="#D9DFC9"
                strokeOpacity="0.55"
                strokeWidth="5.5"
                strokeLinecap="round"
                filter="url(#specularBlur)"
              />
              <path
                d="M 317 125 C 325 113, 338 110, 349 114"
                fill="none"
                stroke="#D9DFC9"
                strokeOpacity="0.5"
                strokeWidth="5"
                strokeLinecap="round"
                filter="url(#specularBlur)"
              />

              {/* Ambient Occlusion Pocket Shadows Where Legs Tuck Behind Stems */}
              <path
                d="M 160 270 Q 178 283 196 268"
                fill="none"
                stroke="#07160F"
                strokeOpacity="0.58"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M 297 273 Q 318 288 339 273"
                fill="none"
                stroke="#07160F"
                strokeOpacity="0.58"
                strokeWidth="6"
                strokeLinecap="round"
              />

              {/* Signature Radiating Energy Droplets Above Right Arch (Homage to Official Logo) */}
              <g ref={sparksRef} transform="translate(362, 62)">
                <path
                  d="M 2 34 C 0 18, 8 4, 15 2 C 21 0, 22 10, 14 23 C 10 30, 4 38, 2 34 Z"
                  fill="url(#butterOrbGrad)"
                />
                <path
                  d="M 22 44 C 28 33, 41 25, 48 28 C 54 31, 48 40, 36 45 C 29 48, 19 49, 22 44 Z"
                  fill="url(#terracottaOrbGrad)"
                />
              </g>
            </g>
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
}
