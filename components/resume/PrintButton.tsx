'use client';

export default function PrintButton() {
  return (
    <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.print()}>
      <svg className="ic" aria-hidden="true" focusable="false"><use href="#i-printer" /></svg>
      <span>Print</span>
    </button>
  );
}
