"use client";

import { useEffect, useRef } from "react";
import { DemoStage, useSeen } from "./shared";

// Who the research reached. Facts: 35 responses, 6 interviews (3 farmers, 3 customers) and 3 farms
// visited (progress presentation slides 15 to 18, final presentation slide 4); in person: Ziwen, 30 Dec 2026.
const NUMBERS = [
  { n: 35, name: "survey responses", who: "Shoppers" },
  { n: 6, name: "in-person interviews", who: "3 farmers and 3 shoppers" },
  { n: 3, name: "farms visited", who: "Goat dairy, cow dairy and vegetable farm" },
];

// Counts up from 0 once, when it is scrolled to. The page is served with the real number in place.
function Count({ to, go }: { to: number; go: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!go) {
      el.textContent = "0";
      return;
    }
    const start = performance.now();
    let raf = requestAnimationFrame(function step(now) {
      const t = Math.min(Math.max((now - start) / 1200, 0), 1);
      el.textContent = String(Math.round(to * (1 - (1 - t) ** 3)));
      if (t < 1) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [to, go]);
  return (
    <>
      <span ref={ref} aria-hidden>{to}</span>
      <span className="sr-only">{to}</span>
    </>
  );
}

export default function Numbers() {
  const { ref, on } = useSeen<HTMLUListElement>();
  return (
    <DemoStage label="Research in numbers">
      <ul ref={ref} className="fm-counts">
        {NUMBERS.map((r) => (
          <li key={r.name}>
            <p className="fm-counts-n"><Count to={r.n} go={on} /></p>
            <div>
              <p className="fm-counts-name">{r.name}</p>
              <p className="fm-counts-who">{r.who}</p>
            </div>
          </li>
        ))}
      </ul>
    </DemoStage>
  );
}
