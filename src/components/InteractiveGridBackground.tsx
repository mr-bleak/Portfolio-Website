import React, { useEffect, useRef } from 'react';

const CELL_SIZE = 35; // 20px increased by 75% (20 * 1.75 = 35px)
const LINE_THICKNESS = 0.75 * 1.15; // 0.75px increased by 15% (0.8625px)
const FOCUS_RADIUS = 185;
const EXPANSION_BOOST = 0.85;
const SAMPLE_STEP = 10;
const DRIFT_SPEED_PX_PER_SEC = 22;

/**
 * Lightweight 35px × 35px thin black grid background.
 * Continuously animates diagonally from top-left to bottom-right,
 * while grid boxes expand in size around the cursor focus position.
 */
export const InteractiveGridBackground: React.FC = () => {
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
    let lastTimestamp = performance.now();
    let driftOffset = 0;

    const cursor = {
      x: width * 0.5,
      y: height * 0.35,
      targetX: width * 0.5,
      targetY: height * 0.35,
      active: false,
      strength: 0,
    };

    const warpPoint = (px: number, py: number): [number, number] => {
      const dx = px - cursor.x;
      const dy = py - cursor.y;
      const distSq = dx * dx + dy * dy;

      if (distSq >= FOCUS_RADIUS * FOCUS_RADIUS || distSq === 0) {
        return [px + 0.5, py + 0.5];
      }

      const dist = Math.sqrt(distSq);
      const falloff = 1 - dist / FOCUS_RADIUS;
      const scaleOffset = EXPANSION_BOOST * falloff * falloff * cursor.strength;

      return [px + dx * scaleOffset + 0.5, py + dy * scaleOffset + 0.5];
    };

    const drawGrid = (interactive: boolean, deltaSec: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        driftOffset = (driftOffset + deltaSec * DRIFT_SPEED_PX_PER_SEC) % CELL_SIZE;
      }

      if (interactive && isFinePointer) {
        cursor.x += (cursor.targetX - cursor.x) * 0.16;
        cursor.y += (cursor.targetY - cursor.y) * 0.16;
        cursor.strength += ((cursor.active ? 1 : 0) - cursor.strength) * 0.1;
      } else {
        cursor.strength = 0;
      }

      const hasWarp = interactive && isFinePointer && cursor.strength > 0.005;

      ctx.beginPath();
      ctx.lineWidth = LINE_THICKNESS;

      if (hasWarp) {
        const grad = ctx.createRadialGradient(
          cursor.x,
          cursor.y,
          0,
          cursor.x,
          cursor.y,
          FOCUS_RADIUS
        );
        grad.addColorStop(0, `rgba(0, 0, 0, ${(0.095 + 0.21 * cursor.strength).toFixed(3)})`);
        grad.addColorStop(0.65, `rgba(0, 0, 0, ${(0.095 + 0.08 * cursor.strength).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0.095)');
        ctx.strokeStyle = grad;
      } else {
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.095)';
      }

      const yMin = hasWarp
        ? Math.max(0, Math.floor((cursor.y - FOCUS_RADIUS) / SAMPLE_STEP) * SAMPLE_STEP)
        : 0;
      const yMax = hasWarp
        ? Math.min(height, Math.ceil((cursor.y + FOCUS_RADIUS) / SAMPLE_STEP) * SAMPLE_STEP)
        : 0;

      const xMin = hasWarp
        ? Math.max(0, Math.floor((cursor.x - FOCUS_RADIUS) / SAMPLE_STEP) * SAMPLE_STEP)
        : 0;
      const xMax = hasWarp
        ? Math.min(width, Math.ceil((cursor.x + FOCUS_RADIUS) / SAMPLE_STEP) * SAMPLE_STEP)
        : 0;

      // Vertical 35px grid lines drifting left -> right
      for (let gx = driftOffset - CELL_SIZE; gx <= width + CELL_SIZE; gx += CELL_SIZE) {
        if (!hasWarp || Math.abs(gx - cursor.x) >= FOCUS_RADIUS) {
          ctx.moveTo(gx + 0.5, 0);
          ctx.lineTo(gx + 0.5, height);
        } else {
          ctx.moveTo(gx + 0.5, 0);
          if (yMin > 0) {
            ctx.lineTo(gx + 0.5, yMin);
          }
          for (let y = yMin; y <= yMax; y += SAMPLE_STEP) {
            const [wx, wy] = warpPoint(gx, y);
            ctx.lineTo(wx, wy);
          }
          if (yMax < height) {
            ctx.lineTo(gx + 0.5, height);
          }
        }
      }

      // Horizontal 35px grid lines drifting top -> bottom
      for (let gy = driftOffset - CELL_SIZE; gy <= height + CELL_SIZE; gy += CELL_SIZE) {
        if (!hasWarp || Math.abs(gy - cursor.y) >= FOCUS_RADIUS) {
          ctx.moveTo(0, gy + 0.5);
          ctx.lineTo(width, gy + 0.5);
        } else {
          ctx.moveTo(0, gy + 0.5);
          if (xMin > 0) {
            ctx.lineTo(xMin, gy + 0.5);
          }
          for (let x = xMin; x <= xMax; x += SAMPLE_STEP) {
            const [wx, wy] = warpPoint(x, gy);
            ctx.lineTo(wx, wy);
          }
          if (xMax < width) {
            ctx.lineTo(width, gy + 0.5);
          }
        }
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
        drawGrid(false, 0);
      }
    };

    const tick = (now: number) => {
      const deltaSec = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      if (!document.hidden) {
        drawGrid(true, deltaSec);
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

    if (isFinePointer && !prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    }

    if (!prefersReducedMotion) {
      lastTimestamp = performance.now();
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
