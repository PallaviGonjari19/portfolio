import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Award, X } from 'lucide-react';
import { CERTIFICATIONS, PROFILE } from '../data/portfolioData';

export default function Certifications() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section id="credentials" className="certs-warm-section">
      <div className="container">
        <div className="cw-head">
          <p className="micro-eyebrow">
            <span className="dot-sage" aria-hidden="true" />
            <span>Certifications</span>
          </p>
          <h2 className="sw-title">
            Verified <span className="ht-muted-inline">credentials.</span>
          </h2>
        </div>

        <div className="cw-grid">
          {CERTIFICATIONS.map((cert) => (
            <button
              key={cert.id}
              type="button"
              className="cw-card"
              onClick={() => setSelected(cert)}
            >
              <div className="cw-card-top">
                <span className="cw-ico">
                  <Award size={17} strokeWidth={1.9} />
                </span>
                <span className="cw-num">{cert.index}</span>
              </div>
              <div className="cw-card-body">
                <p className="cw-issuer">
                  {cert.issuer} &middot; {cert.year}
                </p>
                <h3>{cert.title}</h3>
              </div>
              <span className="cw-more">
                <span>View details</span>
                <ArrowUpRight size={14} />
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="cert-modal-warm"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="cmw-close"
                onClick={() => setSelected(null)}
                aria-label="Close certificate details"
              >
                <X size={18} />
              </button>
              <p className="cw-issuer">
                {selected.issuer} &middot; {selected.year}
              </p>
              <h3 className="cmw-title">{selected.title}</h3>
              <p className="cmw-desc">{selected.description}</p>
              <div className="cmw-tags">
                {selected.topics.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-cta-primary"
                style={{ marginTop: '1.5rem' }}
              >
                <span>Open resume PDF</span>
                <span className="cta-circle" aria-hidden="true">
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
