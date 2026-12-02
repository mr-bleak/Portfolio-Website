import { useEffect } from 'react';

/**
 * Coordinates 60fps compositor-accelerated alternating left/right bounce reveals:
 * - First section (.reveal-hero) triggers cleanly once the page finishes loading.
 * - Subsequent sections (.reveal-on-scroll) trigger on viewport intersection.
 */
export function useScrollReveal() {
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

    let rafId1 = 0;
    let rafId2 = 0;

    const triggerHeroLoadAnimation = () => {
      rafId1 = window.requestAnimationFrame(() => {
        rafId2 = window.requestAnimationFrame(() => {
          revealImmediate('.reveal-hero');
        });
      });
    };

    if (document.readyState === 'complete') {
      triggerHeroLoadAnimation();
    } else {
      window.addEventListener('load', triggerHeroLoadAnimation, { once: true });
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
      window.removeEventListener('load', triggerHeroLoadAnimation);
      if (rafId1) window.cancelAnimationFrame(rafId1);
      if (rafId2) window.cancelAnimationFrame(rafId2);
      observer.disconnect();
    };
  }, []);
}
