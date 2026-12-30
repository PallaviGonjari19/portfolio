import React, { useEffect, useRef } from 'react';

/**
 * Calligraphic Silk Ribbon Trail + React Bits "ClickSpark" Effect (Canvas 2D, 60fps).
 * - Keeps the crisp, instant native OS pointer (zero lag, zero stuck pills).
 * - Smooth tapered ribbon tail glides behind the cursor and dissolves in ~260ms.
 * - Delicate radial antique-brass spark bursts bloom on every click.
 * - Adapts seamlessly between Dark Espresso (champagne-gold) & Light Linen (warm charcoal-bronze).
 * - Automatically disabled on touch devices and prefers-reduced-motion.
 */
const TRAIL_LIFE_MS = 270;
const SPARK_LIFE_MS = 460;
const SPARK_COUNT = 8;

export default function CustomCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const points = [];
    const sparks = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      const now = performance.now();
      const last = points[points.length - 1];
      if (!last || Math.hypot(e.clientX - last.x, e.clientY - last.y) > 2.2) {
        points.push({ x: e.clientX, y: e.clientY, t: now });
        if (points.length > 34) points.shift();
      }
    };

    const onDown = (e) => {
      const now = performance.now();
      for (let i = 0; i < SPARK_COUNT; i += 1) {
        const angle = (Math.PI * 2 * i) / SPARK_COUNT + (Math.random() - 0.5) * 0.18;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          angle,
          t: now,
          reach: 26 + Math.random() * 14,
          len: 7 + Math.random() * 5,
        });
      }
    };

    const onLeave = () => {
      points.length = 0;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    const draw = () => {
      const now = performance.now();
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      ctx.clearRect(0, 0, width, height);

      // Prune expired trail points
      while (points.length && now - points[0].t > TRAIL_LIFE_MS) {
        points.shift();
      }

      // Draw tapered calligraphic silk ribbon
      if (points.length >= 2) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < points.length; i += 1) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const age = Math.min(1, (now - p1.t) / TRAIL_LIFE_MS);
          const life = 1 - age;
          const ease = life * life;
          const taper = i / points.length;

          ctx.strokeStyle = isLight
            ? `rgba(116, 86, 38, ${(ease * 0.42 * taper).toFixed(3)})`
            : `rgba(218, 189, 118, ${(ease * 0.52 * taper).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.6, ease * taper * 4.2);

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      }

      // Draw radial React Bits ClickSpark bursts
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        const age = (now - s.t) / SPARK_LIFE_MS;
        if (age >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        const easeOut = 1 - Math.pow(1 - age, 3);
        const rStart = easeOut * s.reach;
        const rEnd = rStart + (1 - age) * s.len;

        ctx.strokeStyle = isLight
          ? `rgba(92, 68, 28, ${((1 - age) * 0.72).toFixed(3)})`
          : `rgba(228, 200, 128, ${((1 - age) * 0.85).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.8, (1 - age) * 1.8);
        ctx.beginPath();
        ctx.moveTo(s.x + Math.cos(s.angle) * rStart, s.y + Math.sin(s.angle) * rStart);
        ctx.lineTo(s.x + Math.cos(s.angle) * rEnd, s.y + Math.sin(s.angle) * rEnd);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="fx-cursor-canvas" aria-hidden="true" />;
}
