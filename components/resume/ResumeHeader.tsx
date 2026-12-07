'use client';

import { useState } from 'react';
import { NAV_LINKS } from '@/lib/nav';

export default function ResumeHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header scrolled">
      <div className="nav">
        <a href="/" className="logo" aria-label="Shaharyar Ahmad, home">
          <span className="logo-mark">SA</span>
          <span className="logo-text">Shaharyar Ahmad</span>
        </a>
        <button
          className="burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
        <nav id="menu" className={`nav-links${open ? ' open' : ''}`} aria-label="Primary">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`/#${l.id}`}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href="/resume" className="nav-resume active" aria-current="page">Resume</a>
            </li>
            <li className="only-m">
              <a href="/#contact" className="btn-white">Let&apos;s Connect</a>
            </li>
          </ul>
        </nav>
        <a href="/#contact" className="btn-white nav-cta">Let&apos;s Connect</a>
      </div>
    </header>
  );
}
