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
                alt="Onmimi Co Studio official OnMimi.Co logo"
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
              Onmimi Co Studio — an international Creative Technology &amp; Growth
              Studio founded by Bhukya Sam and Jurru Vamshi.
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
              <a
                href={`mailto:${STUDIO_CONFIG.businessEmail}`}
                aria-label={`Email OnMimi.Co at ${STUDIO_CONFIG.businessEmail}`}
                className="mt-2 inline-block text-sm font-semibold text-[#F5EBD5] underline decoration-[#D98B5F] underline-offset-4 transition-colors hover:text-[#E9B95E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B95E] break-all"
              >
                {STUDIO_CONFIG.businessEmail}
              </a>
            </div>

            <div>
              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#E9B95E]">
                Social
              </p>
              <div className="mt-2 flex flex-col gap-2.5">
                <a
                  href={STUDIO_CONFIG.social.studioInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Onmimi Co Studio on Instagram (opens in a new tab)"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F5EBD5]/90 transition-colors hover:text-[#E9B95E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B95E]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 shrink-0"
                  >
                    <rect
                      x="2.75"
                      y="2.75"
                      width="18.5"
                      height="18.5"
                      rx="5.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="4.25"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                  </svg>
                  <span>
                    Instagram · {STUDIO_CONFIG.social.studioInstagramHandle}
                  </span>
                </a>

                <a
                  href="https://github.com/sam77-eng"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Bhukya Sam on GitHub (opens in a new tab)"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F5EBD5]/90 transition-colors hover:text-[#E9B95E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B95E]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 shrink-0"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>Bhukya Sam on GitHub</span>
                </a>
                {/* // TODO: add LinkedIn/X/Behance links when profiles are created */}
              </div>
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
