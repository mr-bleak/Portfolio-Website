import React, { useEffect, useRef } from 'react';

interface CrackerSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  angle: number;
  spin: number;
  isStreak: boolean;
}

const CRACKER_COLORS = [
  '#F59E0B', // Gold Spark
  '#EF4444', // Firecracker Crimson
  '#2563EB', // Cobalt Blue
  '#10B981', // Emerald
  '#FBBF24', // Bright Amber
  '#141413', // Retro Ink Accent
];

/**
 * Triggers a lightweight celebratory crackers burst animation whenever any button is clicked.
 * Automatically sleeps (0% CPU) when no bursts are active.
 */
export const CrackersBurst: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId = 0;
    const sparks: CrackerSpark[] = [];

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += 1;

        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }

        // Firecracker physics: fast initial burst + gravity + air resistance
        s.vx *= 0.94;
        s.vy = s.vy * 0.94 + 0.16;
        s.x += s.vx;
        s.y += s.vy;
        s.angle += s.spin;

        const progress = s.life / s.maxLife;
        const alpha = 1 - progress * progress;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.isStreak ? Math.atan2(s.vy, s.vx) : s.angle);
        ctx.globalAlpha = alpha;

        if (s.isStreak) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-s.length, 0);
          ctx.lineTo(0, 0);
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          ctx.fillRect(-s.size * 0.5, -s.size * 0.5, s.size, s.size);
        }
        ctx.restore();
      }

      if (sparks.length > 0) {
        animationFrameId = window.requestAnimationFrame(tick);
      } else {
        animationFrameId = 0;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const spawnBurst = (originX: number, originY: number) => {
      const count = 24;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 3.2 + Math.random() * 5.2;
        const isStreak = i % 2 === 0;

        sparks.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          length: 6 + Math.random() * 8,
          size: isStreak ? 2 + Math.random() * 1.2 : 3.5 + Math.random() * 2.5,
          color: CRACKER_COLORS[Math.floor(Math.random() * CRACKER_COLORS.length)],
          life: 0,
          maxLife: 28 + Math.floor(Math.random() * 16),
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.3,
          isStreak,
        });
      }

      if (!animationFrameId) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const buttonEl = target.closest('button, a.cyber-btn, [role="button"]') as HTMLElement | null;
      if (!buttonEl) return;

      let x = e.clientX;
      let y = e.clientY;

      // Keyboard-triggered clicks have clientX === 0 && clientY === 0 -> burst at element center
      if (x === 0 && y === 0) {
        const rect = buttonEl.getBoundingClientRect();
        x = rect.left + rect.width * 0.5;
        y = rect.top + rect.height * 0.5;
      }

      spawnBurst(x, y);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('click', handleClick, { passive: true });

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none select-none"
    />
  );
};
