import type { CSSProperties } from 'react';

export default function Experience() {
  return (
    <>
    <section id="experience" className="section" data-scene="">
      <div className="section-bg" style={{"--bg-img": "url(/bg/topo.svg)"} as CSSProperties} aria-hidden="true" />
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-briefcase" />
            </svg>
            04 / Experience
          </span>
          <h2 className="section-title" data-split="">
            Where I've worked and what I've shipped.
          </h2>
        </div>
        <ol className="timeline">
          <span className="tl-line" aria-hidden="true">
            <i className="tl-progress" />
          </span>
          <li className="tl-item" data-reveal-side="">
            <span className="tl-dot">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-rocket" />
              </svg>
            </span>
            <article className="card tl-card">
              <header className="tl-head">
                <div>
                  <h3>
                    Full-Stack and AI Engineer
                  </h3>
                  <p className="tl-org">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-building-2" />
                    </svg>
                    Centum Logics
                  </p>
                </div>
                <span className="tl-date">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-calendar" />
                  </svg>
                  2023 — Present
                </span>
              </header>
              <ul className="tl-points">
                <li>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-check" />
                  </svg>
                  Build AI products and automations: voice receptionists, RAG chatbots, n8n workflows and LLM features inside real software.
                </li>
                <li>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-check" />
                  </svg>
                  Develop full-stack applications in Next.js and TypeScript on SQL databases, with Python services for the AI work.
                </li>
                <li>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-check" />
                  </svg>
                  Own features from requirements to deployment, including the products shown in the case studies above.
                </li>
              </ul>
              <ul className="stack-list">
                <li>
                  <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                    <use href="#b-nextdotjs" />
                  </svg>
                  Next.js
                </li>
                <li>
                  <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                    <use href="#b-typescript" />
                  </svg>
                  TypeScript
                </li>
                <li>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-database" />
                  </svg>
                  SQL
                </li>
                <li>
                  <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                    <use href="#b-n8n" />
                  </svg>
                  n8n
                </li>
                <li>
                  <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                    <use href="#b-python" />
                  </svg>
                  Python
                </li>
              </ul>
            </article>
          </li>
          <li className="tl-item" data-reveal-side="">
            <span className="tl-dot">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-code" />
              </svg>
            </span>
            <article className="card tl-card">
              <header className="tl-head">
                <div>
                  <h3>
                    Full-Stack Laravel Developer
                  </h3>
                  <p className="tl-org">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-building-2" />
                    </svg>
                    Techvisto
                  </p>
                </div>
                <span className="tl-date">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-calendar" />
                  </svg>
                  2022 — 2023
                </span>
              </header>
              <ul className="tl-points">
                <li>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-check" />
                  </svg>
                  Built and maintained web applications in Laravel and PHP, front to back.
                </li>
                <li>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-check" />
                  </svg>
                  Handled deployment and server setup for client projects.
                </li>
                <li>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-check" />
                  </svg>
                  Worked with Git and GitHub daily: branches, pull requests and releases.
                </li>
              </ul>
              <ul className="stack-list">
                <li>
                  <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                    <use href="#b-laravel" />
                  </svg>
                  Laravel
                </li>
                <li>
                  <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                    <use href="#b-php" />
                  </svg>
                  PHP
                </li>
                <li>
                  <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                    <use href="#b-mysql" />
                  </svg>
                  MySQL
                </li>
                <li>
                  <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                    <use href="#b-git" />
                  </svg>
                  Git
                </li>
                <li>
                  <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                    <use href="#b-github" />
                  </svg>
                  GitHub
                </li>
              </ul>
            </article>
          </li>
          <li className="tl-item" data-reveal-side="">
            <span className="tl-dot">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-graduation-cap" />
              </svg>
            </span>
            <article className="card tl-card">
              <header className="tl-head">
                <div>
                  <h3>
                    BS Computer Science (BSCS)
                  </h3>
                  <p className="tl-org">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-book-open" />
                    </svg>
                    Algorithms, databases, software engineering
                  </p>
                </div>
                <span className="tl-date">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-calendar" />
                  </svg>
                  2020 — 2024
                </span>
              </header>
              <ul className="tl-points">
                <li>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-check" />
                  </svg>
                  Strong fundamentals in data structures, databases and system design that sit under every project.
                </li>
              </ul>
            </article>
          </li>
        </ol>
      </div>
    </section>
    </>
  );
}
