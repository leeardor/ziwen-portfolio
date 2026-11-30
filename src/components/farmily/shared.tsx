import { Bree_Serif, Bricolage_Grotesque, Courgette, DM_Serif_Display, Figtree, Grand_Hotel } from "next/font/google";
import { useEffect, useState, type ReactNode } from "react";
import "./farmily.css";

// Farmily's own type (team final presentation, slide 9): Bricolage Grotesque for titles and
// numbers, Figtree for body and controls. The three brand looks use the script and display
// faces the prototype offers (Figma "Brand v2 / Pick a direction"). Only these demos use them;
// the browser fetches a face only when text in it is on screen.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--fm-head", weight: ["500", "600", "700"] });
const figtree = Figtree({ subsets: ["latin"], variable: "--fm-body", weight: ["400", "500", "600"] });
const courgette = Courgette({ subsets: ["latin"], variable: "--fm-courgette", weight: "400" });
const grandHotel = Grand_Hotel({ subsets: ["latin"], variable: "--fm-grand", weight: "400" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], variable: "--fm-dmserif", weight: "400" });
// The first farmer dashboard (version 1, team final presentation slide 24) was set in a slab serif.
const bree = Bree_Serif({ subsets: ["latin"], variable: "--fm-bree", weight: "400" });

// The frame every Farmily demo sits in: like the demos on emilkowal.ski, one real piece of the
// product rebuilt in code, centred on the page colour inside the usual hairline frame.
export function DemoStage({ children, label, id, tone }: { children: ReactNode; label: string; id?: string; tone?: "dark" }) {
  return (
    <div
      id={id}
      role="group"
      aria-label={label}
      className={`fm-stage${tone === "dark" ? " fm-stage-dark" : ""} ${bricolage.variable} ${figtree.variable} ${courgette.variable} ${grandHotel.variable} ${dmSerif.variable} ${bree.variable}`}
    >
      {children}
    </div>
  );
}

// Sprout, Farmily's AI, from the Figma component "Sprout" (Components v1 > Foundations, 14 × 16).
// Its looks are the component's variants: Center, Left, Right, Blink and Happy. On dark green the
// leaf turns light (Primary/300), as on the welcome screen, where the dark leaf disappeared.
export type Look = "Center" | "Left" | "Right" | "Blink" | "Happy";
export function Sprout({ size = 16, look = "Center", leaf = "#074226", eyes }: { size?: number; look?: Look; leaf?: string; eyes?: { x: number; y: number } }) {
  const dx = eyes ? eyes.x : look === "Left" ? -0.9 : look === "Right" ? 0.9 : 0;
  const dy = eyes ? eyes.y : 0;
  const rx = 1 - Math.min(0.2, Math.abs(dx) * 0.09);
  const ry = 1 - Math.min(0.15, Math.abs(dy) * 0.07);
  const gap = Math.min(0.35, Math.abs(dx) * 0.16);
  return (
    <svg aria-hidden width={(size * 14) / 16} height={size} viewBox="0 0 14 16" className="shrink-0 overflow-visible">
      <circle cx="7" cy="8.68" r="7" fill="#19A35A" />
      <path d="M6.72 3.08C6.72 1.12 8.12 0 10.36 0C10.36 1.96 8.96 3.08 6.72 3.08Z" fill={leaf} />
      {look === "Blink" ? (
        <g stroke="#FAFAFA" strokeWidth="0.7" strokeLinecap="round">
          <path d="M5.06 5.9h1.4M8.42 5.9h1.4" />
        </g>
      ) : look === "Happy" ? (
        <g stroke="#FAFAFA" strokeWidth="0.7" strokeLinecap="round" fill="none">
          <path d="M5.06 6.1q.7-1 1.4 0M8.42 6.1q.7-1 1.4 0" />
        </g>
      ) : (
        <g className="fm-eyes" style={{ transform: `translate(${dx}px, ${dy}px)` }}>
          {/* Following the pointer, the eyes read as turning in 3D: they squash a little along
              the way they look and draw closer together, as eyes on a turning ball would. */}
          <ellipse className="fm-eye" cx={5.76 + gap} cy="5.64" rx={rx} ry={ry} fill="#FAFAFA" />
          <ellipse className="fm-eye" cx={9.12 - gap} cy="5.64" rx={rx} ry={ry} fill="#FAFAFA" />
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
