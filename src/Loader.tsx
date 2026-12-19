import { useEffect, useRef, useState } from "react";
import { CENTRE } from "./site";

const KEY = "padhaipoint-intro";
const SECONDS = 4.6;

/** Phones get the flat drawing, so they never download Three.js. */
const onPhone = () => !matchMedia("(min-width: 760px)").matches;

/** Show the intro once per visit, and not with reduced motion. Wide screens also need WebGL2. `?intro` forces it. */
function wantsIntro() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (!onPhone() && typeof WebGL2RenderingContext === "undefined") return false;
    if (new URLSearchParams(location.search).has("intro")) return true;
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

/** A graduation cap and books, drawn in chalk. */
function Flat() {
  return (
    <svg className="intro-chalk" viewBox="0 0 240 200" fill="none" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path className="draw d1" pathLength="1" stroke="#8fd3ff" d="M46 164 H198 V186 H46 Q38 175 46 164 M62 175 H186" />
      <path className="draw d2" pathLength="1" stroke="#ff9e9e" d="M56 140 H188 V164 H56 Q48 152 56 140 M72 152 H176" />
      <path className="draw d3" pathLength="1" stroke="#f5efe0" d="M120 30 L214 66 L120 102 L26 66 Z M70 84 V116 Q120 146 170 116 V84" />
      <path className="draw d4" pathLength="1" stroke="#f4d03f" d="M120 66 L190 78 V118 M190 118 l-9 18 h18 Z" />
    </svg>
  );
}

/** A full-screen intro: books and a cap come together, the name appears, and the page shows. */
export default function Loader() {
  const [open, setOpen] = useState(wantsIntro);
  const [flat] = useState(onPhone);
  const [ready, setReady] = useState(false);
  const host = useRef<HTMLDivElement>(null);

  const close = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode: the intro will just show again */
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("intro");
    let gone = false;
    let stop = () => {};
    let timer = 0;
    // The clock and the words start when there is something to see.
    const run = () => {
      setReady(true);
      timer = window.setTimeout(close, SECONDS * 1000);
    };
    if (flat) run();
    else
      import("./loader3d")
        .then(({ startLoader }) => {
          if (gone || !host.current) return;
          stop = startLoader(host.current);
          run();
        })
        .catch(close);
    return () => {
      gone = true;
      clearTimeout(timer);
      stop();
      html.classList.remove("intro");
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className={`intro-screen fixed inset-0 z-[100] text-white ${ready ? "go" : ""}`} role="status" aria-label={`Loading ${CENTRE.name}`}>
      <div ref={host} className={`absolute inset-0 grid place-items-center overflow-hidden ${flat ? "intro-flat" : ""}`} aria-hidden>
        {flat && <Flat />}
      </div>
      {ready && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[max(2rem,env(safe-area-inset-bottom))] px-4 text-center" aria-hidden>
          <p className="intro-name font-display text-6xl font-bold text-white sm:text-8xl">{CENTRE.name}</p>
          <p className="intro-tag text-xl sm:text-2xl">Learn it once. Keep it.</p>
        </div>
      )}
      <button type="button" onClick={close} className="btn btn-ghost absolute right-4 top-4">Skip</button>
    </div>
  );
}
