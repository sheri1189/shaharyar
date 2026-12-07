import type { CSSProperties } from 'react';

export default function Featured() {
  return (
    <>
    <section id="featured" className="section section-glass" data-scene="">
      <div className="section-bg" style={{"--bg-img": "url(/bg/mesh.svg)"} as CSSProperties} aria-hidden="true" />
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-sparkles" />
            </svg>
            Featured builds
          </span>
          <h2 className="section-title" data-split="">
            A mobile app and a RAG assistant, up close.
          </h2>
        </div>
        <article className="spot">
          <div className="spot-copy" data-reveal="">
            <span className="spot-tag">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-smartphone" />
              </svg>
              Mobile app · iOS and Android
            </span>
            <h3>
              Dudu: say it once, it's logged.
            </h3>
            <p className="lead">
              {"A voice-first income and expense tracker. Tap the mic, say \"I spent 20 on coffee yesterday\" and Dudu saves the amount, date and category, then confirms out loud."}
            </p>
            <ul className="spot-points">
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                Several entries in one sentence, with short follow-up questions when input is unclear
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                {"8 languages and 10 currencies, with \"Save directly\" or \"Ask first\" mode and a 10-second undo"}
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                All totals come from the database, never from the AI
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                One React Native codebase, ready for the app stores
              </li>
            </ul>
            <ul className="stack-list">
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-expo" />
                </svg>
                React Native (Expo)
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-typescript" />
                </svg>
                TypeScript
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-flask" />
                </svg>
                Flask
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-mysql" />
                </svg>
                MySQL
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-mic" />
                </svg>
                Whisper STT
              </li>
            </ul>
            <div className="spot-cta">
              <button type="button" className="btn btn-primary magnetic" data-open-case="dudu">
                <span>
                  Read the case study
                </span>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-arrow-right" />
                </svg>
              </button>
            </div>
          </div>
          <div className="spot-visual" aria-hidden="true">
            <div className="phone-stack">
              <div className="phone-dev p-back">
                <div className="p-screen">
                  <div className="p-head">
                    <b>
                      Entries
                    </b>
                    <span>
                      <svg className="ic" aria-hidden="true" focusable="false">
                        <use href="#i-search" />
                      </svg>
                    </span>
                  </div>
                  <div className="p-day">
                    <span>
                      Today
                    </span>
                    <em>
                      -$24.50
                    </em>
                  </div>
                  <div className="p-row">
                    <i>
                      <svg className="ic" aria-hidden="true" focusable="false">
                        <use href="#i-mic" />
                      </svg>
                    </i>
                    <span>
                      Coffee
                    </span>
                    <b className="neg">
                      -$20.00
                    </b>
                  </div>
                  <div className="p-row">
                    <i>
                      <svg className="ic" aria-hidden="true" focusable="false">
                        <use href="#i-truck" />
                      </svg>
                    </i>
                    <span>
                      Taxi
                    </span>
                    <b className="neg">
                      -$4.50
                    </b>
                  </div>
                  <div className="p-day">
                    <span>
                      Yesterday
                    </span>
                    <em>
                      +$180.00
                    </em>
                  </div>
                  <div className="p-row">
                    <i>
                      <svg className="ic" aria-hidden="true" focusable="false">
                        <use href="#i-wallet" />
                      </svg>
                    </i>
                    <span>
                      Client payment
                    </span>
                    <b className="pos">
                      +$200.00
                    </b>
                  </div>
                  <div className="p-row">
                    <i>
                      <svg className="ic" aria-hidden="true" focusable="false">
                        <use href="#i-shopping-cart" />
                      </svg>
                    </i>
                    <span>
                      Groceries
                    </span>
                    <b className="neg">
                      -$20.00
                    </b>
                  </div>
                  <div className="p-day">
                    <span>
                      Mon, Dec 1
                    </span>
                    <em>
                      -$62.00
                    </em>
                  </div>
                  <div className="p-row">
                    <i>
                      <svg className="ic" aria-hidden="true" focusable="false">
                        <use href="#i-mic" />
                      </svg>
                    </i>
                    <span>
                      Internet bill
                    </span>
                    <b className="neg">
                      -$62.00
                    </b>
                  </div>
                </div>
              </div>
              <div className="phone-dev p-front">
                <div className="p-notch" />
                <div className="p-screen">
                  <div className="p-head">
                    <b>
                      Dudu
                    </b>
                    <span>
                      December
                    </span>
                  </div>
                  <div className="p-sum">
                    <div>
                      <small>
                        Income
                      </small>
                      <b className="pos">
                        $2,480
                      </b>
                    </div>
                    <div>
                      <small>
                        Expense
                      </small>
                      <b className="neg">
                        $1,126
                      </b>
                    </div>
                    <div>
                      <small>
                        Balance
                      </small>
                      <b>
                        $1,354
                      </b>
                    </div>
                  </div>
                  <div className="p-talk">
                    <div className="p-transcript">
                      <span>
                        {"\"I spent 20 on coffee yesterday\""}
                      </span>
                    </div>
                    <div className="p-mic">
                      <i className="ring" />
                      <i className="ring r2" />
                      <span>
                        <svg className="ic" aria-hidden="true" focusable="false">
                          <use href="#i-mic" />
                        </svg>
                      </span>
                    </div>
                    <div className="p-wave">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    <small className="p-hint">
                      Tap and speak
                    </small>
                  </div>
                  <div className="p-saved">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-check" />
                    </svg>
                    Saved: Coffee, $20, Food
                  </div>
                  <div className="p-type">
                    Type instead
                  </div>
                </div>
              </div>
              <span className="float-chip chip-a">
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-languages" />
                </svg>
                8 languages
              </span>
              {' '}
              <span className="float-chip chip-b">
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-circle-dollar-sign" />
                </svg>
                10 currencies
              </span>
            </div>
          </div>
        </article>
        <article className="spot reverse">
          <div className="spot-visual" aria-hidden="true">
            <div className="browser">
              <div className="b-bar">
                <i />
                <i />
                <i />
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-lock" />
                  </svg>
                  your-website.com/support
                </span>
              </div>
              <div className="b-body">
                <aside className="b-src">
                  <h5>
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-database" />
                    </svg>
                    Knowledge sources
                  </h5>
                  <ul>
                    <li>
                      <svg className="ic" aria-hidden="true" focusable="false">
                        <use href="#i-file-text" />
                      </svg>
                      <span>
                        pricing.pdf
                      </span>
                      <em>
                        Indexed
                      </em>
                    </li>
                    <li>
                      <svg className="ic" aria-hidden="true" focusable="false">
                        <use href="#i-file-text" />
                      </svg>
                      <span>
                        returns-policy.docx
                      </span>
                      <em>
                        Indexed
                      </em>
                    </li>
                    <li>
                      <svg className="ic" aria-hidden="true" focusable="false">
                        <use href="#i-file-text" />
                      </svg>
                      <span>
                        faq.csv
                      </span>
                      <em>
                        Indexed
                      </em>
                    </li>
                    <li>
                      <svg className="ic" aria-hidden="true" focusable="false">
                        <use href="#i-globe" />
                      </svg>
                      <span>
                        Website, 30 pages
                      </span>
                      <em className="busy">
                        Indexing
                      </em>
                    </li>
                  </ul>
                </aside>
                <div className="b-chat">
                  <div className="b-msg user">
                    What is your returns policy?
                  </div>
                  <div className="b-msg bot">
                    Returns are accepted within the window stated in your policy document.
                  </div>
                  <span className="src-chip">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-file-text" />
                    </svg>
                    Source: returns-policy.docx
                  </span>
                  <div className="b-msg user">
                    Do you ship to Canada?
                  </div>
                  <div className="b-msg bot warn">
                    I could not find this in the documents. I've logged your question and a team member will follow up.
                  </div>
                </div>
              </div>
              <div className="b-flow">
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-upload" />
                  </svg>
                  Upload
                </span>
                <i />
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-split" />
                  </svg>
                  Chunk
                </span>
                <i />
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-database" />
                  </svg>
                  Embed
                </span>
                <i />
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-search" />
                  </svg>
                  Retrieve
                </span>
                <i />
                <span className="hot">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-message-square" />
                  </svg>
                  Answer
                </span>
              </div>
            </div>
          </div>
          <div className="spot-copy" data-reveal="">
            <span className="spot-tag">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-book-open" />
              </svg>
              RAG chatbot platform
            </span>
            <h3>
              Knowledge Assistant: answers only from your content.
            </h3>
            <p className="lead">
              Upload documents or a website, test the assistant, brand it and add it to any site with one script tag. It never guesses: if nothing matches, it says so and offers a human follow-up.
            </p>
            <ul className="spot-points">
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                PDF, DOCX, CSV and XLSX up to 10 MB, plus a crawler for up to 30 pages
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                Branding, tone presets, pre-chat lead form and CSV export
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                Human handoff queue and insights on unanswered questions
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                Embeddable widget with a one-line install
              </li>
            </ul>
            <ul className="stack-list">
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-book-open" />
                </svg>
                RAG pipeline
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-database" />
                </svg>
                Vector search
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-brain-circuit" />
                </svg>
                LLM
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-javascript" />
                </svg>
                Widget
              </li>
            </ul>
            <div className="spot-cta">
              <button type="button" className="btn btn-primary magnetic" data-open-case="knowledge">
                <span>
                  Read the case study
                </span>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-arrow-right" />
                </svg>
              </button>
              {' '}
              <a href="https://adminassistant.reshortai.com" target="_blank" rel="noopener" className="btn btn-ghost magnetic">
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-external-link" />
                </svg>
                <span>
                  Open live product
                </span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
    </>
  );
}
