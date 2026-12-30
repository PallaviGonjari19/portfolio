import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, FileText } from 'lucide-react';

const MODAL_ACCENTS = {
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
            className="case-modal"
            style={{ '--modal-accent': accent }}
            data-lenis-prevent
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cm-head">
              <div>
                <span className="cm-kicker">
                  Case Study {project.number} &middot; {project.date} &middot; {project.status}
                </span>
                <h3 id="case-modal-title" className="cm-title">
                  {project.name}
                </h3>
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
              <div className="cm-block">
                <h4>Problem Statement</h4>
                <p>{project.problem}</p>
              </div>
              <div className="cm-block">
                <h4>Solution &amp; Architecture</h4>
                <p>{project.solution}</p>
              </div>
              <div className="cm-block">
                <h4>My Contribution</h4>
                <p>{project.contribution}</p>
              </div>
              <div className="cm-block">
                <h4>Key Highlights</h4>
                <ul className="cm-list">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="cm-block">
                <h4>Technology Stack</h4>
                <div className="cm-tags">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="cm-foot">
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-primary"
              >
                <Github size={16} />
                <span>View GitHub Repo</span>
              </a>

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

              {project.links.live && (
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
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
