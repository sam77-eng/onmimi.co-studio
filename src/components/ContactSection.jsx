import { useState } from 'react';
import { motion } from 'framer-motion';
import { STUDIO_CONFIG } from '../config/studioConfig';

const SERVICE_OPTIONS = [
  'Performance Marketing (Google & Meta Ads)',
  'Web Design & Development',
  'Application Development',
  'UI/UX Design',
  'Branding & Graphic Design',
  'SEO & Digital Marketing',
  'Content Creation',
  'Photography & Shooting',
  'Complete Digital Experience',
  'Other',
];

const BUSINESS_TYPE_OPTIONS = [
  'Startup / New Venture',
  'Founder / Entrepreneur',
  'E-commerce Brand',
  'Small & Growing Business',
  'Creator / Personal Brand',
  'Company Seeking Digital Transformation',
  'Other',
];

const BUDGET_OPTIONS = [
  'Prefer to discuss',
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $15,000',
  '$15,000+',
];

const STUDIO_QA = [
  {
    q: 'What is Onmimi.Co?',
    a: 'Onmimi.Co is an independent international creative technology and growth studio founded by Bhukya Sam and Vamshi. We combine branding, web and app development, UI/UX design, content production, SEO, and performance marketing.',
  },
  {
    q: 'Does Onmimi.Co offer performance marketing and website development?',
    a: 'Yes. We design and build websites, web apps, and landing pages, and run performance marketing across Google Ads and Meta Ads focused on qualified leads, enquiries, conversions, and campaign efficiency.',
  },
  {
    q: 'What is the difference between SEO and performance marketing?',
    a: 'SEO builds long-term organic search visibility through technical structure, content, and relevance. Performance marketing uses paid channels like Google Ads and Meta Ads with audience targeting, retargeting, conversion tracking, and budget optimization for measurable campaign objectives.',
  },
  {
    q: 'Can Onmimi.Co work with international startups and growing brands?',
    a: 'Yes. We collaborate remotely with startups, founders, e-commerce brands, creators, and businesses across different countries. Paid campaigns run using client advertising accounts and analytics tools.',
  },
  {
    q: 'How do I start a project and how is campaign performance measured?',
    a: 'Use the enquiry form above or email onmimi.costudio@gmail.com with your goals, target market, and timeline. For marketing engagements, we track enquiries, conversions, and campaign efficiency through client-owned analytics and ad platforms without making guaranteed ROAS or revenue promises.',
  },
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  company: '',
  businessType: '',
  targetMarket: '',
  service: '',
  budget: '',
  adBudget: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function WalkingMCrestIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      aria-hidden="true"
      className="h-20 w-auto sm:h-24 overflow-visible"
    >
      <defs>
        <linearGradient id="fin-m" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#2F6E51" />
          <stop offset="100%" stopColor="#173E2D" />
        </linearGradient>
        <radialGradient id="fin-butter" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF5D4" />
          <stop offset="100%" stopColor="#E9B95E" />
        </radialGradient>
      </defs>
      {/* Horizon Arc */}
      <path
        d="M 18 102 Q 90 80 162 100"
        fill="none"
        stroke="#D98B5F"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Mini Walking M Silhouette */}
      <g className="animate-float-slow">
        <path
          d="M 55 78 L 66 36 C 68 28, 76 26, 82 32 L 90 48 L 98 32 C 104 26, 112 28, 114 36 L 125 78 C 127 84, 121 88, 115 86 C 110 84, 108 78, 106 70 L 102 54 L 94 70 C 92 75, 88 75, 86 70 L 78 54 L 74 70 C 72 78, 70 84, 65 86 C 59 88, 53 84, 55 78 Z"
          fill="url(#fin-m)"
        />
        {/* Radiating Butter Sparks */}
        <circle cx="132" cy="24" r="7" fill="url(#fin-butter)" />
        <circle cx="145" cy="38" r="4" fill="#D98B5F" />
      </g>
    </svg>
  );
}

/**
 * Mission 05 — The Grand Finale:
 * Section 01: Final Brand Statement
 * Section 02: Configurable Contact Experience with full validation
 */
export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your business email.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service) {
      nextErrors.service = 'Please select a service.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message =
        'Please tell us a little about your project (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before continuing.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Preparing your inquiry...' });

    if (!STUDIO_CONFIG.contactFormEndpoint) {
      // Honest configurable submission state: never fake a sent email when no backend is configured
      window.setTimeout(() => {
        setStatus({
          type: 'unconfigured',
          message:
            'Your project brief passed validation, but a live form endpoint is not yet connected. You can copy your formatted brief below while business email delivery is being finalized.',
        });
      }, 350);
      return;
    }

    try {
      const res = await fetch(STUDIO_CONFIG.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error(`Submission failed with status ${res.status}`);
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message:
          'Thank you — your message has been received. Sam and Vamshi will respond shortly.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not deliver your message right now. Please try again or copy your brief below.',
      });
    }
  };

  const handleCopyBrief = async () => {
    const summary = [
      `Onmimi.Co Project Inquiry`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      form.company ? `Company / Brand: ${form.company}` : null,
      form.businessType ? `Business Type: ${form.businessType}` : null,
      form.targetMarket ? `Target Market / Country: ${form.targetMarket}` : null,
      `Service: ${form.service}`,
      form.budget ? `Project Budget: ${form.budget}` : null,
      form.adBudget ? `Approx. Ad Budget: ${form.adBudget}` : null,
      `Project Details:\n${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-statement-heading"
      className="scroll-mt-24 relative z-10 w-full bg-[#F5EBD5] pt-10 sm:pt-14 pb-20 sm:pb-28"
    >
      {/* Hairline Divider */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="h-px w-full bg-[#173E2D]/10" />
      </div>

      {/* =================================================================== */}
      {/* SECTION 01 — FINAL BRAND STATEMENT                                  */}
      {/* =================================================================== */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20 lg:px-10 lg:pt-24">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end pb-16 sm:pb-20 border-b border-[#173E2D]/10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 inline-flex items-center gap-2.5 rounded-full bg-[#D9DFC9]/65 px-3.5 py-1.5 ring-1 ring-[#173E2D]/12"
            >
              <span className="h-2 w-2 rounded-full bg-[#E9B95E]" />
              <span className="text-[0.6875rem] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#173E2D]">
                LET&apos;S MAKE SOMETHING MATTER
              </span>
            </motion.div>

            <motion.h2
              id="contact-statement-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.25rem,4.9vw,4.35rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#252820]"
            >
              Your next big idea deserves{' '}
              <span className="font-display-serif italic font-bold text-[#173E2D]">
                an extraordinary beginning.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-base sm:text-lg leading-[1.68] text-[#252820]/80"
            >
              We bring creative thinking, design and technology together to turn
              ambitious ideas into meaningful digital experiences.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <WalkingMCrestIllustration />
          </motion.div>
        </div>

        {/* ================================================================= */}
        {/* SECTION 02 — CONTACT EXPERIENCE                                   */}
        {/* ================================================================= */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#252820]">
                Have something in mind?
              </h3>
              <p className="mt-3 text-base sm:text-lg leading-[1.65] text-[#252820]/80">
                Tell us what you&apos;re imagining. Whether you&apos;re a startup,
                founder, or growing brand anywhere in the world, let&apos;s
                explore what we can create together.
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-[#FAF4E6] border border-[#173E2D]/12 p-6 sm:p-7 shadow-[0_18px_44px_-22px_rgba(23,62,45,0.14)] space-y-5">
              <div>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#52574A]">
                  Direct Business Email
                </p>
                <a
                  href={`mailto:${STUDIO_CONFIG.businessEmail}`}
                  aria-label={`Email OnMimi.Co at ${STUDIO_CONFIG.businessEmail}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#173E2D] underline decoration-[#D98B5F] underline-offset-4 transition-colors hover:text-[#1E4F39] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D] break-all"
                >
                  <span>{STUDIO_CONFIG.businessEmail}</span>
                </a>
              </div>

              <div className="h-px w-full bg-[#173E2D]/10" />

              <div>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#52574A]">
                  Instagram
                </p>
                <a
                  href={STUDIO_CONFIG.social.studioInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Onmimi.Co on Instagram (opens in a new tab)"
                  className="mt-1.5 inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#173E2D] transition-colors hover:text-[#D98B5F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4.5 w-4.5 shrink-0"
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
                  <span>{STUDIO_CONFIG.social.studioInstagramHandle}</span>
                </a>
              </div>

              <div className="h-px w-full bg-[#173E2D]/10" />

              <div>
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#52574A]">
                  Founders &amp; Next Step
                </p>
                <p className="mt-1 text-sm font-semibold text-[#173E2D]">
                  Bhukya Sam &amp; Jurru Vamshi
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52574A]">
                  We work with startups, founders, e-commerce brands, creators,
                  and businesses internationally. Share your goals, target
                  market, and timeline — paid campaigns run using your own ad
                  accounts and analytics tools.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-[2rem] bg-[#FAF4E6] border border-[#173E2D]/14 p-6 sm:p-9 lg:p-10 shadow-[0_24px_60px_-24px_rgba(23,62,45,0.16)]"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#173E2D]"
                  >
                    Full Name <span className="text-[#D98B5F]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-2 w-full rounded-xl bg-[#F5EBD5]/70 px-4 py-3 text-sm text-[#252820] placeholder:text-[#52574A]/65 ring-1 ring-[#173E2D]/15 transition-colors focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#173E2D]"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-[#B5542B]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Business Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#173E2D]"
                  >
                    Business Email <span className="text-[#D98B5F]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 w-full rounded-xl bg-[#F5EBD5]/70 px-4 py-3 text-sm text-[#252820] placeholder:text-[#52574A]/65 ring-1 ring-[#173E2D]/15 transition-colors focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#173E2D]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#B5542B]">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Company / Brand (optional) */}
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#173E2D]"
                  >
                    Company / Brand{' '}
                    <span className="font-normal text-[#52574A]">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Brand or studio name"
                    className="mt-2 w-full rounded-xl bg-[#F5EBD5]/70 px-4 py-3 text-sm text-[#252820] placeholder:text-[#52574A]/65 ring-1 ring-[#173E2D]/15 transition-colors focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#173E2D]"
                  />
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#173E2D]"
                  >
                    Service Required <span className="text-[#D98B5F]">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                    className="mt-2 w-full rounded-xl bg-[#F5EBD5]/70 px-4 py-3 text-sm text-[#252820] ring-1 ring-[#173E2D]/15 transition-colors focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#173E2D]"
                  >
                    <option value="">Select a discipline</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs font-medium text-[#B5542B]">
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* Project Budget (optional) */}
                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#173E2D]"
                  >
                    Project Budget{' '}
                    <span className="font-normal text-[#52574A]">(optional)</span>
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl bg-[#F5EBD5]/70 px-4 py-3 text-sm text-[#252820] ring-1 ring-[#173E2D]/15 transition-colors focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#173E2D]"
                  >
                    <option value="">Select an estimated range</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Business / Project Type (optional) */}
                <div>
                  <label
                    htmlFor="contact-businessType"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#173E2D]"
                  >
                    Business Type{' '}
                    <span className="font-normal text-[#52574A]">(optional)</span>
                  </label>
                  <select
                    id="contact-businessType"
                    name="businessType"
                    value={form.businessType}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl bg-[#F5EBD5]/70 px-4 py-3 text-sm text-[#252820] ring-1 ring-[#173E2D]/15 transition-colors focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#173E2D]"
                  >
                    <option value="">Select business stage</option>
                    {BUSINESS_TYPE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Target Market / Country (optional) */}
                <div>
                  <label
                    htmlFor="contact-targetMarket"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#173E2D]"
                  >
                    Target Market / Country{' '}
                    <span className="font-normal text-[#52574A]">(optional)</span>
                  </label>
                  <input
                    id="contact-targetMarket"
                    name="targetMarket"
                    type="text"
                    value={form.targetMarket}
                    onChange={handleChange}
                    placeholder="e.g. Global, US, UK, UAE, India"
                    className="mt-2 w-full rounded-xl bg-[#F5EBD5]/70 px-4 py-3 text-sm text-[#252820] placeholder:text-[#52574A]/65 ring-1 ring-[#173E2D]/15 transition-colors focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#173E2D]"
                  />
                </div>

                {/* Approximate Ad Budget (optional) */}
                <div>
                  <label
                    htmlFor="contact-adBudget"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#173E2D]"
                  >
                    Approx. Monthly Ad Budget{' '}
                    <span className="font-normal text-[#52574A]">(optional)</span>
                  </label>
                  <input
                    id="contact-adBudget"
                    name="adBudget"
                    type="text"
                    value={form.adBudget}
                    onChange={handleChange}
                    placeholder="If planning Google or Meta Ads"
                    className="mt-2 w-full rounded-xl bg-[#F5EBD5]/70 px-4 py-3 text-sm text-[#252820] placeholder:text-[#52574A]/65 ring-1 ring-[#173E2D]/15 transition-colors focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#173E2D]"
                  />
                </div>

                {/* Tell Us About Your Project */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#173E2D]"
                  >
                    Tell Us About Your Project{' '}
                    <span className="text-[#D98B5F]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share your goals, timeline, or what you'd like to build together..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-2 w-full resize-y rounded-xl bg-[#F5EBD5]/70 px-4 py-3 text-sm text-[#252820] placeholder:text-[#52574A]/65 ring-1 ring-[#173E2D]/15 transition-colors focus:bg-[#FFFDF8] focus:outline-none focus:ring-2 focus:ring-[#173E2D]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#B5542B]">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Status Feedback */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ring-1 ${
                    status.type === 'success'
                      ? 'bg-[#D9DFC9]/70 text-[#173E2D] ring-[#173E2D]/20'
                      : status.type === 'error'
                        ? 'bg-[#F7E3D8] text-[#8F3D1B] ring-[#D98B5F]/40'
                        : 'bg-[#F5EBD5] text-[#252820] ring-[#173E2D]/18'
                  }`}
                >
                  <p>{status.message}</p>
                  {(status.type === 'unconfigured' || status.type === 'error') && (
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#173E2D] px-4 py-1.5 text-xs font-semibold text-[#F5EBD5] transition-colors hover:bg-[#1E4F39] cursor-pointer"
                    >
                      <span>{copied ? 'Brief Copied' : 'Copy Project Brief'}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#173E2D] px-7 py-4 text-sm font-semibold tracking-[-0.01em] text-[#F5EBD5] shadow-[0_12px_26px_-10px_rgba(23,62,45,0.44)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1E4F39] disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D]"
                >
                  <span>
                    {status.type === 'loading'
                      ? 'Preparing...'
                      : 'Start a Conversation'}
                  </span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F5EBD5]/15 text-[#E9B95E] transition-transform duration-300 group-hover:translate-x-1">
                    <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                      <path
                        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <a
                  href={`mailto:${STUDIO_CONFIG.businessEmail}?subject=Project%20Inquiry%20%E2%80%94%20OnMimi.Co`}
                  className="inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-[#173E2D] ring-1 ring-[#173E2D]/20 transition-colors hover:bg-[#D9DFC9]/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173E2D]"
                >
                  Or email {STUDIO_CONFIG.businessEmail}
                </a>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Concise Visitor Q&A for International & Performance Marketing Clarity */}
        <div className="mt-14 sm:mt-16 rounded-[1.75rem] bg-[#FAF4E6]/85 border border-[#173E2D]/12 p-6 sm:p-8 lg:p-10">
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#D98B5F]">
            STUDIO CLARITY
          </p>
          <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#252820]">
            Common questions before starting
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {STUDIO_QA.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl bg-[#F5EBD5]/70 p-4 sm:p-5 ring-1 ring-[#173E2D]/12"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm sm:text-[0.95rem] font-bold text-[#173E2D]">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-lg leading-none text-[#D98B5F] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-xs sm:text-sm leading-[1.65] text-[#252820]/82">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
