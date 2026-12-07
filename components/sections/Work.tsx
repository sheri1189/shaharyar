import type { CSSProperties } from 'react';

export default function Work() {
  return (
    <>
    <section id="work" className="section" data-scene="">
      <div className="section-bg bg-strong" style={{"--bg-img": "url(/bg/circuit.svg)"} as CSSProperties} aria-hidden="true" />
      <div className="container">
        <div className="section-head split-head">
          <div>
            <span className="eyebrow" data-reveal="">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-briefcase" />
              </svg>
              02 / Selected work
            </span>
            <h2 className="section-title" data-split="">
              Products and agents I've built, with the story behind each.
            </h2>
          </div>
          <p className="head-note" data-reveal="">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-lightbulb" />
            </svg>
            Open any project to read the case study: the problem, what I built and how it turned out.
          </p>
        </div>
        <div className="filters" role="tablist" aria-label="Filter projects" data-reveal="">
          <button className="filter is-active" role="tab" aria-selected="true" data-filter="all">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-layers" />
            </svg>
            {"All "}
            <b>
              6
            </b>
          </button>
          {' '}
          <button className="filter" role="tab" aria-selected="false" data-filter="ai">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-bot" />
            </svg>
            {"AI agents "}
            <b>
              2
            </b>
          </button>
          {' '}
          <button className="filter" role="tab" aria-selected="false" data-filter="saas">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-boxes" />
            </svg>
            {"SaaS "}
            <b>
              2
            </b>
          </button>
          {' '}
          <button className="filter" role="tab" aria-selected="false" data-filter="automation">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-workflow" />
            </svg>
            {"Automation "}
            <b>
              1
            </b>
          </button>
          {' '}
          <button className="filter" role="tab" aria-selected="false" data-filter="mobile">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-smartphone" />
            </svg>
            {"Mobile "}
            <b>
              1
            </b>
          </button>
        </div>
        <ul className="grid-work" id="work-grid">
          <li className="work-item" data-filter="ai">
            <article className="card project tilt" data-case="phonatic">
              <div className="pv pv-voice">
                <span className="pill">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-phone-call" />
                  </svg>
                  Incoming call
                </span>
                <div className="wave" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <span className="bubble left">
                  Hi, my boiler stopped working.
                </span>
                <span className="bubble right">
                  I can book you in. Does tomorrow morning work?
                </span>
              </div>
              <div className="project-body">
                <div className="project-top">
                  <span className="tag">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-phone-call" />
                    </svg>
                    Voice AI
                  </span>
                  <span className="num">
                    01
                  </span>
                </div>
                <h3>
                  PhonaticAgent
                </h3>
                <p>
                  A multi-tenant AI receptionist that answers, books and escalates calls for home-service businesses.
                </p>
                <ul className="stack-list">
                  <li>
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-mic" />
                    </svg>
                    Voice AI
                  </li>
                  <li>
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-python" />
                    </svg>
                    Python
                  </li>
                  <li>
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-brain-circuit" />
                    </svg>
                    LLM summaries
                  </li>
                </ul>
                <button type="button" className="case-btn" data-open="phonatic" aria-label="Open case study: PhonaticAgent">
                  <span>
                    View case study
                  </span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </button>
              </div>
            </article>
          </li>
          <li className="work-item" data-filter="ai">
            <article className="card project tilt" data-case="knowledge">
              <div className="pv pv-chat">
                <span className="bubble right">
                  What is your refund policy?
                </span>
                <span className="bubble left">
                  Refunds are accepted within the period stated in your policy document.
                </span>
                <span className="source">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-file-text" />
                  </svg>
                  Source: uploaded document
                </span>
              </div>
              <div className="project-body">
                <div className="project-top">
                  <span className="tag">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-book-open" />
                    </svg>
                    RAG
                  </span>
                  <span className="num">
                    02
                  </span>
                </div>
                <h3>
                  Knowledge Assistant
                </h3>
                <p>
                  A self-serve RAG chatbot platform that answers only from your own documents and website.
                </p>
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
                </ul>
                <button type="button" className="case-btn" data-open="knowledge" aria-label="Open case study: Knowledge Assistant">
                  <span>
                    View case study
                  </span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </button>
              </div>
            </article>
          </li>
          <li className="work-item" data-filter="saas">
            <article className="card project tilt" data-case="pdfnova">
              <div className="pv pv-tools">
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-git-merge" />
                  </svg>
                  Merge
                </span>
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-split" />
                  </svg>
                  Split
                </span>
                <span className="hot">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-minimize-2" />
                  </svg>
                  Compress
                </span>
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-scan-text" />
                  </svg>
                  OCR
                </span>
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-repeat" />
                  </svg>
                  Convert
                </span>
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-pen-line" />
                  </svg>
                  Sign
                </span>
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-rotate-cw" />
                  </svg>
                  Rotate
                </span>
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-sparkles" />
                  </svg>
                  AI Summary
                </span>
              </div>
              <div className="project-body">
                <div className="project-top">
                  <span className="tag">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-file-stack" />
                    </svg>
                    Platform
                  </span>
                  <span className="num">
                    03
                  </span>
                </div>
                <h3>
                  PDFNova
                </h3>
                <p>
                  A free document platform with 84 tools, chainable workflows, AI tools and a public REST API.
                </p>
                <ul className="stack-list">
                  <li>
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-nextdotjs" />
                    </svg>
                    Next.js
                  </li>
                  <li>
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-react" />
                    </svg>
                    React
                  </li>
                  <li>
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-typescript" />
                    </svg>
                    TypeScript
                  </li>
                </ul>
                <button type="button" className="case-btn" data-open="pdfnova" aria-label="Open case study: PDFNova">
                  <span>
                    View case study
                  </span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </button>
              </div>
            </article>
          </li>
          <li className="work-item" data-filter="saas">
            <article className="card project tilt" data-case="prebuilt">
              <div className="pv pv-bars">
                <span className="badge-ic">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-shopping-cart" />
                  </svg>
                </span>
                <span style={{"--h": "38%"} as CSSProperties} />
                <span style={{"--h": "60%"} as CSSProperties} />
                <span style={{"--h": "48%"} as CSSProperties} />
                <span className="hot" style={{"--h": "78%"} as CSSProperties} />
                <span style={{"--h": "64%"} as CSSProperties} />
                <span className="hot" style={{"--h": "94%"} as CSSProperties} />
              </div>
              <div className="project-body">
                <div className="project-top">
                  <span className="tag">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-shopping-cart" />
                    </svg>
                    SaaS
                  </span>
                  <span className="num">
                    04
                  </span>
                </div>
                <h3>
                  PrebuiltProfit
                </h3>
                <p>
                  A multi-tenant Shopify SaaS covering orders, inventory, tracking, support, SEO and profit.
                </p>
                <ul className="stack-list">
                  <li>
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-laravel" />
                    </svg>
                    PHP Laravel
                  </li>
                  <li>
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-mysql" />
                    </svg>
                    MySQL
                  </li>
                  <li>
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-shopify" />
                    </svg>
                    Shopify Admin API
                  </li>
                </ul>
                <button type="button" className="case-btn" data-open="prebuilt" aria-label="Open case study: PrebuiltProfit">
                  <span>
                    View case study
                  </span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </button>
              </div>
            </article>
          </li>
          <li className="work-item" data-filter="mobile">
            <article className="card project tilt" data-case="dudu">
              <div className="pv pv-phone">
                <div className="phone">
                  <i className="mic">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-mic" />
                    </svg>
                  </i>
                  <small>
                    Listening
                  </small>
                </div>
                <div className="rows">
                  <span>
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-trending-up" />
                    </svg>
                    Income: tea shop sales
                  </span>
                  <span>
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-wallet" />
                    </svg>
                    Expense: stock purchase
                  </span>
                </div>
              </div>
              <div className="project-body">
                <div className="project-top">
                  <span className="tag">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-smartphone" />
                    </svg>
                    Mobile app
                  </span>
                  <span className="num">
                    05
                  </span>
                </div>
                <h3>
                  Dudu
                </h3>
                <p>
                  A voice-first iOS and Android app for logging income and expenses by speaking.
                </p>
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
                      <use href="#b-python" />
                    </svg>
                    Python
                  </li>
                </ul>
                <button type="button" className="case-btn" data-open="dudu" aria-label="Open case study: Dudu">
                  <span>
                    View case study
                  </span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </button>
              </div>
            </article>
          </li>
          <li className="work-item" data-filter="automation">
            <article className="card project tilt" data-case="cod">
              <div className="pv pv-flow">
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-shopping-cart" />
                  </svg>
                  Order
                </span>
                <i />
                <span className="hot">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-gauge" />
                  </svg>
                  Risk score
                </span>
                <i />
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-message-circle" />
                  </svg>
                  Confirm
                </span>
                <i />
                <span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-package-check" />
                  </svg>
                  Ship
                </span>
              </div>
              <div className="project-body">
                <div className="project-top">
                  <span className="tag">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-workflow" />
                    </svg>
                    Automation
                  </span>
                  <span className="num">
                    06
                  </span>
                </div>
                <h3>
                  COD Store Autopilot
                </h3>
                <p>
                  A 53-step n8n system that stops fake and returned cash-on-delivery orders before dispatch.
                </p>
                <ul className="stack-list">
                  <li>
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-n8n" />
                    </svg>
                    n8n
                  </li>
                  <li>
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-googlegemini" />
                    </svg>
                    Gemini API
                  </li>
                  <li>
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-whatsapp" />
                    </svg>
                    WhatsApp Cloud API
                  </li>
                </ul>
                <button type="button" className="case-btn" data-open="cod" aria-label="Open case study: COD Store Autopilot">
                  <span>
                    View case study
                  </span>
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </button>
              </div>
            </article>
          </li>
        </ul>
      </div>
    </section>
    </>
  );
}
