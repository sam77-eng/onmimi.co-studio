/**
 * Original 3D-inspired editorial artworks for Mission 03's five Studio Concept projects.
 * Each artwork uses unique SVG <defs> prefixes (p1..p5) so multiple cards and modal previews
 * can coexist cleanly without gradient or filter ID collisions.
 */

function ArtworkDefs({ p, bgStart, bgEnd }) {
  return (
    <defs>
      <linearGradient id={`${p}-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={bgStart} />
        <stop offset="100%" stopColor={bgEnd} />
      </linearGradient>
      <linearGradient id={`${p}-green`} x1="15%" y1="10%" x2="88%" y2="92%">
        <stop offset="0%" stopColor="#2F6E51" />
        <stop offset="50%" stopColor="#173E2D" />
        <stop offset="100%" stopColor="#0B2217" />
      </linearGradient>
      <linearGradient id={`${p}-cream`} x1="15%" y1="10%" x2="88%" y2="92%">
        <stop offset="0%" stopColor="#FFFDF8" />
        <stop offset="60%" stopColor="#F5EBD5" />
        <stop offset="100%" stopColor="#D6C49F" />
      </linearGradient>
      <radialGradient id={`${p}-terracotta`} cx="30%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#F6C6AA" />
        <stop offset="50%" stopColor="#D98B5F" />
        <stop offset="100%" stopColor="#A35830" />
      </radialGradient>
      <radialGradient id={`${p}-butter`} cx="32%" cy="28%" r="70%">
        <stop offset="0%" stopColor="#FFF5D4" />
        <stop offset="48%" stopColor="#E9B95E" />
        <stop offset="100%" stopColor="#B88224" />
      </radialGradient>
      <filter id={`${p}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#173E2D" floodOpacity="0.16" />
      </filter>
    </defs>
  );
}

export function KoraBotanicalsArtwork() {
  const p = 'p1';
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Kora Botanicals packaging and identity concept artwork" className="h-full w-full object-cover">
      <ArtworkDefs p={p} bgStart="#F4E6D6" bgEnd="#E8D2BC" />
      <rect width="560" height="360" fill={`url(#${p}-bg)`} />

      {/* Soft Arch Stage */}
      <path d="M120 360 L120 140 C120 55, 440 55, 440 140 L440 360 Z" fill="#FAF4E6" opacity="0.65" />

      {/* Sculpted Apothecary Box */}
      <g transform="translate(150, 96)" filter={`url(#${p}-shadow)`}>
        <rect x="0" y="0" width="128" height="210" rx="18" fill={`url(#${p}-green)`} />
        <rect x="16" y="34" width="96" height="118" rx="10" fill={`url(#${p}-cream)`} />
        <circle cx="64" cy="76" r="18" fill={`url(#${p}-terracotta)`} />
        <rect x="34" y="108" width="60" height="8" rx="4" fill="#173E2D" />
        <rect x="44" y="122" width="40" height="5" rx="2.5" fill="#173E2D" opacity="0.45" />
      </g>

      {/* Glass Dropper Bottle */}
      <g transform="translate(302, 132)" filter={`url(#${p}-shadow)`}>
        <rect x="34" y="0" width="22" height="24" rx="11" fill="#252820" />
        <rect x="26" y="20" width="38" height="14" rx="5" fill={`url(#${p}-butter)`} />
        <rect x="6" y="34" width="78" height="140" rx="22" fill={`url(#${p}-terracotta)`} />
        <rect x="16" y="64" width="58" height="72" rx="10" fill="#FAF4E6" />
        <circle cx="45" cy="92" r="10" fill="#173E2D" />
        <rect x="27" y="110" width="36" height="6" rx="3" fill="#173E2D" opacity="0.6" />
      </g>

      {/* Floating Clay Botanical Leaf & Sphere */}
      <circle cx="430" cy="92" r="22" fill={`url(#${p}-butter)`} filter={`url(#${p}-shadow)`} />
      <circle cx="96" cy="240" r="14" fill={`url(#${p}-terracotta)`} filter={`url(#${p}-shadow)`} />
    </svg>
  );
}

export function AtelierFormaArtwork() {
  const p = 'p2';
  return (
    <svg viewBox="0 0 560 400" role="img" aria-label="Atelier Forma editorial website concept artwork" className="h-full w-full object-cover">
      <ArtworkDefs p={p} bgStart="#DFE6D2" bgEnd="#CBD5BA" />
      <rect width="560" height="400" fill={`url(#${p}-bg)`} />

      {/* Main Browser Window Frame */}
      <g transform="translate(52, 54)" filter={`url(#${p}-shadow)`}>
        <rect x="0" y="0" width="456" height="296" rx="22" fill="#FAF4E6" stroke="#173E2D" strokeOpacity="0.14" strokeWidth="1.5" />
        {/* Window Top Bar */}
        <circle cx="26" cy="24" r="5" fill="#D98B5F" />
        <circle cx="44" cy="24" r="5" fill="#E9B95E" />
        <circle cx="62" cy="24" r="5" fill="#173E2D" opacity="0.5" />
        <rect x="168" y="18" width="120" height="12" rx="6" fill="#D9DFC9" />

        {/* Editorial Split Inside Browser */}
        <rect x="26" y="54" width="180" height="22" rx="6" fill="#173E2D" />
        <rect x="26" y="88" width="144" height="14" rx="5" fill="#252820" opacity="0.25" />
        <rect x="26" y="110" width="120" height="10" rx="5" fill="#252820" opacity="0.16" />
        <rect x="26" y="146" width="96" height="30" rx="15" fill={`url(#${p}-terracotta)`} />

        {/* Right Sculptural Chair / Object Preview Card */}
        <rect x="234" y="54" width="196" height="214" rx="18" fill={`url(#${p}-green)`} />
        {/* 3D Sculpted Arch Chair Silhouette */}
        <path d="M292 184 C292 126, 372 126, 372 184 L372 232 L292 232 Z" fill={`url(#${p}-cream)`} />
        <circle cx="332" cy="112" r="22" fill={`url(#${p}-butter)`} />
        <rect x="26" y="198" width="184" height="70" rx="14" fill="#E9EEE1" />
      </g>
    </svg>
  );
}

export function PulsefieldArtwork() {
  const p = 'p3';
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Pulsefield Studio workspace application concept artwork" className="h-full w-full object-cover">
      <ArtworkDefs p={p} bgStart="#F6EAC9" bgEnd="#EAD8A8" />
      <rect width="560" height="360" fill={`url(#${p}-bg)`} />

      {/* App Shell */}
      <g transform="translate(56, 46)" filter={`url(#${p}-shadow)`}>
        <rect x="0" y="0" width="448" height="270" rx="22" fill="#FAF4E6" />
        {/* Sidebar */}
        <rect x="0" y="0" width="108" height="270" rx="22" fill={`url(#${p}-green)`} />
        <circle cx="34" cy="34" r="10" fill={`url(#${p}-butter)`} />
        <rect x="22" y="68" width="64" height="10" rx="5" fill="#FAF4E6" opacity="0.9" />
        <rect x="22" y="92" width="52" height="8" rx="4" fill="#D9DFC9" opacity="0.45" />
        <rect x="22" y="114" width="58" height="8" rx="4" fill="#D9DFC9" opacity="0.45" />
        <rect x="22" y="136" width="44" height="8" rx="4" fill="#D9DFC9" opacity="0.45" />

        {/* Spatial Moodboard Cards */}
        <rect x="132" y="28" width="136" height="106" rx="16" fill="#F2E2D2" />
        <circle cx="200" cy="70" r="24" fill={`url(#${p}-terracotta)`} />
        <rect x="150" y="106" width="76" height="8" rx="4" fill="#173E2D" opacity="0.65" />

        <rect x="286" y="28" width="138" height="106" rx="16" fill="#E9EEE1" />
        <rect x="304" y="48" width="102" height="44" rx="10" fill={`url(#${p}-green)`} />
        <rect x="304" y="104" width="66" height="8" rx="4" fill="#173E2D" opacity="0.55" />

        <rect x="132" y="152" width="292" height="92" rx="16" fill="#F5EBD5" stroke="#173E2D" strokeOpacity="0.12" />
        <circle cx="166" cy="198" r="18" fill={`url(#${p}-butter)`} />
        <rect x="198" y="186" width="124" height="10" rx="5" fill="#173E2D" />
        <rect x="198" y="206" width="84" height="8" rx="4" fill="#252820" opacity="0.3" />
        <rect x="348" y="186" width="56" height="24" rx="12" fill={`url(#${p}-terracotta)`} />
      </g>
    </svg>
  );
}

export function SunlitAtlasArtwork() {
  const p = 'p4';
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Sunlit Atlas interactive map storytelling concept artwork" className="h-full w-full object-cover">
      <ArtworkDefs p={p} bgStart="#F5E3D3" bgEnd="#E8CBB4" />
      <rect width="560" height="360" fill={`url(#${p}-bg)`} />

      {/* Layered Terrain Contours */}
      <path d="M0 240 Q140 160 280 220 T560 190 L560 360 L0 360 Z" fill="#D9DFC9" opacity="0.72" />
      <path d="M0 286 Q190 230 350 284 T560 264 L560 360 L0 360 Z" fill="#FAF4E6" opacity="0.88" />

      {/* Curved Route Path */}
      <path
        d="M92 260 C170 140, 310 270, 446 124"
        fill="none"
        stroke="#173E2D"
        strokeWidth="5"
        strokeDasharray="10 10"
        strokeLinecap="round"
      />

      {/* Sculpted 3D Map Pins */}
      <g transform="translate(74, 212)" filter={`url(#${p}-shadow)`}>
        <circle cx="24" cy="24" r="24" fill={`url(#${p}-terracotta)`} />
        <circle cx="24" cy="24" r="9" fill="#FAF4E6" />
      </g>

      <g transform="translate(248, 134)" filter={`url(#${p}-shadow)`}>
        <rect x="0" y="0" width="96" height="62" rx="16" fill="#FAF4E6" />
        <circle cx="28" cy="31" r="12" fill={`url(#${p}-green)`} />
        <rect x="48" y="23" width="34" height="7" rx="3.5" fill="#173E2D" />
        <rect x="48" y="35" width="24" height="5" rx="2.5" fill="#252820" opacity="0.35" />
      </g>

      <g transform="translate(416, 82)" filter={`url(#${p}-shadow)`}>
        <circle cx="30" cy="30" r="30" fill={`url(#${p}-butter)`} />
        <circle cx="30" cy="30" r="11" fill="#173E2D" />
      </g>
    </svg>
  );
}

export function HarvestLoomArtwork() {
  const p = 'p5';
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Harvest and Loom campaign and visual storytelling concept artwork" className="h-full w-full object-cover">
      <ArtworkDefs p={p} bgStart="#E7E8DA" bgEnd="#D4D9C4" />
      <rect width="560" height="360" fill={`url(#${p}-bg)`} />

      {/* Three Staggered Campaign Story Cards */}
      <g transform="translate(68, 72) rotate(-7)" filter={`url(#${p}-shadow)`}>
        <rect x="0" y="0" width="132" height="206" rx="20" fill={`url(#${p}-terracotta)`} />
        <circle cx="66" cy="88" r="34" fill={`url(#${p}-cream)`} />
        <rect x="26" y="148" width="80" height="10" rx="5" fill="#FAF4E6" />
        <rect x="38" y="166" width="56" height="6" rx="3" fill="#FAF4E6" opacity="0.65" />
      </g>

      <g transform="translate(214, 48)" filter={`url(#${p}-shadow)`}>
        <rect x="0" y="0" width="144" height="236" rx="22" fill={`url(#${p}-green)`} />
        <rect x="16" y="18" width="112" height="134" rx="14" fill={`url(#${p}-cream)`} />
        <path d="M56 68 L56 102 L88 85 Z" fill="#173E2D" />
        <rect x="22" y="170" width="96" height="10" rx="5" fill="#E9B95E" />
        <rect x="22" y="190" width="72" height="7" rx="3.5" fill="#FAF4E6" opacity="0.7" />
      </g>

      <g transform="translate(368, 86) rotate(7)" filter={`url(#${p}-shadow)`}>
        <rect x="0" y="0" width="128" height="196" rx="20" fill="#FAF4E6" />
        <rect x="14" y="16" width="100" height="104" rx="12" fill={`url(#${p}-butter)`} />
        <rect x="20" y="138" width="78" height="9" rx="4.5" fill="#173E2D" />
        <rect x="20" y="156" width="54" height="6" rx="3" fill="#252820" opacity="0.35" />
      </g>
    </svg>
  );
}

export const PORTFOLIO_ARTWORKS = {
  'kora-botanicals': KoraBotanicalsArtwork,
  'atelier-forma': AtelierFormaArtwork,
  'pulsefield-studio': PulsefieldArtwork,
  'sunlit-atlas': SunlitAtlasArtwork,
  'harvest-and-loom': HarvestLoomArtwork,
};
