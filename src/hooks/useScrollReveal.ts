import { useEffect, useRef, useState } from 'react';

export function useScrollReveal(threshold = 0.12, replayKey = 0) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(replayKey > 0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    if (replayKey > 0) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -20px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, replayKey]);

  // Changing this key forces React to restart CSS @keyframes immediately on nav clicks
  return { ref, revealed, animKey: `${revealed ? 'active' : 'wait'}-${replayKey}` };
}
