import type { CSSProperties } from 'react';

export default function About() {
  return (
    <>
    <section id="about" className="section" data-scene="">
      <div className="section-bg bg-soft" style={{"--bg-img": "url(/bg/waves.svg)"} as CSSProperties} aria-hidden="true" />
      <div className="container about">
        <div className="about-visual" data-reveal="">
          <article className="profile tilt" aria-label="Profile card">
            <div className="pf-top">
              <span className="pf-live">
                <i className="dot" />
                Open to remote roles
              </span>
              <span className="pf-id">
                SA
              </span>
            </div>
            <div className="pf-ident">
              <div className="pf-avatar">
                <span className="pf-ring" aria-hidden="true" />
                <div className="pf-face">
                  <span className="pf-initials">
                    SA
                  </span>
                  <i className="pf-photo" aria-hidden="true" />
                </div>
              </div>
              <h3>
                Shaharyar Ahmad
              </h3>
              <p className="pf-role">
                Full-Stack and AI Engineer
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-badge-check" />
                </svg>
              </p>
            </div>
            <dl className="pf-facts">
              <div>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-building-2" />
                </svg>
                <dt>
                  Now
                </dt>
                <dd>
                  Centum Logics, since 2023
                </dd>
              </div>
              <div>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-graduation-cap" />
                </svg>
                <dt>
                  Education
                </dt>
                <dd>
                  BSCS, 2020 to 2024
                </dd>
              </div>
              <div>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-code" />
                </svg>
                <dt>
                  Core stack
                </dt>
                <dd>
                  Next.js, TypeScript, Python, n8n
                </dd>
              </div>
              <div>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-clock" />
                </svg>
                <dt>
                  Replies
                </dt>
                <dd>
                  Within a day
                </dd>
              </div>
            </dl>
            <div className="pf-actions">
              <a href="/resume" className="btn btn-primary btn-sm">
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-file-text" />
                </svg>
                <span>
                  View resume
                </span>
              </a>
              {' '}
              <a href="https://www.linkedin.com/in/shaharyar-ahmad-0a0a80454" className="pf-icon" target="_blank" rel="noopener" aria-label="LinkedIn">
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-linkedin" />
                </svg>
              </a>
              {' '}
              <a href="https://github.com/sheri1189" className="pf-icon" target="_blank" rel="noopener" aria-label="GitHub">
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-github" />
                </svg>
              </a>
            </div>
          </article>
        </div>
        <div className="about-copy">
          <span className="eyebrow" data-reveal="">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-user" />
            </svg>
            06 / About
          </span>
          <h2 className="section-title" data-split="">
            A software engineer who builds AI that ships.
          </h2>
          <p className="lead" data-reveal="">
            I'm Shaharyar Ahmad, a BS Computer Science graduate (2020 to 2024) and full-stack engineer. Since 2023 I've worked at Centum Logics, building AI products, automations and the web apps around them. Before that I was a Laravel developer at Techvisto.
          </p>
          <p className="lead" data-reveal="">
            My focus is practical AI engineering: agents, automations and LLM features inside real products, built on proper full-stack foundations. I turn requirements into clear tasks, build them and take care of deployment.
          </p>
          <ul className="about-points" data-stagger="">
            <li>
              <span>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-target" />
                </svg>
              </span>
              <div>
                <b>
                  Clear scope
                </b>
                <small>
                  Requirements become tasks with owners and dates.
                </small>
              </div>
            </li>
            <li>
              <span>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-rocket" />
                </svg>
              </span>
              <div>
                <b>
                  End-to-end delivery
                </b>
                <small>
                  Build, deploy and keep it running.
                </small>
              </div>
            </li>
            <li>
              <span>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-shield-check" />
                </svg>
              </span>
              <div>
                <b>
                  Human in the loop
                </b>
                <small>
                  Approval gates on sensitive actions.
                </small>
              </div>
            </li>
            <li>
              <span>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-handshake" />
                </svg>
              </span>
              <div>
                <b>
                  Collaborative
                </b>
                <small>
                  Regular demos and honest updates.
                </small>
              </div>
            </li>
          </ul>
          <div className="stats" data-stagger="">
            <div className="stat">
              <b data-count="4" data-suffix="+">
                0
              </b>
              <span>
                Years of experience
              </span>
            </div>
            <div className="stat">
              <b data-count="13">
                0
              </b>
              <span>
                Automations built
              </span>
            </div>
            <div className="stat">
              <b data-count="6">
                0
              </b>
              <span>
                Case studies
              </span>
            </div>
            <div className="stat">
              <b data-count="84">
                0
              </b>
              <span>
                Tools in PDFNova
              </span>
            </div>
          </div>
          <div className="about-cta" data-reveal="">
            <a href="#contact" className="btn btn-primary magnetic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-mail" />
              </svg>
              <span>
                Start a project
              </span>
            </a>
            {' '}
            <a href="#work" className="btn btn-ghost magnetic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-briefcase" />
              </svg>
              <span>
                View case studies
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
