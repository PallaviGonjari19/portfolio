import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { X, RotateCw, MapPin, GraduationCap, Briefcase, Award, Code2 } from 'lucide-react';
import { PROFILE, EXPERIENCE, PROJECTS, CERTIFICATIONS } from '../data/portfolioData';

/**
 * 3D tiltable & flip-able full-color Developer Card modal.
 * Opens from the "My developer card" chip on Pallavi's monochrome hero cutout.
 * Strictly zero mock data — displays only real verified credentials & experience.
 */
export default function ProfileCardModal({ open, onClose }) {
  const [flipped, setFlipped] = useState(false);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 20 });
  const sy = useSpring(py, { stiffness: 180, damping: 20 });

  const tiltX = useTransform(sy, [-0.5, 0.5], [11, -11]);
  const tiltY = useTransform(sx, [-0.5, 0.5], [-13, 13]);
  const sheenX = useTransform(sx, [-0.5, 0.5], ['15%', '85%']);
  const sheenY = useTransform(sy, [-0.5, 0.5], ['15%', '85%']);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(235, 206, 146, 0.34), rgba(212, 182, 106, 0.08) 42%, transparent 72%)`
  );

  useEffect(() => {
    if (!open) {
      setFlipped(false);
      return undefined;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key.toLowerCase() === 'f') setFlipped((v) => !v);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="card-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Pallavi Gonjari Developer Card"
        >
          <button
            type="button"
            className="card-modal-close"
            onClick={onClose}
            aria-label="Close developer card"
          >
            <X size={20} />
          </button>

          <motion.div
            className="devcard-stage"
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            onDoubleClick={() => setFlipped((v) => !v)}
          >
            <motion.div
              className="devcard-tilt"
              style={{
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: 'preserve-3d',
                transformPerspective: 1100,
              }}
            >
              <motion.div
                className="devcard-flipper"
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* FRONT — Full-Color Studio Cutout Over Warm Espresso Void */}
                <div className="devcard-face devcard-front">
                  <div className="dcf-studio-bg" aria-hidden="true" />
                  <img
                    src={PROFILE.portraitCutoutColor}
                    alt="Pallavi Gonjari full-color studio portrait"
                    className="dcf-portrait-cutout"
                  />
                  <div className="dcf-vignette" aria-hidden="true" />
                  <motion.div
                    className="dcf-sheen"
                    aria-hidden="true"
                    style={{ background: sheenBg }}
                  />

                  <div className="dcf-frame" aria-hidden="true" />

                  <div className="dcf-header">
                    <span className="dcf-tag">PORTFOLIO · &rsquo;26</span>
                    <span className="dcf-cgpa">8.75 CGPA</span>
                  </div>

                  <div className="dcf-footer">
                    <p className="dcf-role">Full Stack Developer &amp; Computer Engineer</p>
                    <h3 className="dcf-name">{PROFILE.fullName}</h3>
                    <div className="dcf-meta">
                      <span>
                        <MapPin size={12} /> {PROFILE.location}
                      </span>
                      <span>
                        <Briefcase size={12} /> TechTech IT Services
                      </span>
                    </div>
                  </div>
                </div>

                {/* BACK — Verified Credentials Dossier */}
                <div className="devcard-face devcard-back">
                  <div className="dcf-frame" aria-hidden="true" />
                  <div className="dcb-head">
                    <span className="dcf-tag">VERIFIED PROFILE</span>
                    <h3 className="dcb-title">{PROFILE.fullName}</h3>
                    <p className="dcb-sub">B.E. Computer Engineering · SPPU (2021–2025)</p>
                  </div>

                  <div className="dcb-stats">
                    <div>
                      <GraduationCap size={16} />
                      <strong>8.75 / 10</strong>
                      <span>B.E. CGPA</span>
                    </div>
                    <div>
                      <Code2 size={16} />
                      <strong>{PROJECTS.length}</strong>
                      <span>Case Studies</span>
                    </div>
                    <div>
                      <Briefcase size={16} />
                      <strong>{EXPERIENCE.length}</strong>
                      <span>Exp. & Training</span>
                    </div>
                    <div>
                      <Award size={16} />
                      <strong>{CERTIFICATIONS.length}</strong>
                      <span>Certifications</span>
                    </div>
                  </div>

                  <div className="dcb-stack">
                    <span className="dcb-label">Primary Stack</span>
                    <p>Python · Django · DRF · React.js · Flask · SQL · PostgreSQL · Scikit-learn · TF-IDF · Tableau</p>
                  </div>

                  <div className="dcb-links">
                    <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                    <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                    <a href={PROFILE.socials.leetcode} target="_blank" rel="noopener noreferrer">
                      LeetCode
                    </a>
                    <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer">
                      Resume
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="devcard-controls" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="dc-flip-btn" onClick={() => setFlipped((v) => !v)}>
              <RotateCw size={14} />
              <span>{flipped ? 'Show Portrait' : 'Flip Card'}</span>
            </button>
            <span className="dc-hint">Move to tilt · Press F or double-click to flip</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
