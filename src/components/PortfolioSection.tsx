import { useState } from 'react';
import { ArrowUpRight, Globe, Monitor, Rocket, Smartphone } from 'lucide-react';
import {
  PORTFOLIO_CONTENT,
  type ProjectTechIconKey,
} from '../data/portfolioContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { TechBrandIcon } from './TechIcons';

const STACK_PALETTE: Record<ProjectTechIconKey, { hex: string; ring: string; glow: string }> = {
  react: { hex: '#22d3ee', ring: '#06b6d4', glow: 'rgba(34,211,238,0.28)' },
  django: { hex: '#2dd4bf', ring: '#14b8a6', glow: 'rgba(45,212,191,0.28)' },
  mongodb: { hex: '#34d399', ring: '#10b981', glow: 'rgba(52,211,153,0.28)' },
  python: { hex: '#a5b4fc', ring: '#6366f1', glow: 'rgba(129,140,248,0.3)' },
  html5: { hex: '#fb923c', ring: '#f97316', glow: 'rgba(251,146,60,0.28)' },
  css3: { hex: '#38bdf8', ring: '#0ea5e9', glow: 'rgba(56,189,248,0.28)' },
  javascript: { hex: '#facc15', ring: '#eab308', glow: 'rgba(250,204,21,0.26)' },
  bootstrap: { hex: '#c084fc', ring: '#a855f7', glow: 'rgba(192,132,252,0.28)' },
  mysql: { hex: '#60a5fa', ring: '#3b82f6', glow: 'rgba(96,165,250,0.28)' },
  tkinter: { hex: '#38bdf8', ring: '#0284c7', glow: 'rgba(56,189,248,0.28)' },
  pyinstaller: { hex: '#c084fc', ring: '#9333ea', glow: 'rgba(192,132,252,0.28)' },
  flutter: { hex: '#38bdf8', ring: '#0ea5e9', glow: 'rgba(56,189,248,0.28)' },
  dart: { hex: '#22d3ee', ring: '#06b6d4', glow: 'rgba(34,211,238,0.28)' },
  kotlin: { hex: '#a78bfa', ring: '#7c3aed', glow: 'rgba(167,139,250,0.3)' },
  android: { hex: '#34d399', ring: '#10b981', glow: 'rgba(52,211,153,0.28)' },
  overlay: { hex: '#fb923c', ring: '#ea580c', glow: 'rgba(251,146,60,0.28)' },
};

export function PortfolioSection({ replayKey = 0 }: { replayKey?: number }) {
  const [showcaseFailed, setShowcaseFailed] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const { ref: revealRef, revealed, animKey } = useScrollReveal(0.12, replayKey);

  const { featured, comingSoon, additionalProjects } = PORTFOLIO_CONTENT;

  return (
    <section
      id="portfolio"
      ref={revealRef}
      className="relative flex min-h-[calc(100svh-5.25rem)] flex-col justify-center overflow-x-clip overflow-y-hidden bg-[#090e1d] py-12 sm:py-14 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-6 h-72 w-72 rounded-full bg-[#38bdf8]/12 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-6 h-72 w-72 rounded-full bg-[#ec4899]/10 blur-[95px]"
      />

      <div key={animKey} className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`mb-5 lg:mb-6 ${
            revealed ? 'anim-pop-heading' : 'anim-pending'
          }`}
        >
          <h2
            className="font-display font-bold tracking-[-0.03em] text-white"
            style={{
              fontSize: 'clamp(1.85rem, 3.1vw, 2.55rem)',
              textWrap: 'balance',
            }}
          >
            {PORTFOLIO_CONTENT.headingStart}
            <span className="bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-[#2dd4bf] bg-clip-text text-transparent">
              {PORTFOLIO_CONTENT.headingAccent}
            </span>
          </h2>
        </div>

        {/* Featured Project Showcase Row */}
        <article
          className={`group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-white/12 bg-[#060b1a]/92 shadow-[0_24px_70px_rgba(0,0,0,0.48)] lg:flex-row ${
            revealed ? 'anim-pop-lift' : 'anim-pending'
          }`}
          style={{ animationDelay: '90ms' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px] bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-[#2dd4bf]"
          />

          {/* Clean Static Showcase Frame */}
          <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#090e1d] lg:aspect-auto lg:w-[50%] lg:border-b-0 lg:border-r">
            {!showcaseFailed ? (
              <div className="h-full w-full -scale-x-100">
                <img
                  src={featured.showcaseImage}
                  alt={featured.showcaseAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setShowcaseFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[#38bdf8]">
                <Globe className="h-14 w-14 stroke-[1.25]" />
              </div>
            )}

            {/* Subtle measured scrim & architectural viewfinder corner brackets */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060b1a]/65 via-transparent to-[#060b1a]/15"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] opacity-55 transition-opacity duration-300 group-hover:opacity-95"
            >
              <path d="M0,12 L0,0 L7,0" fill="none" stroke="#38bdf8" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
              <path d="M93,0 L100,0 L100,12" fill="none" stroke="#2dd4bf" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
              <path d="M0,88 L0,100 L7,100" fill="none" stroke="#a78bfa" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
              <path d="M93,100 L100,100 L100,88" fill="none" stroke="#38bdf8" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>

          <div className="flex flex-1 flex-col justify-center p-5 sm:p-7 lg:p-8">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <span className="relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#38bdf8]/40 bg-[#0c1a38] text-[#38bdf8] shadow-[0_0_24px_rgba(56,189,248,0.2)] shrink-0">
                <span
                  aria-hidden="true"
                  className="animate-astrolabe pointer-events-none absolute -inset-1 rounded-full border border-dashed border-[#2dd4bf]/45"
                />
                <Globe className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl sm:text-[1.7rem] font-bold tracking-tight text-white">
                {featured.titleStart}
                <span className="bg-gradient-to-r from-[#38bdf8] to-[#2dd4bf] bg-clip-text text-transparent">
                  {featured.titleAccent}
                </span>
              </h3>
            </div>

            <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.78] text-slate-300">
              {featured.description}
            </p>

            {/* Remodeled Tech Stack — Sculpted Faceted Diamond Medallions */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <span className="block text-sm font-bold text-white mb-4">
                {featured.stackLabelStart}
                <span className="text-[#2dd4bf]">{featured.stackLabelAccent}</span>
              </span>

              <div className="grid grid-cols-3 gap-4 sm:grid-cols-6 sm:gap-3">
                {featured.techStack.map((tech, idx) => {
                  const palette = STACK_PALETTE[tech.icon];
                  return (
                    <div
                      key={tech.name}
                      className={`group/tech flex flex-col items-center gap-3 text-center ${
                        revealed ? 'anim-pop-tile' : 'anim-pending'
                      }`}
                      style={{ animationDelay: `${260 + idx * 55}ms` }}
                    >
                      <div className="relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center transition-transform duration-200 group-hover/tech:-translate-y-1">
                        {/* Soft per-tech radial glow */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-1 rounded-full blur-md opacity-0 transition-opacity duration-200 group-hover/tech:opacity-100"
                          style={{ backgroundColor: palette.glow }}
                        />

                        {/* Rotated faceted diamond outer bevel */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-1.5 rotate-45 rounded-[10px] border bg-[#0b132b]/95 transition-all duration-300 group-hover/tech:rotate-90"
                          style={{
                            borderColor: `${palette.hex}45`,
                            boxShadow: `inset 0 0 14px ${palette.glow.replace('0.28', '0.12')}`,
                          }}
                        />

                        {/* Secondary precision inner chamfer ring */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-3 rounded-lg border border-white/8 bg-[#070d1f]"
                        />

                        {/* Crisp icon core */}
                        <span
                          className="relative z-10 transition-transform duration-200 group-hover/tech:scale-110"
                          style={{ color: palette.hex }}
                        >
                          <TechBrandIcon name={tech.icon} className="h-[22px] w-[22px]" />
                        </span>
                      </div>

                      <span className="text-xs font-medium tracking-wide text-slate-300 transition-colors duration-200 group-hover/tech:text-white">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 pt-1">
              {featured.links.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-sheen inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl px-5 sm:px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b1a] ${
                    idx === 0
                      ? 'border border-[#38bdf8]/45 bg-gradient-to-r from-[#2563eb] via-[#6366f1] to-[#14b8a6] text-white shadow-[0_10px_28px_rgba(37,99,235,0.34)] hover:shadow-[0_14px_34px_rgba(56,189,248,0.44)]'
                      : 'border border-[#2dd4bf]/45 bg-[#14b8a6]/10 text-[#2dd4bf] hover:bg-[#14b8a6] hover:text-[#060b1a]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </article>

        {/* Additional Individual Project Cards + More Projects Coming Soon (LAST) */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-8">
          {additionalProjects.map((project, projIdx) => {
            const isSkyViolet = project.accent === 'sky-violet';
            const topBar = isSkyViolet
              ? 'from-[#38bdf8] via-[#a78bfa] to-[#c084fc]'
              : 'from-[#2dd4bf] via-[#38bdf8] to-[#fb923c]';
            const iconStyle = isSkyViolet
              ? 'border-[#38bdf8]/40 bg-[#0c1a38] text-[#38bdf8] shadow-[0_0_24px_rgba(56,189,248,0.2)]'
              : 'border-[#2dd4bf]/40 bg-[#0b232a] text-[#2dd4bf] shadow-[0_0_24px_rgba(45,212,191,0.2)]';
            const ringBorder = isSkyViolet ? 'border-[#a78bfa]/45' : 'border-[#fb923c]/45';
            const categoryStyle = isSkyViolet
              ? 'border-[#a78bfa]/35 bg-[#6366f1]/12 text-[#c4b5fd]'
              : 'border-[#2dd4bf]/35 bg-[#14b8a6]/12 text-[#5eead4]';
            const stackAccent = isSkyViolet ? 'text-[#a78bfa]' : 'text-[#2dd4bf]';

            return (
              <article
                key={project.id}
                className={`group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-white/12 bg-[#060b1a]/92 shadow-[0_24px_70px_rgba(0,0,0,0.48)] transition-colors duration-200 hover:border-white/20 ${
                  revealed ? 'anim-pop-lift' : 'anim-pending'
                }`}
                style={{ animationDelay: `${160 + projIdx * 90}ms` }}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px] bg-gradient-to-r ${topBar}`}
                />

                {/* Matching 16/9 Top Showcase Frame with Architectural Viewfinder Brackets */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#090e1d]">
                  {project.icon === 'desktop' ? (
                    /* Rank-Based Percentile GUI Calculator — Stylized Dark Tkinter App Preview */
                    <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.22),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(167,139,250,0.24),transparent_55%),linear-gradient(145deg,#070d1f_0%,#0d1633_100%)] p-5 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <div className="relative w-full max-w-[228px] scale-[0.84] overflow-hidden rounded-xl border border-[#818cf8]/35 bg-[#0a1022]/95 shadow-[0_18px_40px_rgba(0,0,0,0.62)]">
                        {/* Desktop Window Titlebar */}
                        <div className="flex items-center justify-between border-b border-white/10 bg-[#111936] px-3 py-1.5">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-[#fb7185]/85" />
                            <span className="h-2 w-2 rounded-full bg-[#facc15]/85" />
                            <span className="h-2 w-2 rounded-full bg-[#34d399]/85" />
                          </div>
                          <span className="font-mono text-[9px] font-medium tracking-wide text-slate-300">
                            Percentile GUI
                          </span>
                          <span className="w-6" aria-hidden="true" />
                        </div>

                        {/* Dark GUI Inputs & Live Readout */}
                        <div className="space-y-2 p-3">
                          <div className="grid grid-cols-2 gap-2">
                            <div className="rounded-md border border-[#38bdf8]/30 bg-[#070c1c] px-2 py-1">
                              <span className="block font-mono text-[7px] uppercase tracking-wider text-slate-400">
                                Rank
                              </span>
                              <span className="font-mono text-[11px] font-bold text-[#7dd3fc]">
                                42
                              </span>
                            </div>
                            <div className="rounded-md border border-[#a78bfa]/30 bg-[#070c1c] px-2 py-1">
                              <span className="block font-mono text-[7px] uppercase tracking-wider text-slate-400">
                                Total
                              </span>
                              <span className="font-mono text-[11px] font-bold text-[#c4b5fd]">
                                500
                              </span>
                            </div>
                          </div>

                          <div className="rounded-lg border border-white/10 bg-gradient-to-r from-[#1e3a8a]/35 via-[#4f46e5]/25 to-[#0d9488]/20 px-2.5 py-2">
                            <div className="flex items-baseline justify-between">
                              <span className="font-mono text-[7.5px] uppercase tracking-wider text-slate-300">
                                Percentile
                              </span>
                              <span className="font-mono text-sm font-bold tabular-nums text-white">
                                91.60%
                              </span>
                            </div>
                            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                              <div className="h-full w-[91.6%] rounded-full bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-[#2dd4bf]" />
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-0.5">
                            <span className="h-[2px] w-10 rounded-full bg-[#38bdf8]/40" />
                            <span className="rounded-md bg-gradient-to-r from-[#2563eb] to-[#7c3aed] px-2.5 py-0.5 font-mono text-[8px] font-semibold text-white">
                              Calculate
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Screen Dimmer – Android Application — Stylized Dark Overlay Phone Preview */
                    <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_28%_22%,rgba(45,212,191,0.22),transparent_55%),radial-gradient(circle_at_78%_80%,rgba(251,146,60,0.22),transparent_55%),linear-gradient(145deg,#07131a_0%,#0c172a_100%)] p-3.5 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      {/* Ambient split overlay layers behind the device */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-4 top-6 h-24 w-24 rounded-full bg-[#2dd4bf]/14 blur-2xl"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-4 bottom-4 h-24 w-24 rounded-full bg-[#fb923c]/16 blur-2xl"
                      />

                      {/* Sleek Dark Android Device Frame */}
                      <div className="relative flex h-full max-h-[158px] w-[104px] flex-col justify-between overflow-hidden rounded-[20px] border-2 border-white/25 bg-[#050914] p-2.5 shadow-[0_18px_42px_rgba(0,0,0,0.72)]">
                        {/* Camera notch / status bar */}
                        <div className="flex items-center justify-center">
                          <span className="h-1 w-7 rounded-full bg-white/20" />
                        </div>

                        {/* Dimmer intensity ring readout */}
                        <div className="relative mx-auto flex h-14 w-14 items-center justify-center">
                          <svg viewBox="0 0 60 60" className="h-full w-full -rotate-90" aria-hidden="true">
                            <circle
                              cx="30"
                              cy="30"
                              r="23"
                              fill="none"
                              stroke="rgba(148,163,184,0.18)"
                              strokeWidth="4"
                            />
                            <circle
                              cx="30"
                              cy="30"
                              r="23"
                              fill="none"
                              stroke="url(#dimmer-ring-grad)"
                              strokeWidth="4"
                              strokeLinecap="round"
                              strokeDasharray="144.5"
                              strokeDashoffset="50.5"
                            />
                            <defs>
                              <linearGradient id="dimmer-ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#2dd4bf" />
                                <stop offset="60%" stopColor="#38bdf8" />
                                <stop offset="100%" stopColor="#fb923c" />
                              </linearGradient>
                            </defs>
                          </svg>
                          <span className="absolute font-mono text-[11px] font-bold tabular-nums text-[#5eead4]">
                            65%
                          </span>
                        </div>

                        {/* Slider & Overlay Active Toggle */}
                        <div className="space-y-1.5">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/12">
                            <div className="h-full w-[65%] rounded-full bg-gradient-to-r from-[#2dd4bf] via-[#38bdf8] to-[#fb923c]" />
                          </div>
                          <div className="flex items-center justify-between px-0.5">
                            <span className="font-mono text-[7px] font-semibold uppercase tracking-wide text-slate-300">
                              Overlay
                            </span>
                            <span className="flex h-3 w-5.5 items-center justify-end rounded-full bg-[#2dd4bf]/30 p-0.5 border border-[#2dd4bf]/60">
                              <span className="h-2 w-2 rounded-full bg-[#5eead4]" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Subtle measured scrim & architectural viewfinder corner brackets matching Portfolio Website */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060b1a]/55 via-transparent to-[#060b1a]/10"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] opacity-55 transition-opacity duration-300 group-hover:opacity-95"
                  >
                    <path
                      d="M0,14 L0,0 L8,0"
                      fill="none"
                      stroke={isSkyViolet ? '#38bdf8' : '#2dd4bf'}
                      strokeWidth="0.7"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M92,0 L100,0 L100,14"
                      fill="none"
                      stroke={isSkyViolet ? '#a78bfa' : '#fb923c'}
                      strokeWidth="0.7"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M0,86 L0,100 L8,100"
                      fill="none"
                      stroke={isSkyViolet ? '#c084fc' : '#38bdf8'}
                      strokeWidth="0.7"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M92,100 L100,100 L100,86"
                      fill="none"
                      stroke={isSkyViolet ? '#38bdf8' : '#2dd4bf'}
                      strokeWidth="0.7"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`relative mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${iconStyle}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`animate-astrolabe pointer-events-none absolute -inset-1 rounded-full border border-dashed ${ringBorder}`}
                      />
                      {project.icon === 'desktop' ? (
                        <Monitor className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Smartphone className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>

                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide ${categoryStyle}`}
                      >
                        {project.category}
                      </span>
                      <h3 className="mt-2.5 font-display text-lg font-bold leading-snug tracking-tight text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 flex-1 text-[15px] leading-[1.72] text-slate-300">
                    {project.description}
                  </p>

                  {/* Sculpted Faceted Diamond Tech Stack matching the existing Featured Project */}
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <span className="mb-4 block text-sm font-bold text-white">
                      {featured.stackLabelStart}
                      <span className={stackAccent}>{featured.stackLabelAccent}</span>
                    </span>

                    <div className="grid grid-cols-3 gap-x-2 gap-y-4">
                      {project.techStack.map((tech, idx) => {
                        const palette = STACK_PALETTE[tech.icon];
                        return (
                          <div
                            key={tech.name}
                            className={`group/tech flex flex-col items-center gap-2 text-center ${
                              revealed ? 'anim-pop-tile' : 'anim-pending'
                            }`}
                            style={{ animationDelay: `${260 + idx * 50}ms` }}
                          >
                            <div className="relative flex h-12 w-12 items-center justify-center transition-transform duration-200 group-hover/tech:-translate-y-1">
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-1 rounded-full blur-md opacity-0 transition-opacity duration-200 group-hover/tech:opacity-100"
                                style={{ backgroundColor: palette.glow }}
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-1.5 rotate-45 rounded-[10px] border bg-[#0b132b]/95 transition-all duration-300 group-hover/tech:rotate-90"
                                style={{
                                  borderColor: `${palette.hex}45`,
                                  boxShadow: `inset 0 0 14px ${palette.glow.replace('0.28', '0.12')}`,
                                }}
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-3 rounded-lg border border-white/8 bg-[#070d1f]"
                              />
                              <span
                                className="relative z-10 transition-transform duration-200 group-hover/tech:scale-110"
                                style={{ color: palette.hex }}
                              >
                                <TechBrandIcon name={tech.icon} className="h-[19px] w-[19px]" />
                              </span>
                            </div>

                            <span className="max-w-[92px] text-[11px] font-medium leading-tight tracking-wide text-slate-300 transition-colors duration-200 group-hover/tech:text-white">
                              {tech.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Deep-Space Horizon Portal for Upcoming Projects — moved LAST */}
          <article
            className={`group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-[#c084fc]/25 bg-[#070a1c] shadow-[0_24px_70px_rgba(0,0,0,0.48)] md:col-span-2 lg:col-span-1 ${
              revealed ? 'anim-pop-portal' : 'anim-pending'
            }`}
            style={{ animationDelay: '340ms' }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px] bg-gradient-to-r from-[#fb923c] via-[#f472b6] to-[#818cf8]"
            />

            {/* Concentric SVG Orbital Backdrop behind Portal Content */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 440"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
            >
              <g className="animate-astrolabe-slow" style={{ transformOrigin: '180px 260px' }}>
                <circle
                  cx="180"
                  cy="260"
                  r="148"
                  fill="none"
                  stroke="rgba(192,132,252,0.28)"
                  strokeWidth="1"
                  strokeDasharray="3 8"
                />
                <circle
                  cx="180"
                  cy="260"
                  r="112"
                  fill="none"
                  stroke="rgba(251,146,60,0.22)"
                  strokeWidth="0.9"
                />
              </g>
            </svg>

            <div className="relative flex flex-col items-center pt-8 sm:pt-9 pb-4 px-5 sm:px-6">
              {/* Circular Portal Aperture Mask for Backdrop Image */}
              <div className="relative flex h-40 w-40 sm:h-44 sm:w-44 items-center justify-center rounded-full p-[1.5px] bg-gradient-to-br from-[#fb923c] via-[#f472b6] to-[#6366f1] shadow-[0_0_50px_rgba(236,72,153,0.22)]">
                <div
                  aria-hidden="true"
                  className="animate-astrolabe-reverse pointer-events-none absolute -inset-3 rounded-full border border-dashed border-[#c084fc]/45"
                />
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#090e1d]">
                  {!backdropFailed ? (
                    <img
                      src={comingSoon.backdropImage}
                      alt={comingSoon.backdropAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setBackdropFailed(true)}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#c084fc]">
                      <Rocket className="h-12 w-12 stroke-[1.25]" />
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_48%,rgba(7,10,28,0.65)_100%)]"
                  />
                </div>
                <span className="absolute -bottom-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-gradient-to-br from-[#f97316] to-[#ec4899] text-white shadow-[0_10px_24px_rgba(236,72,153,0.4)] transition-transform duration-300 group-hover:-translate-y-1">
                  <Rocket className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="relative z-10 flex flex-1 flex-col justify-center px-5 sm:px-6 pt-5 pb-7 text-center">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                {comingSoon.titleStart}
                <span className="bg-gradient-to-r from-[#fb923c] to-[#f472b6] bg-clip-text text-transparent">
                  {comingSoon.titleAccent}
                </span>
              </h3>

              <p className="mt-3.5 text-[15px] leading-[1.72] text-slate-300">
                {comingSoon.description}
              </p>

              <div
                aria-hidden="true"
                className="mx-auto mt-6 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#f472b6]/70 to-transparent"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
