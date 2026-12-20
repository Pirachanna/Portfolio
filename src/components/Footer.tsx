import { ArrowUp } from 'lucide-react';
import { FOOTER_CONTENT } from '../data/portfolioContent';

interface FooterProps {
  onNavigate?: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#090e1d] text-slate-300">
      {/* Curved harmonic SVG horizon arc divider */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-12"
      >
        <defs>
          <linearGradient id="footer-horizon-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.1" />
            <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#2dd4bf" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M0,44 Q720,-8 1440,44"
          fill="none"
          stroke="url(#footer-horizon-stroke)"
          strokeWidth="1.4"
        />
        <path
          d="M0,48 Q720,2 1440,48 L1440,48 L0,48 Z"
          fill="#090e1d"
        />
      </svg>

      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 pb-8 sm:pb-9 pt-2 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-[1px] w-10 shrink-0 bg-gradient-to-r from-[#38bdf8] to-transparent"
          />
          <p className="text-xs sm:text-sm leading-relaxed text-slate-300">{FOOTER_CONTENT.copyright}</p>
        </div>

        {/* Circular mini-astrolabe Back-to-Top dial */}
        <a
          href="#home"
          onClick={() => onNavigate?.('home')}
          aria-label="Back to top"
          className="group relative inline-flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0b132b] text-[#38bdf8] shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090e1d]"
        >
          <span
            aria-hidden="true"
            className="animate-astrolabe pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-[#2dd4bf]/45 transition-colors duration-200 group-hover:border-[#38bdf8]"
          />
          <ArrowUp
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  );
}
