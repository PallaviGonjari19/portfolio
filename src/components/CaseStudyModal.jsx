import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, FileText, ArrowUpRight, Check } from 'lucide-react';

const MODAL_ACCENTS = {
  'dragon-way': '#d4af37',
  grievio: '#4d73a8',
  cyberbullying: '#b56c96',
  logistics: '#8fad7f',
};

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const prevBodyOverflow = document.body.style.overflow;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const accent = project ? MODAL_ACCENTS[project.id] || '#d4b66a' : '#d4b66a';
  const isIndustry = Boolean(project?.isPrivateIndustry);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
        >
          <motion.div
            className={`case-modal ${isIndustry ? 'is-industry' : ''}`}
            style={{ '--modal-accent': accent }}
            data-lenis-prevent
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cm-head">
              <div>
                <div className="cm-kicker-row">
                  <span className="cm-kicker">
                    Case Study {project.number} &middot; {project.category}
                  </span>
                  {isIndustry && (
                    <span className="dw-badge-live cm-live-badge">
                      <span className="dw-live-dot" aria-hidden="true" />
                      <span>Live Production</span>
                    </span>
                  )}
                </div>
                <h3 id="case-modal-title" className="cm-title">
                  {project.name}
                </h3>
                {project.role && (
                  <p className="cm-role-line">
                    {project.role} &middot; {project.projectType || project.status}
                  </p>
                )}
              </div>
              <button
                type="button"
                className="cm-close"
                onClick={onClose}
                aria-label="Close case study"
              >
                <X size={20} />
              </button>
            </div>

            <div className="cm-metrics">
              {project.metrics.map((m) => (
                <div key={m.label} className="cm-metric-cell">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <div className="cm-body">
              {project.overview && (
                <div className="cm-block">
                  <h4>Project Overview</h4>
                  <p>{project.overview}</p>
                </div>
              )}

              <div className="cm-block">
                <h4>{isIndustry ? 'Business Problem' : 'Problem Statement'}</h4>
                <p>{project.problem}</p>
              </div>

              <div className="cm-block">
                <h4>{isIndustry ? 'Solution' : 'Solution & Architecture'}</h4>
                <p>{project.solution}</p>
              </div>

              <div className="cm-block">
                <h4>Technology Stack</h4>
                <div className="cm-tags">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              {project.features?.length > 0 && (
                <div className="cm-block">
                  <h4>Key Features</h4>
                  <ul className="cm-feature-grid">
                    {project.features.map((feat) => (
                      <li key={feat}>
                        <Check size={13} strokeWidth={2.6} className="cm-feat-ico" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="cm-block">
                <h4>{isIndustry ? 'My Responsibilities & Contributions' : 'My Contribution'}</h4>
                {project.contributions?.length > 0 ? (
                  <ul className="cm-list">
                    {project.contributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{project.contribution}</p>
                )}
              </div>

              {!project.contributions?.length && project.highlights?.length > 0 && (
                <div className="cm-block">
                  <h4>Key Highlights</h4>
                  <ul className="cm-list">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.challenges?.length > 0 && (
                <div className="cm-block">
                  <h4>Technical Challenges &amp; Solutions</h4>
                  <div className="cm-challenges">
                    {project.challenges.map((ch, idx) => (
                      <div key={ch.title} className="cm-challenge-item">
                        <span className="cm-ch-num">0{idx + 1}</span>
                        <div>
                          <strong>{ch.title}</strong>
                          <p>{ch.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.screenshots?.length > 0 && (
                <div className="cm-block">
                  <h4>Website Screenshots</h4>
                  <div className="cm-screens">
                    {project.screenshots.map((shot) => (
                      <figure
                        key={shot.id}
                        className={`cm-shot ${shot.isMobile ? 'is-mobile' : ''}`}
                      >
                        <div className="cm-shot-frame" style={{ aspectRatio: shot.ratio }}>
                          <img
                            src={shot.src}
                            alt={shot.alt}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <figcaption>{shot.label}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="cm-foot">
              {project.links.live && isIndustry && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-primary"
                >
                  <span>View Live Website</span>
                  <ArrowUpRight size={16} />
                </a>
              )}

              {project.links.github && !isIndustry && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-primary"
                >
                  <Github size={16} />
                  <span>View GitHub Repo</span>
                </a>
              )}

              {project.links.docs && (
                <a
                  href={project.links.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-ghost"
                >
                  <FileText size={16} />
                  <span>Documentation</span>
                </a>
              )}

              {project.links.live && !isIndustry && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-ghost"
                >
                  <ExternalLink size={16} />
                  <span>Open Live Dashboard</span>
                </a>
              )}

              {isIndustry && (
                <span className="cm-private-note">
                  Private industry repository &middot; Public storefront view only
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
