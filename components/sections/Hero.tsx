import type { CSSProperties } from 'react';

export default function Hero() {
  return (
    <>
    <section className="hero" data-scene="">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-content">
          <span className="badge" data-hero="">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-sparkles" />
            </svg>
            Open to new projects and remote roles
          </span>
          <p className="hero-hello" data-hero="">
            {"Hi, I'm "}
            <b>
              Shaharyar Ahmad
            </b>
          </p>
          <h1 data-hero-title="">
            {"I build "}
            <span className="grad-text">
              AI agents
            </span>
            {" and software that actually ships."}
          </h1>
          <p className="role" data-hero="">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-terminal" />
            </svg>
            <span id="typed" className="typed" />
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="lead" data-hero="">
            Software engineer who puts digital workers on repetitive tasks: AI agents, voice and WhatsApp assistants, RAG chatbots and n8n automations, built on solid full-stack engineering.
          </p>
          <div className="hero-cta" data-hero="">
            <a href="#work" className="btn btn-primary magnetic">
              <span>
                See my work
              </span>
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-arrow-right" />
              </svg>
            </a>
            {' '}
            <a href="#contact" className="btn btn-ghost magnetic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-message-square" />
              </svg>
              <span>
                Let's talk
              </span>
            </a>
          </div>
          <ul className="chips" aria-label="Core technologies" data-hero="">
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
              <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                <use href="#b-nextdotjs" />
              </svg>
              Next.js
            </li>
            <li>
              <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                <use href="#b-fastapi" />
              </svg>
              FastAPI
            </li>
            <li>
              <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                <use href="#b-laravel" />
              </svg>
              Laravel
            </li>
            <li>
              <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                <use href="#b-supabase" />
              </svg>
              Supabase
            </li>
          </ul>
        </div>
        <div className="hero-floats" aria-hidden="true">
          <div className="float-card fc-1">
            <span className="fc-ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-phone-call" />
              </svg>
            </span>
            <div>
              <b>
                Voice agent
              </b>
              <small>
                Call booked for 9:30 AM
              </small>
            </div>
            <i className="fc-ok">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-check" />
              </svg>
            </i>
          </div>
          <div className="float-card fc-2">
            <span className="fc-ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-workflow" />
              </svg>
            </span>
            <div>
              <b>
                n8n workflow
              </b>
              <small>
                53 steps running
              </small>
            </div>
            <i className="live" />
          </div>
          <div className="float-card fc-3">
            <span className="fc-ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-book-open" />
              </svg>
            </span>
            <div>
              <b>
                RAG answer
              </b>
              <small>
                Source cited
              </small>
            </div>
            <i className="fc-ok">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-check" />
              </svg>
            </i>
          </div>
        </div>
      </div>
      <a href="#services" className="scroll-hint" aria-label="Scroll down">
        <span />
      </a>
    </section>
    </>
  );
}
