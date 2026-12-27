import { pages } from "../pages/index.jsx";

const today = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

function LensIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1.25em" height="1.25em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <circle cx="10" cy="10" r="6.5" />
      <path d="M15 15l6 6" />
    </svg>
  );
}

export default function Page({ n, side, delta, interactive, onTurn, lensOn, onLensDown }) {
  const { Body } = pages[n - 1];
  const showTitle = n === 1 || n === pages.length; // the masthead only appears on the first and last page
  const turn = interactive ? { onClick: () => onTurn(delta) } : {};
  return (
    <section className={`page ${side}`} {...turn}>
      <div className="bar">
        <span>Vol. I &middot; No. {n}</span>
        <span>{today}</span>
        <span className="pg">
          Page {n}
          {interactive ? (
            <button
              type="button"
              className={`lens-btn ${lensOn ? "on" : ""}`}
              aria-label="Magnifying glass: drag over text to zoom"
              aria-pressed={lensOn}
              onPointerDown={onLensDown}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onLensDown(e))}
            >
              <LensIcon />
            </button>
          ) : (
            <span className="lens-btn" aria-hidden="true"><LensIcon /></span>
          )}
        </span>
      </div>
      {showTitle && (
        <>
          <div className={`mast ${n === 1 ? "" : "sm"}`}>The Times of Yashas</div>
          <p className="tag">All the news that&rsquo;s fit to embarrass</p>
        </>
      )}
      <Body />
    </section>
  );
}
