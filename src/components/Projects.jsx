import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, FileDown } from 'lucide-react';
import { PROJECTS, PROFILE } from '../data/portfolioData';
import MonitorMockup from './MonitorMockup';

const getProjectById = (id) => PROJECTS.find((p) => p.id === id) || null;
const DRAGON_WAY = getProjectById('dragon-way');

const DOOR_ITEMS = [
  {
    id: 'grievio',
    num: '02',
    plaque: 'GRIEVIO\nPLATFORM',
    roomTitle: 'Grievio',
    roomLead:
      'A multi-role complaint lifecycle platform built end to end with React.js, Django REST APIs, PostgreSQL, and dual-role Expo mobile support.',
    metaLine: 'Jul 2026  ·  Open Source  ·  Web & Mobile',
    title: 'Grievio — Complaint Suite',
    tagline: 'END TO END, FROM SUBMISSION TO RESOLUTION',
    color: '#1d2d44',
    project: getProjectById('grievio'),
    checklist: [
      'React.js web interface paired with Django REST APIs',
      'User authentication, sessions & JWT protection',
      '3-stage lifecycle: Pending, In Progress, Resolved',
      'SQL & PostgreSQL persistence with multi-tenant design',
      'Extended with Expo dual-role mobile support',
    ],
  },
  {
    id: 'cyberbullying',
    num: '03',
    plaque: 'NLP SAFETY\nENGINE',
    roomTitle: 'Toxicity ML',
    roomLead:
      'Real-time Flask text classifier turning raw online messages into 6-category safety predictions via NLP preprocessing, TF-IDF, and Logistic Regression.',
    metaLine: 'Apr 2025  ·  Machine Learning & NLP',
    title: 'Cyberbullying Detection',
    tagline: 'REAL-TIME MODERATION POWERED BY ML & NLP',
    color: '#4e2d3f',
    project: getProjectById('cyberbullying'),
    checklist: [
      'NLP preprocessing & text normalization pipeline',
      'TF-IDF vectorization + Logistic Regression model',
      'Classifies harmful text across 6 toxicity categories',
      'Verified accuracy: 94.13% toxic · 96% obscene · 99.58% threat',
      'Flask web interface with live validation',
    ],
  },
  {
    id: 'logistics',
    num: '04',
    plaque: 'LOGISTICS\nINSIGHTS',
    roomTitle: 'Logistics BI',
    roomLead:
      '50,000+ delivery records transformed into a clean Star Schema, Python delay-risk scoring, and three live interactive Tableau dashboards.',
    metaLine: 'Featured BI  ·  Live Tableau Public',
    title: 'Logistics Delay Analyzer',
    tagline: 'DIMENSIONAL MODELING & INTERACTIVE TABLEAU',
    color: '#4c5f48',
    project: getProjectById('logistics'),
    checklist: [
      'Modeled 50,000+ delivery records into clean analytics',
      'Star Schema architecture: 1 Fact + 7 Dimensions',
      '3 Tableau views: Executive, Operations & Root Causes',
      'Identified fog, late-shift & weekend delay spikes',
      'Logistic Regression risk scoring in Python',
    ],
  },
  {
    id: 'profile',
    num: '05',
    plaque: 'CAREER &\nDOSSIER',
    roomTitle: 'Pallavi G.',
    roomLead:
      'Computer Engineering graduate (8.75/10 CGPA, SPPU) with full-stack, React.js, Django REST, and analytics internship experience in Pune.',
    metaLine: '2021 – 2026  ·  Pune, India',
    title: 'The Developer Behind It',
    tagline: 'EXPERIENCE, EDUCATION & CREDENTIALS',
    color: '#8a492b',
    project: null,
    checklist: [
      'B.E. Computer Engineering, SPPU (8.75 / 10 CGPA)',
      'Internship at TechTech IT Services & Training at QSpiders, Wakad',
      'Python, Django, DRF, React.js, Flask, SQL & Tableau',
      'Google Data Analytics & Udemy Tableau certifications',
      'Downloadable single-file PDF resume ready',
    ],
  },
];

/**
 * 3-Stage Interactive Exhibition:
 *   1. Hallway of 4 matte fluted arched doors with brass sconces & spotlights.
 *   2. Wide-open door swing + portal zoom transition.
 *   3. Painted Museum Room: full-bleed matte door-color wall band cutting onto
 *      clean archival paper with real working interactive artifacts & Prev/Next room walk.
 *      Zero AI blobs, zero dot-grids, zero glowing borders.
 */
export default function Projects({ onOpenCase }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [enteringIdx, setEnteringIdx] = useState(null);
  const [roomDoorId, setRoomDoorId] = useState(null);

  const activeDoor = hoveredIdx !== null ? DOOR_ITEMS[hoveredIdx] : null;
  const infoOnRight = hoveredIdx !== null && hoveredIdx <= 1;
  const roomIdx = DOOR_ITEMS.findIndex((d) => d.id === roomDoorId);
  const currentDoor = roomIdx >= 0 ? DOOR_ITEMS[roomIdx] : null;
  const prevDoor = roomIdx >= 0 ? DOOR_ITEMS[(roomIdx - 1 + DOOR_ITEMS.length) % DOOR_ITEMS.length] : null;
  const nextDoor = roomIdx >= 0 ? DOOR_ITEMS[(roomIdx + 1) % DOOR_ITEMS.length] : null;

  useEffect(() => {
    if (!roomDoorId) return undefined;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.classList.add('is-room-open');

    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (document.querySelector('.modal-overlay')) return;
        setRoomDoorId(null);
      }
    };
    const onNavClick = (e) => {
      if (e.target.closest?.('.tn-link, .tn-brand-mobile, .md-link')) {
        setRoomDoorId(null);
      }
    };

    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onNavClick);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.documentElement.classList.remove('is-room-open');
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onNavClick);
    };
  }, [roomDoorId]);

  const enterDoor = (idx) => {
    if (enteringIdx !== null) return;
    const door = DOOR_ITEMS[idx];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setRoomDoorId(door.id);
      return;
    }

    setHoveredIdx(idx);
    setEnteringIdx(idx);
    window.setTimeout(() => {
      setRoomDoorId(door.id);
      window.setTimeout(() => {
        setEnteringIdx(null);
        setHoveredIdx(null);
      }, 260);
    }, 600);
  };

  const jumpToRoom = (id) => {
    setRoomDoorId(id);
    const el = document.querySelector('.ex-room-overlay');
    if (el) el.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exitRoom = () => {
    setRoomDoorId(null);
    setEnteringIdx(null);
  };

  const handleWallMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = (((e.clientX - r.left) / r.width) * 100).toFixed(1);
    const y = (((e.clientY - r.top) / r.height) * 100).toFixed(1);
    el.style.setProperty('--wall-mx', `${x}%`);
    el.style.setProperty('--wall-my', `${y}%`);
  };

  const proj = currentDoor?.project || null;

  return (
    <section
      id="work"
      className="doors-section sheet-rounded-top"
      onMouseMove={handleWallMove}
    >
      <div className="doors-ambient-glow" aria-hidden="true" />
      <div className="doors-wainscot" aria-hidden="true" />

      <div className="container doors-container">
        <div className="doors-heading-block">
          <p className="doors-eyebrow">
            <span className="dot-sage" aria-hidden="true" />
            <span>SELECTED WORK &middot; 01 FEATURED &middot; 04 ROOMS</span>
          </p>
          <h2 className="doors-title">
            Step inside what I&rsquo;ve <em className="doors-title-serif">built.</em>
          </h2>
          <p className="doors-hint">Live industry deployment first, followed by interactive project rooms below.</p>
        </div>

        {/* FEATURED #01 — DRAGON WAY (Real-World Industry Project with Desktop + Mobile Preview) */}
        {DRAGON_WAY && (
          <motion.article
            className="dw-featured"
            aria-label="Featured industry project: Dragon Way"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="dw-copy">
              <div className="dw-badges">
                <span className="dw-badge-live">
                  <span className="dw-live-dot" aria-hidden="true" />
                  <span>Live Production</span>
                </span>
                <span className="dw-badge-type">{DRAGON_WAY.projectType}</span>
              </div>

              <span className="dw-kicker">
                {DRAGON_WAY.number} &middot; {DRAGON_WAY.category}
              </span>
              <h3 className="dw-title">{DRAGON_WAY.name}</h3>
              <p className="dw-role">
                Role: <strong>{DRAGON_WAY.role}</strong> &middot; Contributing developer
              </p>
              <p className="dw-desc">{DRAGON_WAY.summary}</p>

              <div className="dw-stack" aria-label="Dragon Way technology stack">
                {DRAGON_WAY.stack.map((tech) => (
                  <span key={tech} className="dw-tech-badge">{tech}</span>
                ))}
              </div>

              <div className="dw-actions">
                <a
                  href={DRAGON_WAY.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-cta-primary dw-cta-live"
                >
                  <span>View Live Website</span>
                  <span className="cta-circle" aria-hidden="true">
                    <ArrowUpRight size={15} strokeWidth={2.2} />
                  </span>
                </a>

                <button
                  type="button"
                  className="pill-cta-ghost dw-cta-case"
                  onClick={() => onOpenCase(DRAGON_WAY)}
                >
                  <span>View Case Study</span>
                </button>
              </div>
            </div>

            {/* Realistic Browser + Overlapping Mobile Mockup with REAL WebP screenshots */}
            <div
              className="dw-showcase"
              role="button"
              tabIndex={0}
              onClick={() => onOpenCase(DRAGON_WAY)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenCase(DRAGON_WAY);
                }
              }}
              aria-label="Open Dragon Way case study and website screenshots"
            >
              <div className="dw-browser">
                <div className="dw-browser-bar" aria-hidden="true">
                  <div className="dw-win-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="dw-address-bar">dragonwayindia.com</div>
                </div>
                <div className="dw-browser-screen">
                  <img
                    src={DRAGON_WAY.preview.desktopHero}
                    alt="Dragon Way live desktop storefront screenshot"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="dw-phone" aria-hidden="true">
                <div className="dw-phone-notch" />
                <div className="dw-phone-screen">
                  <img
                    src={DRAGON_WAY.preview.mobileHero}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </motion.article>
        )}

        <div className="doors-subhead">
          <span>MORE PROJECTS &amp; DOSSIER</span>
          <span className="doors-subhead-hint">Hover a door to inspect &middot; Click to step inside</span>
        </div>

        {/* STAGE 1 — 4 Matte Fluted Arched Doors Hallway */}
        <div
          className={`doors-stage ${hoveredIdx !== null ? 'has-active' : ''} ${enteringIdx !== null ? 'is-entering' : ''}`}
          onMouseLeave={() => {
            if (enteringIdx === null) setHoveredIdx(null);
          }}
        >
          <div className="doors-row" role="tablist" aria-label="Featured projects showcase">
            {DOOR_ITEMS.map((door, idx) => {
              const isActive = hoveredIdx === idx;
              const isEntering = enteringIdx === idx;
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
              return (
                <motion.div
                  key={door.id}
                  className={`door-slot ${isActive ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''} ${isEntering ? 'is-swinging' : ''}`}
                  style={{ '--door-color': door.color }}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.62, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="door-sconce" aria-hidden="true">
                    <span className="ds-bar" />
                    <span className="ds-stem" />
                    <span className="ds-beam" />
                  </span>

                  <span className="door-num" aria-hidden="true">{door.num}</span>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className="door-frame"
                    onMouseEnter={() => {
                      if (enteringIdx === null) setHoveredIdx(idx);
                    }}
                    onFocus={() => {
                      if (enteringIdx === null) setHoveredIdx(idx);
                    }}
                    onClick={() => enterDoor(idx)}
                  >
                    <span className="door-interior" aria-hidden="true">
                      <span className="door-seam-glow" />
                    </span>

                    <span
                      className="door-leaf"
                      style={{ '--door-color': door.color }}
                    >
                      <span className="door-flutes" aria-hidden="true" />
                      <span className="door-plaque">
                        <span className="dp-screw dp-tl" aria-hidden="true" />
                        <span className="dp-screw dp-tr" aria-hidden="true" />
                        <span className="dp-screw dp-bl" aria-hidden="true" />
                        <span className="dp-screw dp-br" aria-hidden="true" />
                        {door.plaque.split('\n').map((line) => (
                          <span key={line} className="dp-line">{line}</span>
                        ))}
                      </span>
                      <span className="door-handle" aria-hidden="true">
                        <span className="dh-lever" />
                        <span className="dh-key" />
                      </span>
                    </span>

                    {isActive && !isEntering && (
                      <motion.span
                        className="door-click-pill"
                        initial={{ opacity: 0, scale: 0.9, y: 6 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      >
                        Click to enter
                      </motion.span>
                    )}
                  </button>

                  <span className="door-floor-reflect" aria-hidden="true" />
                </motion.div>
              );
            })}
          </div>

          <div className="doors-baseboard" aria-hidden="true" />
          <div className="doors-floor" aria-hidden="true" />

          <div
            className={`doors-detail-float ${infoOnRight ? 'side-right' : 'side-left'} ${activeDoor && enteringIdx === null ? 'is-shown' : ''}`}
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              {activeDoor && enteringIdx === null && (
                <motion.div
                  key={activeDoor.id}
                  className="ddf-inner"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="ddf-title">{activeDoor.title}</h3>
                  <p className="ddf-tagline">{activeDoor.tagline}</p>

                  <ul className="ddf-list">
                    {activeDoor.checklist.map((item) => (
                      <li key={item}>
                        <span className="ddf-check" aria-hidden="true">
                          <Check size={11} strokeWidth={3} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Project Selector */}
        <div className="doors-mobile-list">
          {DOOR_ITEMS.map((door, idx) => (
            <button
              key={door.id}
              type="button"
              className="dml-card"
              onClick={() => enterDoor(idx)}
            >
              <span className="dml-swatch" style={{ background: door.color }} />
              <div className="dml-copy">
                <span className="dml-tag">{door.tagline}</span>
                <strong>{door.title}</strong>
                <p>{door.checklist[0]}</p>
              </div>
              <ArrowUpRight size={18} className="dml-arrow" />
            </button>
          ))}
        </div>
      </div>

      {/* STAGE 2 — Dark Portal Zoom Veil */}
      <AnimatePresence>
        {enteringIdx !== null && (
          <motion.div
            className="door-portal-veil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* STAGE 3 — Painted Museum Exhibition Room (Zero AI clichés!) */}
      <AnimatePresence>
        {currentDoor && (
          <motion.div
            key={currentDoor.id}
            className="ex-room-overlay"
            style={{ '--room-wall': currentDoor.color }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={`${currentDoor.roomTitle} exhibition room`}
            data-lenis-prevent
          >
            {/* FULL-BLEED MATTE PAINTED WALL BAND (exact color of the door!) */}
            <div className="ex-wall-band">
              <div className="ex-inner container">
                <div className="ex-topbar">
                  <button type="button" className="ex-back" onClick={exitRoom}>
                    <ArrowLeft size={15} />
                    <span>All doors</span>
                  </button>
                  <span className="ex-meta">{currentDoor.metaLine}</span>
                </div>

                <div className="ex-hero-grid">
                  <motion.h2
                    className="ex-title"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {currentDoor.roomTitle}
                  </motion.h2>

                  <motion.div
                    className="ex-lead-col"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="ex-lead">{currentDoor.roomLead}</p>

                    <div className="ex-wall-links">
                      {proj ? (
                        <>
                          <button
                            type="button"
                            className="ex-wall-btn"
                            onClick={() => onOpenCase(proj)}
                          >
                            <span>Full spec sheet</span>
                            <ArrowUpRight size={15} />
                          </button>

                          {proj.links?.live ? (
                            <a
                              href={proj.links.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ex-wall-link"
                            >
                              <span>Live Tableau</span>
                              <ExternalLink size={14} />
                            </a>
                          ) : proj.links?.github ? (
                            <a
                              href={proj.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ex-wall-link"
                            >
                              <span>GitHub Repo</span>
                              <ExternalLink size={14} />
                            </a>
                          ) : null}
                        </>
                      ) : (
                        <a
                          href={PROFILE.resumePath}
                          download="Pallavi_Gonjari_Resume.pdf"
                          className="ex-wall-btn"
                        >
                          <FileDown size={15} />
                          <span>Download Resume PDF</span>
                        </a>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* REAL WORKING INTERACTIVE EXHIBITION ARTIFACT straddling the dado line */}
                <motion.div
                  className="ex-artifact-wrap"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  <MonitorMockup id={currentDoor.id} />
                </motion.div>
              </div>
            </div>

            {/* CLEAN ARCHIVAL PAPER BAND — Swiss Margin Grid Narrative */}
            <div className="ex-paper-band">
              <div className="ex-inner container">
                {proj ? (
                  <>
                    {/* Big Plain Typographic Figures divided by hairline rules (NO rounded boxes!) */}
                    <div className="ex-figures">
                      {proj.metrics.map((m) => (
                        <div key={m.label} className="ex-fig">
                          <strong>{m.value}</strong>
                          <span>{m.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Wide Left-Margin Swiss Editorial Rows */}
                    <div className="ex-rows">
                      <div className="ex-row">
                        <span className="ex-row-lbl">Problem</span>
                        <p className="ex-row-copy">{proj.problem}</p>
                      </div>
                      <div className="ex-row">
                        <span className="ex-row-lbl">Approach</span>
                        <p className="ex-row-copy">{proj.solution}</p>
                      </div>
                      <div className="ex-row">
                        <span className="ex-row-lbl">My Role</span>
                        <p className="ex-row-copy">{proj.contribution}</p>
                      </div>
                      <div className="ex-row">
                        <span className="ex-row-lbl">Deliverables</span>
                        <ol className="ex-num-list">
                          {proj.highlights.map((h, i) => (
                            <li key={h}>
                              <span className="ex-li-num">0{i + 1}</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                      <div className="ex-row">
                        <span className="ex-row-lbl">Stack</span>
                        <p className="ex-stack-line">{proj.stack.join('  ·  ')}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="ex-rows">
                    <div className="ex-row">
                      <span className="ex-row-lbl">Profile</span>
                      <p className="ex-row-copy">
                        Python Full Stack Developer with internship experience building web and mobile applications using Django, React.js, SQL, and REST APIs. Focused on clean UI architecture, dependable backends, and practical ML/NLP pipelines.
                      </p>
                    </div>
                    <div className="ex-row">
                      <span className="ex-row-lbl">Contact</span>
                      <p className="ex-stack-line">
                        {PROFILE.email} &nbsp;&middot;&nbsp; {PROFILE.phone} &nbsp;&middot;&nbsp; {PROFILE.fullLocation}
                      </p>
                    </div>
                    <div className="ex-row">
                      <span className="ex-row-lbl">Links</span>
                      <div className="ex-inline-links">
                        <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                        <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                        <a href={PROFILE.socials.leetcode} target="_blank" rel="noopener noreferrer">LeetCode ↗</a>
                      </div>
                    </div>
                  </div>
                )}

                {/* Horizontal Room-to-Room Gallery Navigation */}
                <nav className="ex-room-nav" aria-label="Navigate between exhibition rooms">
                  <button
                    type="button"
                    className="ex-rn-btn"
                    onClick={() => jumpToRoom(prevDoor.id)}
                  >
                    <ArrowLeft size={15} />
                    <div>
                      <small>Previous room</small>
                      <strong>{prevDoor.roomTitle}</strong>
                    </div>
                  </button>

                  <button type="button" className="ex-rn-center" onClick={exitRoom}>
                    All 4 doors
                  </button>

                  <button
                    type="button"
                    className="ex-rn-btn is-right"
                    onClick={() => jumpToRoom(nextDoor.id)}
                  >
                    <div>
                      <small>Next room</small>
                      <strong>{nextDoor.roomTitle}</strong>
                    </div>
                    <ArrowRight size={15} />
                  </button>
                </nav>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
