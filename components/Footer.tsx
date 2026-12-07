import type { CSSProperties } from 'react';

export default function Footer() {
  return (
    <>
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="logo-mark">
            S
          </span>
          <div>
            <b>
              Shaharyar Ahmad
            </b>
            <small>
              AI automation and full-stack developer
            </small>
          </div>
        </div>
        <ul className="socials" aria-label="Social links">
          <li>
            <a href="https://github.com/sheri1189" target="_blank" rel="noopener" aria-label="GitHub" className="magnetic">
              <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                <use href="#b-github" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/shaharyar-ahmad-0a0a80454" target="_blank" rel="noopener" aria-label="LinkedIn" className="magnetic">
              <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                <use href="#b-linkedin" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://wa.me/923244773876" target="_blank" rel="noopener" aria-label="WhatsApp" className="magnetic">
              <svg className="ic ic-brand" aria-hidden="true" focusable="false">
                <use href="#b-whatsapp" />
              </svg>
            </a>
          </li>
          <li>
            <a href="mailto:shaharyarahmad.tech@gmail.com" aria-label="Email" className="magnetic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-mail" />
              </svg>
            </a>
          </li>
        </ul>
        <span className="copy">
          {"© "}
          <span id="year" />
          {" Shaharyar Ahmad"}
        </span>
      </div>
    </footer>
    </>
  );
}
