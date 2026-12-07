export default function Loader() {
  return (
    <div id="loader" className="loader" role="status" aria-live="polite" aria-label="Loading Shaharyar Ahmad portfolio">
      <div className="ld2">
        <svg className="ld2-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle className="ld2-track" cx="50" cy="50" r="49.6" />
          <circle id="ld-arc" className="ld2-arc" cx="50" cy="50" r="49.6" pathLength={100} />
        </svg>
        <div className="ld2-inner">
          <h2 className="ld2-name">Shaharyar Ahmad</h2>
          <p className="ld2-role">AI Automation and Full-Stack Engineer</p>
          <p className="ld2-count">
            <b id="loader-pct">0</b>
            <span>/</span>
            <b>100</b>
          </p>
        </div>
      </div>
      <div className="ld2-curve" aria-hidden="true" />
    </div>
  );
}
