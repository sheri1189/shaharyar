export default function Loader() {
  return (
    <div id="loader" className="loader" role="status" aria-live="polite" aria-label="Loading Shaharyar Ahmad portfolio">
      <div className="loader-stage">
        <div className="ld-sweep" aria-hidden="true" />
        <svg className="loader-ring" viewBox="0 0 280 280" aria-hidden="true">
          <defs>
            <path id="ld-path" d="M140,140 m-124,0 a124,124 0 1,1 248,0 a124,124 0 1,1 -248,0" />
          </defs>
          <g className="ld-text-spin">
            <text className="ld-text">
              <textPath href="#ld-path" textLength="774" lengthAdjust="spacing">
                {"SHAHARYAR AHMAD · SHAHARYAR AHMAD · SHAHARYAR AHMAD · "}
              </textPath>
            </text>
          </g>
          <g id="ld-ticks"></g>
          <circle className="ld-inner" cx="140" cy="140" r="76" />
          <circle className="ld-inner2" cx="140" cy="140" r="64" />
        </svg>
        <div className="loader-center">
          <span className="loader-mono">SA</span>
          <span className="loader-pct">
            <b id="loader-pct">0</b>
            <i>%</i>
          </span>
        </div>
      </div>
      <p className="loader-name" data-text="Shaharyar Ahmad">Shaharyar Ahmad</p>
      <p className="loader-sub">
        {"AI Automation "}
        <i />
        {" Full-Stack Engineer"}
      </p>
    </div>
  );
}
