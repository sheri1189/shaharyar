import type { CSSProperties } from 'react';

export default function Chrome() {
  return (
    <>
    <canvas id="bg-canvas" aria-hidden="true"></canvas>
    <div className="cursor-glow" aria-hidden="true" />
    <div className="progress" aria-hidden="true" />
    </>
  );
}
