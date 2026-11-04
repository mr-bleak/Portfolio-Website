import { useEffect } from 'react';

/**
 * Bulletproof, high-performance scroll reveal observer.
 * Instantly reveals all content on mobile/Android devices to guarantee zero scrolling lag or invisible elements.
 * On desktop, provides smooth 60fps GPU compositor transitions.
 */
export function useScrollReveal() {
  useEffect(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // On mobile devices or reduced motion mode, reveal everything immediately
    if (isMobile || prefersReducedMotion) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-revealed');
      });
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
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
        rootMargin: '120px 0px 120px 0px',
        threshold: 0.01,
      }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    // Fallback timer: ensures every element is revealed even on slow/throttled devices
    const fallbackTimer = setTimeout(() => {
      document.querySelectorAll('.reveal-on-scroll:not(.is-revealed)').forEach((el) => {
        el.classList.add('is-revealed');
      });
    }, 600);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);
}
