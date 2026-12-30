import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, IdCard } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import FlipNotepad from './FlipNotepad';
import PortraitBrushReveal from './PortraitBrushReveal';
import ThreadsBackground from './ThreadsBackground';

export default function Hero({ theme = 'dark', onExploreWork, onOpenCard }) {
  const ease = [0.22, 1, 0.36, 1];

  return (
    <section id="home" className="hero-wrap">
      <ThreadsBackground theme={theme} />
      <div className="hero-grid container">
        {/* Left Column — Editorial Heading + Flip Notepad + Pill CTAs */}
        <div className="hero-left">
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="dot-sage" aria-hidden="true" />
            <span>Computer Engineer &amp; Full Stack Builder</span>
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.06, ease }}
          >
            <span className="ht-main">
              Hi, I&rsquo;m <em className="ht-serif">{PROFILE.firstName}.</em>
            </span>
            <span className="ht-muted">I am a</span>
          </motion.h1>

          <motion.div
            className="hero-pad-wrap"
            initial={{ opacity: 0, y: 20, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -1.8 }}
            transition={{ duration: 0.85, delay: 0.14, ease }}
          >
            <FlipNotepad roles={PROFILE.heroRoles} />
          </motion.div>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
          >
            <button
              type="button"
              className="pill-cta-primary"
              onClick={onExploreWork}
            >
              <span>See my work</span>
              <span className="cta-circle" aria-hidden="true">
                <ArrowRight size={15} strokeWidth={2.2} />
              </span>
            </button>

            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-cta-ghost"
            >
              View resume
            </a>
          </motion.div>
        </div>

        {/* Right Column — High-Res Cutout Portrait (B&W -> Full Color on hover!) */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease }}
        >
          <PortraitBrushReveal
            bwSrc={PROFILE.portraitCutoutBW}
            colorSrc={PROFILE.portraitCutoutColor}
            alt="Pallavi Gonjari portrait — move cursor across to reveal original color"
          />

          <button
            type="button"
            className="portrait-card-chip"
            onClick={onOpenCard}
            aria-label="Open interactive full-color developer card"
          >
            <IdCard size={14} strokeWidth={1.9} />
            <span>My developer card</span>
          </button>
        </motion.div>
      </div>

      {/* Thin 3-column Bottom Status Bar */}
      <div className="hero-statusbar">
        <div className="hero-statusbar-inner container">
          <span className="hsb-left">
            <span className="dot-sage" aria-hidden="true" />
            AVAILABLE FOR OPPORTUNITIES
          </span>
          <span className="hsb-mid">PUNE, INDIA &middot; B.E. COMPUTER ENGG (8.75)</span>
          <a
            href="#work"
            className="hsb-right"
            onClick={(e) => {
              e.preventDefault();
              onExploreWork?.();
            }}
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={13} strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  );
}
