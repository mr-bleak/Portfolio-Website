import React, { useEffect, useRef } from 'react';

const CELL_SIZE = 35; // 20px increased by 75%
const LINE_THICKNESS = 0.75 * 1.15 * 1.25; // Previous 0.8625px increased by 25% (~1.078px)
const DRIFT_SPEED_PX_PER_SEC = 22;

/**
 * Lightweight 35px × 35px grid background moving from top-left to bottom-right
 * with a smooth, multi-stop RGB gradient stroke.
 */
export const MovingGridBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId = 0;
    let lastTimestamp = performance.now();
    let driftOffset = 0;
    let colorPhase = 0;

    const buildSmoothRgbGradient = (phase: number) => {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      const stops = 5;
      for (let i = 0; i <= stops; i++) {
        const stop = i / stops;
        // Smooth continuous RGB wave across spectrum
        const angle = (stop * Math.PI * 2) + phase;
        const r = Math.round(127 + 115 * Math.sin(angle));
        const g = Math.round(127 + 115 * Math.sin(angle + (Math.PI * 2) / 3));
        const b = Math.round(127 + 115 * Math.sin(angle + (Math.PI * 4) / 3));
        grad.addColorStop(stop, `rgba(${r}, ${g}, ${b}, 0.24)`);
      }
      return grad;
    };

    const drawGrid = (deltaSec: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        driftOffset = (driftOffset + deltaSec * DRIFT_SPEED_PX_PER_SEC) % CELL_SIZE;
        colorPhase = (colorPhase + deltaSec * 0.45) % (Math.PI * 2);
      }

      ctx.beginPath();
      ctx.lineWidth = LINE_THICKNESS;
      ctx.strokeStyle = buildSmoothRgbGradient(colorPhase);

      for (let gx = driftOffset - CELL_SIZE; gx <= width + CELL_SIZE; gx += CELL_SIZE) {
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, height);
      }

      for (let gy = driftOffset - CELL_SIZE; gy <= height + CELL_SIZE; gy += CELL_SIZE) {
        ctx.moveTo(0, gy + 0.5);
        ctx.lineTo(width, gy + 0.5);
      }

      ctx.stroke();
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (prefersReducedMotion) {
        drawGrid(0);
      }
    };

    const tick = (now: number) => {
      const deltaSec = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      if (!document.hidden) {
        drawGrid(deltaSec);
      }
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && !prefersReducedMotion && !animationFrameId) {
        lastTimestamp = performance.now();
        animationFrameId = window.requestAnimationFrame(tick);
      } else if (document.hidden && animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    resizeCanvas();

    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!prefersReducedMotion) {
      lastTimestamp = performance.now();
      animationFrameId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
};
