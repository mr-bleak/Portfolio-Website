import React, { useEffect, useRef } from 'react';

/**
 * Custom transparent-rail retro scrollbar:
 * - Hidden until the user scrolls (smoothly fades out when idle).
 * - Bounded strictly between the bottom of the Navbar and top of the Footer
 *   so the scrollbar rail never collapses over either bar.
 * - Direct DOM ref updates inside rAF guarantee 60/120fps with zero React re-renders.
 */
export const CustomScrollbar: React.FC = () => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const rail = railRef.current;
    const thumb = thumbRef.current;
    if (!rail || !thumb) return;

    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let rafId = 0;
    let isDragging = false;
    let isVisible = false;
    let dragStartY = 0;
    let dragStartScrollY = 0;

    let currentRailHeight = 0;
    let currentThumbHeight = 48;

    const setVisible = (visible: boolean) => {
      if (isVisible === visible) return;
      isVisible = visible;
      if (visible) {
        rail.style.opacity = '1';
        rail.style.transform = 'translate3d(0, 0, 0)';
        rail.style.pointerEvents = 'auto';
      } else {
        rail.style.opacity = '0';
        rail.style.transform = 'translate3d(8px, 0, 0)';
        rail.style.pointerEvents = 'none';
      }
    };

    const scheduleHide = () => {
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!isDragging) {
          setVisible(false);
        }
      }, 950);
    };

    const updateGeometry = () => {
      rafId = 0;
      const docEl = document.documentElement;
      const winHeight = window.innerHeight;
      const docHeight = docEl.scrollHeight;
      const maxScroll = docHeight - winHeight;

      if (maxScroll <= 4) {
        setVisible(false);
        return;
      }

      const header = document.querySelector('header');
      const footer = document.querySelector('footer');

      const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
      const footerTop = footer ? footer.getBoundingClientRect().top : winHeight;
      const footerVisibleHeight = Math.max(0, winHeight - footerTop);

      // Rail bounds stay strictly inside [navbarBottom + 8px, footerTop - 8px]
      const railTop = Math.round(headerBottom + 8);
      const railBottom = Math.round(Math.max(8, footerVisibleHeight + 8));
      const railHeight = Math.max(48, winHeight - railTop - railBottom);

      const thumbHeight = Math.min(
        railHeight,
        Math.max(44, Math.round((winHeight / docHeight) * railHeight))
      );

      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const maxThumbTravel = Math.max(0, railHeight - thumbHeight);
      const thumbY = scrollRatio * maxThumbTravel;

      currentRailHeight = railHeight;
      currentThumbHeight = thumbHeight;

      rail.style.top = `${railTop}px`;
      rail.style.height = `${railHeight}px`;
      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translate3d(0, ${thumbY.toFixed(1)}px, 0)`;
    };

    const requestSync = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateGeometry);
      }
    };

    const handleScroll = () => {
      requestSync();
      setVisible(true);
      scheduleHide();
    };

    const handlePointerDown = (e: PointerEvent) => {
      e.preventDefault();
      isDragging = true;
      dragStartY = e.clientY;
      dragStartScrollY = window.scrollY;
      thumb.setPointerCapture(e.pointerId);
      setVisible(true);
      if (hideTimer) clearTimeout(hideTimer);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const maxScroll = Math.max(1, docHeight - winHeight);
      const maxThumbTravel = Math.max(1, currentRailHeight - currentThumbHeight);

      const deltaY = e.clientY - dragStartY;
      const scrollDelta = (deltaY / maxThumbTravel) * maxScroll;

      window.scrollTo({
        top: Math.min(maxScroll, Math.max(0, dragStartScrollY + scrollDelta)),
        behavior: 'auto',
      });
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (thumb.hasPointerCapture(e.pointerId)) {
        thumb.releasePointerCapture(e.pointerId);
      }
      scheduleHide();
    };

    const handleRailClick = (e: MouseEvent) => {
      if (e.target === thumb) return;
      const rect = rail.getBoundingClientRect();
      const clickY = e.clientY - rect.top - currentThumbHeight * 0.5;
      const maxThumbTravel = Math.max(1, currentRailHeight - currentThumbHeight);
      const ratio = Math.min(1, Math.max(0, clickY / maxThumbTravel));
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      window.scrollTo({
        top: ratio * maxScroll,
        behavior: 'smooth',
      });
    };

    updateGeometry();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', requestSync, { passive: true });
    window.addEventListener('load', requestSync, { once: true });
    thumb.addEventListener('pointerdown', handlePointerDown);
    thumb.addEventListener('pointermove', handlePointerMove);
    thumb.addEventListener('pointerup', handlePointerUp);
    thumb.addEventListener('pointercancel', handlePointerUp);
    rail.addEventListener('click', handleRailClick);

    return () => {
      if (hideTimer) clearTimeout(hideTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', requestSync);
      window.removeEventListener('load', requestSync);
      thumb.removeEventListener('pointerdown', handlePointerDown);
      thumb.removeEventListener('pointermove', handlePointerMove);
      thumb.removeEventListener('pointerup', handlePointerUp);
      thumb.removeEventListener('pointercancel', handlePointerUp);
      rail.removeEventListener('click', handleRailClick);
    };
  }, []);

  return (
    <div
      ref={railRef}
      aria-hidden="true"
      style={{ opacity: 0, transform: 'translate3d(8px, 0, 0)', pointerEvents: 'none' }}
      className="fixed right-1.5 z-30 w-4 bg-transparent select-none transition-[opacity,transform] duration-300 ease-out"
    >
      <div
        ref={thumbRef}
        className="w-full touch-none cursor-grab active:cursor-grabbing rounded-[4px] border-2 border-[#141413] bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700 hover:from-blue-400 hover:to-blue-600 shadow-[2px_2px_0_#141413] transition-colors duration-200 will-change-transform"
      />
    </div>
  );
};
