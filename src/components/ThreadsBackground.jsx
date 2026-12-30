import React, { useEffect, useRef } from 'react';

/**
 * React Bits "Threads"-inspired harmonic filament background (Canvas 2D, 60fps).
 * Crisp, razor-fine flowing lines that subtly undulate and part around the cursor.
 * Zero blur, zero muddy gradients — airy editorial polish in both Dark & Light modes.
 */
const LINE_COUNT = 26;

export default function ThreadsBackground({ theme = 'dark' }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect?.width || window.innerWidth;
      height = rect?.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - rect.left;
      mouse.ty = e.clientY - rect.top;
      mouse.active = true;
    };

    const onPointerLeave = () => {
      mouse.active = false;
      mouse.tx = -9999;
      mouse.ty = -9999;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    const draw = (timeMs) => {
      const t = reduced ? 0 : timeMs * 0.00045;
      const isLight = themeRef.current === 'light';

      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        mouse.x += (mouse.tx - mouse.x) * 0.09;
        mouse.y += (mouse.ty - mouse.y) * 0.09;
      } else {
        mouse.x += (-9999 - mouse.x) * 0.06;
        mouse.y += (-9999 - mouse.y) * 0.06;
      }

      const baseCenterY = height * 0.56;
      const spreadY = Math.min(height * 0.54, 420);
      const stepX = Math.max(12, Math.floor(width / 82));

      for (let i = 0; i < LINE_COUNT; i += 1) {
        const norm = i / (LINE_COUNT - 1); // 0..1
        const centerWeight = 1 - Math.abs(norm - 0.5) * 2; // brightest in middle strands
        const alpha = isLight
          ? 0.055 + centerWeight * 0.115
          : 0.065 + centerWeight * 0.165;

        const isBrass = i % 5 === 2;
        if (isLight) {
          ctx.strokeStyle = isBrass
            ? `rgba(146, 112, 52, ${alpha.toFixed(3)})`
            : `rgba(54, 48, 43, ${alpha.toFixed(3)})`;
        } else {
          ctx.strokeStyle = isBrass
            ? `rgba(212, 182, 106, ${(alpha * 1.15).toFixed(3)})`
            : `rgba(236, 232, 225, ${alpha.toFixed(3)})`;
        }
        ctx.lineWidth = isBrass ? 1.1 : 0.85;

        const yOffsetBase = (norm - 0.5) * spreadY;
        const phase = i * 0.24;

        ctx.beginPath();
        let started = false;

        for (let x = 0; x <= width + stepX; x += stepX) {
          const u = x / width;
          // Gentle horizontal envelope so threads pinch sleekly at the left & fan gracefully right
          const fan = 0.22 + 0.78 * Math.pow(Math.sin(u * Math.PI), 0.78);

          const wave =
            Math.sin(u * 4.4 + t * 1.8 + phase) * 34 * fan +
            Math.sin(u * 8.2 - t * 1.2 + phase * 1.6) * 12 * fan +
            Math.cos(u * 2.3 + t * 0.7 + norm * 3.1) * 18;

          let y = baseCenterY + yOffsetBase * fan + wave;

          // Organic magnetic parting around the user's pointer
          if (mouse.active) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const distSq = dx * dx + dy * dy;
            const radius = 165;
            if (distSq < radius * radius) {
              const dist = Math.sqrt(distSq) || 1;
              const push = Math.pow(1 - dist / radius, 2) * 38;
              y += (dy >= 0 ? 1 : -1) * push;
            }
          }

          if (!started) {
            ctx.moveTo(x, y);
            started = true;
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    if (reduced) {
      draw(0);
    } else {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div className="hero-threads-wrap" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
