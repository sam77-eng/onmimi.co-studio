import wordmarkLogo from '../assets/onmimi-logo-wordmark.png';
import { STUDIO_CONFIG } from '../config/studioConfig';

const FOOTER_LINKS = [
  { label: 'Home', targetId: 'hero' },
  { label: 'Services', targetId: 'services' },
  { label: 'Our Work', targetId: 'work' },
  { label: 'About Us', targetId: 'about' },
  { label: 'Contact', targetId: 'contact' },
];

/**
 * Mission 05 — Final Signature Footer.
 * Forest-green (#173E2D) and warm-cream (#F5EBD5) editorial composition
 * featuring the official OnMimi.Co wordmark, walking-M horizon motif,
 * working section navigation, and dynamic copyright year.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    if (targetId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(targetId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <footer className="relative z-10 w-full bg-[#173E2D] text-[#F5EBD5] pt-14 pb-10 sm:pt-18 sm:pb-12 overflow-hidden">
      {/* Subtle Walking-M Inspired Curved Swoop Motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 72"
        preserveAspectRatio="none"
        className="pointer-events-none mx-auto mb-10 block h-8 w-full max-w-7xl px-4 sm:px-6 lg:px-10 opacity-35"
      >
        <path
          d="M 10 56 Q 580 6 1190 48"
          fill="none"
          stroke="#E9B95E"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="1150" cy="24" r="5" fill="#D98B5F" />
        <circle cx="1168" cy="18" r="3" fill="#E9B95E" />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start pb-12 border-b border-[#F5EBD5]/14">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, 'hero')}
              aria-label="Back to OnMimi.Co top"
              className="inline-block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9B95E]"
            >
              <img
                src={wordmarkLogo}
                alt="OnMimi.Co"
                width={932}
                height={304}
                loading="lazy"
                decoding="async"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </a>

            <p className="mt-5 font-display-serif italic text-xl sm:text-2xl font-semibold leading-snug text-[#F5EBD5]">
              Made with imagination.
              <br />
              Built to move ideas forward.
            </p>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F5EBD5]/72">
              An international Creative Technology &amp; Growth Studio founded by
              Bhukya Sam and Jurru Vamshi.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#E9B95E]">
              Explore
            </p>
            <ul className="mt-4 flex flex-col gap-2.5 list-none p-0 m-0">
              {FOOTER_LINKS.map((item) => (
                <li key={item.targetId}>
                  <a
                    href={`#${item.targetId}`}
                    onClick={(e) => handleNavClick(e, item.targetId)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#F5EBD5]/85 transition-colors hover:text-[#E9B95E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B95E]"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#E9B95E]">
                Business Inquiries
              </p>
              {STUDIO_CONFIG.businessEmail ? (
                <a
                  href={`mailto:${STUDIO_CONFIG.businessEmail}`}
                  className="mt-2 inline-block text-sm font-semibold text-[#F5EBD5] underline decoration-[#D98B5F] underline-offset-4 hover:text-[#E9B95E]"
                >
                  {STUDIO_CONFIG.businessEmail}
                </a>
              ) : (
                <p className="mt-2 text-sm text-[#F5EBD5]/75">
                  Official studio email — pending confirmation
                </p>
              )}
            </div>

            <div>
              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#E9B95E]">
                Social
              </p>
              {STUDIO_CONFIG.social.studioInstagramUrl ? (
                <a
                  href={STUDIO_CONFIG.social.studioInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#F5EBD5]/85 hover:text-[#E9B95E]"
                >
                  <span>
                    Instagram · {STUDIO_CONFIG.social.studioInstagramHandle}
                  </span>
                </a>
              ) : (
                <p className="mt-2 text-sm text-[#F5EBD5]/75">
                  Instagram — handles pending confirmation
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#F5EBD5]/65">
          <p>&copy; {currentYear} OnMimi.Co. All rights reserved.</p>
          <p>Creative Technology &amp; Growth Studio</p>
        </div>
      </div>
    </footer>
  );
}
