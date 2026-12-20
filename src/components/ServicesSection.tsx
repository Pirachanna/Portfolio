import { useState } from 'react';
import { Code2, Database, Server } from 'lucide-react';
import { SERVICES, SERVICES_HEADING } from '../data/portfolioContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

function ServiceIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: 'server' | 'code' | 'database';
  className?: string;
}) {
  switch (icon) {
    case 'server':
      return <Server className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
  }
}

interface LayerTheme {
  hex: string;
  softHex: string;
  deepHex: string;
  iconBg: string;
  topGradient: string;
  activeBorder: string;
  activeGlow: string;
  code: string;
  tierLabel: string;
  baseY: number;
  serviceIndex: number;
}

const SERVICE_THEMES: Record<'server' | 'code' | 'database', LayerTheme> = {
  code: {
    hex: '#2dd4bf',
    softHex: '#38bdf8',
    deepHex: '#0f766e',
    iconBg: 'bg-[#14b8a6]/18 text-[#2dd4bf] border-[#2dd4bf]/40',
    topGradient: 'from-[#2dd4bf] via-[#38bdf8] to-transparent',
    activeBorder: 'border-[#2dd4bf]/50',
    activeGlow: 'shadow-[0_18px_46px_rgba(45,212,191,0.2)]',
    code: 'UI',
    tierLabel: 'Presentation',
    baseY: 112,
    serviceIndex: 1,
  },
  server: {
    hex: '#60a5fa',
    softHex: '#818cf8',
    deepHex: '#1d4ed8',
    iconBg: 'bg-[#3b82f6]/18 text-[#60a5fa] border-[#60a5fa]/40',
    topGradient: 'from-[#3b82f6] via-[#818cf8] to-transparent',
    activeBorder: 'border-[#60a5fa]/50',
    activeGlow: 'shadow-[0_18px_46px_rgba(59,130,246,0.2)]',
    code: 'API',
    tierLabel: 'Logic & Services',
    baseY: 204,
    serviceIndex: 0,
  },
  database: {
    hex: '#fb923c',
    softHex: '#f472b6',
    deepHex: '#c2410c',
    iconBg: 'bg-[#f97316]/18 text-[#fb923c] border-[#fb923c]/40',
    topGradient: 'from-[#fb923c] via-[#f472b6] to-transparent',
    activeBorder: 'border-[#fb923c]/50',
    activeGlow: 'shadow-[0_18px_46px_rgba(251,146,60,0.2)]',
    code: 'DB',
    tierLabel: 'Persistence',
    baseY: 296,
    serviceIndex: 2,
  },
};

// Visual stack order: top (Frontend / UI) -> middle (Backend / API) -> bottom (Database / DB)
const STACK_RENDER_ORDER: Array<'database' | 'server' | 'code'> = ['database', 'server', 'code'];

const STACK_CX = 198;
const SLAB_RX = 134;
const SLAB_RY = 54;
const SLAB_DEPTH = 18;

function slabPoints(cx: number, cy: number, rx = SLAB_RX, ry = SLAB_RY) {
  return `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
}

export function ServicesSection({ replayKey = 0 }: { replayKey?: number }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref: revealRef, revealed, animKey } = useScrollReveal(0.12, replayKey);

  const activeService = SERVICES[activeIndex] ?? SERVICES[0];
  const activeTheme = SERVICE_THEMES[activeService.icon];

  return (
    <section
      id="services"
      ref={revealRef}
      className="relative flex min-h-[calc(100svh-5.25rem)] flex-col justify-center overflow-x-clip overflow-y-hidden bg-[#090e1d] py-12 sm:py-14 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-6 h-72 w-72 rounded-full bg-[#6366f1]/14 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-6 h-64 w-64 rounded-full bg-[#0d9488]/12 blur-[95px]"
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
            {SERVICES_HEADING.start}
            <span className="bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-[#f472b6] bg-clip-text text-transparent">
              {SERVICES_HEADING.accent}
            </span>
          </h2>
        </div>

        {/* Interactive Isometric 3-Tier Full-Stack Architecture Deck */}
        <div className="grid grid-cols-1 items-center gap-6 rounded-2xl sm:rounded-3xl border border-white/10 bg-[#060b1a]/90 p-4 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.48)]">
          {/* Left Remodeled Exploded Isometric 3D Layer Stack */}
          <div
            className={`relative flex flex-col items-center justify-center lg:col-span-5 ${
              revealed ? 'anim-pop-orbit' : 'anim-pending'
            }`}
            style={{ animationDelay: '90ms' }}
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px]">
              {/* Dynamic ambient core glow matching active layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[14%] rounded-full blur-[68px] transition-colors duration-500"
                style={{ backgroundColor: `${activeTheme.hex}2e` }}
              />

              <svg
                viewBox="0 0 420 410"
                className="relative z-10 h-auto w-full overflow-visible"
                role="group"
                aria-label="Interactive full-stack service architecture layers"
              >
                <defs>
                  {STACK_RENDER_ORDER.map((key) => {
                    const t = SERVICE_THEMES[key];
                    return (
                      <linearGradient
                        key={`top-${key}`}
                        id={`stack-top-${key}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor={t.hex} stopOpacity="0.42" />
                        <stop offset="52%" stopColor="#0f1b38" stopOpacity="0.92" />
                        <stop offset="100%" stopColor={t.softHex} stopOpacity="0.28" />
                      </linearGradient>
                    );
                  })}
                  {STACK_RENDER_ORDER.map((key) => {
                    const t = SERVICE_THEMES[key];
                    return (
                      <linearGradient
                        key={`rim-${key}`}
                        id={`stack-rim-${key}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor={t.hex} />
                        <stop offset="50%" stopColor="#e2e8f0" stopOpacity="0.88" />
                        <stop offset="100%" stopColor={t.softHex} />
                      </linearGradient>
                    );
                  })}
                  <filter id="stack-active-glow" x="-25%" y="-25%" width="150%" height="150%">
                    <feGaussianBlur stdDeviation="4.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Base isometric floor shadow reticle */}
                <polygon
                  points={slabPoints(STACK_CX, 344, 146, 56)}
                  fill="none"
                  stroke="rgba(148,163,184,0.14)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />

                {/* Vertical architectural datum spine lines connecting all 3 tiers */}
                <line
                  x1={STACK_CX - SLAB_RX}
                  y1={76}
                  x2={STACK_CX - SLAB_RX}
                  y2={350}
                  stroke="rgba(148,163,184,0.12)"
                  strokeWidth="0.9"
                  strokeDasharray="3 6"
                />
                <line
                  x1={STACK_CX}
                  y1={46}
                  x2={STACK_CX}
                  y2={378}
                  stroke={activeTheme.hex}
                  strokeOpacity="0.32"
                  strokeWidth="1.2"
                  strokeDasharray="4 5"
                  className="transition-colors duration-300"
                />
                <line
                  x1={STACK_CX + SLAB_RX}
                  y1={76}
                  x2={STACK_CX + SLAB_RX}
                  y2={350}
                  stroke="rgba(148,163,184,0.12)"
                  strokeWidth="0.9"
                  strokeDasharray="3 6"
                />

                {/* 3 Interactive Floating Isometric Slabs (rendered bottom -> middle -> top) */}
                {STACK_RENDER_ORDER.map((iconKey) => {
                  const theme = SERVICE_THEMES[iconKey];
                  const isActive = activeIndex === theme.serviceIndex;
                  const service = SERVICES[theme.serviceIndex];

                  // Gently part layers apart around the active slab for exploded 3D depth
                  let offsetY = 0;
                  if (iconKey === 'code') {
                    offsetY = activeIndex === 1 ? -14 : activeIndex === 0 ? -6 : 0;
                  } else if (iconKey === 'server') {
                    offsetY = activeIndex === 0 ? -8 : activeIndex === 1 ? 8 : -8;
                  } else if (iconKey === 'database') {
                    offsetY = activeIndex === 2 ? 12 : activeIndex === 0 ? 10 : 4;
                  }

                  const cy = theme.baseY;
                  const activeOpacity = isActive ? 1 : 0.72;

                  return (
                    <g
                      key={iconKey}
                      role="button"
                      tabIndex={0}
                      aria-label={service.title}
                      onClick={() => setActiveIndex(theme.serviceIndex)}
                      onMouseEnter={() => setActiveIndex(theme.serviceIndex)}
                      onFocus={() => setActiveIndex(theme.serviceIndex)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveIndex(theme.serviceIndex);
                        }
                      }}
                      className="cursor-pointer outline-none transition-all duration-500 ease-out"
                      style={{
                        transform: `translateY(${offsetY}px)`,
                        opacity: activeOpacity,
                      }}
                    >
                      {/* Left beveled extrusion wall */}
                      <polygon
                        points={`${STACK_CX - SLAB_RX},${cy} ${STACK_CX},${cy + SLAB_RY} ${STACK_CX},${cy + SLAB_RY + SLAB_DEPTH} ${STACK_CX - SLAB_RX},${cy + SLAB_DEPTH}`}
                        fill={theme.deepHex}
                        fillOpacity={isActive ? '0.68' : '0.32'}
                        stroke={isActive ? theme.hex : 'rgba(148,163,184,0.22)'}
                        strokeWidth={isActive ? '1.4' : '0.8'}
                        className="transition-all duration-300"
                      />

                      {/* Right beveled extrusion wall */}
                      <polygon
                        points={`${STACK_CX + SLAB_RX},${cy} ${STACK_CX},${cy + SLAB_RY} ${STACK_CX},${cy + SLAB_RY + SLAB_DEPTH} ${STACK_CX + SLAB_RX},${cy + SLAB_DEPTH}`}
                        fill="#050914"
                        fillOpacity="0.92"
                        stroke={isActive ? theme.softHex : 'rgba(148,163,184,0.22)'}
                        strokeWidth={isActive ? '1.4' : '0.8'}
                        className="transition-all duration-300"
                      />

                      {/* Top isometric glass surface */}
                      <polygon
                        points={slabPoints(STACK_CX, cy)}
                        fill={isActive ? `url(#stack-top-${iconKey})` : '#0b142c'}
                        stroke={isActive ? `url(#stack-rim-${iconKey})` : 'rgba(148,163,184,0.34)'}
                        strokeWidth={isActive ? '2.2' : '1.1'}
                        filter={isActive ? 'url(#stack-active-glow)' : undefined}
                        className="transition-all duration-300"
                      />

                      {/* Inner etched architectural frame */}
                      <polygon
                        points={slabPoints(STACK_CX, cy, SLAB_RX - 20, SLAB_RY - 9)}
                        fill="none"
                        stroke={isActive ? theme.hex : 'rgba(148,163,184,0.2)'}
                        strokeOpacity={isActive ? 0.65 : 1}
                        strokeWidth="0.9"
                        strokeDasharray={isActive ? undefined : '4 5'}
                      />

                      {/* Unique surface schematic per full-stack tier */}
                      {iconKey === 'code' && (
                        <g opacity={isActive ? 0.95 : 0.45}>
                          {/* Isometric browser/UI panel grid */}
                          <line x1={STACK_CX - 62} y1={cy - 10} x2={STACK_CX + 8} y2={cy + 18} stroke={theme.hex} strokeWidth="1.4" strokeLinecap="round" />
                          <line x1={STACK_CX - 46} y1={cy - 22} x2={STACK_CX + 56} y2={cy + 14} stroke={theme.softHex} strokeWidth="1.2" strokeLinecap="round" strokeDasharray="6 5" />
                          <line x1={STACK_CX - 14} y1={cy - 30} x2={STACK_CX + 62} y2={cy} stroke="#e0f2fe" strokeWidth="1.1" strokeOpacity="0.65" />
                          <circle cx={STACK_CX - 54} cy={cy} r="3" fill={theme.hex} />
                          <circle cx={STACK_CX} cy={cy} r="5.5" fill="#071225" stroke={theme.hex} strokeWidth="1.8" />
                          <circle cx={STACK_CX + 50} cy={cy + 6} r="3" fill={theme.softHex} />
                        </g>
                      )}

                      {iconKey === 'server' && (
                        <g opacity={isActive ? 0.95 : 0.45}>
                          {/* Isometric API router & node matrix */}
                          <polygon
                            points={slabPoints(STACK_CX, cy, 48, 20)}
                            fill="rgba(59,130,246,0.18)"
                            stroke={theme.hex}
                            strokeWidth="1.3"
                          />
                          <line x1={STACK_CX - 76} y1={cy} x2={STACK_CX - 48} y2={cy} stroke={theme.softHex} strokeWidth="1.5" />
                          <line x1={STACK_CX + 48} y1={cy} x2={STACK_CX + 76} y2={cy} stroke={theme.softHex} strokeWidth="1.5" />
                          <circle cx={STACK_CX - 76} cy={cy} r="3.4" fill={theme.softHex} />
                          <circle cx={STACK_CX + 76} cy={cy} r="3.4" fill={theme.hex} />
                          <circle cx={STACK_CX} cy={cy - 20} r="3.2" fill="#e0f2fe" />
                          <circle cx={STACK_CX} cy={cy + 20} r="3.2" fill={theme.hex} />
                          <circle cx={STACK_CX} cy={cy} r="5" fill={theme.hex} />
                        </g>
                      )}

                      {iconKey === 'database' && (
                        <g opacity={isActive ? 0.95 : 0.45}>
                          {/* Isometric dual concentric storage discs */}
                          <ellipse cx={STACK_CX} cy={cy} rx="68" ry="26" fill="none" stroke={theme.hex} strokeWidth="1.3" />
                          <ellipse cx={STACK_CX} cy={cy} rx="42" ry="16" fill="rgba(251,146,60,0.16)" stroke={theme.softHex} strokeWidth="1.3" />
                          <ellipse cx={STACK_CX} cy={cy} rx="18" ry="7" fill={theme.hex} fillOpacity="0.45" stroke="#fff7ed" strokeWidth="1" />
                        </g>
                      )}

                      {/* Side callout leader pin & layer code label */}
                      <line
                        x1={STACK_CX + SLAB_RX}
                        y1={cy}
                        x2={358}
                        y2={cy}
                        stroke={isActive ? theme.hex : 'rgba(148,163,184,0.28)'}
                        strokeWidth={isActive ? '1.6' : '1'}
                        strokeDasharray={isActive ? undefined : '2 4'}
                      />
                      <circle
                        cx={358}
                        cy={cy}
                        r={isActive ? 4 : 2.5}
                        fill={isActive ? theme.hex : '#64748b'}
                      />
                      <text
                        x={368}
                        y={cy + 4}
                        fill={isActive ? '#ffffff' : '#64748b'}
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        letterSpacing="0.08em"
                      >
                        {theme.code}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Compact interactive tier selector strip beneath the stack */}
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                {STACK_RENDER_ORDER.slice()
                  .reverse()
                  .map((iconKey) => {
                    const theme = SERVICE_THEMES[iconKey];
                    const isActive = activeIndex === theme.serviceIndex;
                    return (
                      <button
                        key={`pill-${iconKey}`}
                        type="button"
                        onClick={() => setActiveIndex(theme.serviceIndex)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                          isActive
                            ? 'bg-[#0f1a38] text-white'
                            : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200'
                        }`}
                        style={
                          isActive
                            ? {
                                borderColor: `${theme.hex}85`,
                                boxShadow: `0 0 18px ${theme.hex}35`,
                              }
                            : undefined
                        }
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: isActive ? theme.hex : '#64748b' }}
                        />
                        <span>{theme.code}</span>
                        <span className="font-sans text-[10px] opacity-80">{theme.tierLabel}</span>
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Right Synchronized Architectural Service Plates */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {SERVICES.map((service, i) => {
              const theme = SERVICE_THEMES[service.icon];
              const isActive = i === activeIndex;

              return (
                <article
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => setActiveIndex(i)}
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-4 sm:p-6 lg:p-7 transition-colors duration-200 ${
                    revealed ? 'anim-pop-tilt' : 'anim-pending'
                  } ${
                    isActive
                      ? `bg-[#0c142c]/95 ${theme.activeBorder} ${theme.activeGlow} translate-x-0.5`
                      : 'border-white/8 bg-white/[0.02] hover:border-white/18 hover:bg-white/[0.04]'
                  }`}
                  style={{ animationDelay: `${160 + i * 110}ms` }}
                >
                  {/* Top gradient hairline filament */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r transition-opacity duration-200 ${theme.topGradient} ${
                      isActive ? 'opacity-100' : 'opacity-25 group-hover:opacity-65'
                    }`}
                  />

                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 ${theme.iconBg} ${
                        isActive ? 'scale-105' : ''
                      }`}
                    >
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                    </div>
                    <h3
                      className={`font-display text-base sm:text-xl font-bold tracking-tight transition-colors duration-200 ${
                        isActive ? 'text-white' : 'text-slate-200'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 text-[14px] leading-[1.6] text-slate-300">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 transition-colors duration-200"
                          style={{ backgroundColor: isActive ? theme.hex : '#64748b' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
