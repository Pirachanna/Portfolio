import { useState } from 'react';
import { MessageSquare, Palette, Puzzle, Users } from 'lucide-react';
import {
  PROFESSIONAL_SKILLS,
  SKILLS_CONTENT,
  TECHNICAL_SKILLS,
  type TechIconKey,
} from '../data/portfolioContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { TechBrandIcon } from './TechIcons';

const TECH_COLORS: Record<
  TechIconKey,
  {
    hex: string;
    iconBg: string;
  }
> = {
  html5: {
    hex: '#fb923c',
    iconBg: 'bg-[#f97316]/15 text-[#fb923c] border-[#f97316]/35',
  },
  css3: {
    hex: '#38bdf8',
    iconBg: 'bg-[#38bdf8]/15 text-[#38bdf8] border-[#38bdf8]/35',
  },
  javascript: {
    hex: '#facc15',
    iconBg: 'bg-[#facc15]/15 text-[#facc15] border-[#facc15]/35',
  },
  python: {
    hex: '#818cf8',
    iconBg: 'bg-[#818cf8]/15 text-[#a5b4fc] border-[#818cf8]/35',
  },
  react: {
    hex: '#22d3ee',
    iconBg: 'bg-[#22d3ee]/15 text-[#22d3ee] border-[#22d3ee]/35',
  },
  bootstrap: {
    hex: '#c084fc',
    iconBg: 'bg-[#a855f7]/15 text-[#c084fc] border-[#a855f7]/35',
  },
  mongodb: {
    hex: '#34d399',
    iconBg: 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/35',
  },
  django: {
    hex: '#2dd4bf',
    iconBg: 'bg-[#14b8a6]/15 text-[#2dd4bf] border-[#14b8a6]/35',
  },
  mysql: {
    hex: '#60a5fa',
    iconBg: 'bg-[#3b82f6]/15 text-[#60a5fa] border-[#60a5fa]/35',
  },
};

const PROF_THEMES = [
  {
    hex: '#38bdf8',
    lightHex: '#bae6fd',
    deepHex: '#0284c7',
    angleDeg: -90, // North
    Icon: Palette,
  },
  {
    hex: '#2dd4bf',
    lightHex: '#99f6e4',
    deepHex: '#0d9488',
    angleDeg: 0, // East
    Icon: MessageSquare,
  },
  {
    hex: '#fb923c',
    lightHex: '#fed7aa',
    deepHex: '#ea580c',
    angleDeg: 90, // South
    Icon: Puzzle,
  },
  {
    hex: '#f472b6',
    lightHex: '#fbcfe8',
    deepHex: '#db2777',
    angleDeg: 180, // West
    Icon: Users,
  },
] as const;

// Celestial Tech Orrery geometry
const ORRERY_CENTER = 230;
const ORBIT_RADII = [116, 160, 202] as const;
const ORRERY_LAYOUT: { orbit: number; angleDeg: number }[] = [
  { orbit: 0, angleDeg: -90 }, // HTML5
  { orbit: 0, angleDeg: 30 },  // CSS3
  { orbit: 1, angleDeg: 210 }, // ADV.JAVASCRIPT
  { orbit: 1, angleDeg: -30 }, // PYTHON
  { orbit: 0, angleDeg: 150 }, // REACT JS
  { orbit: 1, angleDeg: 90 },  // BOOTSTRAP
  { orbit: 2, angleDeg: -60 }, // MongoDB
  { orbit: 2, angleDeg: 60 },  // DJANGO
  { orbit: 2, angleDeg: 180 }, // MY SQL
];

function orreryPos(radius: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: ORRERY_CENTER + Math.cos(rad) * radius,
    y: ORRERY_CENTER + Math.sin(rad) * radius,
  };
}

// Micro SVG radial gauge ring math for both Technical chamfer cards and Professional cards
const TECH_RING_R = 19;
const TECH_RING_C = 2 * Math.PI * TECH_RING_R;
const PROF_RING_R = 24;
const PROF_RING_C = 2 * Math.PI * PROF_RING_R;

// 4-Blade Gyroscopic Crystal Compass geometry (non-graph, non-orrery)
const COMPASS_C = 210;
const COMPASS_MAX_REACH = 152;
const COMPASS_BASE_REACH = 48;

export function SkillsSection({ replayKey = 0 }: { replayKey?: number }) {
  const [activeTech, setActiveTech] = useState<number>(0);
  const [activeProf, setActiveProf] = useState<number>(0);
  const { ref: sectionRef, revealed, animKey } = useScrollReveal(0.1, replayKey);

  return (
    <section
      id="skill"
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-5.25rem)] flex-col justify-center overflow-x-clip overflow-y-hidden bg-[#090e1d] py-12 sm:py-14 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/4 h-72 w-72 rounded-full bg-[#3b82f6]/12 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-1/5 h-72 w-72 rounded-full bg-[#ec4899]/10 blur-[95px]"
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
            {SKILLS_CONTENT.headingStart}
            <span className="bg-gradient-to-r from-[#2dd4bf] via-[#38bdf8] to-[#a78bfa] bg-clip-text text-transparent">
              {SKILLS_CONTENT.headingAccent}
            </span>
          </h2>
        </div>

        {/* Technical Skills — Celestial Tech Orrery + Beveled Chamfer Console Deck */}
        <div>
          <div
            className={`mb-4 flex items-center gap-4 pb-2.5 border-b border-white/10 ${
              revealed ? 'anim-pop-left' : 'anim-pending'
            }`}
            style={{ animationDelay: '70ms' }}
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rotate-45 bg-gradient-to-br from-[#38bdf8] to-[#2dd4bf] shadow-[0_0_12px_rgba(56,189,248,0.65)] shrink-0"
            />
            <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-[#2dd4bf] bg-clip-text text-transparent">
              {SKILLS_CONTENT.technicalHeading}
            </h3>
            <span
              aria-hidden="true"
              className="hidden sm:block h-[1px] flex-1 bg-gradient-to-r from-[#38bdf8]/45 via-[#a78bfa]/25 to-transparent"
            />
          </div>

          {(() => {
            const focusedSkill = TECHNICAL_SKILLS[activeTech] ?? TECHNICAL_SKILLS[0];
            const focusedPalette = TECH_COLORS[focusedSkill.icon];
            const focusedLayout = ORRERY_LAYOUT[activeTech] ?? ORRERY_LAYOUT[0];

            return (
              <div className="grid grid-cols-1 items-center gap-6 rounded-2xl sm:rounded-3xl border border-white/10 bg-[#060b1a]/92 p-4 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.48)]">
                {/* Left Interactive Orbital Orrery Observatory */}
                <div
                  className={`relative flex items-center justify-center lg:col-span-6 ${
                    revealed ? 'anim-pop-orbit' : 'anim-pending'
                  }`}
                  style={{ animationDelay: '120ms' }}
                >
                  <div className="relative aspect-square w-full max-w-[276px] sm:max-w-[380px] lg:max-w-[440px]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[22%] rounded-full blur-[65px] transition-colors duration-500"
                      style={{ backgroundColor: `${focusedPalette.hex}35` }}
                    />

                    <svg
                      viewBox="0 0 460 460"
                      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                      aria-hidden="true"
                    >
                      <line
                        x1={ORRERY_CENTER}
                        y1={14}
                        x2={ORRERY_CENTER}
                        y2={446}
                        stroke="rgba(148,163,184,0.12)"
                        strokeWidth="0.9"
                        strokeDasharray="3 6"
                      />
                      <line
                        x1={14}
                        y1={ORRERY_CENTER}
                        x2={446}
                        y2={ORRERY_CENTER}
                        stroke="rgba(148,163,184,0.12)"
                        strokeWidth="0.9"
                        strokeDasharray="3 6"
                      />

                      {ORBIT_RADII.map((r, ringIdx) => {
                        const isLit = focusedLayout.orbit === ringIdx;
                        return (
                          <circle
                            key={r}
                            cx={ORRERY_CENTER}
                            cy={ORRERY_CENTER}
                            r={r}
                            fill="none"
                            stroke={isLit ? focusedPalette.hex : 'rgba(148,163,184,0.2)'}
                            strokeWidth={isLit ? '1.6' : '1'}
                            strokeOpacity={isLit ? 0.65 : 1}
                            strokeDasharray={ringIdx === 1 ? '4 6' : undefined}
                            className="transition-all duration-300"
                          />
                        );
                      })}

                      {TECHNICAL_SKILLS.map((skill, idx) => {
                        const layout = ORRERY_LAYOUT[idx];
                        const pos = orreryPos(ORBIT_RADII[layout.orbit], layout.angleDeg);
                        const isActive = activeTech === idx;
                        const palette = TECH_COLORS[skill.icon];

                        return (
                          <line
                            key={`tether-${skill.name}`}
                            x1={ORRERY_CENTER}
                            y1={ORRERY_CENTER}
                            x2={pos.x}
                            y2={pos.y}
                            stroke={isActive ? palette.hex : 'rgba(148,163,184,0.08)'}
                            strokeWidth={isActive ? '1.8' : '0.8'}
                            strokeOpacity={isActive ? 0.85 : 1}
                            className="transition-all duration-300"
                          />
                        );
                      })}
                    </svg>

                    {/* Center Monumental Focus Core */}
                    <div className="absolute left-1/2 top-1/2 z-10 flex h-[78px] w-[78px] sm:h-[118px] sm:w-[118px] lg:h-[140px] lg:w-[140px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/15 bg-[#0b132b]/95 text-center backdrop-blur-md shadow-[0_0_50px_rgba(0,0,0,0.6)]">
                      <div
                        aria-hidden="true"
                        className="animate-astrolabe pointer-events-none absolute -inset-1.5 sm:-inset-2 rounded-full border border-dashed opacity-55 transition-colors duration-300"
                        style={{ borderColor: focusedPalette.hex }}
                      />
                      <span
                        className="transition-colors duration-300"
                        style={{ color: focusedPalette.hex }}
                      >
                        <TechBrandIcon name={focusedSkill.icon} className="h-5 w-5 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
                      </span>
                      <span className="mt-1 sm:mt-1.5 px-1.5 sm:px-2 font-display text-[7.5px] sm:text-[9.5px] lg:text-[10.5px] font-semibold leading-tight text-white">
                        {focusedSkill.name}
                      </span>
                      <span
                        className="mt-0.5 font-mono text-sm sm:text-lg lg:text-xl font-bold tabular-nums leading-none transition-colors duration-300"
                        style={{ color: focusedPalette.hex }}
                      >
                        {focusedSkill.level}%
                      </span>
                    </div>

                    {/* 9 Interactive Orbiting Tech Planet Nodes */}
                    {TECHNICAL_SKILLS.map((skill, idx) => {
                      const layout = ORRERY_LAYOUT[idx];
                      const pos = orreryPos(ORBIT_RADII[layout.orbit], layout.angleDeg);
                      const palette = TECH_COLORS[skill.icon];
                      const isActive = activeTech === idx;

                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => setActiveTech(idx)}
                          onMouseEnter={() => setActiveTech(idx)}
                          onFocus={() => setActiveTech(idx)}
                          aria-label={`${skill.name} ${skill.level}%`}
                          title={`${skill.name} ${skill.level}%`}
                          className={`absolute z-20 flex h-8 w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                            isActive
                              ? 'scale-115 sm:scale-125 bg-[#0f172a] border-white/60'
                              : 'bg-[#0d1429]/90 border-white/15 hover:scale-110'
                          }`}
                          style={{
                            left: `${(pos.x / 460) * 100}%`,
                            top: `${(pos.y / 460) * 100}%`,
                            color: palette.hex,
                            boxShadow: isActive
                              ? `0 0 26px ${palette.hex}75`
                              : '0 6px 18px rgba(0,0,0,0.45)',
                          }}
                        >
                          <TechBrandIcon name={skill.icon} className="h-3.5 w-3.5 sm:h-[18px] sm:w-[18px] lg:h-5 lg:w-5" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Remodeled 9-Item Beveled Chamfer Hardware Ribbon Deck (Not plain boxes!) */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
                  {TECHNICAL_SKILLS.map((skill, idx) => {
                    const palette = TECH_COLORS[skill.icon];
                    const isActive = activeTech === idx;
                    const isLastOdd = idx === TECHNICAL_SKILLS.length - 1;
                    const dashOffset = TECH_RING_C * (1 - skill.level / 100);

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setActiveTech(idx)}
                        onMouseEnter={() => setActiveTech(idx)}
                        onFocus={() => setActiveTech(idx)}
                        className={`chamfer-tile group relative p-[1px] text-left transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                          isLastOdd ? 'sm:col-span-2' : ''
                        } ${revealed ? 'anim-pop-tile' : 'anim-pending'} ${
                          isActive ? '-translate-y-0.5 scale-[1.015]' : 'hover:-translate-y-0.5'
                        }`}
                        style={{
                          animationDelay: `${140 + idx * 48}ms`,
                          background: isActive
                            ? `linear-gradient(135deg, ${palette.hex}, rgba(255,255,255,0.22) 55%, ${palette.hex}85)`
                            : 'linear-gradient(135deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))',
                        }}
                      >
                        <div
                          className={`chamfer-tile relative flex items-center justify-between gap-3 px-4 py-3 transition-colors duration-200 ${
                            isActive ? 'bg-[#0e1735]' : 'bg-[#0a1126] group-hover:bg-[#0d1631]'
                          }`}
                        >
                          {/* Subtle colored diagonal inner wash */}
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
                              isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                            }`}
                            style={{
                              background: `linear-gradient(95deg, ${palette.hex}20 0%, transparent 62%)`,
                            }}
                          />

                          <div className="relative flex items-center gap-3 min-w-0">
                            {/* Miniature radial arc gauge hugging each tech icon */}
                            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                              <svg viewBox="0 0 46 46" className="h-full w-full -rotate-90" aria-hidden="true">
                                <circle
                                  cx="23"
                                  cy="23"
                                  r={TECH_RING_R}
                                  fill="none"
                                  stroke="rgba(148,163,184,0.18)"
                                  strokeWidth="2.4"
                                />
                                <circle
                                  cx="23"
                                  cy="23"
                                  r={TECH_RING_R}
                                  fill="none"
                                  stroke={palette.hex}
                                  strokeWidth="2.4"
                                  strokeLinecap="round"
                                  strokeDasharray={TECH_RING_C}
                                  strokeDashoffset={dashOffset}
                                  className="transition-all duration-300"
                                />
                              </svg>
                              <span
                                className="absolute flex items-center justify-center"
                                style={{ color: palette.hex }}
                              >
                                <TechBrandIcon name={skill.icon} className="h-[17px] w-[17px]" />
                              </span>
                            </div>

                            <span
                              className={`font-sans text-[13px] font-bold tracking-[0.02em] truncate transition-colors duration-200 ${
                                isActive ? 'text-white' : 'text-slate-200'
                              }`}
                            >
                              {skill.name}
                            </span>
                          </div>

                          <span
                            className="relative font-mono text-base font-bold tabular-nums shrink-0 transition-colors duration-200"
                            style={{ color: isActive ? palette.hex : '#cbd5e1' }}
                          >
                            {skill.level}%
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Professtional Skills — Non-Graph 4-Blade Gyroscopic Crystal Compass + 2x2 Radial Quadrant Deck */}
        <div className="mt-9 lg:mt-10">
          <div
            className={`mb-4 flex items-center gap-4 pb-2.5 border-b border-white/10 ${
              revealed ? 'anim-pop-right' : 'anim-pending'
            }`}
            style={{ animationDelay: '140ms' }}
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rotate-45 bg-gradient-to-br from-[#fb923c] to-[#f472b6] shadow-[0_0_12px_rgba(244,114,182,0.65)] shrink-0"
            />
            <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] bg-gradient-to-r from-[#fb923c] via-[#f472b6] to-[#38bdf8] bg-clip-text text-transparent">
              {SKILLS_CONTENT.professionalHeading}
            </h3>
            <span
              aria-hidden="true"
              className="hidden sm:block h-[1px] flex-1 bg-gradient-to-r from-[#fb923c]/45 via-[#f472b6]/25 to-transparent"
            />
          </div>

          {(() => {
            const focusedProf = PROFESSIONAL_SKILLS[activeProf] ?? PROFESSIONAL_SKILLS[0];
            const focusedTheme = PROF_THEMES[activeProf] ?? PROF_THEMES[0];
            const FocusedIcon = focusedTheme.Icon;

            return (
              <div className="grid grid-cols-1 items-center gap-6 rounded-2xl sm:rounded-3xl border border-white/10 bg-[#060b1a]/92 p-4 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.48)]">
                {/* Left 2x2 Architectural Quadrant Deck */}
                <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:order-1 lg:col-span-6">
                  {PROFESSIONAL_SKILLS.map((skill, idx) => {
                    const theme = PROF_THEMES[idx];
                    const Icon = theme.Icon;
                    const isActive = activeProf === idx;
                    const dashOffset = PROF_RING_C * (1 - skill.level / 100);

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setActiveProf(idx)}
                        onMouseEnter={() => setActiveProf(idx)}
                        onFocus={() => setActiveProf(idx)}
                        className={`chamfer-tile group relative p-[1px] text-left transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                          revealed ? 'anim-pop-tile' : 'anim-pending'
                        } ${isActive ? '-translate-y-0.5 scale-[1.02]' : 'hover:-translate-y-0.5'}`}
                        style={{
                          animationDelay: `${180 + idx * 75}ms`,
                          background: isActive
                            ? `linear-gradient(135deg, ${theme.hex}, rgba(255,255,255,0.28) 55%, ${theme.hex}90)`
                            : 'linear-gradient(135deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))',
                        }}
                      >
                        <div
                          className={`chamfer-tile relative flex flex-col justify-between p-5 transition-colors duration-200 ${
                            isActive ? 'bg-[#0e1735]' : 'bg-[#0a1126] group-hover:bg-[#0d1631]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                              isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-55'
                            }`}
                            style={{
                              background: `radial-gradient(circle at 18% 20%, ${theme.hex}24, transparent 62%)`,
                            }}
                          />

                          <div className="relative flex items-center justify-between gap-3">
                            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                              <svg viewBox="0 0 60 60" className="h-full w-full -rotate-90" aria-hidden="true">
                                <circle
                                  cx="30"
                                  cy="30"
                                  r={PROF_RING_R}
                                  fill="none"
                                  stroke="rgba(148,163,184,0.16)"
                                  strokeWidth="3"
                                />
                                <circle
                                  cx="30"
                                  cy="30"
                                  r={PROF_RING_R}
                                  fill="none"
                                  stroke={theme.hex}
                                  strokeWidth="3"
                                  strokeLinecap="round"
                                  strokeDasharray={PROF_RING_C}
                                  strokeDashoffset={dashOffset}
                                  className="transition-all duration-300"
                                />
                              </svg>
                              <span
                                className="absolute flex items-center justify-center"
                                style={{ color: theme.hex }}
                              >
                                <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
                              </span>
                            </div>

                            <span
                              className="font-mono text-2xl font-bold tabular-nums leading-none transition-colors duration-200"
                              style={{ color: isActive ? theme.hex : '#e2e8f0' }}
                            >
                              {skill.level}%
                            </span>
                          </div>

                          <div className="relative mt-5">
                            <span
                              className={`block font-sans text-[15px] font-bold leading-snug transition-colors duration-200 ${
                                isActive ? 'text-white' : 'text-slate-300'
                              }`}
                            >
                              {skill.name}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`mt-3 block h-[2px] w-full origin-left rounded-full transition-all duration-300 ${
                                isActive ? 'opacity-100 scale-x-100' : 'opacity-25 scale-x-50'
                              }`}
                              style={{
                                background: `linear-gradient(90deg, ${theme.hex}, transparent)`,
                              }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right Interactive 4-Blade Gyroscopic Crystal Compass Starburst (NOT a graph, NOT an orrery!) */}
                <div
                  className={`order-1 relative flex items-center justify-center lg:order-2 lg:col-span-6 ${
                    revealed ? 'anim-pop-compass' : 'anim-pending'
                  }`}
                  style={{ animationDelay: '150ms' }}
                >
                  <div className="relative aspect-square w-full max-w-[270px] sm:max-w-[360px] lg:max-w-[420px]">
                    {/* Ambient core diamond glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[24%] rounded-full blur-[68px] transition-colors duration-500"
                      style={{ backgroundColor: `${focusedTheme.hex}36` }}
                    />

                    <svg
                      viewBox="0 0 420 420"
                      className="relative z-10 h-full w-full overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        {PROF_THEMES.map((theme, i) => (
                          <linearGradient
                            key={`wing-a-${i}`}
                            id={`compass-wing-a-${i}`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor={theme.lightHex} stopOpacity="0.95" />
                            <stop offset="55%" stopColor={theme.hex} stopOpacity="0.72" />
                            <stop offset="100%" stopColor={theme.deepHex} stopOpacity="0.28" />
                          </linearGradient>
                        ))}
                        {PROF_THEMES.map((theme, i) => (
                          <linearGradient
                            key={`wing-b-${i}`}
                            id={`compass-wing-b-${i}`}
                            x1="100%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor={theme.hex} stopOpacity="0.58" />
                            <stop offset="100%" stopColor="#090e1d" stopOpacity="0.9" />
                          </linearGradient>
                        ))}
                      </defs>

                      {/* Outer rotated square architectural wireframe frame */}
                      <rect
                        x="68"
                        y="68"
                        width="284"
                        height="284"
                        rx="12"
                        transform={`rotate(45 ${COMPASS_C} ${COMPASS_C})`}
                        fill="none"
                        stroke="rgba(148,163,184,0.18)"
                        strokeWidth="1"
                      />
                      <rect
                        x="94"
                        y="94"
                        width="232"
                        height="232"
                        rx="8"
                        transform={`rotate(45 ${COMPASS_C} ${COMPASS_C})`}
                        fill="none"
                        stroke={focusedTheme.hex}
                        strokeOpacity="0.26"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                        className="transition-colors duration-300"
                      />

                      {/* Cardinal axis crosshairs */}
                      <line x1={COMPASS_C} y1="16" x2={COMPASS_C} y2="404" stroke="rgba(148,163,184,0.12)" strokeWidth="0.9" strokeDasharray="3 6" />
                      <line x1="16" y1={COMPASS_C} x2="404" y2={COMPASS_C} stroke="rgba(148,163,184,0.12)" strokeWidth="0.9" strokeDasharray="3 6" />

                      {/* 4 Interactive Faceted Kite Crystal Compass Blades */}
                      {PROFESSIONAL_SKILLS.map((skill, idx) => {
                        const theme = PROF_THEMES[idx];
                        const isActive = activeProf === idx;
                        const reach =
                          COMPASS_BASE_REACH + (skill.level / 100) * (COMPASS_MAX_REACH - COMPASS_BASE_REACH);
                        const sideSpread = isActive ? 34 : 26;
                        const shoulderDist = 48;

                        return (
                          <g
                            key={skill.name}
                            transform={`rotate(${theme.angleDeg + 90} ${COMPASS_C} ${COMPASS_C})`}
                            onMouseEnter={() => setActiveProf(idx)}
                            onClick={() => setActiveProf(idx)}
                            className="cursor-pointer transition-all duration-300"
                            style={{ opacity: isActive ? 1 : 0.62 }}
                          >
                            {/* Left luminous blade facet */}
                            <polygon
                              points={`${COMPASS_C},${COMPASS_C - reach} ${COMPASS_C - sideSpread},${COMPASS_C - shoulderDist} ${COMPASS_C},${COMPASS_C}`}
                              fill={`url(#compass-wing-a-${idx})`}
                              stroke={isActive ? theme.lightHex : 'rgba(255,255,255,0.2)'}
                              strokeWidth={isActive ? '1.2' : '0.7'}
                            />
                            {/* Right shadowed blade facet */}
                            <polygon
                              points={`${COMPASS_C},${COMPASS_C - reach} ${COMPASS_C + sideSpread},${COMPASS_C - shoulderDist} ${COMPASS_C},${COMPASS_C}`}
                              fill={`url(#compass-wing-b-${idx})`}
                              stroke={isActive ? theme.hex : 'rgba(255,255,255,0.14)'}
                              strokeWidth={isActive ? '1.1' : '0.7'}
                            />
                            {/* Center specular spine line */}
                            <line
                              x1={COMPASS_C}
                              y1={COMPASS_C}
                              x2={COMPASS_C}
                              y2={COMPASS_C - reach}
                              stroke="#ffffff"
                              strokeOpacity={isActive ? '0.8' : '0.35'}
                              strokeWidth={isActive ? '1.4' : '0.8'}
                            />
                            {/* Apex glowing diamond tip */}
                            <polygon
                              points={`${COMPASS_C},${COMPASS_C - reach - 6} ${COMPASS_C + 5},${COMPASS_C - reach} ${COMPASS_C},${COMPASS_C - reach + 6} ${COMPASS_C - 5},${COMPASS_C - reach}`}
                              fill={theme.lightHex}
                              stroke="#ffffff"
                              strokeOpacity="0.65"
                              strokeWidth="0.7"
                            />
                          </g>
                        );
                      })}
                    </svg>

                    {/* 4 Interactive Cardinal Tip Buttons */}
                    {PROFESSIONAL_SKILLS.map((skill, idx) => {
                      const theme = PROF_THEMES[idx];
                      const Icon = theme.Icon;
                      const isActive = activeProf === idx;
                      const positions = [
                        'left-1/2 top-[2%] sm:top-[3%] -translate-x-1/2',
                        'right-[2%] sm:right-[3%] top-1/2 -translate-y-1/2',
                        'left-1/2 bottom-[2%] sm:bottom-[3%] -translate-x-1/2',
                        'left-[2%] sm:left-[3%] top-1/2 -translate-y-1/2',
                      ];

                      return (
                        <button
                          key={`tip-${skill.name}`}
                          type="button"
                          onClick={() => setActiveProf(idx)}
                          onMouseEnter={() => setActiveProf(idx)}
                          onFocus={() => setActiveProf(idx)}
                          aria-label={`${skill.name} ${skill.level}%`}
                          title={`${skill.name} ${skill.level}%`}
                          className={`absolute z-20 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rotate-45 rounded-lg sm:rounded-xl border backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${positions[idx]} ${
                            isActive
                              ? 'scale-110 sm:scale-115 bg-[#0f1a38] border-white/70'
                              : 'bg-[#0a1126]/92 border-white/18 hover:scale-110'
                          }`}
                          style={{
                            color: theme.hex,
                            boxShadow: isActive
                              ? `0 0 24px ${theme.hex}75`
                              : '0 6px 18px rgba(0,0,0,0.45)',
                          }}
                        >
                          <Icon className="-rotate-45 h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                        </button>
                      );
                    })}

                    {/* Center Rotated Diamond Focus Jewel */}
                    <div
                      className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-[82px] w-[82px] sm:h-[112px] sm:w-[112px] lg:h-[126px] lg:w-[126px] -translate-x-1/2 -translate-y-1/2 rotate-45 items-center justify-center rounded-xl sm:rounded-2xl border bg-[#0b132b]/96 backdrop-blur-md shadow-[0_0_50px_rgba(0,0,0,0.72)] transition-colors duration-300"
                      style={{ borderColor: `${focusedTheme.hex}75` }}
                    >
                      <div className="flex -rotate-45 flex-col items-center justify-center text-center px-1.5 sm:px-2">
                        <span
                          className="transition-colors duration-300"
                          style={{ color: focusedTheme.hex }}
                        >
                          <FocusedIcon className="h-4.5 w-4.5 sm:h-6 sm:w-6" aria-hidden="true" />
                        </span>
                        <span className="mt-0.5 sm:mt-1 font-sans text-[8px] sm:text-[10px] font-bold leading-tight text-white max-w-[74px] sm:max-w-[92px]">
                          {focusedProf.name}
                        </span>
                        <span
                          className="mt-0.5 font-mono text-sm sm:text-lg font-bold tabular-nums leading-none transition-colors duration-300"
                          style={{ color: focusedTheme.hex }}
                        >
                          {focusedProf.level}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
