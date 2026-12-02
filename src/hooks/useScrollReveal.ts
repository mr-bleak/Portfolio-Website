import { useEffect } from 'react';

/**
 * Coordinates 60fps compositor-accelerated alternating left/right bounce reveals
 * and animated scrollbar movement state:
 * - First section (.reveal-hero) triggers cleanly once the page finishes loading.
 * - Subsequent sections (.reveal-on-scroll) trigger on viewport intersection.
 * - Adds `.is-scrolling` to <html> during scroll movement to animate the scrollbar thumb.
 */
export function useScrollReveal() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let scrollTimer: ReturnType<typeof setTimeout> | undefined;
    const handleScrollActivity = () => {
      if (prefersReducedMotion) return;
      document.documentElement.classList.add('is-scrolling');
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        document.documentElement.classList.remove('is-scrolling');
      }, 220);
    };

    window.addEventListener('scroll', handleScrollActivity, { passive: true });

    const revealImmediate = (selector: string) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.classList.add('is-revealed');
      });
    };

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      revealImmediate('.reveal-hero, .reveal-on-scroll');
      return () => {
        window.removeEventListener('scroll', handleScrollActivity);
        if (scrollTimer) clearTimeout(scrollTimer);
      };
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
      window.removeEventListener('scroll', handleScrollActivity);
      window.removeEventListener('load', triggerHeroLoadAnimation);
      if (scrollTimer) clearTimeout(scrollTimer);
      if (rafId1) window.cancelAnimationFrame(rafId1);
      if (rafId2) window.cancelAnimationFrame(rafId2);
      observer.disconnect();
    };
  }, []);
}
