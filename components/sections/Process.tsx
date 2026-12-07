import type { CSSProperties } from 'react';

export default function Process() {
  return (
    <>
    <section id="process" className="section section-glass" data-scene="">
      <div className="section-bg" style={{"--bg-img": "url(/bg/mesh.svg)"} as CSSProperties} aria-hidden="true" />
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#i-git-branch" />
            </svg>
            07 / Process
          </span>
          <h2 className="section-title" data-split="">
            Simple, transparent, on time.
          </h2>
        </div>
        <ol className="steps" data-stagger="">
          <li>
            <span className="step-ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-search-code" />
              </svg>
            </span>
            <b>
              01
            </b>
            <h3>
              Map the work
            </h3>
            <p>
              We find the repetitive tasks worth automating first.
            </p>
          </li>
          <li>
            <span className="step-ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-puzzle" />
              </svg>
            </span>
            <b>
              02
            </b>
            <h3>
              Prototype
            </h3>
            <p>
              A working version you can try before we commit further.
            </p>
          </li>
          <li>
            <span className="step-ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-plug" />
              </svg>
            </span>
            <b>
              03
            </b>
            <h3>
              Build and connect
            </h3>
            <p>
              Integrate with your existing tools, with regular demos.
            </p>
          </li>
          <li>
            <span className="step-ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#i-rocket" />
              </svg>
            </span>
            <b>
              04
            </b>
            <h3>
              Launch and improve
            </h3>
            <p>
              Go live, measure hours saved and keep refining.
            </p>
          </li>
        </ol>
      </div>
    </section>
    </>
  );
}
