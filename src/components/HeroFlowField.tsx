import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../hooks/useTheme';

interface HeroFlowFieldProps {
  theme: ThemeMode;
}

/**
 * Interactive cursor-reactive topographic flow grid for the hero.
 * Lines smoothly bend around the pointer and tint subtly toward --accent.
 * Renders a crisp static frame under prefers-reduced-motion.
 */
const HeroFlowField = ({ theme }: HeroFlowFieldProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };

    const onPointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      mouse.tx = e.clientX - rect.left;
      mouse.ty = e.clientY - rect.top;
      mouse.active = true;
    };

    const onPointerLeave = () => {
      mouse.active = false;
      mouse.tx = -9999;
      mouse.ty = -9999;
    };

    parent.addEventListener('pointermove', onPointerMove, { passive: true });
    parent.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const draw = (t: number) => {
      const width = parent.offsetWidth;
      const height = parent.offsetHeight;
      if (width === 0 || height === 0) return;

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      // Smooth pointer interpolation
      mouse.x += (mouse.tx - mouse.x) * 0.1;
      mouse.y += (mouse.ty - mouse.y) * 0.1;

      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      const baseRgb = isDark ? '239, 246, 252' : '16, 23, 32';
      const accentRgb = isDark ? '56, 189, 248' : '2, 132, 199';

      const rows = 20;
      const spacingY = height / (rows + 1);
      const stepX = 20;
      const influenceRadius = 180;

      for (let r = 1; r <= rows; r++) {
        const y0 = r * spacingY;

        ctx.beginPath();
        let rowClosest = Infinity;

        for (let x = -10; x <= width + 20; x += stepX) {
          const wave =
            Math.sin(x * 0.0065 + t * 0.55 + r * 0.38) * 10 +
            Math.cos(x * 0.003 - t * 0.3 + r * 0.25) * 6;

          let dy = 0;
          if (mouse.x > -1000) {
            const dx = x - mouse.x;
            const distY = y0 + wave - mouse.y;
            const dist = Math.hypot(dx, distY);
            if (dist < rowClosest) rowClosest = dist;

            if (dist < influenceRadius && dist > 1) {
              const force = Math.pow(1 - dist / influenceRadius, 2);
              // Gentle vertical deflection away from cursor + subtle ripple
              dy = (distY / dist) * force * 42 + Math.sin(dist * 0.07 - t * 2.5) * force * 5;
            }
          }

          const y = y0 + wave + dy;
          if (x === -10) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const proximity =
          rowClosest < influenceRadius ? Math.pow(1 - rowClosest / influenceRadius, 1.4) : 0;

        if (proximity > 0.08) {
          ctx.strokeStyle = `rgba(${accentRgb}, ${(0.08 + proximity * 0.34).toFixed(3)})`;
          ctx.lineWidth = 0.85 + proximity * 0.9;
        } else {
          ctx.strokeStyle = `rgba(${baseRgb}, ${isDark ? 0.055 : 0.05})`;
          ctx.lineWidth = 0.8;
        }
        ctx.stroke();
      }

      // Draw subtle hairline crosshairs at grid nodes near the cursor
      if (mouse.active && mouse.x > -1000) {
        const gridStep = 72;
        const startGx = Math.floor((mouse.x - influenceRadius) / gridStep) * gridStep;
        const startGy = Math.floor((mouse.y - influenceRadius) / gridStep) * gridStep;

        ctx.strokeStyle = `rgba(${accentRgb}, 0.26)`;
        ctx.lineWidth = 1;

        for (let gx = startGx; gx <= mouse.x + influenceRadius; gx += gridStep) {
          for (let gy = startGy; gy <= mouse.y + influenceRadius; gy += gridStep) {
            const dist = Math.hypot(gx - mouse.x, gy - mouse.y);
            if (dist > influenceRadius) continue;
            const alpha = Math.pow(1 - dist / influenceRadius, 2) * 0.38;
            const len = 3 + alpha * 10;
            ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(gx - len, gy);
            ctx.lineTo(gx + len, gy);
            ctx.moveTo(gx, gy - len);
            ctx.lineTo(gx, gy + len);
            ctx.stroke();
          }
        }
      }
    };

    if (prefersReduced) {
      draw(0);
      const onResize = () => draw(0);
      window.addEventListener('resize', onResize);
      return () => {
        window.removeEventListener('resize', onResize);
        parent.removeEventListener('pointermove', onPointerMove);
        parent.removeEventListener('pointerleave', onPointerLeave);
      };
    }

    let rafId = 0;
    let time = 0;
    const tick = () => {
      time += 0.016;
      draw(time);
      rafId = requestAnimationFrame(tick);
    };

    const onResize = () => draw(time);
    window.addEventListener('resize', onResize);
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      parent.removeEventListener('pointermove', onPointerMove);
      parent.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};

export default HeroFlowField;
