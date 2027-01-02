import { Archivo, Bree_Serif, Bricolage_Grotesque, Caprasimo, Figtree, Fraunces, Instrument_Sans } from "next/font/google";
import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react";

// Farmily's own type (team final presentation, slide 9): Bricolage Grotesque for titles and
// numbers, Figtree for body and controls. The three brand looks use the display faces of the
// prototype's themes (Figma "Brand v3 / Pick a look"). Only these demos use them, and every
// project shares one route, so preloading would send them to all project pages;
// the browser fetches a face only when text in it is on screen.
const bricolage = Bricolage_Grotesque({ preload: false, subsets: ["latin"], variable: "--fm-head", weight: ["500", "600", "700"] });
const figtree = Figtree({ preload: false, subsets: ["latin"], variable: "--fm-body", weight: ["400", "500", "600"] });
const fraunces = Fraunces({ preload: false, subsets: ["latin"], variable: "--fm-fraunces", axes: ["SOFT", "opsz"] });
const caprasimo = Caprasimo({ preload: false, subsets: ["latin"], variable: "--fm-caprasimo", weight: "400" });
const archivo = Archivo({ preload: false, subsets: ["latin"], variable: "--fm-archivo", axes: ["wdth"] });
// Orchard warmth sets everything that is not the farm name in Instrument Sans.
const instrument = Instrument_Sans({ preload: false, subsets: ["latin"], variable: "--fm-instrument", weight: ["600"] });
// The first farmer dashboard (version 1, team final presentation slide 24) was set in a slab serif.
const bree = Bree_Serif({ preload: false, subsets: ["latin"], variable: "--fm-bree", weight: "400" });

// The frame every Farmily demo sits in: like the demos on emilkowal.ski, one real piece of the
// product rebuilt in code, centred on the page colour inside the usual hairline frame.
export function DemoStage({ children, label, id, tone }: { children: ReactNode; label: string; id?: string; tone?: "dark" }) {
  return (
    <div
      id={id}
      role="group"
      aria-label={label}
      className={`fm-stage${tone === "dark" ? " fm-stage-dark" : ""} ${bricolage.variable} ${figtree.variable} ${fraunces.variable} ${caprasimo.variable} ${archivo.variable} ${instrument.variable} ${bree.variable}`}
    >
      {children}
    </div>
  );
}

// Sprout, Farmily's AI, from the Figma component "Sprout" (Components v1 > Foundations, 14 × 16).
// Its looks are the component's variants: Center, Left, Right, Blink and Happy. On dark green the
// leaf turns light (Primary/300), as on the welcome screen, where the dark leaf disappeared.
export type Look = "Center" | "Left" | "Right" | "Blink" | "Happy";
// Sprout's eyes sit on a ball, so when it looks somewhere they ride round the surface: the face
// turns by a small angle, each eye moves along the sphere and flattens towards the rim, as a painted
// dot on a turning ball would. Flat colour, no shading. At rest the eyes are exactly the Figma ones.
const BALL = { x: 7, y: 8.68, r: 7 };
const EYES = [{ x: 5.76, y: 5.64 }, { x: 9.12, y: 5.64 }];
function eyeOnBall(e: { x: number; y: number }, yaw: number, pitch: number) {
  const px = e.x - BALL.x, py = e.y - BALL.y;
  const pz = Math.sqrt(BALL.r * BALL.r - px * px - py * py);
  const x1 = px * Math.cos(yaw) + pz * Math.sin(yaw);
  const z1 = -px * Math.sin(yaw) + pz * Math.cos(yaw);
  const y2 = py * Math.cos(pitch) + z1 * Math.sin(pitch);
  const z2 = -py * Math.sin(pitch) + z1 * Math.cos(pitch);
  // Flattening is measured against the resting eye, so the resting face stays round-eyed.
  const flat = Math.max(0.35, Math.min(1, z2 / pz));
  return { cx: BALL.x + x1, cy: BALL.y + y2, flat, angle: (Math.atan2(y2, x1) * 180) / Math.PI };
}

export function Sprout({ size = 16, look = "Center", leaf = "#074226", eyes }: { size?: number; look?: Look; leaf?: string; eyes?: { x: number; y: number } }) {
  // eyes: where it looks, -1 to 1 on each axis. Left and Right are the Figma variants' glance.
  const ax = eyes ? eyes.x : look === "Left" ? -0.45 : look === "Right" ? 0.45 : 0;
  const ay = eyes ? eyes.y : 0;
  // The eyes sit above the middle of the ball, so turning down carries them across its flattest
  // part and they travel much further than when turning up: looking down turns by less.
  const pos = EYES.map((e) => eyeOnBall(e, ax * 0.62, ay * (ay > 0 ? 0.26 : 0.5)));
  return (
    <svg aria-hidden width={(size * 14) / 16} height={size} viewBox="0 0 14 16" className="shrink-0 overflow-visible">
      <circle cx="7" cy="8.68" r="7" fill="#19A35A" />
      <path d="M6.72 3.08C6.72 1.12 8.12 0 10.36 0C10.36 1.96 8.96 3.08 6.72 3.08Z" fill={leaf} />
      {look === "Blink" ? (
        <g stroke="#FAFAFA" strokeWidth="0.7" strokeLinecap="round">
          {/* Blinking while looking: the closed eyes stay where the eyes were. */}
          <path d={pos.map((p) => `M${p.cx - 0.7 * p.flat} ${p.cy + 0.26}h${1.4 * p.flat}`).join("")} />
        </g>
      ) : look === "Happy" ? (
        <g stroke="#FAFAFA" strokeWidth="0.7" strokeLinecap="round" fill="none"><path d="M5.06 6.1q.7-1 1.4 0M8.42 6.1q.7-1 1.4 0" /></g>
      ) : (
        <g className="fm-eyes">
          {pos.map((p, i) => (
            // Placed with an SVG transform attribute: Safari put a CSS rotate's origin elsewhere,
            // so the open eyes sat further out than the closed ones and a blink jumped inwards.
            <ellipse key={i} className="fm-eye" rx={p.flat} ry={1} fill="#FAFAFA" transform={`translate(${p.cx} ${p.cy}) rotate(${p.angle})`} />
          ))}
        </g>
      )}
    </svg>
  );
}

// The leaf mark from the brand looks (Figma Icon/leaf, 20 × 20).
export function Leaf({ size = 20, color }: { size?: number; color: string }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round" className="fm-colour">
      <path d="M9.17 16.67a5.83 5.83 0 0 1-1-11.58c4.75-.92 6-1.36 7.66-3.42.84 1.66 1.67 3.48 1.67 6.66 0 4.59-3.98 8.34-8.33 8.34Z" />
      <path d="M1.67 17.5c0-2.5 1.54-4.47 4.23-5 2.02-.4 4.1-1.67 4.93-2.5" />
    </svg>
  );
}

// The loop from the Figma component's prototype: Sprout looks ahead, left, right, then blinks,
// so it seems to be watching. A blink is short; the glances hold. Off for reduced motion.
const LOOP: [Look, number][] = [["Center", 1400], ["Left", 900], ["Center", 700], ["Right", 900], ["Center", 1200], ["Blink", 140]];
export function useLookAround(on = true) {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (!on || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setK((n) => (n + 1) % LOOP.length), LOOP[k][1]);
    return () => window.clearTimeout(t);
  }, [on, k]);
  return on ? LOOP[k][0] : "Center";
}

// A demo that plays by itself: it starts when the phone is mostly on screen, loops, and stops when
// scrolled away. `film` sets the steps, each timed from the one before; `press` shows a button being
// tapped, then goes on. With reduced motion it only shows `rest` and does not move.
type Cue = { step: (ms: number, fn?: () => void) => void; press: (label: string, next: () => void) => void; setTap: (label: string | null) => void; again: () => void };
export function useFilm(film: (cue: Cue) => void, rest: () => void) {
  const root = useRef<HTMLDivElement>(null);
  const [tap, setTap] = useState<string | null>(null);
  const start = useEffectEvent(film);
  const show = useEffectEvent(rest);
  useEffect(() => {
    let timers: number[] = [];
    const clear = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };
    const play = () => {
      clear();
      setTap(null);
      let at = 0;
      const step: Cue["step"] = (ms, fn = () => {}) => timers.push(window.setTimeout(fn, (at += ms)));
      const press: Cue["press"] = (label, next) => {
        step(0, () => setTap(label));
        step(260, () => setTap(null));
        step(160, next);
      };
      start({ step, press, setTap, again: play });
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? (still ? show() : play()) : clear()), { threshold: 0.6 });
    if (root.current) io.observe(root.current);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);
  return { root, tap };
}

// One screen of a film; the ones that are not on wait beside it.
export function Screen({ on, children }: { on: boolean; children: ReactNode }) {
  return <section className={on ? "fm-ap-screen on" : "fm-ap-screen"}>{children}</section>;
}

// A graphic that starts when it is scrolled to. `on` stays true after the first time; `live` is
// true only while it is on screen, so a loop stops when nobody can see it.
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [live, setLive] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      setLive(e.isIntersecting);
      if (e.isIntersecting) setOn(true);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return { ref, on, live };
}
