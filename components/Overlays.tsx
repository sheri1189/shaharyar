import type { CSSProperties } from 'react';

export default function Overlays() {
  return (
    <>
    <button className="to-top" aria-label="Back to top">
      <svg className="ic" aria-hidden="true" focusable="false">
        <use href="#i-arrow-up" />
      </svg>
    </button>
    <div className="toast" role="status" aria-live="polite" />
    <dialog id="case-modal" className="case-modal" aria-labelledby="case-title">
      <div className="case-shell">
        <button className="case-close" aria-label="Close case study">
          <svg className="ic" aria-hidden="true" focusable="false">
            <use href="#i-x" />
          </svg>
        </button>
        <div id="case-body" />
      </div>
    </dialog>
    </>
  );
}
