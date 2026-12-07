import type { CSSProperties } from 'react';

export default function Services() {
  return (
    <>
    <section id="services" className="section section-glass" data-scene="">
      <div className="section-bg" style={{"--bg-img": "url(/bg/grid.svg)"} as CSSProperties} aria-hidden="true" />
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-layers" />
            </svg>
            01 / What I do
          </span>
          <h2 className="section-title" data-split="">
            AI that works, on software that holds up.
          </h2>
        </div>
        <div className="grid-services" data-stagger="">
          <article className="card span-3">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-bot" />
              </svg>
            </span>
            <h3>
              AI agents and voice assistants
            </h3>
            <p>
              Multi-step digital workers, website chatbots and voice or WhatsApp assistants that answer, book appointments and hand urgent cases to a human.
            </p>
            <ul className="mini-list">
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                Voice and phone
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                WhatsApp and web chat
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                Human handoff
              </li>
            </ul>
          </article>
          <article className="card span-3">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-workflow" />
              </svg>
            </span>
            <h3>
              Automation with n8n
            </h3>
            <p>
              Large workflows that connect your store, CRM and messaging tools, with LLM steps for scoring, classifying and replying.
            </p>
            <ul className="mini-list">
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                CRM and store sync
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                LLM decision steps
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-check" />
                </svg>
                Approval gates
              </li>
            </ul>
          </article>
          <article className="card span-2">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-book-open" />
              </svg>
            </span>
            <h3>
              Knowledge assistants
            </h3>
            <p>
              RAG chatbots that answer only from your documents or website.
            </p>
          </article>
          <article className="card span-2">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-layers" />
              </svg>
            </span>
            <h3>
              Web apps and SaaS
            </h3>
            <p>
              Multi-tenant products in Next.js, FastAPI and Laravel.
            </p>
          </article>
          <article className="card span-2">
            <span className="icon">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-shopping-cart" />
              </svg>
            </span>
            <h3>
              Ecommerce
            </h3>
            <p>
              Shopify and WordPress builds plus order and inventory automation.
            </p>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
