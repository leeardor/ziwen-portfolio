"use client";

import { useEffect, useRef, useState } from "react";
import { DemoStage, Sprout } from "./shared";
import "./farmily.css";

// Sales & growth (Figma "Farmily - UI" > Farmer Side v1 > 8 Sales & growth). The numbers are the
// prototype's own sample model (farmily-sg.vercel.app): weekly sales of 260, 295, 325 and 360,
// a flat baseline at the last week, and each idea adding a share to every projected week. All
// three together give the screen's SGD 1,685, +SGD 245, +17%.
const HISTORY = [260, 295, 325, 360];
const BASE = HISTORY[3];
const IDEAS = [
  { id: "bundle", title: "Create a honey and tea set", evidence: "12 of 72 orders contain both products.", lift: 8 },
  { id: "taster", title: "Offer a smaller taster size", evidence: "2,350 views, with a 1.6% purchase rate.", lift: 5 },
  { id: "delivery", title: "Test free delivery in the East", evidence: "Orders in the East increased by 24%.", lift: 4 },
] as const;
const sgd = (n: number) => `SGD ${Math.round(n).toLocaleString("en-SG")}`;
const gain = (lift: number) => (BASE * lift * 4) / 100;

// Chart geometry, as in the prototype's chart: 8 weeks, scale to 920.
const W = 344;
const X = (i: number) => 40 + i * 39.5;
const Y = (v: number) => 166 - (v / 920) * 130;

export default function Growth() {
  const [on, setOn] = useState<string[]>([]);
  const target = IDEAS.filter((d) => on.includes(d.id)).reduce((a, d) => a + d.lift, 0);
  // The projection eases to its new height (200ms) instead of jumping, so the eye can follow
  // which line moved and by how much when an idea is ticked.
  const [lift, setLift] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const step = (t: number) => {
      const p = reduce ? 1 : Math.min(1, (t - start) / 200);
      const e = 1 - Math.pow(1 - p, 3);
      const v = a + (target - a) * e;
      from.current = v;
      setLift(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  const week = BASE * (1 + lift / 100);
  const projected = week * 4;
  const toggle = (id: string) => setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const path = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");

  return (
    <DemoStage id="farmily-growth" label="Farmily sales projection demo">
      <div className="fm-phone">
        <div className={`fm-card p-4`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold">Sales performance</p>
              <p className="fm-small">Last 30 days</p>
            </div>
            <p className={`fm-num text-[18px] leading-[24px]`}>SGD 1,240</p>
          </div>
          <svg className={`fm-chart mt-2`} viewBox={`0 0 ${W} 190`} role="img" aria-label={`Sales for the last four weeks, and the next four weeks projected at ${sgd(projected)} against a baseline of ${sgd(BASE * 4)}.`}>
            <rect x={X(3)} y={20} width={X(7) - X(3)} height={146} fill="#e2f5e9" opacity="0.6" />
            {[0, 460, 920].map((v) => (
              <g key={v}>
                <line x1="38" x2="320" y1={Y(v)} y2={Y(v)} stroke="#eceee8" />
                <text x="32" y={Y(v) + 3} textAnchor="end">
                  {v}
                </text>
              </g>
            ))}
            <text x={X(3)} y="14" textAnchor="middle">
              Today
            </text>
            <path d={path(HISTORY.map((v, i) => [X(i), Y(v)]))} fill="none" stroke="#074226" strokeWidth="2" />
            {HISTORY.map((v, i) => (
              <circle key={i} cx={X(i)} cy={Y(v)} r="3" fill="#074226" />
            ))}
            <path d={path([3, 4, 5, 6, 7].map((i) => [X(i), Y(BASE)]))} fill="none" stroke="#a0a09b" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d={path([[X(3), Y(BASE)], ...[4, 5, 6, 7].map((i) => [X(i), Y(week)] as [number, number])])} fill="none" stroke="#19a35a" strokeWidth="2" strokeDasharray="4 3" />
            {[4, 5, 6, 7].map((i) => (
              <circle key={i} cx={X(i)} cy={Y(week)} r="3.5" fill="#19a35a" />
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <text key={i} x={X(i)} y="182" textAnchor="middle">
                W{i + 1}
              </text>
            ))}
          </svg>
          <div className="fm-totals">
            <div>
              <p className="fm-small">Baseline for 4 weeks</p>
              <p className="fm-num">{sgd(BASE * 4)}</p>
            </div>
            <div>
              <p className="fm-small">With suggestions</p>
              <p className="fm-num">{sgd(projected)}</p>
            </div>
            <div className="text-right">
              <p className={`fm-num fm-gain text-[18px] leading-[24px]`}>+{sgd(projected - BASE * 4)}</p>
              <p className={`fm-small fm-gain`}>+{Math.round(lift)}% projected</p>
            </div>
          </div>
        </div>

        <p className={`fm-head mt-6 flex items-center gap-2`}>
          <Sprout size={20} />
          Growth opportunities
        </p>
        <div className="fm-ideas" role="group" aria-label="Growth opportunities">
          {IDEAS.map((d) => (
            <button key={d.id} type="button" role="checkbox" aria-checked={on.includes(d.id)} className="fm-idea" onClick={() => toggle(d.id)}>
              <span className="fm-box" aria-hidden>
                <svg className="fm-tick" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 6.2 5 8.5l4.5-5" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="fm-ideaTitle">
                  <span>{d.title}</span>
                  <span className="shrink-0">+{sgd(gain(d.lift))}</span>
                </span>
                <span className={`fm-small block`}>{d.evidence}</span>
              </span>
            </button>
          ))}
        </div>
        <p className={`fm-small mt-4 text-center`}>Projection for the next 4 weeks. Costs not included.</p>
      </div>
    </DemoStage>
  );
}
