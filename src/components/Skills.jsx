import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { SKILL_CATEGORIES, MARQUEE_TECH } from '../data/portfolioData';

const VOLUMES = {
  languages: { roman: 'I', label: 'Languages', color: '#1e3048', height: 306, width: 72 },
  backend: { roman: 'II', label: 'Backend & APIs', color: '#4d6149', height: 322, width: 76 },
  frontend: { roman: 'III', label: 'Frontend', color: '#533043', height: 284, width: 68 },
  databases: { roman: 'IV', label: 'DB & Tools', color: '#8c4a2b', height: 274, width: 72 },
  testing: { roman: 'V', label: 'Testing & CS', color: '#323b45', height: 298, width: 74 },
  ml: { roman: 'VI', label: 'ML & NLP', color: '#7e612e', height: 290, width: 70 },
};

const ROMAN_NUMERALS = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const TOTAL_ROMAN = ROMAN_NUMERALS[SKILL_CATEGORIES.length] || String(SKILL_CATEGORIES.length);

/**
 * The Gallery Bookshelf — Tactile Clothbound Hardcover Volumes on a Walnut Shelf.
 * Fits directly into Pallavi's physical gallery world (pull cord, spiral notepad, fluted doors).
 * - Hover any spine to lift & tilt it off the shelf.
 * - Click any spine to open it flat into a 2-page cream archival reading spread.
 * - Zero fake skill bars, zero generic tables, zero AI glow blobs.
 */
export default function Skills() {
  const [openId, setOpenId] = useState(null);
  const spreadRef = useRef(null);

  const openIdx = SKILL_CATEGORIES.findIndex((c) => c.id === openId);
  const openCat = openIdx >= 0 ? SKILL_CATEGORIES[openIdx] : null;
  const openMeta = openCat ? VOLUMES[openCat.id] || VOLUMES.languages : null;

  const totalTools = useMemo(() => {
    const unique = new Set();
    SKILL_CATEGORIES.forEach((cat) => cat.items.forEach((item) => unique.add(item.name)));
    return unique.size;
  }, []);

  const toggleBook = (id) => {
    const next = openId === id ? null : id;
    setOpenId(next);
    if (next) {
      window.setTimeout(() => {
        spreadRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  const stepBook = (delta) => {
    if (openIdx < 0) return;
    const nextIdx = (openIdx + delta + SKILL_CATEGORIES.length) % SKILL_CATEGORIES.length;
    setOpenId(SKILL_CATEGORIES[nextIdx].id);
  };

  return (
    <section id="skills" className="bs-section">
      <div className="container">
        {/* Clean Editorial Header */}
        <div className="bs-head">
          <div>
            <span className="bs-kicker">Technical Library</span>
            <h2 className="bs-title">Skills on the shelf</h2>
          </div>
          <p className="bs-sub">
            {SKILL_CATEGORIES.length} bound volumes &middot; {totalTools} technologies &mdash; pull any spine to open the chapter.
          </p>
        </div>

        {/* Physical Walnut Floating Shelf + 7 Clothbound Hardcover Spines */}
        <div className="bs-stage">
          <div className="bs-books-row" role="tablist" aria-label="Skill volumes bookshelf">
            {/* Left Antique-Brass L-Bookend */}
            <div className="bs-bookend is-left" aria-hidden="true">
              <span className="bs-be-vert" />
              <span className="bs-be-base" />
            </div>

            {SKILL_CATEGORIES.map((cat, idx) => {
              const v = VOLUMES[cat.id] || {
                roman: cat.index,
                label: cat.name,
                color: '#1e3048',
                height: 290,
                width: 64,
              };
              const isOpen = cat.id === openId;

              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isOpen}
                  aria-label={`Open volume ${v.roman}: ${cat.name} (${cat.items.length} tools)`}
                  className={`bs-book ${isOpen ? 'is-open' : ''} ${idx === SKILL_CATEGORIES.length - 1 ? 'is-last' : ''}`}
                  style={{
                    '--vol-color': v.color,
                    '--vol-h': `${v.height}px`,
                    '--vol-w': `${v.width}px`,
                  }}
                  onClick={() => toggleBook(cat.id)}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.52, delay: idx * 0.055, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Gold embossed raised spine bands */}
                  <span className="bs-band bs-band-t1" aria-hidden="true" />
                  <span className="bs-band bs-band-t2" aria-hidden="true" />
                  <span className="bs-band bs-band-b2" aria-hidden="true" />
                  <span className="bs-band bs-band-b1" aria-hidden="true" />

                  <span className="bs-spine-roman" aria-hidden="true">{v.roman}</span>
                  <span className="bs-spine-title">{v.label}</span>
                  <span className="bs-spine-count" aria-hidden="true">0{cat.items.length}</span>

                  {/* Subtle hanging silk bookmark ribbon */}
                  <span className="bs-ribbon" aria-hidden="true" />
                </motion.button>
              );
            })}

            {/* Right Antique-Brass L-Bookend */}
            <div className="bs-bookend is-right" aria-hidden="true">
              <span className="bs-be-vert" />
              <span className="bs-be-base" />
            </div>
          </div>

          {/* Physical Oiled Walnut Wood Shelf */}
          <div className="bs-shelf" aria-hidden="true">
            <span className="bs-shelf-top" />
            <span className="bs-shelf-front" />
            <span className="bs-shelf-shadow" />
          </div>
        </div>

        {/* Interactive Hint when no book is opened yet */}
        {!openCat && (
          <p className="bs-prompt">
            Select any volume above to pull it off the shelf and inspect the tools inside.
          </p>
        )}

        {/* Tactile 2-Page Open Hardcover Reading Spread */}
        <AnimatePresence mode="wait">
          {openCat && openMeta && (
            <motion.div
              key={openCat.id}
              ref={spreadRef}
              className="bs-spread-wrap"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              role="tabpanel"
              aria-label={`${openCat.name} open volume`}
            >
              <div className="bs-open-book" style={{ '--vol-color': openMeta.color }}>
                {/* Draping Silk Bookmark Ribbon */}
                <span className="bs-open-ribbon" aria-hidden="true" />

                {/* Left Page — Chapter Bookplate */}
                <div className="bs-page bs-page-left">
                  <div className="bs-plate-frame">
                    <span className="bs-plate-vol">VOLUME {openMeta.roman} OF {TOTAL_ROMAN}</span>
                    <h3 className="bs-plate-title">{openCat.name}</h3>
                    <span className="bs-plate-rule" aria-hidden="true" />
                    <p className="bs-plate-summary">{openCat.summary}</p>
                    <div className="bs-plate-meta">
                      <span>0{openCat.items.length} DOCUMENTED TOOLS</span>
                      <span>PALLAVI GONJARI &middot; INDEX</span>
                    </div>
                  </div>
                </div>

                {/* Central Curved Spine Gutter */}
                <span className="bs-gutter" aria-hidden="true" />

                {/* Right Page — Clean Tool Ledger */}
                <div className="bs-page bs-page-right">
                  <div className="bs-page-head">
                    <span>CONTENTS &middot; {openCat.name.toUpperCase()}</span>
                    <button
                      type="button"
                      className="bs-close-btn"
                      onClick={() => setOpenId(null)}
                      aria-label="Close volume"
                    >
                      <X size={15} />
                    </button>
                  </div>

                  <div className="bs-ledger">
                    {openCat.items.map((item, i) => (
                      <div key={item.name} className="bs-ledger-row">
                        <span className="bs-l-num">0{i + 1}</span>
                        <div>
                          <strong>{item.name}</strong>
                          <p>{item.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bs-page-foot">
                    <button type="button" className="bs-turn-btn" onClick={() => stepBook(-1)}>
                      <ArrowLeft size={14} />
                      <span>Prev volume</span>
                    </button>
                    <span className="bs-folio">p. {openIdx + 1}</span>
                    <button type="button" className="bs-turn-btn" onClick={() => stepBook(1)}>
                      <span>Next volume</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quiet Single-Line Editorial Tech Ticker */}
      <div className="bs-ticker" aria-hidden="true">
        <div className="bs-ticker-track">
          {[...MARQUEE_TECH, ...MARQUEE_TECH].map((tech, i) => (
            <span key={`${tech}-${i}`} className="bs-ticker-item">
              <span>{tech}</span>
              <i>&bull;</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
