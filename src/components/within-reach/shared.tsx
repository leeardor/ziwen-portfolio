"use client";

import { PhoneIcons } from "../farmily/Homes";
import { DM_Sans } from "next/font/google";
import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";

// Icons, drawn after the ones in Figma
export const Ico = ({ d, s = 20 }: { d: string; s?: number }) => (
  <svg aria-hidden width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
export const PHONE = "M21 16.5v3a2 2 0 0 1-2.2 2A18.8 18.8 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a1.5 1.5 0 0 1 1.5 1.3c.1.9.3 1.8.6 2.6a1.5 1.5 0 0 1-.3 1.6L8 9.8a15 15 0 0 0 6 6l1.3-1.3a1.5 1.5 0 0 1 1.6-.3c.8.3 1.7.5 2.6.6A1.5 1.5 0 0 1 21 16.5Z";
export const CHECK = "M5 12.5l4.5 4.5L19 7.5";
export const SMILE = "M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M8 14.5s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01";
export const WARN = "M12 9v4M12 17h.01M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z";
export const PIN = "M12 21.5s7-6 7-11.5a7 7 0 1 0-14 0c0 5.5 7 11.5 7 11.5ZM9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0";
export const SOUND = "M11 5 6 9H3v6h3l5 4V5ZM15 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11";

export const MIC = "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21";
export const HOUSE = "M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4v-9.5Z";
export const HEART = "M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20Z";
export const PEOPLE = "M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.8";
export const BATTERY = "M4.5 7h11A2.5 2.5 0 0 1 18 9.5v5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 2 14.5v-5A2.5 2.5 0 0 1 4.5 7ZM22 11v2M6 11v2";
export const BASKET = "M3.5 10h17l-1.7 9.5H5.2L3.5 10ZM8 10l3-6M16 10l-3-6";
export const LEAF = "M12 21v-9M12 14c-4.5 0-7-2.3-7-6.5 4.5 0 7 2.3 7 6.5ZM12 11c0-4 2.3-6.5 7-6.5 0 4-2.5 6.5-7 6.5Z";

// Within Reach's own type (Figma "Within Reach" > Fonts). Only the phone screens use it; labels
// around them are the site's.
const dm = DM_Sans({ preload: false, subsets: ["latin"], variable: "--wr-font" });

// A phone at the size of the Farmily ones. Screens keep their Figma size (390 wide) and are scaled
// with zoom, so every size in the CSS is Figma's own.
export function Phone({ children }: { children: ReactNode }) {
  return (<div className={`wr-device ${dm.variable}`}><div className="wr-screen">{children}<span className="wr-home-bar" aria-hidden /></div></div>);
}

export function StatusBar({ time = "9:41" }: { time?: string }) {
  return (<div className="wr-status" aria-hidden><span>{time}</span><PhoneIcons /></div>);
}

// Starts once, when it is scrolled to. "still" is the finished state: what the page is served with, and
// what reduced motion keeps.
export function useOnce<T extends HTMLElement>(threshold = 0.4) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<"still" | "wait" | "draw">("still");
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      setState(e.isIntersecting ? "draw" : "wait");
      if (e.isIntersecting) io.disconnect();
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, state] as const;
}

// Plays the steps in turn while the demo is on screen. Choosing a step stops the loop there.
// With reduced motion nothing plays by itself; the steps can still be chosen.
export function useSteps(durations: number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);
  const [picked, setPicked] = useState(false);
  const [run, setRun] = useState(0); // counts up on every start, so a step's animation restarts

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting);
      if (e.isIntersecting) setRun((n) => n + 1);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = seen && !picked;
  const ms = durations[step];
  const count = durations.length;
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      setStep((n) => (n + 1) % count);
      setRun((n) => n + 1);
    }, ms);
    return () => window.clearTimeout(t);
  }, [playing, ms, count, run]);

  const pick = (n: number) => {
    setPicked(true);
    setStep(n);
    setRun((r) => r + 1);
  };
  return [ref, { step, run, playing, pick, ms }] as const;
}

// Movement on the wrist over time, one tick a moment. Tall grey ticks are moving, dots are not, orange is
// a fall and blue is a press on the band. `ms` is the time between ticks when they arrive one by one.
export type Tick = { h: number; tone?: "fall" | "press" };
export const MOVE = [16, 28, 20, 34, 24, 14, 30, 20, 36, 26, 18, 32, 22, 34, 16, 26, 36, 20, 28, 14, 32, 24, 34, 18, 26, 16, 34, 22, 30, 20, 36, 24, 16, 28, 32, 20, 26, 34, 18, 24];
// `lit` is how many ticks start at full strength; the rest start pale.
export function Ticks({ ticks, ms, lit = ticks.length, ref }: { ticks: Tick[]; ms?: number; lit?: number; ref?: Ref<SVGSVGElement> }) {
  return (
    <svg ref={ref} className="wr-ticks" viewBox={`0 0 ${ticks.length * 8 - 5.5} 72`} aria-hidden>
      {ticks.map((t, i) => (
        <rect key={i} className={t.tone && `wr-t-${t.tone}`} x={i * 8} y={(72 - t.h) / 2} width="2.5" height={t.h} rx="1.25" opacity={i < lit ? 1 : PALE} style={ms ? { animationDelay: `${i * ms}ms` } : undefined} />
      ))}
    </svg>
  );
}
const PALE = 0.35;

// The steps beside a demo: one line of ticks that lights up across all of them, with the
// sentence it has reached in black and the others in grey. The lit part is one moving point: it runs along while a step plays, and
// glides from wherever it is to the step that was chosen.
export function StepLine({ ticks, labels, step, run, playing, ms, pick }: { ticks: Tick[]; labels: string[]; step: number; run: number; playing: boolean; ms: number; pick: (n: number) => void }) {
  const size = ticks.length / labels.length;
  const svg = useRef<SVGSVGElement>(null);
  const at = useRef(size);

  useEffect(() => {
    const rects = svg.current?.children;
    if (!rects) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let last = start;
    let frame = 0;
    const move = (now: number) => {
      const goal = size * (step + (playing ? Math.min(1, Math.max(0, now - start) / ms) : 1));
      const gap = goal - at.current;
      at.current = still || Math.abs(gap) < 0.02 ? goal : at.current + gap * (1 - Math.exp(-Math.max(0, now - last) / GLIDE));
      last = now;
      for (let i = 0; i < rects.length; i++) {
        rects[i].setAttribute("opacity", String(PALE + (1 - PALE) * Math.min(1, Math.max(0, at.current - i))));
      }
      if (playing || at.current !== goal) frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [step, run, playing, ms, size]);

  return (
    <div className="wr-steps">
      <Ticks ref={svg} ticks={ticks} lit={size} />
      <ol className="text-small">
        {labels.map((l, i) => (<li key={l}><button type="button" aria-current={i === step ? "step" : undefined} onClick={() => pick(i)}>{l}</button></li>))}
      </ol>
    </div>
  );
}
const GLIDE = 90; // ms: about 300 in all until it settles
