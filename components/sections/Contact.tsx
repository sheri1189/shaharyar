import type { CSSProperties } from 'react';

export default function Contact() {
  return (
    <>
    <section id="contact" className="section" data-scene="">
      <div className="section-bg bg-strong" style={{"--bg-img": "url(/bg/mesh.svg)"} as CSSProperties} aria-hidden="true" />
      <div className="container">
        <div className="contact-panel" data-reveal="">
          <div className="contact-copy">
            <span className="eyebrow">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-send" />
              </svg>
              08 / Contact
            </span>
            <h2 className="section-title" data-split="">
              Have a repetitive process? Let's automate it.
            </h2>
            <p className="lead">
              Tell me what you need. I reply within a day.
            </p>
            <ul className="contact-links">
              <li>
                <a href="mailto:shaharyarahmad.tech@gmail.com">
                  <span className="cl-ic">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-mail" />
                    </svg>
                  </span>
                  <span>
                    <small>
                      Email
                    </small>
                    shaharyarahmad.tech@gmail.com
                  </span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/923244773876" target="_blank" rel="noopener">
                  <span className="cl-ic">
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-whatsapp" />
                    </svg>
                  </span>
                  <span>
                    <small>
                      WhatsApp and phone
                    </small>
                    +92 324 4773876
                  </span>
                </a>
              </li>
              <li>
                <a href="https://github.com/sheri1189" target="_blank" rel="noopener">
                  <span className="cl-ic">
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-github" />
                    </svg>
                  </span>
                  <span>
                    <small>
                      GitHub
                    </small>
                    github.com/sheri1189
                  </span>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/shaharyar-ahmad-0a0a80454" target="_blank" rel="noopener">
                  <span className="cl-ic">
                    <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                      <use href="#b-linkedin" />
                    </svg>
                  </span>
                  <span>
                    <small>
                      LinkedIn
                    </small>
                    shaharyar-ahmad-0a0a80454
                  </span>
                </a>
              </li>
            </ul>
          </div>
          <form className="form" id="contact-form" data-email="shaharyarahmad.tech@gmail.com" noValidate>
            <div className="field">
              <label htmlFor="f-name">
                Your name
              </label>
              <div className="input">
                <span className="in-ic">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-user" />
                  </svg>
                </span>
                <input id="f-name" type="text" name="name" placeholder="e.g. Sara Khan" required autoComplete="name" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-email">
                Email address
              </label>
              <div className="input">
                <span className="in-ic">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-mail" />
                  </svg>
                </span>
                <input id="f-email" type="email" name="email" placeholder="you@company.com" required autoComplete="email" />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="f-type">
                  Project type
                </label>
                <div className="input select">
                  <span className="in-ic">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-layers" />
                    </svg>
                  </span>
                  <select id="f-type" name="type">
                    <option value="AI agent or voice assistant">
                      AI agent or voice
                    </option>
                    <option value="n8n automation">
                      n8n automation
                    </option>
                    <option value="RAG chatbot">
                      RAG chatbot
                    </option>
                    <option value="Web app or SaaS">
                      Web app or SaaS
                    </option>
                    <option value="Ecommerce">
                      Ecommerce
                    </option>
                    <option value="Something else">
                      Something else
                    </option>
                  </select>
                  <span className="sel-arrow">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-chevron-down" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="field">
                <label htmlFor="f-budget">
                  Budget range
                </label>
                <div className="input select">
                  <span className="in-ic">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-wallet" />
                    </svg>
                  </span>
                  <select id="f-budget" name="budget">
                    <option value="Not sure yet">
                      Not sure yet
                    </option>
                    <option value="Under $500">
                      Under $500
                    </option>
                    <option value="$500 - $2,000">
                      $500 - $2,000
                    </option>
                    <option value="$2,000 - $5,000">
                      $2,000 - $5,000
                    </option>
                    <option value="$5,000+">
                      $5,000+
                    </option>
                  </select>
                  <span className="sel-arrow">
                    <svg className="ic" aria-hidden="true" focusable="false">
                      <use href="#i-chevron-down" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-msg">
                What do you want to build or automate?
              </label>
              <div className="input area">
                <span className="in-ic">
                  <svg className="ic" aria-hidden="true" focusable="false">
                    <use href="#i-message-square" />
                  </svg>
                </span>
                <textarea id="f-msg" name="message" rows={5} placeholder="Describe the process, the tools you use today and what a good result looks like." required></textarea>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-block magnetic">
              <span className="btn-label">
                Send message
              </span>
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-send" />
              </svg>
            </button>
            <p className="form-note">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-lock" />
              </svg>
              Your details are only used to reply to your message.
            </p>
          </form>
        </div>
      </div>
    </section>
    </>
  );
}
