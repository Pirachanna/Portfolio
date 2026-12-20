import type { ProjectTechIconKey, TechIconKey } from '../data/portfolioContent';

interface IconProps {
  className?: string;
}

export function TechBrandIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: TechIconKey | ProjectTechIconKey;
  className?: string;
}) {
  switch (name) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M3 2l1.64 18.42L12 22l7.36-1.58L21 2H3zm14.3 5.95H8.83l.2 2.26h8.07l-.62 6.84L12 18.3l-4.48-1.25-.3-3.44h2.2l.16 1.74 2.42.65 2.42-.65.26-2.88H6.98L6.38 5.7h11.12l-.2 2.25z" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M3 2l1.64 18.42L12 22l7.36-1.58L21 2H3zm14.3 5.95l-.2 2.26h-8.1l.2 2.25h7.7l-.62 6.84L12 20.5l-4.28-1.2-.3-3.44h2.2l.16 1.74 2.22.62 2.22-.62.26-2.9H7.16l-.6-6.75h10.74z" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 11v4.2a1.8 1.8 0 0 1-3.1 1.25" strokeLinecap="round" />
          <path
            d="M17.2 12.1a1.8 1.8 0 0 0-3.2.85c0 1.4 3.2 1.2 3.2 2.75a1.85 1.85 0 0 1-3.4.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
          <path
            d="M12 3c-3 0-3 1.4-3 3v2h6v1H7.5C5.5 9 4 10.5 4 12.5s1.2 3.5 3 3.5h1v-2.2c0-1.6 1.3-2.8 3-2.8h4c1.2 0 2-.9 2-2V6c0-1.8-2-3-5-3z"
            strokeLinejoin="round"
          />
          <path
            d="M12 21c3 0 3-1.4 3-3v-2H9v-1h7.5c2 0 3.5-1.5 3.5-3.5S18.8 8 17 8h-1v2.2c0 1.6-1.3 2.8-3 2.8H9c-1.2 0-2 .9-2 2v3c0 1.8 2 3 5 3z"
            strokeLinejoin="round"
          />
          <circle cx="10.2" cy="5.8" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="13.8" cy="18.2" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="4" />
          <path
            d="M9.5 8h3.3a2.2 2.2 0 0 1 0 4H9.5V8zm0 4h3.8a2.2 2.2 0 0 1 0 4H9.5v-4z"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
          <path
            d="M12 3c3.5 3.6 5.5 7 5.5 10.2 0 3.3-2.3 6.1-5.5 7.3-3.2-1.2-5.5-4-5.5-7.3C6.5 10 8.5 6.6 12 3z"
            strokeLinejoin="round"
          />
          <path d="M12 7v14" strokeLinecap="round" />
        </svg>
      );
    case 'django':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
          <path d="M10.5 4v12.5c-2.5.4-4.5-.6-4.5-3.1 0-2.4 1.8-3.5 4.5-3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 9.8v6.2c0 2.5-1.2 3.8-3.2 4.2" strokeLinecap="round" />
          <circle cx="15.5" cy="6.2" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" />
          <path d="M5 6.5v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5" />
          <path d="M5 11.5v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5" />
        </svg>
      );
    case 'tkinter':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <circle cx="6.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="9.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          <rect x="6.5" y="12" width="11" height="5" rx="1" />
        </svg>
      );
    case 'pyinstaller':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" strokeLinejoin="round" />
        </svg>
      );
    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <path d="M13.5 3L5 11.5l2.8 2.8L19.1 3h-5.6z" strokeLinejoin="round" />
          <path d="M13.5 11.8L9.3 16l4.2 5h5.6l-4.2-5 4.2-4.2h-5.6z" strokeLinejoin="round" />
        </svg>
      );
    case 'dart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
          <path d="M6 6l6-2 7 7v6l-4 3H9l-4-4V9l1-3z" strokeLinejoin="round" />
          <path d="M6 6l9 9M15 15l4-4M15 15v5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'kotlin':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <path d="M4 4h16L12 12l8 8H4V4z" strokeLinejoin="round" />
        </svg>
      );
    case 'android':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
          <path d="M7.5 11a4.5 4.5 0 0 1 9 0v6a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-6z" />
          <line x1="7.5" y1="11" x2="16.5" y2="11" />
          <path d="M9.5 6.5L8 4.5M14.5 6.5L16 4.5" strokeLinecap="round" />
          <circle cx="10.2" cy="9" r="0.6" fill="currentColor" stroke="none" />
          <circle cx="13.8" cy="9" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'overlay':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
          <rect x="3" y="4" width="13" height="11" rx="2" />
          <rect x="8" y="9" width="13" height="11" rx="2" fill="currentColor" fillOpacity="0.18" />
        </svg>
      );
  }
}

export function LinkedInIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 13.02c0-3.19-1.7-4.67-3.97-4.67-1.83 0-2.65 1.01-3.11 1.72V8.5H10c.04.95 0 11 0 11h3.36v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.35 1.87-1.35 1.32 0 1.85 1.01 1.85 2.49v5.89h3.24v-6.48z" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.55-1.13-4.55-5.04 0-1.11.39-2.02 1.03-2.73-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.04A9.3 9.3 0 0 1 12 6.95c.85 0 1.7.12 2.5.35 1.9-1.31 2.74-1.04 2.74-1.04.55 1.41.2 2.45.1 2.71.64.71 1.03 1.62 1.03 2.73 0 3.92-2.34 4.78-4.57 5.03.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.51 2 2 6.5 2 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.1-1.33a10.02 10.02 0 0 0 4.94 1.3h.01c5.52 0 10.03-4.5 10.03-10.02C22.08 6.5 17.57 2 12.04 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42z" />
    </svg>
  );
}
