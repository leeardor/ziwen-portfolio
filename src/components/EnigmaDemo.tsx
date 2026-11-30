"use client";

import { useEffect, useRef, useState } from "react";

// A live recreation of the paper's trial (Ito et al., Journal of Illusion 2026, Fig. 2), drawn
// from its parameters: 90 rays, the rings measured off Fig. 2a/b, a red fixation cross. Click
// play: the pattern stays still for 2s, rotates for 6s at 15.8 deg/s, then disappears and the
// grey field stays for 8s, which is when the rings' afterimage seems to keep turning. Then it
// comes back to the still pattern. Nothing moves until the visitor asks.
// Colours are close to the figure, not calibrated: screens differ from the lab's monitor.

const GREY = "#393A37"; // the field (Fig. 2: 13.2 cd/m2)
const INK = "#121212"; // rays: the site's ink and paper, not pure black and white
const PAPER = "#FAFAFA";
const CROSS = "#D7242D";
// Radii as fractions of the field's side (Fig. 2b, averaged around the circle).
const SUNBURST = 0.423;
const RINGS: [number, number, string][] = [
  [0.3, 0.351, "#4E3F72"], // wide purple ring
  [0.201, 0.232, "#673560"], // middle ring
  [0.114, 0.129, "#7C4B74"], // thin inner ring
  [0, 0.06, "#82274D"], // centre disc
];
const RAYS = 90;
const STILL = 2000;
const TURN = 6000;
const TEST = 8000;
const SPEED = 15.8; // deg/s

export default function EnigmaDemo() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [run, setRun] = useState(0); // each play is a new run; 0 is the still pattern on load
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let start = 0;

    const size = () => {
      const r = c.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
    };

    const cross = (cx: number, cy: number, s: number) => {
      ctx.strokeStyle = CROSS;
      ctx.lineWidth = s * 0.006;
      const l = s * 0.022;
      ctx.beginPath();
      ctx.moveTo(cx - l, cy);
      ctx.lineTo(cx + l, cy);
      ctx.moveTo(cx, cy - l);
      ctx.lineTo(cx, cy + l);
      ctx.stroke();
    };

    const draw = (angle: number, pattern: boolean) => {
      const w = c.width;
      const h = c.height;
      const s = h; // the field is a square as tall as the frame, centred
      const cx = w / 2;
      const cy = h / 2;
      ctx.fillStyle = GREY;
      ctx.fillRect(0, 0, w, h);
      if (pattern) {
        const R = SUNBURST * s;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((angle * Math.PI) / 180);
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(0, 0, R, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = PAPER;
        const step = (Math.PI * 2) / RAYS;
        ctx.beginPath();
        for (let i = 0; i < RAYS; i++) {
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, R, i * step, i * step + step / 2);
          ctx.closePath();
        }
        ctx.fill();
        ctx.restore();
        // The rings are plain colour, so they look the same at any angle.
        for (const [a, b, col] of RINGS) {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(cx, cy, b * s, 0, Math.PI * 2);
          if (a > 0) ctx.arc(cx, cy, a * s, 0, Math.PI * 2, true);
          ctx.fill("evenodd");
        }
      }
      cross(cx, cy, s);
    };

    // Runs alternate clockwise and counter-clockwise, as the trials did.
    const dir = run % 2 ? 1 : -1;
    let running = run > 0;
    const frame = (t: number) => {
      if (!start) start = t;
      const e = t - start;
      if (e < STILL) draw(0, true);
      else if (e < STILL + TURN) draw((dir * SPEED * (e - STILL)) / 1000, true);
      else if (e < STILL + TURN + TEST) draw(0, false);
      else {
        running = false;
        draw(0, true);
        setBusy(false);
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    size();
    if (running) raf = requestAnimationFrame(frame);
    else draw(0, true);

    const ro = new ResizeObserver(() => {
      size();
      if (!running) draw(0, true); // a running frame redraws itself
    });
    ro.observe(c);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [run]);

  const play = () => {
    setBusy(true);
    setRun((r) => r + 1);
  };

  return (
    <div className="relative aspect-[3/2] w-full">
      <canvas
        ref={canvas}
        role="img"
        aria-label="A recreation of the Enigma pattern: black and white rays with purple rings around a red cross. When played, it rotates for six seconds and then disappears."
        className="block size-full"
      />
      {!busy && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            onClick={play}
            aria-label="Play the trial: the pattern rotates for six seconds, then disappears"
            className="group pointer-events-auto cursor-pointer rounded-full"
          >
            <span className="play flex size-12 items-center justify-center rounded-full border border-foreground bg-background text-foreground group-active:scale-[0.97]">
              <svg aria-hidden viewBox="0 0 24 24" className="ml-0.5 size-5 overflow-visible" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
                <path d="M7 4.5v15l12.5-7.5Z" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
