import type { Metadata } from 'next';
import Sprite from '@/components/Sprite';
import PrintButton from '@/components/resume/PrintButton';
import ResumeHeader from '@/components/resume/ResumeHeader';
import projects from '@/lib/projects.json';
import { PROFILE, EXPERIENCE, EDUCATION, SKILLS, HIGHLIGHTS, STRENGTHS, RESUME_PDF } from '@/lib/resume';
import './resume.css';

export const metadata: Metadata = {
  title: 'Resume | Shaharyar Ahmad',
  description: 'Resume of Shaharyar Ahmad, Full-Stack and AI Engineer. Download as PDF.',
};

type Project = { key: string; title: string; tag: string; summary: string; stack: { label: string }[] };

function Icon({ name, brand = false }: { name: string; brand?: boolean }) {
  return (
    <svg className={brand ? 'ic ic-brand' : 'ic'} aria-hidden="true" focusable="false">
      <use href={`#${brand ? 'b' : 'i'}-${name}`} />
    </svg>
  );
}

export default function ResumePage() {
  const list = projects as unknown as Project[];
  return (
    <>
      <Sprite />
      <ResumeHeader />

      <main className="rs-main">
        <div className="container rs-actions">
          <a href="/" className="rs-back">
            <Icon name="arrow-left" />
            <span>Back to portfolio</span>
          </a>
          <div className="rs-actions-r">
            <PrintButton />
            <a href={RESUME_PDF} download="Shaharyar-Ahmad-Resume.pdf" className="btn btn-primary btn-sm">
              <Icon name="download" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <article className="rs-sheet" aria-label="Resume of Shaharyar Ahmad">
          <aside className="rs-side">
            <div className="rs-mono" aria-hidden="true"><span>SA</span></div>

            <section>
              <h2>Contact</h2>
              <ul className="rs-contact">
                <li><Icon name="mail" /><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
                <li><Icon name="phone" /><a href={PROFILE.phoneHref}>{PROFILE.phone}</a></li>
                <li><Icon name="linkedin" brand /><a href={PROFILE.linkedinHref}>{PROFILE.linkedin.replace('linkedin.com/in/', 'in/')}</a></li>
                <li><Icon name="github" brand /><a href={PROFILE.githubHref}>{PROFILE.github}</a></li>
              </ul>
            </section>

            <section>
              <h2>Skills</h2>
              {SKILLS.map((g) => (
                <div className="rs-skill" key={g.group}>
                  <h3>{g.group}</h3>
                  <ul className="rs-chips">
                    {g.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section>
              <h2>Education</h2>
              {EDUCATION.map((e) => (
                <div className="rs-edu" key={e.degree}>
                  <h3>{e.degree}</h3>
                  <span>{e.period}</span>
                </div>
              ))}
            </section>

            <section>
              <h2>How I work</h2>
              <ul className="rs-strengths">
                {STRENGTHS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          </aside>

          <div className="rs-main-col">
            <header className="rs-head">
              <h1>{PROFILE.name}</h1>
              <p className="rs-title">{PROFILE.title}</p>
            </header>

            <section>
              <h2>Profile</h2>
              <p className="rs-summary">{PROFILE.summary}</p>
            </section>

            <ul className="rs-stats">
              {HIGHLIGHTS.map((h) => (
                <li key={h.label}>
                  <b>{h.value}</b>
                  <span>{h.label}</span>
                </li>
              ))}
            </ul>

            <section>
              <h2>Experience</h2>
              <div className="rs-timeline">
                {EXPERIENCE.map((e) => (
                  <div className="rs-job" key={e.company}>
                    <div className="rs-job-top">
                      <h3>{e.role}</h3>
                      <span className="rs-period">{e.period}</span>
                    </div>
                    <p className="rs-company">{e.company}</p>
                    <ul>
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <p className="rs-tech">{e.tech.join('  ·  ')}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2>Selected projects</h2>
              <ul className="rs-projects">
                {list.map((p) => (
                  <li key={p.key}>
                    <div className="rs-proj-top">
                      <h3>{p.title}</h3>
                      <span className="rs-tag">{p.tag}</span>
                    </div>
                    <p>{p.summary}</p>
                    <p className="rs-stack">{p.stack.slice(0, 4).map((s) => s.label).join(' · ')}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </main>
    </>
  );
}
