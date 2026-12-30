import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_TOKENS = [
  { text: 'Curious', italic: false },
  { text: 'by', italic: false },
  { text: 'nature.', italic: false, breakAfter: true },
  { text: 'An', italic: false },
  { text: 'engineer', italic: false },
  { text: 'by', italic: false },
  { text: 'education.', italic: true, breakAfter: true },
  { text: 'A', italic: false },
  { text: 'developer', italic: false },
  { text: 'by', italic: false },
  { text: 'choice.', italic: true },
];

/**
 * Tactile draggable Developer ID Badge inspired by React Bits Lanyard.
 * Built with Framer Motion spring physics + real portrait harmoniously paired
 * with the Warm Porcelain (#F2EFE9) light editorial canvas.
 */
function InteractiveLanyard() {
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  const smoothX = useSpring(dragX, { stiffness: 180, damping: 18, mass: 0.9 });
  const smoothY = useSpring(dragY, { stiffness: 180, damping: 18, mass: 0.9 });

  const rotateZ = useTransform(smoothX, [-160, 160], [16, -16]);
  const rotateY = useTransform(smoothX, [-160, 160], [-14, 14]);
  const rotateX = useTransform(smoothY, [-120, 120], [12, -12]);

  // Dynamic elastic strap path anchored at top center (160, 0)
  const strapPath = useTransform([smoothX, smoothY], ([lx, ly]) => {
    const endX = 160 + lx * 0.42;
    const endY = 82 + Math.max(-24, ly * 0.35);
    const ctrlX = 160 + lx * 0.14;
    const ctrlY = endY * 0.48;
    return `M 160 0 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
  });

  const handleDragEnd = () => {
    dragX.set(0);
    dragY.set(0);
  };

  return (
    <div className="lanyard-stage">
      {/* Elastic strap SVG */}
      <svg className="lanyard-strap-svg" viewBox="0 0 320 110" fill="none" aria-hidden="true">
        <circle cx="160" cy="6" r="5" fill="#17151A" />
        <motion.path
          d={strapPath}
          stroke="#17151A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <motion.div
        className="lanyard-card"
        data-cursor="Drag"
        drag
        dragConstraints={{ left: -90, right: 90, top: -25, bottom: 75 }}
        dragElastic={0.42}
        style={{
          x: dragX,
          y: dragY,
          rotateZ,
          rotateY,
          rotateX,
          transformPerspective: 900,
        }}
        whileHover={{ scale: 1.015 }}
        whileTap={{ cursor: 'grabbing', scale: 0.99 }}
        onDragEnd={handleDragEnd}
      >
        <div className="lc-clip" aria-hidden="true" />
        <div className="lc-top-row">
          <span className="lc-monogram">
            PG<em>.</em>
          </span>
          <span className="lc-badge-tag">ID · 2026</span>
        </div>

        <div className="lc-photo-frame">
          <img
            src={PROFILE.portraitPath}
            alt="Pallavi Gonjari portrait"
            className="lc-photo"
            loading="lazy"
            draggable={false}
          />
        </div>

        <div className="lc-identity">
          <h3 className="lc-name">{PROFILE.fullName}</h3>
          <p className="lc-role">Full Stack Developer</p>
        </div>

        <div className="lc-meta">
          <span>
            <MapPin size={12} strokeWidth={2} /> {PROFILE.location}
          </span>
          <span>
            <GraduationCap size={12} strokeWidth={2} /> B.E. &rsquo;25
          </span>
        </div>
      </motion.div>

      <p className="lanyard-hint">Drag &amp; swing the badge</p>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const wordsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const targets = wordsRef.current.filter(Boolean);
      if (!targets.length) return;

      if (reduced) {
        gsap.set(targets, { opacity: 1 });
        return;
      }

      gsap.fromTo(
        targets,
        { opacity: 0.17 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current?.querySelector('.about-statement'),
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section"
      data-surface="light"
    >
      <div className="container">
        <div className="section-label-row light">
          <span className="section-kicker">01 &mdash; About</span>
          <span className="section-note">Editorial Profile &middot; {PROFILE.location}</span>
        </div>

        {/* Oversized Scroll-Revealed Statement */}
        <h2 className="about-statement">
          {STATEMENT_TOKENS.map((tok, i) => (
            <React.Fragment key={i}>
              <span
                ref={(el) => {
                  wordsRef.current[i] = el;
                }}
                className={`as-word ${tok.italic ? 'as-italic' : ''}`}
              >
                {tok.text}
              </span>
              {tok.breakAfter ? <br /> : ' '}
            </React.Fragment>
          ))}
        </h2>

        {/* Asymmetric Editorial Bio + Draggable Developer ID */}
        <div className="about-grid">
          <div className="about-narrative">
            <p className="about-lead">
              I&rsquo;m a Computer Engineering graduate from Savitribai Phule Pune University
              (GSMCOE, 8.75/10 CGPA) working across full-stack web development, REST APIs,
              relational databases, and applied machine learning.
            </p>
            <p className="about-body">
              Currently interning as an Application Trainee at TechTech IT Services in Pune,
              I contribute to React.js frontend modules across web and mobile platforms,
              validate authentication and role-based workflows, and resolve defects through
              systematic requirement analysis and testing.
            </p>
            <p className="about-body">
              Before joining TechTech, I spent nine months at Qspiders building Python,
              Django, and DRF backends paired with clean SQL schemas and Postman-verified
              APIs. I care equally about software that feels calm to use and systems that
              stay dependable under real edge cases.
            </p>

            {/* Clean horizontal hairline facts — zero generic stat boxes */}
            <dl className="about-facts">
              <div>
                <dt>Discipline</dt>
                <dd>Full Stack &amp; Applied ML</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>B.E. Computer Engg &middot; 8.75</dd>
              </div>
              <div>
                <dt>Current Role</dt>
                <dd>TechTech IT Services</dd>
              </div>
              <div>
                <dt>Core Stack</dt>
                <dd>Python &middot; Django &middot; React &middot; SQL</dd>
              </div>
            </dl>
          </div>

          <div className="about-lanyard-col">
            <InteractiveLanyard />
          </div>
        </div>
      </div>
    </section>
  );
}
