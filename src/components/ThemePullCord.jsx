import React, { useEffect, useRef, useState } from 'react';

const BASE_LEN = 166;
const TRIGGER_PULL = 34;
const MAX_PULL = 86;

/**
 * Tactile braided lamp pull cord with ceiling grommet, flexible SVG curve,
 * generous grab hitbox, instant mid-pull click toggle, and multi-bounce spring sway.
 * - Drag the knob/lower cord straight down past ~34px to click Dark <-> Light IMMEDIATELY.
 * - Also supports simple click, touch swipe, and Enter/Space keyboard toggle.
 */
export default function ThemePullCord({ theme, onToggle }) {
  const [tip, setTip] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [clickedFlash, setClickedFlash] = useState(false);

  const physRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    active: false,
    startX: 0,
    startY: 0,
    maxPull: 0,
    firedDuringDrag: false,
  });
  const rafRef = useRef(0);

  const startPhysics = () => {
    if (rafRef.current) return;
    const step = () => {
      const p = physRef.current;
      if (p.active) {
        rafRef.current = 0;
        return;
      }

      // Smooth damped dual-axis spring recoil (feels weighted & wooden)
      const kx = 0.085;
      const ky = 0.16;
      const damp = 0.83;

      p.vx = (p.vx - p.x * kx) * damp;
      p.vy = (p.vy - p.y * ky) * 0.78;
      p.x += p.vx;
      p.y += p.vy;

      setTip({ x: p.x, y: p.y });

      if (
        Math.abs(p.x) > 0.14 ||
        Math.abs(p.y) > 0.14 ||
        Math.abs(p.vx) > 0.08 ||
        Math.abs(p.vy) > 0.08
      ) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        p.x = 0;
        p.y = 0;
        p.vx = 0;
        p.vy = 0;
        setTip({ x: 0, y: 0 });
        rafRef.current = 0;
      }
    };
    rafRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
  }, []);

  const fireToggle = () => {
    onToggle?.();
    setClickedFlash(true);
    window.setTimeout(() => setClickedFlash(false), 320);
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const p = physRef.current;
    p.active = true;
    p.startX = e.clientX;
    p.startY = e.clientY;
    p.maxPull = 0;
    p.firedDuringDrag = false;
    p.vx = 0;
    p.vy = 0;
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    const p = physRef.current;
    if (!p.active) return;

    const rawX = e.clientX - p.startX;
    const rawY = Math.max(-8, e.clientY - p.startY);

    p.maxPull = Math.max(p.maxPull, rawY);
    p.x = Math.max(-52, Math.min(52, rawX * 0.72));
    // Smooth rubber-band extension past click point
    p.y =
      rawY <= TRIGGER_PULL
        ? rawY
        : Math.min(MAX_PULL, TRIGGER_PULL + (rawY - TRIGGER_PULL) * 0.45);

    setTip({ x: p.x, y: p.y });

    // INSTANT tactile lamp-switch click right as user crosses the pull threshold!
    if (rawY >= TRIGGER_PULL && !p.firedDuringDrag) {
      p.firedDuringDrag = true;
      fireToggle();
    }
  };

  const handlePointerUp = (e) => {
    const p = physRef.current;
    if (!p.active) return;
    p.active = false;
    try {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    } catch {
      // Capture may already have ended
    }
    setDragging(false);

    // Quick click (without dragging) also toggles with a crisp pull impulse!
    if (!p.firedDuringDrag && p.maxPull < 10) {
      p.y = 38;
      p.x = -7;
      p.vx = 3.2;
      p.vy = -2.4;
      setTip({ x: p.x, y: p.y });
      fireToggle();
    } else if (p.firedDuringDrag) {
      // Subtle celebratory sideways sway on snapback release
      p.vx += (p.x >= 0 ? -1 : 1) * 2.2;
    }

    startPhysics();
  };

  const handlePointerEnter = () => {
    const p = physRef.current;
    if (p.active) return;
    p.vx += (Math.random() > 0.5 ? 1 : -1) * 1.4;
    startPhysics();
  };

  const cx = 54;
  const endX = cx + tip.x;
  const endY = BASE_LEN + tip.y;
  const ctrlX = cx + tip.x * 0.25;
  const ctrlY = endY * 0.54;
  const knobAngle = Math.atan2(endX - ctrlX, Math.max(24, endY - ctrlY)) * (180 / Math.PI) * -0.62;
  const armed = dragging && tip.y >= TRIGGER_PULL - 4;
  const nextLabel = theme === 'dark' ? 'Light' : 'Dark';

  return (
    <div className="pull-cord-wrap" aria-label="Theme switch pull cord">
      <svg
        className="pc-svg"
        width="108"
        height="380"
        viewBox="0 0 108 380"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="braidCord" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(34)">
            <rect width="6" height="6" fill={theme === 'dark' ? '#dcd0bc' : '#9c8c74'} />
            <line x1="0" y1="0" x2="0" y2="6" stroke={theme === 'dark' ? '#a5957d' : '#6f614d'} strokeWidth="2.4" />
          </pattern>
        </defs>

        {/* Ceiling brass mounting grommet */}
        <rect x={cx - 8} y="-2" width="16" height="7" rx="3" fill="#8b6b32" />
        <rect x={cx - 5} y="4" width="10" height="4" rx="1.5" fill="#d4b66a" />

        {/* Flexible braided cord */}
        <path
          d={`M ${cx} 6 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`}
          stroke="url(#braidCord)"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Generous invisible grab handle around knob + lower rope */}
      <button
        type="button"
        className={`pc-knob-hit ${dragging ? 'is-dragging' : ''} ${armed || clickedFlash ? 'is-armed' : ''}`}
        style={{
          transform: `translate3d(${tip.x.toFixed(1)}px, ${(BASE_LEN + tip.y - 8).toFixed(1)}px, 0) rotate(${knobAngle.toFixed(1)}deg)`,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerEnter={handlePointerEnter}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fireToggle();
            physRef.current.y = 34;
            physRef.current.vx = 2.6;
            startPhysics();
          }
        }}
        title={`Pull down or click to switch to ${nextLabel.toLowerCase()} mode`}
        aria-label={`Pull cord to switch to ${nextLabel.toLowerCase()} mode`}
        aria-pressed={theme === 'light'}
      >
        <span className="pc-ferrule" aria-hidden="true" />
        <span className="pc-knob" aria-hidden="true">
          <span className="pc-knob-highlight" />
        </span>
        <span className="pc-hint" aria-hidden="true">
          {armed ? `On · ${nextLabel}` : dragging ? 'Pull ↓' : nextLabel}
        </span>
      </button>
    </div>
  );
}
