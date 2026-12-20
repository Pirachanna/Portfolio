import { ABOUT_CONTENT } from '../data/portfolioContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function AboutSection({ replayKey = 0 }: { replayKey?: number }) {
  const { ref: revealRef, revealed } = useScrollReveal(0.14, replayKey);

  return (
    <section
      id="about"
      ref={revealRef}
      className="relative flex min-h-[calc(100svh-5.25rem)] flex-col justify-center overflow-x-clip bg-[#090e1d] py-8 sm:py-12 lg:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-16 h-60 w-60 -translate-y-1/2 rounded-full bg-[#0ea5e9]/14 blur-[90px] sm:h-72 sm:w-72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-8 h-56 w-56 rounded-full bg-[#ec4899]/10 blur-[90px] sm:h-64 sm:w-64"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`about-panel relative flex items-center ${
            revealed ? 'anim-pop-heading' : 'anim-pending'
          }`}
        >
          <div className="relative w-full max-w-4xl">
            <span
              aria-hidden="true"
              className="mb-6 block h-[1.5px] w-28 bg-gradient-to-r from-[#2dd4bf] via-[#38bdf8] to-transparent sm:mb-8 sm:w-32"
            />
            <h2
              className="font-display text-white"
              style={{
                fontSize: 'clamp(2.25rem, 6vw, 4.5rem)',
                textWrap: 'balance',
              }}
            >
              {ABOUT_CONTENT.headingStart}
              <span className="bg-gradient-to-r from-[#2dd4bf] to-[#38bdf8] bg-clip-text text-transparent">
                {ABOUT_CONTENT.headingAccent}
              </span>
            </h2>

            <h3 className="mt-5 font-display text-xl font-semibold text-[#a78bfa] sm:mt-7 sm:text-3xl lg:mt-8 lg:text-4xl">
              {ABOUT_CONTENT.role}
            </h3>

            <p className="mt-6 max-w-[68ch] text-base leading-[1.8] text-slate-300 sm:mt-8 sm:text-lg sm:leading-[1.85] lg:text-xl">
              {ABOUT_CONTENT.description}
            </p>

            <div className="mt-9 flex items-center gap-4 sm:mt-11" aria-hidden="true">
              <svg viewBox="0 0 220 28" className="h-9 w-56 max-w-full shrink-0 sm:h-10 sm:w-72">
                <defs>
                  <linearGradient id="about-sig-a" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2dd4bf" />
                    <stop offset="50%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#f472b6" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,14 C28,2 56,26 84,14 C112,2 140,26 168,14 C188,6 206,14 220,14"
                  fill="none"
                  stroke="url(#about-sig-a)"
                  strokeWidth="1.6"
                />
                <path
                  d="M0,14 C28,26 56,2 84,14 C112,26 140,2 168,14 C188,22 206,14 220,14"
                  fill="none"
                  stroke="rgba(167,139,250,0.45)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <circle cx="84" cy="14" r="2.8" fill="#38bdf8" />
                <circle cx="168" cy="14" r="2.4" fill="#f472b6" />
              </svg>
              <span className="h-px flex-1 bg-gradient-to-r from-[#f472b6]/40 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
