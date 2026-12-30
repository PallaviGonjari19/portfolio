import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'My story', href: '#story' },
  { label: 'Skills', href: '#skills' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact-footer' },
];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [hoveredHref, setHoveredHref] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [timeText, setTimeText] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const t = new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
          .format(now)
          .toLowerCase()
          .replace(' ', '');
        const d = new Intl.DateTimeFormat('en-GB', {
          timeZone: PROFILE.timezone,
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(now);
        setTimeText(`${t} • ${d}`);
      } catch {
        setTimeText('Pune, India');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const probe = window.scrollY + 240;
      let current = '#home';
      NAV_ITEMS.forEach((item) => {
        const el = document.querySelector(item.href);
        if (el && el.offsetTop <= probe) current = item.href;
      });
      setActiveHref(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLink = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveHref(href);
    if (onNavigate) onNavigate(href);
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const highlightHref = hoveredHref || activeHref;

  return (
    <>
      <header className={`top-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="top-nav-inner">
          <nav
            className="tn-links"
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {NAV_ITEMS.map((item) => {
              const isHighlighted = highlightHref === item.href;
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`tn-link ${isActive ? 'is-active' : ''} ${isHighlighted ? 'is-lit' : ''}`}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  onFocus={() => setHoveredHref(item.href)}
                  onClick={(e) => handleLink(e, item.href)}
                >
                  {/* Shared-element spring-gliding glass pill indicator (no plain underline!) */}
                  {isHighlighted && (
                    <motion.span
                      layoutId="navGlidePill"
                      className="tn-glide-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}

                  {/* Kinetic dual-layer vertical text roll */}
                  <span className="tn-roll" aria-hidden="true">
                    <span className="tn-roll-top">{item.label}</span>
                    <span className="tn-roll-bot">{item.label}</span>
                  </span>
                  <span className="sr-only">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            className="tn-brand-mobile"
            onClick={(e) => handleLink(e, '#home')}
          >
            Pallavi Gonjari
          </button>

          <div className="tn-clock-pill" aria-label="Current local time in Pune, India">
            <span className="tn-clock-lbl">Local time</span>
            <strong className="tn-clock-val">{timeText || 'Pune, IST'}</strong>
          </div>

          <button
            type="button"
            className={`tn-burger ${mobileOpen ? 'is-open' : ''}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Mobile navigation"
          >
            <div className="md-links">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="md-link"
                  onClick={(e) => handleLink(e, item.href)}
                >
                  <span className="md-idx">0{idx + 1}</span>
                  <span>{item.label}</span>
                </a>
              ))}
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="md-link"
              >
                <span className="md-idx">07</span>
                <span>Resume PDF</span>
              </a>
            </div>
            <div className="md-foot">
              <span>{PROFILE.email}</span>
              <span>{PROFILE.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
