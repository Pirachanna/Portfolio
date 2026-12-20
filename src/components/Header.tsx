import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT_NAV_ITEM, NAV_LINKS, SITE_BRAND } from '../data/portfolioContent';

interface HeaderProps {
  activeSection: string;
  onNavigate?: (sectionId: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setScrollProgress(ratio);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? 'py-2.5 px-3 sm:px-5' : 'py-3 px-3 sm:px-5'
      }`}
    >
      <div
        className={`relative mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-4 sm:gap-6 lg:gap-8 overflow-hidden rounded-2xl border px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'border-white/16 bg-[#070c1c]/90 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.5)]'
            : 'border-white/12 bg-[#070c1c]/75 backdrop-blur-md shadow-[0_8px_28px_rgba(0,0,0,0.32)]'
        }`}
      >
        {/* Zone 1: Stylish luxury italic Bodoni Moda brand wordmark */}
        <a
          href="#home"
          onClick={() => {
            setMenuOpen(false);
            onNavigate?.('home');
          }}
          className="font-brand italic text-[1.55rem] sm:text-[1.85rem] lg:text-[2rem] font-extrabold tracking-[0.01em] leading-none bg-gradient-to-r from-[#38bdf8] via-[#f472b6] to-[#2dd4bf] bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(244,114,182,0.34)] transition-all duration-200 hover:from-[#7dd3fc] hover:via-[#c084fc] hover:to-[#5eead4] whitespace-nowrap shrink-0 pr-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070c1c] rounded-sm"
        >
          {SITE_BRAND}
        </a>

        {/* Zone 2: Clean single-line text nav links with harmonic meridian underline */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-5 lg:gap-8 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => onNavigate?.(link.id)}
                className={`group relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070c1c] rounded-sm ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-300 hover:text-[#38bdf8]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 flex items-center justify-center transition-all duration-200 origin-center ${
                    isActive
                      ? 'scale-x-100 opacity-100'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-60'
                  }`}
                >
                  <span className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent" />
                  <span className="absolute h-1.5 w-1.5 rotate-45 bg-[#2dd4bf] shadow-[0_0_8px_#2dd4bf]" />
                </span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`#${CONTACT_NAV_ITEM.id}`}
            onClick={() => onNavigate?.(CONTACT_NAV_ITEM.id)}
            className="btn-sheen hidden md:inline-flex items-center justify-center rounded-xl border border-[#38bdf8]/40 bg-gradient-to-r from-[#2563eb] via-[#6366f1] to-[#14b8a6] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(56,189,248,0.22)] transition-all duration-150 hover:shadow-[0_10px_30px_rgba(99,102,241,0.45)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070c1c]"
          >
            {CONTACT_NAV_ITEM.label}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#38bdf8] hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Scroll-progress filament neatly inside the floating bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.04]"
        >
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-[#38bdf8] via-[#c084fc] to-[#2dd4bf] transition-transform duration-100 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="mx-auto mt-2 max-h-[calc(100svh-5.5rem)] max-w-6xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0a1126]/95 px-4 sm:px-5 py-4 backdrop-blur-xl md:hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate?.(link.id);
                  }}
                  className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border border-[#38bdf8]/30 bg-[#2563eb]/20 text-[#38bdf8] font-semibold'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={`#${CONTACT_NAV_ITEM.id}`}
              onClick={() => {
                setMenuOpen(false);
                onNavigate?.(CONTACT_NAV_ITEM.id);
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-[#2563eb] via-[#6366f1] to-[#14b8a6] px-4 text-sm font-semibold text-white"
            >
              {CONTACT_NAV_ITEM.label}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
