import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const RINGS = Array.from({ length: 13 }, (_, i) => i);

/**
 * Physical spiral-bound flip calendar matching Screen_Recording_2026-12-23_162723.mp4.
 * - Top-hinged physical sheet flips smoothly UP & OVER the 13 metallic wire rings.
 * - Back of the flipping sheet is clean blank warm-ivory paper with 13 matching punch holes (NO mirrored text!).
 * - Zero height jump across all roles.
 */
export default function FlipNotepad({ roles }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || !roles.length) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % roles.length);
    }, 2100);
    return () => window.clearInterval(timer);
  }, [paused, roles.length]);

  const handleFlip = () => setIndex((i) => (i + 1) % roles.length);

  return (
    <button
      type="button"
      className="flip-notepad"
      onClick={handleFlip}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label={`Current role: ${roles[index]}. Click to flip notebook page.`}
    >
      {/* Metallic spiral C-rings anchored cleanly above punch slots */}
      <span className="fn-rings" aria-hidden="true">
        {RINGS.map((r) => (
          <span key={r} className="fn-ring-group">
            <span className="fn-ring" />
            <span className="fn-punch" />
          </span>
        ))}
      </span>

      {/* Layered paper stack underneath */}
      <span className="fn-stack-3" aria-hidden="true" />
      <span className="fn-stack-2" aria-hidden="true" />
      <span className="fn-stack-1" aria-hidden="true" />

      {/* 3D Notebook Deck */}
      <span className="fn-deck">
        {/* Base sheet revealing the CURRENT role cleanly beneath */}
        <span className="fn-page fn-base-page">
          <span className="fn-role-text">{roles[index]}</span>
          <span className="fn-counter" aria-hidden="true">
            0{index + 1} / 0{roles.length}
          </span>
        </span>

        {/* Exiting physical page swings UP & OVER around the top wire hinge */}
        <AnimatePresence initial={false}>
          <motion.span
            key={index}
            className="fn-flip-sheet"
            aria-hidden="true"
            initial={{ rotateX: 0, opacity: 1 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{
              rotateX: 176,
              opacity: [1, 1, 1, 0],
              transition: {
                rotateX: { duration: 0.48, ease: [0.32, 0.08, 0.22, 1] },
                opacity: { duration: 0.48, times: [0, 0.72, 0.9, 1] },
              },
            }}
          >
            {/* Front face of the sheet (visible while swinging 0° -> 90°) */}
            <span className="fn-face fn-front-face">
              <span className="fn-role-text">{roles[index]}</span>
              <span className="fn-counter">
                0{index + 1} / 0{roles.length}
              </span>
            </span>

            {/* Clean blank warm-ivory back face with punch holes (visible 90° -> 176°) */}
            <span className="fn-face fn-back-face">
              <span className="fn-back-punches">
                {RINGS.map((r) => (
                  <span key={r} className="fn-punch" />
                ))}
              </span>
            </span>
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
