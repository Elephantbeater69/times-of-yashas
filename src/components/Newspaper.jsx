import { useCallback, useEffect, useRef, useState } from "react";
import { pages } from "../pages/index.jsx";
import Page from "./Page.jsx";

// Paper model: sheet k has page 2k+1 on its front and page 2k+2 on its back.
// t = number of sheets turned over to the left (0 = closed front page, SHEETS = closed back page).
const N = pages.length;
const SHEETS = N / 2;
const ZOOM = 2.4; // magnification inside the lens
const LD = 220; // lens diameter in px (keep in sync with --LD in the CSS)
const FLIP_MS = 1000; // keep in sync with --FLIP in the CSS
const pageAt = (n) => (n >= 1 && n <= N ? n : null);

function Book({ t, flip, interactive, onTurn, lensOn, onLensDown }) {
  let L, R, flipper = null;
  if (!flip) {
    L = pageAt(2 * t);
    R = pageAt(2 * t + 1);
  } else if (flip.to > flip.from) {
    // turning forward: the right page swings over the spine and lands on the left
    const a = flip.from, b = flip.to;
    L = pageAt(2 * a);
    R = pageAt(2 * b + 1);
    flipper = { front: 2 * a + 1, back: 2 * a + 2, cls: "fwd" };
  } else {
    // turning back: the left page swings over the spine and lands on the right
    const a = flip.from, b = flip.to;
    L = pageAt(2 * b);
    R = pageAt(2 * a + 1);
    flipper = { front: 2 * b + 1, back: 2 * b + 2, cls: "back" };
  }
  const mk = (n, side) =>
    n && (
      <Page n={n} side={side} delta={side === "left" ? -1 : 1} interactive={interactive} onTurn={onTurn} lensOn={lensOn} onLensDown={onLensDown} />
    );
  return (
    <div className="book">
      <div className="slot l">{mk(L, "left")}</div>
      <div className="slot r">{mk(R, "right")}</div>
      {flipper && (
        <>
          <div className={`cast ${flipper.cls}`} />
          <div className={`flipper ${flipper.cls}`}>
            <div className="face front"><Page n={flipper.front} side="right" interactive={false} /></div>
            <div className="face back"><Page n={flipper.back} side="left" interactive={false} /></div>
          </div>
        </>
      )}
    </div>
  );
}

export default function Newspaper() {
  const [t, setT] = useState(0);
  const [flip, setFlip] = useState(null);
  const [lens, setLens] = useState({ on: false, x: 0, y: 0 });
  const frame = useRef(null);
  const reduce = useRef(typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);

  const turn = useCallback(
    (delta) => {
      if (lens.on || flip) return; // no turning while reading with the lens or mid-turn
      const to = t + delta;
      if (to < 0 || to > SHEETS) return;
      if (reduce.current) return setT(to);
      setFlip({ from: t, to });
      setTimeout(() => {
        setT(to);
        setFlip(null);
      }, FLIP_MS);
    },
    [t, flip, lens.on]
  );

  const lensDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (lens.on) return setLens((l) => ({ ...l, on: false }));
    setLens({ on: true, x: e.clientX ?? innerWidth / 2, y: e.clientY ?? innerHeight / 2 });
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setLens((l) => ({ ...l, on: false }));
      if (e.key === "ArrowRight") turn(1);
      if (e.key === "ArrowLeft") turn(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [turn]);

  useEffect(() => {
    if (!lens.on) return;
    const move = (e) => setLens((l) => ({ ...l, x: e.clientX, y: e.clientY }));
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [lens.on]);

  // closed front or back page slides to the middle of the screen
  const target = flip ? flip.to : t;
  const shift = target === 0 ? -0.5 : target === SHEETS ? 0.5 : 0;
  const rect = lens.on && frame.current ? frame.current.getBoundingClientRect() : null;

  return (
    <>
      <div className="stage">
        <div className="shifter" style={{ transform: `translateX(calc(var(--PW) * ${shift}))` }}>
          <div
            ref={frame}
            className={`book-frame ${lens.on ? "lens-on" : ""}`}
            onPointerDown={(e) => lens.on && setLens((l) => ({ ...l, x: e.clientX, y: e.clientY }))}
          >
            <Book t={t} flip={flip} interactive onTurn={turn} lensOn={lens.on} onLensDown={lensDown} />
          </div>
        </div>
      </div>

      {rect && (
        <div className="lens" style={{ left: lens.x - LD / 2, top: lens.y - LD / 2 }} aria-hidden="true">
          <div className="lens-glass">
            <div
              className="lens-clone"
              style={{
                width: rect.width,
                height: rect.height,
                left: LD / 2 - (lens.x - rect.left) * ZOOM,
                top: LD / 2 - (lens.y - rect.top) * ZOOM,
                transform: `scale(${ZOOM})`,
              }}
            >
              <Book t={t} interactive={false} lensOn />
            </div>
          </div>
        </div>
      )}

      {t === 0 && !flip && !lens.on && (
        <p className="hint">Click the page to open &middot; drag the magnifying glass over text to read</p>
      )}
    </>
  );
}
