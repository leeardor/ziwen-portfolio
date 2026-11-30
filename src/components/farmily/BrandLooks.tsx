"use client";

import { useState } from "react";
import { DemoStage, Leaf, Sprout } from "./shared";
import "./farmily.css";

// "Sprout AI made 3 looks" (Figma "Farmily - UI" > Farmer Side v2 > Brand v2 / Pick a direction).
// Names, colours, faces, patterns and Sprout's reasons are copied from that screen. The farm name
// stays put while everything around it changes, which is the point: the brand is the farmer's,
// Sprout only proposes how it could look.
const LOOKS = [
  {
    name: "Hand-picked",
    meta: "Moss, Courgette, Leaf pattern",
    main: "#3f5a3c",
    light: "#e3e8d5",
    font: "var(--fm-courgette)",
    face: "Courgette",
    pattern: "leaves",
    reason: "You grow leafy greens by hand and call yourselves a family farm, so this look is soft green and hand-written.",
  },
  {
    name: "Market fresh",
    meta: "Wheat, Grand Hotel, Dots pattern",
    main: "#76602e",
    light: "#f1e9d2",
    font: "var(--fm-grand)",
    face: "Grand Hotel",
    pattern: "dots",
    reason: "You said you grow food for your neighbours, so this look is warm and friendly, like a market stall.",
  },
  {
    name: "Clean greens",
    meta: "Harbour, DM Serif Display, Lines pattern",
    main: "#3e5566",
    light: "#dce4ea",
    font: "var(--fm-dmserif)",
    face: "DM Serif Display",
    pattern: "lines",
    reason: "A calmer, modern look that keeps your greens the hero.",
  },
] as const;

// The leaf pattern tile, redrawn from the Figma export: small leaves on a 30px grid.
function LeafTiles({ color }: { color: string }) {
  const leaves = [];
  for (let y = 0; y < 4; y++)
    for (let x = 0; x < 6; x++)
      leaves.push(
        <g key={`${x}-${y}`} transform={`translate(${x * 30 + (y % 2) * 15} ${y * 30}) rotate(${y % 2 ? -40 : 30} 10 10) scale(0.6)`}>
          <path d="M9.17 16.67a5.83 5.83 0 0 1-1-11.58c4.75-.92 6-1.36 7.66-3.42.84 1.66 1.67 3.48 1.67 6.66 0 4.59-3.98 8.34-8.33 8.34Z" />
          <path d="M1.67 17.5c0-2.5 1.54-4.47 4.23-5 2.02-.4 4.1-1.67 4.93-2.5" />
        </g>,
      );
  return (
    <svg aria-hidden className="fm-leaves" viewBox="0 0 180 120" preserveAspectRatio="xMidYMid slice" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {leaves}
    </svg>
  );
}

export default function BrandLooks() {
  const [i, setI] = useState(0);
  const l = LOOKS[i];
  return (
    <DemoStage id="farmily-brand" label="Farmily brand looks demo">
      <div className="fm-wide">
        <p className="fm-head">Sprout AI made 3 looks</p>
        <p className="fm-sub">From your farm story and what you grow. Pick one, then change anything.</p>

        <div className={`fm-card mt-4 overflow-hidden p-1`}>
          <div className="fm-board" aria-live="polite" aria-label={`${l.name}: ${l.meta}`}>
            <div className="fm-logo" style={{ background: l.main, color: l.light }}>
              <Leaf color={l.light} />
              <span key={l.name} className="fm-swap" style={{ fontFamily: l.font }}>
                Green Valley Farm
              </span>
            </div>
            <div className="fm-pattern" style={{ background: l.main }}>
              {l.pattern === "leaves" && <LeafTiles color="#fcfcfa" />}
              {l.pattern === "dots" && <span className="fm-dots" />}
              {l.pattern === "lines" && <span className="fm-lines" />}
            </div>
            <div className="fm-bottom">
              <div className="fm-palette">
                <i style={{ background: l.main }} />
                <i style={{ background: l.light }} />
                <i style={{ background: "#1a1a18" }} />
              </div>
              <div className="fm-type">
                <span key={l.name} className={`fm-specimen fm-swap`} style={{ fontFamily: l.font, color: l.main }}>
                  Aa
                </span>
                <span className="fm-small">{l.face}</span>
              </div>
              <div className="fm-seal" style={{ background: l.light }}>
                <span className="fm-sealDot" style={{ background: l.main, color: l.light }}>
                  <Leaf size={14} color={l.light} />
                  <span key={l.name} className="fm-swap" style={{ fontFamily: l.font }}>
                    Hand-picked
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="fm-looks">
          {LOOKS.map((k, j) => (
            <button key={k.name} type="button" className="fm-look" aria-pressed={i === j} onClick={() => setI(j)}>
              <span className="fm-lookName">{k.name}</span>
              <span className="fm-small">{k.meta}</span>
              <span className="fm-swatches" aria-hidden>
                <i style={{ background: k.main }} />
                <i style={{ background: k.light }} />
              </span>
            </button>
          ))}
        </div>

        <p className="fm-reason">
          <Sprout />
          <span key={l.name} className="fm-swap">
            {l.reason}
          </span>
        </p>
      </div>
    </DemoStage>
  );
}
