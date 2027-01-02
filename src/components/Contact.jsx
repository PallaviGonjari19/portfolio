import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Check, Copy, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact({ onOpenConsole, onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [timeText, setTimeText] = useState('');
  const [scrollPct, setScrollPct] = useState(0);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const tick = () => {
      try {
        setTimeText(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: PROFILE.timezone,
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setTimeText('IST');
      }
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      const footer = document.getElementById('contact-footer');
      if (footer) {
        const r = footer.getBoundingClientRect();
        setFooterVisible(r.top < window.innerHeight - 120);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const circ = 2 * Math.PI * 22;
  const strokeOffset = circ * (1 - scrollPct);

  return (
    <>
      <footer id="contact-footer" className="footer-sheet sheet-rounded-top">
        <div className="container">
          <div className="fs-hero">
            <p className="micro-eyebrow fs-eyebrow">
              <span className="dot-sage" aria-hidden="true" />
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </p>
            <h2 className="fs-headline">
              <span>Need something built?</span>
              <span className="fs-muted">Let&rsquo;s make it happen.</span>
            </h2>
            <p className="fs-sub">
              Open to full-time opportunities in Software Engineering, Python Development and
              Full Stack Development across India. Available for relocation and remote opportunities.
            </p>

            <div className="fs-ctas">
              <a
                href={`mailto:${PROFILE.email}?subject=Hello%20Pallavi%20%E2%80%94%20Opportunity`}
                className="pill-cta-light"
              >
                <span>Say hello</span>
                <span className="cta-circle-dark" aria-hidden="true">
                  <ArrowRight size={15} strokeWidth={2.2} />
                </span>
              </a>

              <button type="button" className="pill-cta-dark-outline" onClick={copyEmail}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Email copied' : PROFILE.email}</span>
              </button>
            </div>
          </div>

          <div className="fs-directory">
            <div className="fsd-col">
              <span className="fsd-label">PROFILES</span>
              <ul>
                <li>
                  <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={PROFILE.socials.leetcode} target="_blank" rel="noopener noreferrer">
                    LeetCode
                  </a>
                </li>
                <li>
                  <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer">
                    Resume PDF
                  </a>
                </li>
              </ul>
            </div>

            <div className="fsd-col">
              <span className="fsd-label">NAVIGATE</span>
              <ul>
                {[
                  ['Home', '#home'],
                  ['Selected Work', '#work'],
                  ['My story', '#story'],
                  ['Skills', '#skills'],
                  ['Credentials', '#credentials'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate ? onNavigate(href) : document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="fsd-col">
              <span className="fsd-label">STATUS</span>
              <p className="fsd-status-line">
                <span className="dot-sage" aria-hidden="true" />
                <span>{PROFILE.fullLocation}</span>
              </p>
              <p className="fsd-status-time">Local time &middot; {timeText || 'IST'}</p>
              <a href={`mailto:${PROFILE.email}`} className="fsd-mail">
                <Mail size={14} />
                <span>{PROFILE.email}</span>
              </a>
              <button type="button" className="fsd-console" onClick={onOpenConsole}>
                <Terminal size={13} />
                <span>Command palette</span>
                <kbd>Ctrl+K</kbd>
              </button>
            </div>
          </div>

          <div className="fs-bottom">
            <span>&copy; {new Date().getFullYear()} {PROFILE.fullName}</span>
            <button type="button" className="fs-backtop" onClick={scrollTop}>
              Back to top &uarr;
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Circular Scroll-Progress Back-to-Top Button */}
      <button
        type="button"
        className={`float-top-btn ${scrollPct > 0.14 && !footerVisible ? 'is-visible' : ''}`}
        onClick={scrollTop}
        aria-label="Scroll back to top"
      >
        <svg viewBox="0 0 48 48" className="ftb-ring" aria-hidden="true">
          <circle cx="24" cy="24" r="22" className="ftb-track" />
          <circle
            cx="24"
            cy="24"
            r="22"
            className="ftb-progress"
            style={{
              strokeDasharray: circ,
              strokeDashoffset: strokeOffset,
            }}
          />
        </svg>
        <ArrowUp size={16} strokeWidth={2.2} />
      </button>
    </>
  );
}
