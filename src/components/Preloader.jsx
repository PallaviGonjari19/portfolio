import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Signature Preloader: custom PG monogram + editorial curtain wipe.
 * - Plays once per browser session.
 * - Under 1.4s total, no fake loading percentages.
 * - Click / Esc to skip, respects prefers-reduced-motion.
 */
export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return sessionStorage.getItem('pg_intro_seen') !== '1';
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    const dismiss = () => {
      sessionStorage.setItem('pg_intro_seen', '1');
      setVisible(false);
    };

    const timer = window.setTimeout(dismiss, 1320);
    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') dismiss();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [visible, onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('pg_intro_seen', '1');
    setVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={handleSkip}
          role="dialog"
          aria-label="Introduction animation — click to skip"
        >
          <div className="preloader-inner">
            <motion.svg
              className="preloader-monogram"
              viewBox="0 0 120 72"
              fill="none"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <motion.text
                x="60"
                y="52"
                textAnchor="middle"
                className="preloader-svg-text"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                PG
              </motion.text>
              <motion.circle
                cx="97"
                cy="49"
                r="4"
                fill="#E5AAC3"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.35, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.svg>

            <div className="preloader-line-wrap">
              <motion.span
                className="preloader-line"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.78, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <motion.p
              className="preloader-name"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              Pallavi <em>Gonjari</em>
            </motion.p>
          </div>

          <button type="button" className="preloader-skip" onClick={handleSkip}>
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
