/**
 * Original 3D-shaded cartoon character illustrations for OnMimi.Co's five creative disciplines.
 * Each illustration uses unique SVG <defs> prefixes (c1..c5) to prevent gradient ID collisions
 * when all five stacked cards coexist in the DOM, and shares the tactile clay/studio aesthetic
 * established in Mission 01's Walking M mascot.
 */

function SharedClayDefs({ p, stageColor = '#D9DFC9', stageLight = '#EFF3E3' }) {
  return (
    <defs>
      <radialGradient id={`${p}-stage`} cx="40%" cy="32%" r="68%">
        <stop offset="0%" stopColor={stageLight} />
        <stop offset="62%" stopColor={stageColor} />
        <stop offset="100%" stopColor="#B8C2A2" stopOpacity="0.85" />
      </radialGradient>

      <linearGradient id={`${p}-green`} x1="15%" y1="10%" x2="88%" y2="92%">
        <stop offset="0%" stopColor="#327354" />
        <stop offset="45%" stopColor="#173E2D" />
        <stop offset="100%" stopColor="#0A2117" />
      </linearGradient>

      <linearGradient id={`${p}-cream`} x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stopColor="#FFFDF7" />
        <stop offset="58%" stopColor="#F5EBD5" />
        <stop offset="100%" stopColor="#D3C19C" />
      </linearGradient>

      <linearGradient id={`${p}-skin`} x1="20%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stopColor="#FCE4D2" />
        <stop offset="55%" stopColor="#EEBFA1" />
        <stop offset="100%" stopColor="#CE9472" />
      </linearGradient>

      <radialGradient id={`${p}-butter`} cx="32%" cy="28%" r="70%">
        <stop offset="0%" stopColor="#FFF5D4" />
        <stop offset="45%" stopColor="#E9B95E" />
        <stop offset="100%" stopColor="#BA8326" />
      </radialGradient>

      <radialGradient id={`${p}-terracotta`} cx="30%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#F6C6AA" />
        <stop offset="48%" stopColor="#D98B5F" />
        <stop offset="100%" stopColor="#A35830" />
      </radialGradient>

      <linearGradient id={`${p}-ink`} x1="20%" y1="10%" x2="85%" y2="92%">
        <stop offset="0%" stopColor="#43483C" />
        <stop offset="55%" stopColor="#252820" />
        <stop offset="100%" stopColor="#141611" />
      </linearGradient>

      <filter id={`${p}-shadow`} x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#173E2D" floodOpacity="0.16" />
      </filter>

      <filter id={`${p}-floatShadow`} x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#252820" floodOpacity="0.13" />
      </filter>

      <filter id={`${p}-ground`} x="-30%" y="-40%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>
  );
}

/* ============================================================================
 * 01 — BRAND & IDENTITY: Creative Designer Character + Oversized 3D Pencil
 * ========================================================================== */
export function BrandIdentityIllustration() {
  const p = 'c1';
  return (
    <svg
      viewBox="0 0 460 400"
      role="img"
      aria-label="3D cartoon creative designer character holding an oversized studio pencil with floating brand color swatches"
      className="h-auto w-full overflow-visible"
    >
      <SharedClayDefs p={p} stageColor="#EADAC9" stageLight="#FBF1E6" />

      {/* Backdrop Stage Disc */}
      <circle cx="235" cy="205" r="148" fill={`url(#${p}-stage)`} opacity="0.78" />
      <ellipse cx="232" cy="340" rx="108" ry="14" fill="#173E2D" opacity="0.18" filter={`url(#${p}-ground)`} />

      {/* Floating Pantone / Brand Swatch Cards (Top Left) */}
      <g className="animate-float-slow" filter={`url(#${p}-floatShadow)`}>
        <g transform="translate(56, 72) rotate(-11)">
          <rect x="0" y="0" width="66" height="84" rx="12" fill="#FFFDF7" stroke="#173E2D" strokeOpacity="0.12" />
          <rect x="7" y="7" width="52" height="52" rx="8" fill={`url(#${p}-terracotta)`} />
          <rect x="10" y="66" width="34" height="5" rx="2.5" fill="#252820" opacity="0.35" />
        </g>
        <g transform="translate(96, 56) rotate(7)">
          <rect x="0" y="0" width="62" height="78" rx="12" fill="#FFFDF7" stroke="#173E2D" strokeOpacity="0.12" />
          <rect x="7" y="7" width="48" height="46" rx="8" fill={`url(#${p}-green)`} />
          <rect x="10" y="60" width="28" height="5" rx="2.5" fill="#173E2D" opacity="0.45" />
        </g>
      </g>

      {/* Floating Golden Star Emblem (Top Right) */}
      <g className="animate-float-reverse" filter={`url(#${p}-floatShadow)`}>
        <circle cx="378" cy="108" r="24" fill={`url(#${p}-butter)`} />
        <path
          d="M378 94 L381.5 104.5 L392 108 L381.5 111.5 L378 122 L374.5 111.5 L364 108 L374.5 104.5 Z"
          fill="#FFFDF7"
        />
      </g>

      {/* Designer Character */}
      <g filter={`url(#${p}-shadow)`}>
        {/* Legs & Sculpted Green/Cream Sneakers */}
        <path d="M188 264 C184 290, 182 308, 184 322" stroke={`url(#${p}-ink)`} strokeWidth="22" strokeLinecap="round" />
        <path d="M236 264 C240 290, 242 308, 240 322" stroke={`url(#${p}-ink)`} strokeWidth="22" strokeLinecap="round" />
        {/* Left Sneaker */}
        <g transform="translate(154, 308)">
          <path d="M12 10 C12 3, 34 2, 39 11 L47 18 C55 19, 60 22, 60 28 L8 28 C7 22, 9 15, 12 10 Z" fill={`url(#${p}-green)`} />
          <rect x="6" y="26" width="56" height="8.5" rx="4.25" fill={`url(#${p}-cream)`} />
        </g>
        {/* Right Sneaker */}
        <g transform="translate(220, 308)">
          <path d="M10 10 C12 3, 34 2, 38 11 L47 18 C55 19, 60 22, 60 28 L8 28 C7 22, 9 15, 10 10 Z" fill={`url(#${p}-green)`} />
          <rect x="6" y="26" width="56" height="8.5" rx="4.25" fill={`url(#${p}-cream)`} />
        </g>

        {/* Sculpted Torso (Cream Sweater + Forest Green Studio Apron) */}
        <rect x="166" y="176" width="92" height="102" rx="38" fill={`url(#${p}-cream)`} />
        <path d="M178 196 C178 188, 246 188, 246 196 L250 264 C250 274, 174 274, 174 264 Z" fill={`url(#${p}-green)`} />
        {/* Pocket Badge */}
        <rect x="196" y="220" width="32" height="24" rx="8" fill="#FAF4E6" opacity="0.9" />
        <circle cx="212" cy="232" r="5" fill="#D98B5F" />

        {/* Left & Right Arms Holding Oversized Pencil */}
        <path d="M172 204 C150 218, 152 246, 182 246" fill="none" stroke={`url(#${p}-cream)`} strokeWidth="22" strokeLinecap="round" />
        <circle cx="186" cy="246" r="12" fill={`url(#${p}-skin)`} />
        <path d="M252 204 C278 214, 286 232, 276 244" fill="none" stroke={`url(#${p}-cream)`} strokeWidth="22" strokeLinecap="round" />

        {/* Head */}
        <circle cx="212" cy="138" r="42" fill={`url(#${p}-skin)`} />
        {/* Expressive Minimal Eyes & Smile */}
        <circle cx="198" cy="140" r="3.8" fill="#252820" />
        <circle cx="222" cy="140" r="3.8" fill="#252820" />
        <path d="M204 152 Q211 158 219 152" fill="none" stroke="#252820" strokeWidth="2.8" strokeLinecap="round" />
        {/* Rosy Cheek */}
        <ellipse cx="188" cy="148" rx="6" ry="3.5" fill="#D98B5F" opacity="0.4" />

        {/* Sculpted Forest-Green Artist Beret */}
        <path d="M168 118 C166 90, 206 76, 242 86 C262 92, 264 114, 248 120 C220 112, 186 114, 168 118 Z" fill={`url(#${p}-green)`} />
        <path d="M210 82 L214 72" stroke="#173E2D" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Oversized 3D Studio Pencil */}
      <g transform="translate(274, 108) rotate(28)" filter={`url(#${p}-shadow)`}>
        {/* Terracotta Eraser */}
        <rect x="0" y="0" width="32" height="24" rx="8" fill={`url(#${p}-terracotta)`} />
        {/* Cream Ferrule */}
        <rect x="0" y="20" width="32" height="14" rx="3" fill={`url(#${p}-cream)`} />
        {/* Butter Yellow Body */}
        <rect x="0" y="34" width="32" height="146" fill={`url(#${p}-butter)`} />
        <rect x="11" y="34" width="10" height="146" fill="#FFF3CC" opacity="0.35" />
        {/* Wood Cone & Graphite Tip */}
        <path d="M0 180 L16 218 L32 180 Z" fill={`url(#${p}-cream)`} />
        <path d="M10 204 L16 218 L22 204 Z" fill="#173E2D" />
      </g>

      {/* Hand gripping pencil */}
      <circle cx="278" cy="242" r="12" fill={`url(#${p}-skin)`} filter={`url(#${p}-floatShadow)`} />

      {/* Floating Clay Sphere */}
      <g className="animate-float-slow" filter={`url(#${p}-floatShadow)`}>
        <circle cx="102" cy="290" r="15" fill={`url(#${p}-terracotta)`} />
        <circle cx="97" cy="285" r="4.5" fill="#FFF2E8" opacity="0.7" />
      </g>
    </svg>
  );
}

/* ============================================================================
 * 02 — WEB & DIGITAL EXPERIENCES: Creative Developer + Laptop + UI Windows
 * ========================================================================== */
export function WebDigitalIllustration() {
  const p = 'c2';
  return (
    <svg
      viewBox="0 0 460 400"
      role="img"
      aria-label="3D cartoon creative developer character with a laptop and floating website interface windows"
      className="h-auto w-full overflow-visible"
    >
      <SharedClayDefs p={p} stageColor="#D4DEC7" stageLight="#ECF1E4" />

      <circle cx="235" cy="205" r="148" fill={`url(#${p}-stage)`} opacity="0.82" />
      <ellipse cx="232" cy="342" rx="115" ry="14" fill="#173E2D" opacity="0.18" filter={`url(#${p}-ground)`} />

      {/* Floating Website UI Window (Top Left) */}
      <g className="animate-float-slow" filter={`url(#${p}-floatShadow)`}>
        <g transform="translate(52, 74) rotate(-6)">
          <rect x="0" y="0" width="112" height="76" rx="14" fill="#FAF4E6" stroke="#173E2D" strokeOpacity="0.14" />
          <circle cx="14" cy="13" r="3.2" fill="#D98B5F" />
          <circle cx="24" cy="13" r="3.2" fill="#E9B95E" />
          <circle cx="34" cy="13" r="3.2" fill="#173E2D" opacity="0.5" />
          <rect x="12" y="25" width="52" height="10" rx="5" fill={`url(#${p}-green)`} />
          <rect x="12" y="42" width="88" height="22" rx="7" fill="#D9DFC9" />
          <circle cx="88" cy="30" r="8" fill={`url(#${p}-butter)`} />
        </g>
      </g>

      {/* Floating Component Card (Top Right) */}
      <g className="animate-float-reverse" filter={`url(#${p}-floatShadow)`}>
        <g transform="translate(310, 68) rotate(8)">
          <rect x="0" y="0" width="98" height="68" rx="14" fill="#173E2D" />
          <path d="M22 28 L12 36 L22 44" fill="none" stroke="#E9B95E" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 28 L50 36 L40 44" fill="none" stroke="#E9B95E" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M34 25 L28 47" stroke="#D98B5F" strokeWidth="3" strokeLinecap="round" />
          <rect x="60" y="27" width="26" height="6" rx="3" fill="#F5EBD5" opacity="0.85" />
          <rect x="60" y="39" width="18" height="6" rx="3" fill="#D9DFC9" opacity="0.6" />
        </g>
      </g>

      {/* Developer Character */}
      <g filter={`url(#${p}-shadow)`}>
        {/* Legs & Sneakers */}
        <path d="M192 266 C188 290, 186 308, 188 322" stroke={`url(#${p}-ink)`} strokeWidth="22" strokeLinecap="round" />
        <path d="M250 266 C254 290, 256 308, 254 322" stroke={`url(#${p}-ink)`} strokeWidth="22" strokeLinecap="round" />
        <g transform="translate(158, 308)">
          <path d="M12 10 C12 3, 34 2, 39 11 L47 18 C55 19, 60 22, 60 28 L8 28 C7 22, 9 15, 12 10 Z" fill={`url(#${p}-green)`} />
          <rect x="6" y="26" width="56" height="8.5" rx="4.25" fill={`url(#${p}-cream)`} />
        </g>
        <g transform="translate(234, 308)">
          <path d="M10 10 C12 3, 34 2, 38 11 L47 18 C55 19, 60 22, 60 28 L8 28 C7 22, 9 15, 10 10 Z" fill={`url(#${p}-green)`} />
          <rect x="6" y="26" width="56" height="8.5" rx="4.25" fill={`url(#${p}-cream)`} />
        </g>

        {/* Forest-Green Crewneck Sweater */}
        <rect x="172" y="176" width="98" height="100" rx="38" fill={`url(#${p}-green)`} />
        <ellipse cx="221" cy="182" rx="22" ry="7" fill="#FAF4E6" opacity="0.9" />

        {/* Head & Sculpted Hair + Studio Glasses */}
        <circle cx="221" cy="134" r="41" fill={`url(#${p}-skin)`} />
        <path d="M180 124 C178 92, 214 80, 246 92 C264 100, 266 120, 256 128 C242 112, 200 112, 180 124 Z" fill={`url(#${p}-ink)`} />
        {/* Round Glasses */}
        <circle cx="206" cy="136" r="12" fill="#FAF4E6" fillOpacity="0.22" stroke="#173E2D" strokeWidth="3.2" />
        <circle cx="236" cy="136" r="12" fill="#FAF4E6" fillOpacity="0.22" stroke="#173E2D" strokeWidth="3.2" />
        <line x1="218" y1="136" x2="224" y2="136" stroke="#173E2D" strokeWidth="3.2" />
        <circle cx="206" cy="136" r="3.2" fill="#252820" />
        <circle cx="236" cy="136" r="3.2" fill="#252820" />
        <path d="M214 152 Q221 157 228 152" fill="none" stroke="#252820" strokeWidth="2.6" strokeLinecap="round" />

        {/* Arms typing on 3D Laptop */}
        <path d="M178 206 C154 222, 158 248, 194 252" fill="none" stroke={`url(#${p}-green)`} strokeWidth="22" strokeLinecap="round" />
        <path d="M266 206 C290 222, 286 248, 252 252" fill="none" stroke={`url(#${p}-green)`} strokeWidth="22" strokeLinecap="round" />
      </g>

      {/* 3D Sleek Studio Laptop */}
      <g transform="translate(154, 218)" filter={`url(#${p}-shadow)`}>
        {/* Screen Lid */}
        <rect x="20" y="0" width="112" height="70" rx="12" fill={`url(#${p}-cream)`} stroke="#173E2D" strokeOpacity="0.18" strokeWidth="2" />
        <rect x="28" y="8" width="96" height="52" rx="7" fill="#173E2D" />
        {/* Screen Glow Bars */}
        <rect x="37" y="18" width="44" height="7" rx="3.5" fill="#E9B95E" />
        <rect x="37" y="30" width="74" height="6" rx="3" fill="#D9DFC9" opacity="0.7" />
        <rect x="37" y="41" width="58" height="6" rx="3" fill="#D98B5F" opacity="0.85" />
        {/* Laptop Base */}
        <path d="M8 68 L144 68 L156 80 L-4 80 Z" fill={`url(#${p}-cream)`} />
        <rect x="56" y="71" width="40" height="4" rx="2" fill="#173E2D" opacity="0.22" />
      </g>

      {/* Hands on laptop */}
      <circle cx="196" cy="264" r="10.5" fill={`url(#${p}-skin)`} />
      <circle cx="252" cy="264" r="10.5" fill={`url(#${p}-skin)`} />

      {/* 3D Floating Cursor & Butter Sphere */}
      <g className="animate-float-reverse" filter={`url(#${p}-floatShadow)`}>
        <path d="M358 248 L366 286 L376 274 L392 276 Z" fill={`url(#${p}-terracotta)`} stroke="#FAF4E6" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      <g className="animate-float-slow" filter={`url(#${p}-floatShadow)`}>
        <circle cx="96" cy="252" r="14" fill={`url(#${p}-butter)`} />
        <circle cx="91" cy="247" r="4" fill="#FFF9E6" opacity="0.8" />
      </g>
    </svg>
  );
}

/* ============================================================================
 * 03 — CONTENT & VISUAL PRODUCTION: Filmmaker + Cinema Camera + Softbox
 * ========================================================================== */
export function ContentProductionIllustration() {
  const p = 'c3';
  return (
    <svg
      viewBox="0 0 460 400"
      role="img"
      aria-label="3D cartoon filmmaker character operating a cinema camera with studio lighting and floating reel frame"
      className="h-auto w-full overflow-visible"
    >
      <SharedClayDefs p={p} stageColor="#EAD3C1" stageLight="#FAF0E8" />

      <circle cx="235" cy="205" r="148" fill={`url(#${p}-stage)`} opacity="0.8" />
      <ellipse cx="232" cy="342" rx="115" ry="14" fill="#173E2D" opacity="0.18" filter={`url(#${p}-ground)`} />

      {/* Studio Softbox Light (Top Left) */}
      <g className="animate-float-slow" filter={`url(#${p}-floatShadow)`}>
        <g transform="translate(56, 86) rotate(-14)">
          <rect x="0" y="0" width="54" height="44" rx="10" fill="#173E2D" />
          <rect x="6" y="6" width="42" height="32" rx="6" fill="#FFF7DF" />
          <path d="M54 10 L94 2 L94 42 L54 34 Z" fill="#E9B95E" opacity="0.24" />
        </g>
      </g>

      {/* Floating Vertical Reels Frame (Top Right) */}
      <g className="animate-float-reverse" filter={`url(#${p}-floatShadow)`}>
        <g transform="translate(328, 66) rotate(9)">
          <rect x="0" y="0" width="66" height="96" rx="14" fill="#FAF4E6" stroke="#173E2D" strokeOpacity="0.14" />
          <rect x="7" y="7" width="52" height="64" rx="9" fill={`url(#${p}-terracotta)`} />
          <polygon points="28,30 28,48 44,39" fill="#FAF4E6" />
          <rect x="12" y="78" width="32" height="5" rx="2.5" fill="#173E2D" opacity="0.65" />
          <rect x="12" y="86" width="22" height="4" rx="2" fill="#173E2D" opacity="0.28" />
        </g>
      </g>

      {/* Filmmaker Character */}
      <g filter={`url(#${p}-shadow)`}>
        {/* Legs & Sneakers */}
        <path d="M160 264 C156 290, 154 308, 156 322" stroke={`url(#${p}-ink)`} strokeWidth="22" strokeLinecap="round" />
        <path d="M210 264 C214 290, 216 308, 214 322" stroke={`url(#${p}-ink)`} strokeWidth="22" strokeLinecap="round" />
        <g transform="translate(128, 308)">
          <path d="M12 10 C12 3, 34 2, 39 11 L47 18 C55 19, 60 22, 60 28 L8 28 C7 22, 9 15, 12 10 Z" fill={`url(#${p}-green)`} />
          <rect x="6" y="26" width="56" height="8.5" rx="4.25" fill={`url(#${p}-cream)`} />
        </g>
        <g transform="translate(194, 308)">
          <path d="M10 10 C12 3, 34 2, 38 11 L47 18 C55 19, 60 22, 60 28 L8 28 C7 22, 9 15, 10 10 Z" fill={`url(#${p}-green)`} />
          <rect x="6" y="26" width="56" height="8.5" rx="4.25" fill={`url(#${p}-cream)`} />
        </g>

        {/* Cream Tee + Forest Green Utility Vest */}
        <rect x="142" y="178" width="88" height="98" rx="36" fill={`url(#${p}-cream)`} />
        <path d="M150 182 L176 182 L176 270 L148 270 Z" fill={`url(#${p}-green)`} />
        <path d="M196 182 L222 182 L224 270 L196 270 Z" fill={`url(#${p}-green)`} />

        {/* Head + Reversed Terracotta Cap */}
        <circle cx="186" cy="136" r="40" fill={`url(#${p}-skin)`} />
        <path d="M148 122 C148 94, 224 94, 224 122 Z" fill={`url(#${p}-terracotta)`} />
        <path d="M150 120 L122 126 C118 127, 120 133, 126 132 L152 126 Z" fill="#B5653B" />
        <circle cx="176" cy="138" r="3.6" fill="#252820" />
        <circle cx="202" cy="138" r="3.6" fill="#252820" />
        <path d="M184 150 Q192 155 198 150" fill="none" stroke="#252820" strokeWidth="2.6" strokeLinecap="round" />

        {/* Arms operating cinema camera */}
        <path d="M222 208 C246 210, 260 218, 268 220" fill="none" stroke={`url(#${p}-cream)`} strokeWidth="20" strokeLinecap="round" />
        <circle cx="268" cy="220" r="11" fill={`url(#${p}-skin)`} />
      </g>

      {/* 3D Cinema Camera on Tripod */}
      <g transform="translate(248, 178)" filter={`url(#${p}-shadow)`}>
        {/* Tripod Legs */}
        <line x1="56" y1="68" x2="22" y2="162" stroke="#173E2D" strokeWidth="7" strokeLinecap="round" />
        <line x1="56" y1="68" x2="94" y2="162" stroke="#173E2D" strokeWidth="7" strokeLinecap="round" />
        <line x1="56" y1="68" x2="58" y2="156" stroke="#2D6249" strokeWidth="6" strokeLinecap="round" />
        {/* Top Reels */}
        <circle cx="32" cy="14" r="16" fill={`url(#${p}-butter)`} />
        <circle cx="32" cy="14" r="5" fill="#FAF4E6" />
        <circle cx="66" cy="14" r="16" fill={`url(#${p}-butter)`} />
        <circle cx="66" cy="14" r="5" fill="#FAF4E6" />
        {/* Camera Body */}
        <rect x="14" y="24" width="76" height="48" rx="13" fill={`url(#${p}-green)`} />
        <circle cx="32" cy="48" r="7" fill="#D98B5F" />
        {/* Matte Box Lens */}
        <path d="M88 32 L118 24 L118 72 L88 64 Z" fill={`url(#${p}-ink)`} />
        <ellipse cx="116" cy="48" rx="5" ry="18" fill="#D9DFC9" opacity="0.4" />
      </g>

      {/* Floating Mini Clapperboard */}
      <g className="animate-float-slow" filter={`url(#${p}-floatShadow)`}>
        <g transform="translate(340, 268) rotate(-8)">
          <rect x="0" y="10" width="52" height="36" rx="7" fill="#173E2D" />
          <rect x="0" y="0" width="52" height="11" rx="4" transform="rotate(-10 0 11)" fill="#FAF4E6" />
          <line x1="12" y1="0" x2="18" y2="10" stroke="#173E2D" strokeWidth="4" />
          <line x1="28" y1="-2" x2="34" y2="8" stroke="#173E2D" strokeWidth="4" />
        </g>
      </g>
    </svg>
  );
}

/* ============================================================================
 * 04 — MARKETING & GROWTH: Growth Strategist + Upward 3D Arrow + Analytics
 * ========================================================================== */
export function MarketingGrowthIllustration() {
  const p = 'c4';
  return (
    <svg
      viewBox="0 0 460 400"
      role="img"
      aria-label="3D cartoon marketing strategist character launching an upward growth trajectory arrow with campaign analytics"
      className="h-auto w-full overflow-visible"
    >
      <SharedClayDefs p={p} stageColor="#EFE0B7" stageLight="#FCF5DF" />

      <circle cx="235" cy="205" r="148" fill={`url(#${p}-stage)`} opacity="0.82" />
      <ellipse cx="228" cy="342" rx="115" ry="14" fill="#173E2D" opacity="0.18" filter={`url(#${p}-ground)`} />

      {/* Floating Campaign Analytics Card (Top Left) */}
      <g className="animate-float-slow" filter={`url(#${p}-floatShadow)`}>
        <g transform="translate(52, 74) rotate(-7)">
          <rect x="0" y="0" width="108" height="80" rx="14" fill="#FAF4E6" stroke="#173E2D" strokeOpacity="0.14" />
          <rect x="14" y="48" width="14" height="20" rx="5" fill="#D9DFC9" />
          <rect x="34" y="36" width="14" height="32" rx="5" fill={`url(#${p}-butter)`} />
          <rect x="54" y="24" width="14" height="44" rx="5" fill={`url(#${p}-terracotta)`} />
          <rect x="74" y="14" width="14" height="54" rx="5" fill={`url(#${p}-green)`} />
        </g>
      </g>

      {/* Floating Target Disc (Bottom Right) */}
      <g className="animate-float-reverse" filter={`url(#${p}-floatShadow)`}>
        <circle cx="372" cy="274" r="28" fill="#FAF4E6" stroke="#173E2D" strokeOpacity="0.12" />
        <circle cx="372" cy="274" r="18" fill={`url(#${p}-terracotta)`} />
        <circle cx="372" cy="274" r="8" fill="#FAF4E6" />
        <circle cx="372" cy="274" r="3.5" fill="#173E2D" />
      </g>

      {/* Upward 3D Growth Trajectory Arrow */}
      <g filter={`url(#${p}-shadow)`}>
        <path
          d="M98 308 C172 292, 250 226, 344 106"
          fill="none"
          stroke={`url(#${p}-terracotta)`}
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M312 104 L362 84 L354 136 Z"
          fill={`url(#${p}-butter)`}
          stroke="#173E2D"
          strokeOpacity="0.15"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>

      {/* Strategist Character */}
      <g filter={`url(#${p}-shadow)`}>
        <path d="M174 264 C170 290, 168 308, 170 322" stroke={`url(#${p}-ink)`} strokeWidth="22" strokeLinecap="round" />
        <path d="M224 264 C228 290, 230 308, 228 322" stroke={`url(#${p}-ink)`} strokeWidth="22" strokeLinecap="round" />
        <g transform="translate(142, 308)">
          <path d="M12 10 C12 3, 34 2, 39 11 L47 18 C55 19, 60 22, 60 28 L8 28 C7 22, 9 15, 12 10 Z" fill={`url(#${p}-green)`} />
          <rect x="6" y="26" width="56" height="8.5" rx="4.25" fill={`url(#${p}-cream)`} />
        </g>
        <g transform="translate(208, 308)">
          <path d="M10 10 C12 3, 34 2, 38 11 L47 18 C55 19, 60 22, 60 28 L8 28 C7 22, 9 15, 10 10 Z" fill={`url(#${p}-green)`} />
          <rect x="6" y="26" width="56" height="8.5" rx="4.25" fill={`url(#${p}-cream)`} />
        </g>

        {/* Forest-Green Blazer over Cream Shirt */}
        <rect x="154" y="176" width="90" height="100" rx="36" fill={`url(#${p}-green)`} />
        <path d="M188 178 L199 234 L210 178 Z" fill={`url(#${p}-cream)`} />

        {/* Head & Sculpted Hair */}
        <circle cx="199" cy="134" r="40" fill={`url(#${p}-skin)`} />
        <path d="M158 124 C162 88, 210 82, 238 104 C244 114, 240 124, 234 126 C214 110, 180 112, 158 124 Z" fill={`url(#${p}-ink)`} />
        <circle cx="187" cy="136" r="3.6" fill="#252820" />
        <circle cx="212" cy="136" r="3.6" fill="#252820" />
        <path d="M192 148 Q200 154 208 148" fill="none" stroke="#252820" strokeWidth="2.6" strokeLinecap="round" />

        {/* Arm holding sleek megaphone / pointing toward peak */}
        <path d="M238 202 C266 192, 286 176, 300 162" fill="none" stroke={`url(#${p}-green)`} strokeWidth="20" strokeLinecap="round" />
        <circle cx="302" cy="160" r="11" fill={`url(#${p}-skin)`} />
      </g>

      {/* Small Sculpted Megaphone Accent */}
      <g transform="translate(300, 128) rotate(-20)" filter={`url(#${p}-floatShadow)`}>
        <path d="M0 16 L36 2 L36 38 L0 24 Z" fill={`url(#${p}-cream)`} stroke="#173E2D" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="36" cy="20" rx="5" ry="18" fill="#173E2D" />
      </g>
    </svg>
  );
}

/* ============================================================================
 * 05 — DIGITAL INNOVATION: Friendly Inventor + Glowing Modular Cube + Nodes
 * ========================================================================== */
export function DigitalInnovationIllustration() {
  const p = 'c5';
  return (
    <svg
      viewBox="0 0 460 400"
      role="img"
      aria-label="3D cartoon inventor character with studio goggles holding a glowing modular technology cube surrounded by connected workflow nodes"
      className="h-auto w-full overflow-visible"
    >
      <SharedClayDefs p={p} stageColor="#D7DFC8" stageLight="#EFF2E7" />

      <circle cx="235" cy="205" r="148" fill={`url(#${p}-stage)`} opacity="0.82" />
      <ellipse cx="228" cy="342" rx="112" ry="14" fill="#173E2D" opacity="0.18" filter={`url(#${p}-ground)`} />

      {/* Connected Automation Nodes (Top Left & Bottom Right) */}
      <g className="animate-float-slow" filter={`url(#${p}-floatShadow)`}>
        <path d="M84 114 Q124 94 146 122" fill="none" stroke="#173E2D" strokeOpacity="0.28" strokeWidth="3" strokeDasharray="5 6" />
        <circle cx="80" cy="116" r="22" fill="#FAF4E6" stroke="#173E2D" strokeOpacity="0.14" />
        <circle cx="80" cy="116" r="9" fill={`url(#${p}-terracotta)`} />
        <circle cx="146" cy="122" r="13" fill={`url(#${p}-butter)`} />
      </g>

      {/* Floating Idea Bulb Spark (Top Right) */}
      <g className="animate-float-reverse" filter={`url(#${p}-floatShadow)`}>
        <g transform="translate(348, 78)">
          <circle cx="22" cy="22" r="22" fill={`url(#${p}-butter)`} />
          <path d="M16 39 H28 L26 47 H18 Z" fill="#173E2D" />
          <path d="M22 12 V26 M16 19 H28" stroke="#FFFDF7" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>

      {/* Inventor Character */}
      <g filter={`url(#${p}-shadow)`}>
        <path d="M174 264 C170 290, 168 308, 170 322" stroke={`url(#${p}-ink)`} strokeWidth="22" strokeLinecap="round" />
        <path d="M224 264 C228 290, 230 308, 228 322" stroke={`url(#${p}-ink)`} strokeWidth="22" strokeLinecap="round" />
        <g transform="translate(142, 308)">
          <path d="M12 10 C12 3, 34 2, 39 11 L47 18 C55 19, 60 22, 60 28 L8 28 C7 22, 9 15, 12 10 Z" fill={`url(#${p}-green)`} />
          <rect x="6" y="26" width="56" height="8.5" rx="4.25" fill={`url(#${p}-cream)`} />
        </g>
        <g transform="translate(208, 308)">
          <path d="M10 10 C12 3, 34 2, 38 11 L47 18 C55 19, 60 22, 60 28 L8 28 C7 22, 9 15, 10 10 Z" fill={`url(#${p}-green)`} />
          <rect x="6" y="26" width="56" height="8.5" rx="4.25" fill={`url(#${p}-cream)`} />
        </g>

        {/* Cream Tech Coat over Forest Green Turtleneck */}
        <rect x="152" y="176" width="94" height="102" rx="36" fill={`url(#${p}-cream)`} />
        <rect x="182" y="176" width="34" height="96" rx="12" fill={`url(#${p}-green)`} />

        {/* Head & Studio Goggles on Forehead */}
        <circle cx="199" cy="134" r="40" fill={`url(#${p}-skin)`} />
        <path d="M160 120 C162 90, 236 90, 238 120 C222 110, 176 110, 160 120 Z" fill={`url(#${p}-ink)`} />
        {/* Brass/Butter Goggles Band & Lenses */}
        <rect x="160" y="106" width="78" height="10" rx="5" fill="#173E2D" />
        <circle cx="182" cy="108" r="13" fill={`url(#${p}-butter)`} stroke="#FAF4E6" strokeWidth="2.5" />
        <circle cx="216" cy="108" r="13" fill={`url(#${p}-butter)`} stroke="#FAF4E6" strokeWidth="2.5" />
        <circle cx="179" cy="105" r="4" fill="#FFF9E6" opacity="0.8" />
        <circle cx="213" cy="105" r="4" fill="#FFF9E6" opacity="0.8" />

        {/* Face */}
        <circle cx="186" cy="140" r="3.6" fill="#252820" />
        <circle cx="212" cy="140" r="3.6" fill="#252820" />
        <path d="M192 152 Q200 158 208 152" fill="none" stroke="#252820" strokeWidth="2.6" strokeLinecap="round" />

        {/* Arms presenting glowing modular cube */}
        <path d="M158 208 C148 228, 174 242, 224 236" fill="none" stroke={`url(#${p}-cream)`} strokeWidth="20" strokeLinecap="round" />
        <path d="M242 206 C268 214, 282 222, 286 226" fill="none" stroke={`url(#${p}-cream)`} strokeWidth="20" strokeLinecap="round" />
      </g>

      {/* Glowing 3D Isometric Modular Tech Cube */}
      <g className="animate-float-slow" transform="translate(274, 178)" filter={`url(#${p}-shadow)`}>
        {/* Top Face */}
        <polygon points="44,0 88,22 44,44 0,22" fill={`url(#${p}-butter)`} />
        {/* Left Face */}
        <polygon points="0,22 44,44 44,92 0,70" fill={`url(#${p}-green)`} />
        {/* Right Face */}
        <polygon points="44,44 88,22 88,70 44,92" fill={`url(#${p}-terracotta)`} />
        {/* Inner glowing node */}
        <circle cx="44" cy="44" r="11" fill="#FAF4E6" />
        <circle cx="44" cy="44" r="5" fill="#173E2D" />
      </g>

      {/* Hands holding cube */}
      <circle cx="268" cy="236" r="10.5" fill={`url(#${p}-skin)`} />
      <circle cx="358" cy="236" r="10.5" fill={`url(#${p}-skin)`} />

      {/* Bottom Left Gear Chip */}
      <g className="animate-float-reverse" filter={`url(#${p}-floatShadow)`}>
        <circle cx="96" cy="264" r="18" fill={`url(#${p}-green)`} />
        <circle cx="96" cy="264" r="7" fill="#FAF4E6" />
      </g>
    </svg>
  );
}

export const SERVICE_ILLUSTRATIONS = {
  'brand-identity': BrandIdentityIllustration,
  'web-digital': WebDigitalIllustration,
  'content-production': ContentProductionIllustration,
  'marketing-growth': MarketingGrowthIllustration,
  'digital-innovation': DigitalInnovationIllustration,
};
