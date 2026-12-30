import React, { useEffect, useRef } from 'react';

/**
 * Crisp, snappy 60fps watercolor cursor-trail reveal over Pallavi's portrait.
 * - Rests in refined monochrome B&W.
 * - Sweeping paints a soft, natural feathered pool of full color tightly under the cursor.
 * - Dissolves quickly and smoothly back to B&W (~480ms) the moment the cursor moves away.
 */
export default function PortraitBrushReveal({ bwSrc, colorSrc, alt }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const colorImg = new Image();

    const maskCanvas = document.createElement('canvas');
    const mCtx = maskCanvas.getContext('2d');

    const strokes = [];
    let rafId = 0;
    let cw = 1;
    let ch = 1;
    let imgReady = false;
    let lastPt = null;
    let hoverPt = null;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      cw = Math.max(1, Math.round(r.width));
      ch = Math.max(1, Math.round(r.height));
      canvas.width = cw;
      canvas.height = ch;
      maskCanvas.width = cw;
      maskCanvas.height = ch;
      if (hoverPt || strokes.length) startLoop();
    };

    colorImg.onload = () => {
      imgReady = true;
      resize();
      startLoop();
    };
    colorImg.src = colorSrc;
    if (colorImg.complete && colorImg.naturalWidth > 0) {
      imgReady = true;
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // Snappy fade back to B&W (~0.48s) so leaving the portrait feels crisp & responsive!
    const LIFE_MS = 480;

    const startLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const addBlob = (x, y) => {
      const now = performance.now();
      const radius = Math.max(72, Math.min(cw * 0.25, 118));
      strokes.push({ x, y, r: radius, born: now });
      if (strokes.length > 50) strokes.shift();
      startLoop();
    };

    const handleMove = (e) => {
      const r = wrap.getBoundingClientRect();
      const inside =
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom;

      if (!inside) {
        hoverPt = null;
        lastPt = null;
        return;
      }

      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      hoverPt = { x, y };

      if (lastPt) {
        const dx = x - lastPt.x;
        const dy = y - lastPt.y;
        const dist = Math.hypot(dx, dy);
        const steps = Math.min(6, Math.max(1, Math.floor(dist / 16)));
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          addBlob(lastPt.x + dx * t, lastPt.y + dy * t);
        }
      } else {
        addBlob(x, y);
      }
      lastPt = { x, y };
      startLoop();
    };

    const handleWindowLeave = () => {
      hoverPt = null;
      lastPt = null;
    };

    const drawSpot = (x, y, rad, alpha) => {
      const g = mCtx.createRadialGradient(x, y, rad * 0.08, x, y, rad);
      g.addColorStop(0, `rgba(255,255,255,${alpha.toFixed(3)})`);
      g.addColorStop(0.5, `rgba(255,255,255,${(alpha * 0.68).toFixed(3)})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      mCtx.fillStyle = g;
      mCtx.beginPath();
      mCtx.arc(x, y, rad, 0, Math.PI * 2);
      mCtx.fill();
    };

    const tick = (now) => {
      ctx.clearRect(0, 0, cw, ch);
      mCtx.clearRect(0, 0, cw, ch);

      for (let i = strokes.length - 1; i >= 0; i--) {
        if (now - strokes[i].born > LIFE_MS) {
          strokes.splice(i, 1);
        }
      }

      if (!hoverPt && strokes.length === 0) {
        rafId = 0;
        return;
      }

      if (imgReady && colorImg.naturalWidth > 0) {
        mCtx.globalCompositeOperation = 'source-over';

        for (let i = 0; i < strokes.length; i++) {
          const s = strokes[i];
          const age = (now - s.born) / LIFE_MS;
          const alpha = Math.pow(1 - age, 2.15) * 0.96;
          drawSpot(s.x, s.y, s.r * (0.96 + age * 0.1), alpha);
        }

        if (hoverPt) {
          const restRad = Math.max(80, Math.min(cw * 0.28, 128));
          drawSpot(hoverPt.x, hoverPt.y, restRad, 1.0);
        }

        const natRatio = colorImg.naturalWidth / colorImg.naturalHeight;
        const boxRatio = cw / ch;
        let dw = cw;
        let dh = ch;
        let dx = 0;
        let dy = 0;
        if (natRatio > boxRatio) {
          dh = cw / natRatio;
          dy = ch - dh;
        } else {
          dw = ch * natRatio;
          dx = (cw - dw) * 0.5;
        }

        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(colorImg, dx, dy, dw, dh);
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(maskCanvas, 0, 0, cw, ch);
        ctx.globalCompositeOperation = 'source-over';
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleWindowLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleWindowLeave);
    };
  }, [colorSrc]);

  return (
    <div ref={wrapRef} className="hero-portrait-stack" aria-label={alt}>
      <img
        src={bwSrc}
        alt={alt}
        className="hero-portrait-cutout hpc-bw"
        loading="eager"
        draggable={false}
      />
      <canvas
        ref={canvasRef}
        className="hero-portrait-canvas"
        aria-hidden="true"
      />
    </div>
  );
}
