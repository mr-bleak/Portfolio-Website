import { useEffect } from 'react';

/**
 * Coordinates 60fps compositor-accelerated alternating left/right bounce reveals:
 * - First section (.reveal-hero) triggers smoothly as soon as heroReady becomes true.
 * - Subsequent sections (.reveal-on-scroll) trigger on viewport intersection.
 */
export function useScrollReveal(heroReady: boolean) {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealImmediate = (selector: string) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.classList.add('is-revealed');
      });
    };

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      revealImmediate('.reveal-hero, .reveal-on-scroll');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -30px 0px',
        threshold: 0.06,
      }
    );

    const scrollElements = document.querySelectorAll('.reveal-on-scroll');
    scrollElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!heroReady) return;

    let rafId1 = 0;
    let rafId2 = 0;

    rafId1 = window.requestAnimationFrame(() => {
      rafId2 = window.requestAnimationFrame(() => {
        document.querySelectorAll('.reveal-hero').forEach((el) => {
          el.classList.add('is-revealed');
        });
      });
    });

    return () => {
      if (rafId1) window.cancelAnimationFrame(rafId1);
      if (rafId2) window.cancelAnimationFrame(rafId2);
    };
  }, [heroReady]);
}
