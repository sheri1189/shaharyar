import type { CSSProperties } from 'react';

export default function Stack() {
  return (
    <>
    <section id="stack" className="section section-glass" data-scene="">
      <div className="section-bg" style={{"--bg-img": "url(/bg/grid.svg)"} as CSSProperties} aria-hidden="true" />
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-blocks" />
            </svg>
            05 / Stack
          </span>
          <h2 className="section-title" data-split="">
            The tools I reach for.
          </h2>
        </div>
        <div className="grid-stack" data-stagger="">
          <div className="card">
            <h3>
              <span className="h-ic">
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-brain-circuit" />
                </svg>
              </span>
              AI and automation
            </h3>
            <ul className="stack-list big">
              <li>
                <svg className="ic ic-line" aria-hidden="true" focusable="false">
                  <use href="#b-openai" />
                </svg>
                OpenAI
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-claude" />
                </svg>
                Claude
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-googlegemini" />
                </svg>
                Gemini
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-n8n" />
                </svg>
                n8n
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-langchain" />
                </svg>
                LangChain
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-book-open" />
                </svg>
                RAG
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-mic" />
                </svg>
                Voice AI
              </li>
            </ul>
          </div>
          <div className="card">
            <h3>
              <span className="h-ic">
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-layout-dashboard" />
                </svg>
              </span>
              Frontend
            </h3>
            <ul className="stack-list big">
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
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-javascript" />
                </svg>
                JavaScript
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-html5" />
                </svg>
                HTML and CSS
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-tailwindcss" />
                </svg>
                Tailwind
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-expo" />
                </svg>
                React Native
              </li>
            </ul>
          </div>
          <div className="card">
            <h3>
              <span className="h-ic">
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-server" />
                </svg>
              </span>
              Backend
            </h3>
            <ul className="stack-list big">
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-python" />
                </svg>
                Python
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-fastapi" />
                </svg>
                FastAPI
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-flask" />
                </svg>
                Flask
              </li>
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
                  <use href="#b-nodedotjs" />
                </svg>
                Node.js
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-plug" />
                </svg>
                REST APIs
              </li>
            </ul>
          </div>
          <div className="card">
            <h3>
              <span className="h-ic">
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-database" />
                </svg>
              </span>
              Data and hosting
            </h3>
            <ul className="stack-list big">
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-supabase" />
                </svg>
                Supabase
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-postgresql" />
                </svg>
                PostgreSQL
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-mysql" />
                </svg>
                MySQL
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-cloud" />
                </svg>
                VPS
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-nginx" />
                </svg>
                Nginx
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-pm2" />
                </svg>
                PM2
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-git" />
                </svg>
                Git
              </li>
            </ul>
          </div>
          <div className="card">
            <h3>
              <span className="h-ic">
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-shopping-cart" />
                </svg>
              </span>
              CMS and commerce
            </h3>
            <ul className="stack-list big">
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-shopify" />
                </svg>
                Shopify
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-wordpress" />
                </svg>
                WordPress
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-elementor" />
                </svg>
                Elementor
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-stripe" />
                </svg>
                Stripe
              </li>
            </ul>
          </div>
          <div className="card">
            <h3>
              <span className="h-ic">
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-plug" />
                </svg>
              </span>
              Integrations
            </h3>
            <ul className="stack-list big">
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-whatsapp" />
                </svg>
                WhatsApp Cloud API
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-telegram" />
                </svg>
                Telegram bots
              </li>
              <li>
                <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                  <use href="#b-ebay" />
                </svg>
                eBay API
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#i-link-2" />
                </svg>
                Webhooks
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
