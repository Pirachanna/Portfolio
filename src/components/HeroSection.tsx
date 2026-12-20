import { useEffect, useState } from 'react';
import { Download, User } from 'lucide-react';
import { HERO_CONTENT, SOCIAL_LINKS } from '../data/portfolioContent';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './TechIcons';

function useTypedRoles(roles: string[]) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(roles[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setText(roles[0] ?? '');
      return;
    }

    const current = roles[roleIndex] ?? '';
    let delay = isDeleting ? 55 : 95;

    if (!isDeleting && text === current) {
      delay = 1400;
    } else if (isDeleting && text === '') {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else if (isDeleting) {
        setText(current.slice(0, Math.max(0, text.length - 1)));
      } else {
        setText(current.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles]);

  return text;
}

const SOCIAL_STYLE: Record<
  string,
  { borderHex: string; iconClass: string; glow: string }
> = {
  linkedin: {
    borderHex: '#38bdf8',
    iconClass:
      'text-[#38bdf8] group-hover:bg-[#0a66c2] group-hover:text-white group-hover:border-[#38bdf8]/70',
    glow: 'group-hover:shadow-[0_0_24px_rgba(56,189,248,0.58)]',
  },
  github: {
    borderHex: '#94a3b8',
    iconClass:
      'text-slate-200 group-hover:bg-[#1e293b] group-hover:text-white group-hover:border-slate-300/75',
    glow: 'group-hover:shadow-[0_0_24px_rgba(148,163,184,0.45)]',
  },
  whatsapp: {
    borderHex: '#2dd4bf',
    iconClass:
      'text-[#2dd4bf] group-hover:bg-[#16a34a] group-hover:text-white group-hover:border-[#4ade80]/70',
    glow: 'group-hover:shadow-[0_0_24px_rgba(34,197,94,0.55)]',
  },
};

// Sculpted 3D Optical Iris / Arc-Reactor Portal
// Center (210, 296), rx=158, ry=172 -> x: 52..368, y: 124..468
const HERO_IRIS_PATH =
  'M52,296 A158,172 0 1,1 368,296 A158,172 0 1,1 52,296 Z';
// Hybrid pop-out clip: completely OPEN above y=230 (head/ears/hair/neck pop boldly out in 3D),
// while smoothly curving along the optical iris ellipse below y=230 so zero vertical sleeve cut edges show.
const HERO_IRIS_POPOUT_CLIP =
  'M0,-80 L420,-80 L420,230 L355.8,230 A158,172 0 1,1 64.2,230 L0,230 Z';

export function HeroSection({ replayKey = 0 }: { replayKey?: number }) {
  const typedRole = useTypedRoles(HERO_CONTENT.roles);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="hero-mesh architectural-grid relative flex min-h-[100svh] flex-col justify-center overflow-x-clip overflow-y-hidden pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-24 lg:pb-16"
    >
      {/* Bespoke ambient SVG Lissajous harmonic field across observatory background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      >
        <defs>
          <linearGradient id="hero-curve-a" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="42%" stopColor="#38bdf8" stopOpacity="0.24" />
            <stop offset="76%" stopColor="#a78bfa" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-curve-b" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0" />
            <stop offset="50%" stopColor="#2dd4bf" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#f472b6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-80,520 C240,260 520,680 860,330 C1120,65 1300,410 1520,180"
          fill="none"
          stroke="url(#hero-curve-a)"
          strokeWidth="1.2"
        />
        <path
          d="M-60,210 C280,540 610,60 960,430 C1180,660 1350,290 1520,390"
          fill="none"
          stroke="url(#hero-curve-b)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
      </svg>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          key={replayKey}
          className="grid grid-cols-1 items-center gap-12 sm:gap-14 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Typographic Observatory Stage */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div
              className="anim-hero-pop inline-flex items-center gap-3 sm:gap-3.5 self-start"
              style={{ animationDelay: '40ms' }}
            >
              <span
                aria-hidden="true"
                className="h-[1.5px] w-8 sm:w-10 bg-gradient-to-r from-[#2dd4bf] to-[#38bdf8]"
              />
              <p className="font-display text-sm sm:text-lg lg:text-xl font-semibold text-[#2dd4bf]">
                {HERO_CONTENT.greeting}
              </p>
            </div>

            <h1
              className="anim-hero-pop mt-3.5 sm:mt-4 font-display font-bold tracking-[-0.035em] text-white leading-[1.1] whitespace-nowrap"
              style={{
                fontSize: 'clamp(1.22rem, 4.4vw, 2.85rem)',
                animationDelay: '120ms',
              }}
            >
              {HERO_CONTENT.name}
            </h1>

            <h2
              className="anim-hero-pop mt-4 sm:mt-5 flex flex-wrap items-baseline gap-x-2 sm:gap-x-2.5 font-display text-base sm:text-2xl lg:text-[1.7rem] font-semibold text-slate-300 min-h-[3.2rem] sm:min-h-[2.4rem]"
              style={{ animationDelay: '200ms' }}
            >
              <span>{HERO_CONTENT.rolePrefix}</span>
              <span className="inline-flex items-baseline font-bold bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-[#f472b6] bg-clip-text text-transparent">
                <span>{typedRole}</span>
                <span
                  aria-hidden="true"
                  className="typed-caret ml-0.5 inline-block h-[1.1em] w-[3px] translate-y-[0.14em] rounded-full bg-[#38bdf8]"
                />
              </span>
            </h2>

            {/* Quiet recessed reading corridor framed by subtle hairline geometry */}
            <div
              className="anim-hero-pop relative mt-5 sm:mt-7 max-w-[58ch] pt-5 sm:pt-6"
              style={{ animationDelay: '270ms' }}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-[1.5px] w-28 sm:w-32 bg-gradient-to-r from-[#38bdf8]/75 via-[#a78bfa]/50 to-transparent"
              />
              <p className="text-[15px] leading-[1.78] text-slate-300 sm:text-[1.08rem] lg:text-[1.16rem] sm:leading-[1.82]">
                {HERO_CONTENT.description}
              </p>
            </div>

            <div
              className="anim-hero-pop mt-8 sm:mt-10 flex flex-wrap items-center gap-5 sm:gap-7"
              style={{ animationDelay: '350ms' }}
            >
              {/* Sculpted Luminous Gradient-Border Download CV Button */}
              <a
                href={HERO_CONTENT.cvHref}
                download={HERO_CONTENT.cvDownloadName}
                className="group relative inline-flex rounded-2xl bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-[#2dd4bf] p-[1.5px] shadow-[0_14px_38px_rgba(56,189,248,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(129,140,248,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090e1d]"
              >
                <span className="btn-sheen inline-flex min-h-[50px] sm:min-h-[56px] items-center justify-center gap-3 sm:gap-3.5 rounded-[14.5px] bg-gradient-to-r from-[#0e1b40] via-[#1b2254] to-[#0d3342] pl-3 pr-5 sm:pl-3.5 sm:pr-7 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 group-hover:from-[#1d4ed8] group-hover:via-[#4f46e5] group-hover:to-[#0d9488]">
                  <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#38bdf8]/25 to-[#2dd4bf]/25 border border-white/20 text-[#7dd3fc] transition-all duration-200 group-hover:bg-white/20 group-hover:text-white group-hover:translate-y-0.5">
                    <Download className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true" />
                  </span>
                  <span className="tracking-[0.015em]">{HERO_CONTENT.cvLabel}</span>
                </span>
              </a>

              {/* Bespoke Faceted Diamond Social Medallions */}
              <div className="flex items-center gap-4 sm:gap-5 pl-0.5 sm:pl-1">
                {SOCIAL_LINKS.map((social) => {
                  const style = SOCIAL_STYLE[social.icon] ?? SOCIAL_STYLE.github;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.title}
                      aria-label={social.title}
                      className="group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090e1d] rounded-xl"
                    >
                      {/* Outer rotated diamond bezel ring */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-1 rotate-45 rounded-[10px] sm:rounded-[11px] border bg-[#0b132b]/90 backdrop-blur-sm transition-all duration-300 group-hover:rotate-90"
                        style={{ borderColor: `${style.borderHex}58` }}
                      />
                      {/* Inner interactive icon jewel */}
                      <span
                        className={`relative z-10 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-white/10 bg-[#080e20] transition-all duration-200 ${style.iconClass} ${style.glow}`}
                      >
                        {social.icon === 'linkedin' && <LinkedInIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />}
                        {social.icon === 'github' && <GitHubIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />}
                        {social.icon === 'whatsapp' && <WhatsAppIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Remodeled Sculpted Obsidian Oculus / Twin-Crescent 3D Pop-Out Portal */}
          <div className="anim-hero-aperture flex justify-center lg:col-span-5 lg:justify-end">
            <div className="group relative flex w-full max-w-[290px] sm:max-w-[360px] md:max-w-[400px] lg:max-w-[440px] xl:max-w-[470px] items-center justify-center py-6 sm:py-8">
              {/* Soft multi-point atmospheric studio illumination */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-6 left-4 h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-[#38bdf8]/24 blur-[72px] sm:blur-[80px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 right-4 h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-[#818cf8]/26 blur-[74px] sm:blur-[82px]"
              />

              {/* Kept background floating orbital animation (ONLY continuous animation on frame) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 460 460"
                className="pointer-events-none absolute inset-0 m-auto h-[108%] w-[112%] sm:h-[112%] sm:w-[116%] max-w-none overflow-visible"
              >
                <defs>
                  <linearGradient id="astrolabe-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.65" />
                  </linearGradient>
                  <linearGradient id="golden-arc" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.05" />
                    <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.58" />
                    <stop offset="100%" stopColor="#f472b6" stopOpacity="0.72" />
                  </linearGradient>
                </defs>

                {/* Subtle static Cartesian crosshair axis extending past frame */}
                <line x1="230" y1="6" x2="230" y2="454" stroke="rgba(148,163,184,0.16)" strokeWidth="0.8" strokeDasharray="3 5" />
                <line x1="6" y1="230" x2="454" y2="230" stroke="rgba(148,163,184,0.16)" strokeWidth="0.8" strokeDasharray="3 5" />

                {/* Cardinal architectural corner ticks */}
                <path d="M230,2 L226,10 L234,10 Z" fill="rgba(56,189,248,0.55)" />
                <path d="M230,458 L226,450 L234,450 Z" fill="rgba(45,212,191,0.55)" />

                {/* Outer slow-rotating degree calibration ring */}
                <g className="animate-astrolabe" style={{ transformOrigin: '230px 230px' }}>
                  <circle
                    cx="230"
                    cy="230"
                    r="214"
                    fill="none"
                    stroke="url(#astrolabe-rim)"
                    strokeWidth="1"
                    strokeDasharray="1.5 10"
                  />
                  <circle
                    cx="230"
                    cy="230"
                    r="198"
                    fill="none"
                    stroke="rgba(56,189,248,0.22)"
                    strokeWidth="0.75"
                  />
                  {Array.from({ length: 24 }).map((_, i) => {
                    const angle = (i * 15 * Math.PI) / 180;
                    const r1 = i % 3 === 0 ? 190 : 194;
                    const r2 = 202;
                    return (
                      <line
                        key={i}
                        x1={230 + Math.cos(angle) * r1}
                        y1={230 + Math.sin(angle) * r1}
                        x2={230 + Math.cos(angle) * r2}
                        y2={230 + Math.sin(angle) * r2}
                        stroke={i % 6 === 0 ? 'rgba(56,189,248,0.78)' : 'rgba(148,163,184,0.32)'}
                        strokeWidth={i % 6 === 0 ? '1.3' : '0.8'}
                      />
                    );
                  })}
                  <circle cx="428" cy="230" r="3" fill="#38bdf8" />
                </g>

                {/* Inner counter-rotating elliptical harmonic orbital plane */}
                <g className="animate-astrolabe-reverse" style={{ transformOrigin: '230px 230px' }}>
                  <ellipse
                    cx="230"
                    cy="230"
                    rx="208"
                    ry="112"
                    transform="rotate(-24 230 230)"
                    fill="none"
                    stroke="url(#golden-arc)"
                    strokeWidth="1.2"
                  />
                  <circle cx="44" cy="306" r="3.2" fill="#2dd4bf" />
                </g>

                {/* Tertiary whisper-thin tilted orbital halo */}
                <g className="animate-astrolabe-slow" style={{ transformOrigin: '230px 230px' }}>
                  <ellipse
                    cx="230"
                    cy="230"
                    rx="192"
                    ry="78"
                    transform="rotate(38 230 230)"
                    fill="none"
                    stroke="rgba(244,114,182,0.28)"
                    strokeWidth="0.9"
                    strokeDasharray="6 8"
                  />
                </g>
              </svg>

              {/* Redesigned 3D Sculpted Optical Iris / Arc-Reactor Portal */}
              <div className="relative z-10 w-[86%] sm:w-[88%] max-w-[395px] aspect-[420/520] drop-shadow-[0_32px_72px_rgba(0,0,0,0.82)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
                {!imgFailed ? (
                  <svg
                    viewBox="0 0 420 520"
                    role="img"
                    aria-label={HERO_CONTENT.portraitAlt}
                    className="h-full w-full overflow-visible"
                  >
                    <defs>
                      {/* Thick sculptural lens ring gradients */}
                      <linearGradient id="iris-ring-a" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="45%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#2dd4bf" />
                      </linearGradient>
                      <linearGradient id="iris-ring-b" x1="100%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#f472b6" />
                        <stop offset="48%" stopColor="#818cf8" />
                        <stop offset="100%" stopColor="#38bdf8" />
                      </linearGradient>
                      <linearGradient id="iris-bezel-front" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="32%" stopColor="#e0f2fe" />
                        <stop offset="68%" stopColor="#a78bfa" />
                        <stop offset="100%" stopColor="#2dd4bf" />
                      </linearGradient>

                      {/* Thick smoked-glass outer bezel body */}
                      <linearGradient id="iris-housing" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1e293b" stopOpacity="0.92" />
                        <stop offset="50%" stopColor="#0f172a" stopOpacity="0.96" />
                        <stop offset="100%" stopColor="#020617" stopOpacity="0.98" />
                      </linearGradient>

                      {/* Deep obsidian eclipse core backdrop */}
                      <radialGradient id="iris-chamber-bg" cx="50%" cy="38%" r="62%">
                        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.58" />
                        <stop offset="42%" stopColor="#1e1b4b" stopOpacity="0.92" />
                        <stop offset="78%" stopColor="#091228" stopOpacity="0.98" />
                        <stop offset="100%" stopColor="#030712" stopOpacity="1" />
                      </radialGradient>

                      {/* Vivid corona flare blooming right behind black suit shoulders */}
                      <radialGradient id="iris-corona" cx="50%" cy="54%" r="54%">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.48" />
                        <stop offset="45%" stopColor="#818cf8" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#030712" stopOpacity="0" />
                      </radialGradient>

                      {/* Smooth lower torso vignette blending black suit into smoked bezel */}
                      <linearGradient id="iris-torso-blend" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#030712" stopOpacity="0" />
                        <stop offset="60%" stopColor="#030712" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#020617" stopOpacity="0.88" />
                      </linearGradient>

                      {/* Clip paths */}
                      <clipPath id="iris-popout-clip">
                        <path d={HERO_IRIS_POPOUT_CLIP} />
                      </clipPath>
                      <clipPath id="iris-chamber-clip">
                        <path d={HERO_IRIS_PATH} />
                      </clipPath>

                      {/* Depth & neon bloom filters */}
                      <filter id="iris-portrait-shadow" x="-15%" y="-10%" width="130%" height="125%">
                        <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#000000" floodOpacity="0.72" />
                      </filter>
                      <filter id="iris-glow" x="-22%" y="-22%" width="144%" height="144%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* === LAYER 1: THICK SCULPTURAL OVERLAPPING LENS SHUTTER ARCS (BEHIND) === */}
                    {/* Thick upper-right magenta-violet-cyan heavy glass shutter arc */}
                    <path
                      d="M276,120 A188,198 0 0,1 398,322"
                      fill="none"
                      stroke="url(#iris-ring-b)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      opacity="0.85"
                      filter="url(#iris-glow)"
                    />
                    <path
                      d="M276,120 A188,198 0 0,1 398,322"
                      fill="none"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    {/* Thick lower-left electric sky-indigo-teal heavy glass shutter arc */}
                    <path
                      d="M28,266 A188,198 0 0,0 186,492"
                      fill="none"
                      stroke="url(#iris-ring-a)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      opacity="0.9"
                      filter="url(#iris-glow)"
                    />
                    <path
                      d="M28,266 A188,198 0 0,0 186,492"
                      fill="none"
                      stroke="rgba(224,242,254,0.52)"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    {/* Offset tilted secondary elliptical energy halo sweeping behind head */}
                    <ellipse
                      cx="210"
                      cy="296"
                      rx="196"
                      ry="108"
                      transform="rotate(-28 210 296)"
                      fill="none"
                      stroke="url(#iris-ring-a)"
                      strokeWidth="2.4"
                      opacity="0.52"
                    />

                    {/* Heavy smoked-obsidian outer housing rim */}
                    <ellipse
                      cx="210"
                      cy="296"
                      rx="172"
                      ry="186"
                      fill="url(#iris-housing)"
                      stroke="rgba(148,163,184,0.28)"
                      strokeWidth="1.4"
                    />

                    {/* Precision machined lens bezel degree ticks on outer housing */}
                    {Array.from({ length: 36 }).map((_, i) => {
                      const angle = (i * 10 * Math.PI) / 180;
                      const x1 = 210 + Math.cos(angle) * 161;
                      const y1 = 296 + Math.sin(angle) * 175;
                      const len = i % 3 === 0 ? 11 : 6;
                      const x2 = 210 + Math.cos(angle) * (161 + len);
                      const y2 = 296 + Math.sin(angle) * (175 + len);
                      return (
                        <line
                          key={i}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={
                            i % 9 === 0
                              ? '#38bdf8'
                              : i % 3 === 0
                                ? 'rgba(224,242,254,0.55)'
                                : 'rgba(148,163,184,0.24)'
                          }
                          strokeWidth={i % 9 === 0 ? '2' : '1'}
                        />
                      );
                    })}

                    {/* === LAYER 2: MAIN DEEP ECLIPSE APERTURE CHAMBER === */}
                    <path
                      d={HERO_IRIS_PATH}
                      fill="url(#iris-chamber-bg)"
                      stroke="url(#iris-ring-a)"
                      strokeWidth="3.2"
                      filter="url(#iris-glow)"
                    />

                    {/* Recessed camera-iris geometric blade lines inside back chamber */}
                    <g clipPath="url(#iris-chamber-clip)">
                      <rect x="40" y="110" width="340" height="370" fill="url(#iris-corona)" />

                      {/* Stylized translucent overlapping optical iris blades */}
                      <polygon
                        points="52,180 185,124 235,124 52,290"
                        fill="rgba(56,189,248,0.09)"
                      />
                      <polygon
                        points="368,180 235,124 185,124 368,290"
                        fill="rgba(167,139,250,0.08)"
                      />
                      <circle
                        cx="210"
                        cy="296"
                        r="128"
                        fill="none"
                        stroke="rgba(125,211,252,0.18)"
                        strokeWidth="1.2"
                        strokeDasharray="12 8"
                      />
                      <circle
                        cx="210"
                        cy="296"
                        r="98"
                        fill="none"
                        stroke="rgba(45,212,191,0.16)"
                        strokeWidth="1"
                      />
                    </g>

                    {/* Upper glowing arch edge gleaming behind Pirachanna's crown & shoulders */}
                    <path
                      d="M52,296 A158,172 0 0,1 368,296"
                      fill="none"
                      stroke="#e0f2fe"
                      strokeWidth="2.4"
                      opacity="0.88"
                    />

                    {/* === LAYER 3: ZOOMED 3D POP-OUT DSLR BLACK SUIT PORTRAIT === */}
                    <g clipPath="url(#iris-popout-clip)">
                      {/* Zoomed wider (x: 30..390) so wool suit sleeves tuck cleanly behind the curved aperture */}
                      <image
                        href={HERO_CONTENT.portraitSrc}
                        x="30"
                        y="-12"
                        width="360"
                        height="540"
                        preserveAspectRatio="xMidYMax slice"
                        filter="url(#iris-portrait-shadow)"
                        onError={() => setImgFailed(true)}
                      />
                      <rect x="44" y="388" width="332" height="90" fill="url(#iris-torso-blend)" />
                    </g>

                    {/* === LAYER 4: FOREGROUND 3D BEZEL CRADLE & SWEPT NEON SHUTTER === */}
                    {/* Thick glowing front lower crescent wrapping physically IN FRONT of lower black suit */}
                    <path
                      d="M64.2,230 A158,172 0 1,0 355.8,230"
                      fill="none"
                      stroke="url(#iris-bezel-front)"
                      strokeWidth="6.2"
                      strokeLinecap="round"
                      filter="url(#iris-glow)"
                    />
                    <path
                      d="M66,312 A144,154 0 0,0 354,312"
                      fill="none"
                      stroke="rgba(255,255,255,0.68)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />

                    {/* Dramatic foreground tilted orbital glass ring crossing ONLY across lower torso */}
                    <path
                      d="M42,380 Q210,456 378,340"
                      fill="none"
                      stroke="url(#iris-ring-b)"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      opacity="0.82"
                      filter="url(#iris-glow)"
                    />
                    <circle cx="42" cy="380" r="4" fill="#38bdf8" filter="url(#iris-glow)" />
                    <circle cx="378" cy="340" r="4" fill="#f472b6" filter="url(#iris-glow)" />

                    {/* Sculpted twin side equator lock fins gripping the lens barrel */}
                    <rect
                      x="30"
                      y="286"
                      width="20"
                      height="20"
                      rx="4"
                      fill="#071026"
                      stroke="#38bdf8"
                      strokeWidth="2"
                      filter="url(#iris-glow)"
                    />
                    <circle cx="40" cy="296" r="3" fill="#e0f2fe" />

                    <rect
                      x="370"
                      y="286"
                      width="20"
                      height="20"
                      rx="4"
                      fill="#071026"
                      stroke="#2dd4bf"
                      strokeWidth="2"
                      filter="url(#iris-glow)"
                    />
                    <circle cx="380" cy="296" r="3" fill="#e0f2fe" />

                    {/* Bottom sculpted power-core emblem locking the lower bezel */}
                    <polygon
                      points="210,456 226,472 210,488 194,472"
                      fill="#050b1a"
                      stroke="url(#iris-bezel-front)"
                      strokeWidth="2.4"
                      filter="url(#iris-glow)"
                    />
                    <polygon
                      points="210,464 218,472 210,480 202,472"
                      fill="#2dd4bf"
                    />
                  </svg>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-full border border-[#38bdf8]/40 bg-[#0d1834] p-8 text-white">
                    <User className="h-14 w-14 stroke-[1.5]" />
                    <span className="font-display text-sm font-semibold">
                      {HERO_CONTENT.name}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Restored colorful curvy harmonic wave horizon pinned cleanly at bottom of Home */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-5 z-10 mx-auto flex max-w-7xl items-center justify-center gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8"
      >
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#38bdf8]/35 to-[#38bdf8]/75" />
        <svg viewBox="0 0 220 28" className="h-6 w-36 sm:h-7 sm:w-52 shrink-0 overflow-visible">
          <defs>
            <linearGradient id="hero-divider-wave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="35%" stopColor="#a78bfa" />
              <stop offset="68%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#2dd4bf" />
            </linearGradient>
            <filter id="hero-wave-glow" x="-20%" y="-80%" width="140%" height="260%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M0,14 C28,1 55,27 83,14 C110,1 138,27 165,14 C192,1 206,14 220,14"
            fill="none"
            stroke="url(#hero-divider-wave)"
            strokeWidth="2.2"
            strokeLinecap="round"
            filter="url(#hero-wave-glow)"
          />
          <path
            d="M0,14 C28,26 55,2 83,14 C110,26 138,2 165,14 C192,26 206,14 220,14"
            fill="none"
            stroke="url(#hero-divider-wave)"
            strokeWidth="1"
            strokeDasharray="3 5"
            strokeOpacity="0.65"
          />
          <circle cx="83" cy="14" r="2.8" fill="#a78bfa" />
          <circle cx="110" cy="14" r="3.4" fill="#2dd4bf" />
          <circle cx="165" cy="14" r="2.5" fill="#f472b6" />
        </svg>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#2dd4bf]/35 to-[#2dd4bf]/75" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090e1d] to-transparent"
      />
    </section>
  );
}
