import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  baseVx: number;
  baseVy: number;
  vx: number;
  vy: number;
  length: number;
  thickness: number;
  angle: number;
  color: string;
  baseAlpha: number;
  alpha: number;
  isDot: boolean;
}

const PARTICLE_PALETTE = [
  '#4285F4', // Google Blue
  '#4285F4',
  '#2563EB', // Royal Blue
  '#0EA5E9', // Sky Cyan
  '#6366F1', // Indigo
  '#34A853', // Google Green
  '#FBBC05', // Google Amber
  '#EA4335', // Google Coral
  '#94A3B8', // Subtle Slate
];

/**
 * Lightweight, 60fps Google Antigravity-inspired cursor particle field.
 * Particles float smoothly and orient/gravitate around the cursor focus zone.
 * Automatically disables continuous animation on touch devices & reduced-motion modes.
 */
export const AntigravityParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId = 0;

    const cursor = {
      x: width * 0.5,
      y: height * 0.35,
      targetX: width * 0.5,
      targetY: height * 0.35,
      active: false,
      strength: 0,
    };

    const createParticles = (w: number, h: number): Particle[] => {
      // Scale conservatively for crisp, lightweight performance across viewports
      const targetCount = isFinePointer
        ? Math.min(96, Math.max(48, Math.floor((w * h) / 18000)))
        : 24;

      const list: Particle[] = [];
      for (let i = 0; i < targetCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.14 + Math.random() * 0.24;
        const isDot = Math.random() < 0.35;
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          baseVx: Math.cos(angle) * speed,
          baseVy: Math.sin(angle) * speed,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          length: isDot ? 2.4 + Math.random() * 1.4 : 6 + Math.random() * 6,
          thickness: isDot ? 2.4 + Math.random() * 1.2 : 2 + Math.random() * 1.1,
          angle,
          color: PARTICLE_PALETTE[Math.floor(Math.random() * PARTICLE_PALETTE.length)],
          baseAlpha: 0.22 + Math.random() * 0.28,
          alpha: 0.28,
          isDot,
        });
      }
      return list;
    };

    let particles: Particle[] = [];

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = createParticles(width, height);
      if (prefersReducedMotion || !isFinePointer) {
        drawFrame(false);
      }
    };

    const drawParticle = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      if (p.isDot) {
        ctx.beginPath();
        ctx.arc(0, 0, p.thickness * 0.55, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const halfL = p.length * 0.5;
        const r = p.thickness * 0.5;
        ctx.beginPath();
        ctx.roundRect(-halfL, -r, p.length, p.thickness, r);
        ctx.fill();
      }
      ctx.restore();
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor interpolation & focus intensity ramp
      cursor.x += (cursor.targetX - cursor.x) * 0.14;
      cursor.y += (cursor.targetY - cursor.y) * 0.14;
      cursor.strength += ((cursor.active ? 1 : 0) - cursor.strength) * 0.08;

      // Soft radial focus glow around cursor
      if (animate && cursor.strength > 0.02) {
        const halo = ctx.createRadialGradient(cursor.x, cursor.y, 0, cursor.x, cursor.y, 240);
        halo.addColorStop(0, `rgba(66, 133, 244, ${0.075 * cursor.strength})`);
        halo.addColorStop(0.55, `rgba(99, 102, 241, ${0.03 * cursor.strength})`);
        halo.addColorStop(1, 'rgba(66, 133, 244, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cursor.x, cursor.y, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      const focusRadius = 260;
      const equilibriumOrbit = 78;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          let targetAlpha = p.baseAlpha;

          if (cursor.strength > 0.01) {
            const dx = cursor.x - p.x;
            const dy = cursor.y - p.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < focusRadius * focusRadius && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const nx = dx / dist;
              const ny = dy / dist;
              const proximity = 1 - dist / focusRadius;

              // Antigravity equilibrium: attract outside orbit, softly float/orbit inside
              const radialForce =
                dist > equilibriumOrbit
                  ? proximity * 0.24 * cursor.strength
                  : -((equilibriumOrbit - dist) / equilibriumOrbit) * 0.28 * cursor.strength;

              // Subtle orbital swirl around cursor focus
              const swirlForce = proximity * 0.14 * cursor.strength;

              p.vx += nx * radialForce - ny * swirlForce;
              p.vy += ny * radialForce + nx * swirlForce;

              // Focus-aligned rotation & heightened visibility near cursor
              const desiredAngle = Math.atan2(dy, dx);
              let angleDiff = desiredAngle - p.angle;
              while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
              while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
              p.angle += angleDiff * 0.12 * proximity;

              targetAlpha = Math.min(0.85, p.baseAlpha + proximity * 0.45 * cursor.strength);
            }
          }

          // Smooth damping back toward calm ambient drift
          p.vx += (p.baseVx - p.vx) * 0.035;
          p.vy += (p.baseVy - p.vy) * 0.035;
          p.x += p.vx;
          p.y += p.vy;
          p.alpha += (targetAlpha - p.alpha) * 0.1;

          // Subtle orientation follow along velocity vector when drifting freely
          if (Math.hypot(p.vx, p.vy) > 0.05 && cursor.strength < 0.1) {
            const moveAngle = Math.atan2(p.vy, p.vx);
            let diff = moveAngle - p.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            p.angle += diff * 0.02;
          }

          // Wrap seamlessly around viewport edges
          if (p.x < -20) p.x = width + 20;
          else if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          else if (p.y > height + 20) p.y = -20;
        }

        drawParticle(p);
      }
    };

    const tick = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const handleMouseMove = (e: MouseEvent) => {
      cursor.targetX = e.clientX;
      cursor.targetY = e.clientY;
      cursor.active = true;
    };

    const handleMouseLeave = () => {
      cursor.active = false;
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && isFinePointer && !prefersReducedMotion && !animationFrameId) {
        animationFrameId = window.requestAnimationFrame(tick);
      } else if (document.hidden && animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    resizeCanvas();

    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (isFinePointer && !prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
      animationFrameId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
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
