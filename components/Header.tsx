import { NAV_LINKS } from '@/lib/nav';

export default function Header() {
  return (
    <header className="header">
      <div className="nav">
        <a href="#top" className="logo magnetic" aria-label="Shaharyar Ahmad, home">
          <span className="logo-mark">SA</span>
          <span className="logo-text">Shaharyar Ahmad</span>
        </a>
        <button className="burger" aria-label="Toggle menu" aria-expanded="false" aria-controls="menu">
          <span />
          <span />
        </button>
        <nav id="menu" className="nav-links" aria-label="Primary">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href="/resume" className="nav-resume">Resume</a>
            </li>
            <li className="only-m">
              <a href="#contact" className="btn-white">Let&apos;s Connect</a>
            </li>
          </ul>
        </nav>
        <a href="#contact" className="btn-white nav-cta magnetic">Let&apos;s Connect</a>
      </div>
    </header>
  );
}
