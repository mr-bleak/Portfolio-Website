import { useEffect } from 'react';

/**
 * High-performance, 60fps scroll reveal observer.
 * Triggers a cinematic 2-second fade-in animation as elements scroll into the viewport.
 * Uses native IntersectionObserver on both mobile and desktop for zero main-thread blocking.
 */
export function useScrollReveal() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Respect user accessibility preference for reduced motion
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-revealed');
      });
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
        // Trigger slightly ahead of entry for ultra-smooth entrance without visual lag
        rootMargin: '0px 0px 40px 0px',
        threshold: 0.01,
      }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);
}
