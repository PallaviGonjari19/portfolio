import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Database, Layers, FileDown } from 'lucide-react';
import { PROJECTS, EXPERIENCE, EDUCATION, CERTIFICATIONS, PROFILE } from '../data/portfolioData';

const getProject = (id) => PROJECTS.find((p) => p.id === id);

/**
 * Interactive Exhibition Artifacts — REAL working controls built from Pallavi's
 * verified project architectures & metrics. Zero fake laptop mockups, zero blur blobs.
 */
export default function MonitorMockup({ id }) {
  if (id === 'grievio') return <GrievioArtifact />;
  if (id === 'cyberbullying') return <NlpArtifact />;
  if (id === 'logistics') return <LogisticsArtifact />;
  return <DossierArtifact />;
}

/* 01 — Interactive 3-Stage Complaint Lifecycle Stepper (GRV-104) */
function GrievioArtifact() {
  const stages = getProject('grievio')?.preview?.stages || [];
  const [active, setActive] = useState(0);
  const current = stages[active];
  const endpoints = [
    'POST /api/complaints  ·  201 Created',
    'PATCH /api/complaints/104/status  ·  RBAC Verified',
    'COMMIT PostgreSQL  ·  Status: RESOLVED',
  ];

  return (
    <div className="ex-artifact ex-grievio">
      <div className="exa-top">
        <span className="exa-meta">INTERACTIVE FLOW &middot; CLICK A STAGE</span>
        <span className="exa-ticket">TICKET #{current.ticket}</span>
      </div>

      {/* Physical segmented track */}
      <div className="exg-tabs" role="tablist" aria-label="Grievio complaint lifecycle stages">
        {stages.map((st, idx) => {
          const isOn = idx === active;
          const isPast = idx < active;
          return (
            <button
              key={st.key}
              type="button"
              role="tab"
              aria-selected={isOn}
              className={`exg-tab ${isOn ? 'is-on' : ''} ${isPast ? 'is-past' : ''}`}
              onClick={() => setActive(idx)}
            >
              <span className="exg-num">0{idx + 1}</span>
              <span className="exg-lbl">{st.label}</span>
              {isOn && (
                <motion.span
                  layoutId="grievioStageRail"
                  className="exg-active-bar"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Live Progress Track */}
      <div className="exg-progress">
        <motion.div
          className="exg-progress-fill"
          animate={{ width: `${current.progress}%` }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Live Stage Detail Readout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.key}
          className="exg-readout"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="exg-big">
            <span className="exg-pct">{current.progress}%</span>
            <div>
              <strong>{current.label}</strong>
              <p>{current.note}</p>
            </div>
          </div>

          <div className="exg-trace">
            <span className="exg-trace-lbl">BACKEND TRACE</span>
            <code>{endpoints[active]}</code>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="exa-foot">
        <span>React.js Web + Expo Mobile</span>
        <button
          type="button"
          className="exa-next-btn"
          onClick={() => setActive((i) => (i + 1) % stages.length)}
        >
          <span>Advance stage</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

/* 02 — Interactive Recorded Model Accuracy Ledger */
function NlpArtifact() {
  const categories = getProject('cyberbullying')?.preview?.categories || [];
  const [active, setActive] = useState(2); // Start on peak 99.58%
  const current = categories[active];
  const pipeline = ['Raw Text', 'Cleaning', 'TF-IDF', 'Logistic Reg.', '6 Labels'];

  return (
    <div className="ex-artifact ex-nlp">
      <div className="exa-top">
        <span className="exa-meta">RECORDED EVALUATION METRICS &middot; SELECT CLASS</span>
        <span className="exa-ticket">SCIKIT-LEARN &middot; FLASK</span>
      </div>

      <div className="exn-stage">
        {/* Giant precision numeral readout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            className="exn-hero"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <strong className="exn-big-num">{current.display}</strong>
            <div className="exn-copy">
              <span className="exn-class-tag">{current.label} Detection Accuracy</span>
              <p>{current.detail}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Horizontal precision ruler bar */}
        <div className="exn-ruler">
          <motion.div
            className="exn-ruler-fill"
            animate={{ width: `${current.accuracy}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 26 }}
          />
          <motion.span
            className="exn-needle"
            animate={{ left: `${current.accuracy}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 26 }}
          />
        </div>

        {/* Selectable Class Ledger Rows */}
        <div className="exn-rows" role="tablist" aria-label="Model accuracy categories">
          {categories.map((cat, idx) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={idx === active}
              className={`exn-row ${idx === active ? 'is-on' : ''}`}
              onClick={() => setActive(idx)}
            >
              <span className="exn-row-idx">0{idx + 1}</span>
              <span className="exn-row-name">{cat.label}</span>
              <span className="exn-row-val">{cat.display}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Pipeline Rail */}
      <div className="exn-pipe" aria-label="NLP processing pipeline">
        {pipeline.map((step, i) => (
          <React.Fragment key={step}>
            <span>{step}</span>
            {i < pipeline.length - 1 && <em>&rarr;</em>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

/* 03 — Interactive Logistics Delay Signals & Star Schema Explorer */
function LogisticsArtifact() {
  const signals = getProject('logistics')?.preview?.signals || [];
  const [active, setActive] = useState(5); // Start on peak Weekend Surge
  const current = signals[active];

  return (
    <div className="ex-artifact ex-log">
      <div className="exa-top">
        <span className="exa-meta">DELAY RISK SIGNALS &middot; HOVER OR CLICK A BAR</span>
        <span className="exa-ticket">50,000+ RECORDS</span>
      </div>

      {/* Architectural oversized bar graph */}
      <div className="exl-chart" role="tablist" aria-label="Logistics delay risk signals">
        {signals.map((sig, idx) => {
          const isOn = idx === active;
          return (
            <button
              key={sig.day}
              type="button"
              role="tab"
              aria-selected={isOn}
              className={`exl-col ${isOn ? 'is-on' : ''}`}
              onMouseEnter={() => setActive(idx)}
              onClick={() => setActive(idx)}
            >
              <span className="exl-track">
                <motion.span
                  className="exl-fill"
                  initial={{ height: 0 }}
                  animate={{ height: `${sig.height}%` }}
                  transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
              <span className="exl-day">{sig.day}</span>
            </button>
          );
        })}
      </div>

      {/* Active signal caption strip */}
      <div className="exl-caption">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.day}
            className="exl-cap-inner"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            <div>
              <strong>{current.title}</strong>
              <p>{current.desc}</p>
            </div>
            <div className="exl-schema-chip">
              <Database size={13} />
              <span>1 Fact + 7 Dims</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="exa-foot">
        <span className="exl-views">
          <Layers size={13} />
          Tableau Views: Executive &middot; Operations &middot; Root Causes
        </span>
      </div>
    </div>
  );
}

/* 04 — Interactive Tabbed Career Dossier Ledger */
function DossierArtifact() {
  const [tab, setTab] = useState('experience');
  const tabs = [
    { key: 'experience', label: 'Experience' },
    { key: 'education', label: 'Education' },
    { key: 'certs', label: 'Certifications' },
  ];

  return (
    <div className="ex-artifact ex-dos">
      <div className="exa-top">
        <span className="exa-meta">VERIFIED DOSSIER &middot; {PROFILE.location.toUpperCase()}</span>
        <span className="exa-ticket">B.E. CSE &middot; 8.75 CGPA</span>
      </div>

      <div className="exd-tabs" role="tablist" aria-label="Career dossier sections">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            className={`exd-tab ${tab === t.key ? 'is-on' : ''}`}
            onClick={() => setTab(t.key)}
          >
            <span>{t.label}</span>
            {tab === t.key && (
              <motion.span
                layoutId="dossierTabLine"
                className="exd-tab-line"
                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="exd-body">
        <AnimatePresence mode="wait">
          {tab === 'experience' && (
            <motion.div
              key="exp"
              className="exd-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {EXPERIENCE.map((e) => (
                <div key={e.id} className="exd-row">
                  <span className="exd-date">{e.period}</span>
                  <div>
                    <strong>{e.role}</strong>
                    <span className="exd-sub">{e.company} &middot; {e.location}</span>
                    <p>{e.summary}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {tab === 'education' && (
            <motion.div
              key="edu"
              className="exd-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {EDUCATION.map((ed) => (
                <div key={ed.degree} className="exd-row">
                  <span className="exd-date">{ed.period}</span>
                  <div>
                    <strong>{ed.degree}</strong>
                    <span className="exd-sub">{ed.institution} &middot; <b>{ed.score}</b></span>
                    <p>{ed.detail}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {tab === 'certs' && (
            <motion.div
              key="certs"
              className="exd-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {CERTIFICATIONS.map((c) => (
                <div key={c.id} className="exd-row exd-cert-row">
                  <span className="exd-date">{c.year}</span>
                  <div>
                    <strong>
                      <Check size={14} className="exd-check" /> {c.title}
                    </strong>
                    <span className="exd-sub">{c.issuer}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="exa-foot">
        <span>Updated 1-page PDF resume</span>
        <a
          href={PROFILE.resumePath}
          download="Pallavi_Gonjari_Resume.pdf"
          className="exa-next-btn"
        >
          <FileDown size={14} />
          <span>Download Resume PDF</span>
        </a>
      </div>
    </div>
  );
}
