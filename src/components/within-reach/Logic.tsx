"use client";

import { useEffect, useRef, useState } from "react";
import { MOVE, Ticks, type Tick } from "./shared";

// What happens after a fall, as movement on the wrist over time: one tick is one moment. The four rows
// line up, so the fall sits in the same place and only what comes after it differs. Moving always looks
// the same, before and after a fall; dots mean no movement.
// The logic is Ziwen's own (Timely_help_comments.html, 2 Dec 2026, comment 2); the family also hears about
// "I'm OK" (Ziwen, 27 Dec 2026). The 60 s and 3 min are left out until they are tested.
const FALL = 12;

const trace = (at: (i: number) => Tick | undefined, fall = true): Tick[] =>
  MOVE.map((h, i) => (fall && i === FALL ? { h: 72, tone: "fall" } : (at(i) ?? { h })));

const ROWS = [
  { ticks: trace((i) => (i === 22 || i === 24 ? { h: 56, tone: "press" } : undefined)), when: "They double tap", then: "Their family is told they\u2019re okay." },
  { ticks: trace(() => undefined), when: "No answer, but still moving", then: "The whole family is told at the same time. If nobody answers, an ambulance is called." },
  { ticks: trace((i) => (i > FALL ? { h: 2.5 } : undefined)), when: "No answer, and not moving", then: "The family is told, and an ambulance is called right away." },
  { ticks: trace((i) => (i >= 16 && i <= 26 ? { h: 56, tone: "press" } : undefined), false), when: "They hold the band", then: "They can ask for help at any time. Their family is told right away." },
];

export default function Logic() {
  const ref = useRef<HTMLUListElement>(null);
  const [state, setState] = useState<"still" | "wait" | "draw">("still");

  // The ticks arrive one after another, once, the first time the figure is reached.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      setState(e.isIntersecting ? "draw" : "wait");
      if (e.isIntersecting) io.disconnect();
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="wr-logic-box">
      <ul ref={ref} className={`wr-logic wr-logic-${state}`}>
        {ROWS.map((r) => (
          <li key={r.when}>
            <Ticks ticks={r.ticks} ms={22} />
            <div>
              <p>{r.when}</p>
              <p className="text-small">{r.then}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
