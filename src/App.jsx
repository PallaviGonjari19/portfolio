import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import ThemePullCord from './components/ThemePullCord';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import CaseStudyModal from './components/CaseStudyModal';
import ProfileCardModal from './components/ProfileCardModal';
import DevConsole from './components/DevConsole';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem('pg_warm_theme') === 'light' ? 'light' : 'dark';
  });
  const [selectedCase, setSelectedCase] = useState(null);
  const [cardOpen, setCardOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const lenisRef = useRef(null);

  // Sync theme attribute, native color-scheme, and browser address-bar color
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem('pg_warm_theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1e1b19' : '#ebe7e1');
  }, [theme]);

  // Gentle Lenis smooth inertia scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for hidden developer console
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setConsoleOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavigate = useCallback((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -20 });
    else el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <CustomCursor />
      <Navbar onNavigate={handleNavigate} />
      <ThemePullCord theme={theme} onToggle={toggleTheme} />

      <main>
        <Hero
          theme={theme}
          onExploreWork={() => handleNavigate('#work')}
          onOpenCard={() => setCardOpen(true)}
        />
        <Projects onOpenCase={(project) => setSelectedCase(project)} />
        <Experience />
        <Skills />
        <Certifications />
      </main>

      <Contact
        onNavigate={handleNavigate}
      />

      <CaseStudyModal
        project={selectedCase}
        onClose={() => setSelectedCase(null)}
      />

      <ProfileCardModal
        open={cardOpen}
        onClose={() => setCardOpen(false)}
      />

      <DevConsole
        open={consoleOpen}
        onClose={() => setConsoleOpen(false)}
      />
    </MotionConfig>
  );
}
