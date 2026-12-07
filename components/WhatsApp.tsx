import type { CSSProperties } from 'react';

export default function WhatsApp() {
  return (
    <>
    <div className="wa" id="wa">
      <div className="wa-card" id="wa-card" role="dialog" aria-label="Chat on WhatsApp" hidden>
        <header className="wa-head">
          <span className="wa-av">
            S
          </span>
          <div>
            <b>
              Shaharyar Ahmad
            </b>
            <small>
              <i className="dot" />
              Usually replies within a day
            </small>
          </div>
          <button type="button" className="wa-x" aria-label="Close chat">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-x" />
            </svg>
          </button>
        </header>
        <div className="wa-body">
          <div className="wa-bubble">
            Hi, I'm Shaharyar. Tell me what you want to build or automate and I'll reply to you right here on WhatsApp.
          </div>
          <div className="wa-quick" aria-label="Quick starters">
            <a href="https://wa.me/923244773876?text=Hi%20Shaharyar%2C%20I%20need%20an%20AI%20agent%20or%20voice%20assistant." target="_blank" rel="noopener">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-bot" />
              </svg>
              I need an AI agent
            </a>
            {' '}
            <a href="https://wa.me/923244773876?text=Hi%20Shaharyar%2C%20I%20want%20to%20automate%20a%20workflow." target="_blank" rel="noopener">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-workflow" />
              </svg>
              Automate a workflow
            </a>
            {' '}
            <a href="https://wa.me/923244773876?text=Hi%20Shaharyar%2C%20I%20want%20to%20build%20a%20web%20or%20mobile%20app." target="_blank" rel="noopener">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-smartphone" />
              </svg>
              Build a web or mobile app
            </a>
          </div>
        </div>
        <a className="wa-start" href="https://wa.me/923244773876?text=Hi%20Shaharyar%2C%20I%20found%20your%20portfolio." target="_blank" rel="noopener">
          <svg className="ic ic-brand" aria-hidden="true" focusable="false">
            <use href="#b-whatsapp" />
          </svg>
          <span>
            Start chat
          </span>
          <svg className="ic" aria-hidden="true" focusable="false">
            <use href="#i-arrow-right" />
          </svg>
        </a>
      </div>
      <button type="button" className="wa-fab" id="wa-fab" aria-expanded="false" aria-controls="wa-card" aria-label="Chat on WhatsApp">
        <span className="wa-pulse" aria-hidden="true" />
        <svg className="ic ic-brand" aria-hidden="true" focusable="false">
          <use href="#b-whatsapp" />
        </svg>
        <span className="wa-label">
          Chat with me
        </span>
      </button>
    </div>
    </>
  );
}
