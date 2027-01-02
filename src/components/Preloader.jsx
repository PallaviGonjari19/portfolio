import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Gallery Curtain Splash Screen — Pallavi Gonjari
 * - Matches active Warm Espresso / Warm Gallery Linen theme with zero flash.
 * - Editorial PG monogram + sage dot + expanding hairline rule + name reveal.
 * - Plays on every page load/refresh; under 1.4s before curtain lift; zero fake percentages.
 * - Click anywhere, press Esc/Enter/Space, or click Skip to dismiss immediately.
 * - Respects prefers-reduced-motion.
 */
export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const dismiss = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const timer = window.setTimeout(dismiss, 1380);
    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [visible, dismiss, onComplete]);

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.62, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={dismiss}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio introduction — click or press Escape to skip"
        >
          {/* Ambient studio warmth behind monogram */}
          <span className="preloader-glow" aria-hidden="true" />

          {/* Architectural hairline gallery frame */}
          <motion.div
            className="preloader-frame"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <span className="preloader-accent-bar" />
            <span className="preloader-corner-label">PORTFOLIO &middot; 2027</span>
          </motion.div>

          {/* Centerpiece Monogram + Identity */}
          <motion.div
            className="preloader-inner"
            exit={{
              y: -28,
              opacity: 0,
              transition: { duration: 0.38, ease: [0.4, 0, 0.2, 1] },
            }}
          >
            <div className="preloader-monogram-mask" aria-hidden="true">
              <motion.span
                className="preloader-monogram"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              >
                PG
                <motion.span
                  className="preloader-dot"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.34, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                />
              </motion.span>
            </div>

            <div className="preloader-line-wrap" aria-hidden="true">
              <motion.span
                className="preloader-line"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.72, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="preloader-text-mask">
              <motion.p
                className="preloader-name"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                Pallavi <em>Gonjari</em>
              </motion.p>
            </div>

            <motion.p
              className="preloader-role"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            >
              Full Stack Developer &middot; Pune, India
            </motion.p>
          </motion.div>

          <button
            type="button"
            className="preloader-skip"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
