/**
 * Clean custom 404 page matching Onmimi Co Studio's warm cream & forest green identity.
 */
export default function NotFound() {
  return (
    <main className="flex min-h-[75svh] w-full flex-col items-center justify-center bg-[#F5EBD5] px-4 py-24 text-center text-[#252820]">
      <span className="inline-flex items-center gap-2 rounded-full bg-[#D9DFC9]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#173E2D] ring-1 ring-[#173E2D]/12">
        <span className="h-2 w-2 rounded-full bg-[#D98B5F]" />
        404 · Page Not Found
      </span>

      <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] text-[#252820]">
        This page wandered off{' '}
        <span className="font-display-serif italic font-bold text-[#173E2D]">
          our universe.
        </span>
      </h1>

      <p className="mt-4 max-w-md text-base sm:text-lg leading-relaxed text-[#252820]/80">
        The page you are looking for does not exist or has moved. Return to
        Onmimi Co Studio to explore our work and services.
      </p>

      <a
        href="/"
        className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#173E2D] px-7 py-3.5 text-sm font-semibold text-[#F5EBD5] shadow-[0_12px_26px_-10px_rgba(23,62,45,0.42)] transition-colors hover:bg-[#1E4F39]"
      >
        <span>Back to Onmimi Co Studio</span>
      </a>
    </main>
  );
}
