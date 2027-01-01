import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, CornerDownLeft } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  EXPERIENCE,
  EDUCATION,
} from '../data/portfolioData';

const COMMAND_LIST = [
  'help',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'resume',
  'github',
  'linkedin',
  'leetcode',
  'contact',
  'clear',
  'exit',
];

export default function DevConsole({ open, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histCursor, setHistCursor] = useState(-1);
  const [entries, setEntries] = useState([
    {
      type: 'system',
      text: 'Pallavi Gonjari · Developer Console. Type "help" to inspect available commands.',
    },
  ]);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistCursor(-1);
    setInput('');

    if (cmd === 'clear') {
      setEntries([{ type: 'system', text: 'Console cleared. Type "help" for commands.' }]);
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    let response = '';
    switch (cmd) {
      case 'help':
        response = `Available commands:\n  ${COMMAND_LIST.join('   ')}`;
        break;
      case 'about':
        response = `${PROFILE.fullName} — ${PROFILE.title}\nLocation: ${PROFILE.fullLocation}\n${PROFILE.heroTagline}`;
        break;
      case 'skills':
        response = SKILL_CATEGORIES.map(
          (cat) => `${cat.name}: ${cat.items.map((i) => i.name).join(', ')}`
        ).join('\n');
        break;
      case 'projects':
        response = PROJECTS.map((p) => {
          const link = p.links.github || p.links.live || 'Internal';
          const tag = p.isPrivateIndustry ? ' · Private Industry' : '';
          return `${p.number}. ${p.name} (${p.date}${tag})\n    → ${link}`;
        }).join('\n');
        break;
      case 'experience':
        response = EXPERIENCE.map(
          (e) => `${e.role} @ ${e.company} (${e.period})\n    ${e.summary}`
        ).join('\n\n');
        break;
      case 'education':
        response = EDUCATION.map(
          (ed) => `${ed.degree}\n    ${ed.institution} · ${ed.period} · ${ed.score}`
        ).join('\n\n');
        break;
      case 'resume':
        window.open(PROFILE.resumePath, '_blank', 'noopener,noreferrer');
        response = `Opening resume PDF: ${PROFILE.resumePath}`;
        break;
      case 'github':
        window.open(PROFILE.socials.github, '_blank', 'noopener,noreferrer');
        response = `Opening GitHub: ${PROFILE.socials.github}`;
        break;
      case 'linkedin':
        window.open(PROFILE.socials.linkedin, '_blank', 'noopener,noreferrer');
        response = `Opening LinkedIn: ${PROFILE.socials.linkedin}`;
        break;
      case 'leetcode':
        window.open(PROFILE.socials.leetcode, '_blank', 'noopener,noreferrer');
        response = `Opening LeetCode: ${PROFILE.socials.leetcode}`;
        break;
      case 'contact':
        response = `Email: ${PROFILE.email}\nPhone: ${PROFILE.phone}\nGitHub: ${PROFILE.socials.github}\nLinkedIn: ${PROFILE.socials.linkedin}\nLeetCode: ${PROFILE.socials.leetcode}`;
        break;
      default:
        response = `Unknown command "${cmd}". Type "help" to see valid commands.`;
    }

    setEntries((prev) => [
      ...prev,
      { type: 'cmd', text: cmd },
      { type: 'out', text: response },
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const nextIdx = Math.min(histCursor + 1, history.length - 1);
      setHistCursor(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = histCursor - 1;
      if (nextIdx < 0) {
        setHistCursor(-1);
        setInput('');
      } else {
        setHistCursor(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = COMMAND_LIST.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Developer command palette"
        >
          <motion.div
            className="dev-console"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dc-head">
              <div className="dc-title">
                <Terminal size={15} />
                <span>pallavi@portfolio — command palette</span>
              </div>
              <button
                type="button"
                className="cm-close"
                onClick={onClose}
                aria-label="Close command palette"
              >
                <X size={17} />
              </button>
            </div>

            <div className="dc-quick-bar">
              {['about', 'projects', 'skills', 'experience', 'resume', 'contact'].map((c) => (
                <button
                  key={c}
                  type="button"
                  className="dc-quick-chip"
                  onClick={() => runCommand(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="dc-output" ref={bodyRef} data-lenis-prevent>
              {entries.map((entry, idx) => (
                <div key={idx} className={`dc-line dc-${entry.type}`}>
                  {entry.type === 'cmd' && <span className="dc-prompt">&gt;</span>}
                  <pre>{entry.text}</pre>
                </div>
              ))}
            </div>

            <form
              className="dc-input-row"
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
            >
              <span className="dc-prompt">&gt;</span>
              <label htmlFor="dev-console-command-input" className="sr-only">
                Developer console command
              </label>
              <input
                id="dev-console-command-input"
                name="command"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='Type a command (try "help", "projects", "github")'
                aria-label="Developer console command"
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" className="dc-submit" aria-label="Run command">
                <CornerDownLeft size={15} />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
