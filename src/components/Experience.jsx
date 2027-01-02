import React, { useEffect, useRef, useState } from 'react';
import { History } from 'lucide-react';
import { EXPERIENCE, EDUCATION } from '../data/portfolioData';

// Unified chronological milestones (verified from Pallavi's CV)
const MILESTONES = [
  {
    id: 'techtech',
    year: '2026',
    period: 'JUL 2026 — PRESENT · INTERNSHIP',
    title: EXPERIENCE[0].role,
    org: `${EXPERIENCE[0].company} · ${EXPERIENCE[0].location}`,
    points: EXPERIENCE[0].responsibilities,
  },
  {
    id: 'qspiders',
    year: '2025',
    period: 'OCT 2025 — JUL 2026 · PROFESSIONAL TRAINING',
    title: EXPERIENCE[1].role,
    org: `${EXPERIENCE[1].company} · ${EXPERIENCE[1].location}`,
    points: EXPERIENCE[1].responsibilities,
  },
  {
    id: 'be',
    year: '2025',
    period: '2021 — 2025',
    title: EDUCATION[0].degree,
    org: `${EDUCATION[0].institution} · ${EDUCATION[0].score}`,
    points: [EDUCATION[0].detail],
  },
  {
    id: 'hsc',
    year: '2021',
    period: '2019 — 2021',
    title: EDUCATION[1].degree,
    org: `${EDUCATION[1].institution} · ${EDUCATION[1].score}`,
    points: [EDUCATION[1].detail],
  },
];

/**
 * Sticky monumental-year vertical timeline inspired by therishithakor.com/home ("My story").
 * Active milestone illuminates brightly; siblings fade gently back for calm reading focus.
 */
export default function Experience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const onScroll = () => {
      const targetY = window.innerHeight * 0.42;
      let best = 0;
      let bestDist = Infinity;
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const mid = r.top + Math.min(r.height * 0.35, 110);
        const d = Math.abs(mid - targetY);
        if (d < bestDist) {
          bestDist = d;
          best = idx;
        }
      });
      setActiveIdx(best);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const current = MILESTONES[activeIdx];
  const progressPct = ((activeIdx + 1) / MILESTONES.length) * 100;

  return (
    <section id="story" className="story-section">
      <div className="story-bg-washes" aria-hidden="true">
        <span className="sbw-a" />
        <span className="sbw-b" />
      </div>

      <div className="container story-grid">
        {/* Left Sticky Monumental Year Column */}
        <div className="story-sticky">
          <p className="micro-eyebrow">
            <span className="dot-sage" aria-hidden="true" />
            <span>My story</span>
          </p>
          <h2 className="story-heading">Let&rsquo;s go back in time.</h2>

          <div className="story-year-display" aria-live="polite">
            <span key={current.year} className="story-big-year">
              {current.year}
            </span>
            <p className="story-active-period">{current.period}</p>
          </div>

          <div className="story-progress-row">
            <History size={15} className="spr-ico" />
            <span className="spr-count">
              0{activeIdx + 1} / 0{MILESTONES.length}
            </span>
            <span className="spr-track" aria-hidden="true">
              <span className="spr-fill" style={{ width: `${progressPct}%` }} />
            </span>
          </div>
        </div>

        {/* Right Scrolling Vertical Rail */}
        <div className="story-rail">
          <div className="sr-line" aria-hidden="true">
            <span className="sr-line-fill" style={{ height: `${progressPct}%` }} />
          </div>

          {MILESTONES.map((m, idx) => {
            const isActive = idx === activeIdx;
            return (
              <article
                key={m.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className={`story-item ${isActive ? 'is-active' : 'is-muted'}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="si-dot" aria-hidden="true" />
                <span className="si-period">{m.period}</span>
                <h3 className="si-title">{m.title}</h3>
                <p className="si-org">{m.org}</p>
                <ul className="si-points">
                  {m.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
