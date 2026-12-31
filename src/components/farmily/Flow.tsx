"use client";

import { DemoStage, useSeen } from "./shared";

// How each side moves through Farmily: screens from the Figma prototype on one canvas. The main
// path is heavier and comes first; the side paths follow.
// Shopper: "Customer Side · v2", where every line is a prototype link. Farmer: "Farmer Side · v1"
// (brand screens from v3), in the order of that page's sections.
// Each screen: its column and row, in the order of the sprite (public/projects/farmily/flow*.webp).
type Screen = [name: string, col: number, row: number];
const W = 64, H = 139, STEP_X = 96, STEP_Y = 191, LEFT = 20, TOP = 40;
const x = (c: number) => LEFT + c * STEP_X;
const y = (r: number) => TOP + r * STEP_Y;
// Lines between neighbours: across, down and up. Vertical ones stop above the screen's name.
const across = (c: number, r: number) => `M${x(c) + W + 4} ${y(r) + H / 2}H${x(c + 1) - 5}`;
const back = (c: number, r: number) => `M${x(c) - 4} ${y(r) + H / 2}H${x(c - 1) + W + 5}`;
const down = (c: number, r: number) => `M${x(c) + W / 2} ${y(r) + H + 4}V${y(r + 1) - 23}`;
const up = (c: number, r: number) => `M${x(c) + W / 2} ${y(r) - 22}V${y(r - 1) + H + 5}`;

const SHOPPER = {
  label: "Shopper flow",
  src: "/projects/farmily/flow.webp",
  screens: [
    ["Values", 0, 0], ["Welcome", 0, 1], ["Home", 1, 1], ["Product", 2, 1], ["Basket", 3, 1],
    ["Checkout", 4, 1], ["Preparing", 5, 0], ["On the way", 5, 1], ["Delivered", 5, 2], ["Review", 4, 2],
    ["Farm Match", 1, 0], ["Farm chat", 2, 0], ["Farm page", 3, 0], ["Ask Sprout", 1, 2], ["Dinner ideas", 2, 2],
  ] as Screen[],
  main: [down(0, 0), across(0, 1), across(1, 1), across(2, 1), across(3, 1), `M${x(4) + W + 4} ${y(1) + H / 2}H${x(5) - 16}V${y(0) + H / 2}H${x(5) - 5}`],
  side: [
    up(1, 1), across(1, 0), across(2, 0),
    `M${x(3) + W / 2} ${y(0) + H + 4}V${y(0) + H + 14}H${x(2) + W / 2}V${y(1) - 23}`,
    down(1, 1), across(1, 2), down(5, 0), down(5, 1), back(5, 2),
  ],
};
const FARMER = {
  label: "Farmer flow",
  src: "/projects/farmily/flow-farmer.webp",
  screens: [
    ["Welcome", 0, 0], ["Farm story", 1, 0], ["Farm photos", 2, 0], ["First home", 3, 0], ["Brand looks", 4, 0], ["Make it yours", 5, 0],
    ["Photo", 0, 1], ["Details", 1, 1], ["Packaging", 2, 1], ["Preview", 3, 1], ["Live", 4, 1],
    ["Home", 4, 2], ["Orders", 5, 2], ["New order", 5, 1], ["Growth", 3, 2], ["Set up", 2, 2], ["Bundle live", 1, 2],
  ] as Screen[],
  main: [
    across(0, 0), across(1, 0), across(2, 0), across(3, 0), across(4, 0),
    // On to the start of the next row.
    `M${x(5) + W / 2} ${y(0) + H + 4}V${y(0) + H + 14}H${x(0) + W / 2}V${y(1) - 23}`,
    across(0, 1), across(1, 1), across(2, 1), across(3, 1),
  ],
  side: [down(4, 1), across(4, 2), up(5, 2), back(4, 2), back(3, 2), back(2, 2)],
};

export default function Flow({ side = "shopper" }: { side?: "shopper" | "farmer" }) {
  const { label, src, screens, main, side: sides } = side === "farmer" ? FARMER : SHOPPER;
  const { ref, on } = useSeen<HTMLDivElement>();
  // The main path takes the same time to draw however long it is.
  const delay = 800 / (main.length - 1);
  return (
    <DemoStage label={`How a ${side} moves through Farmily`}>
      <div ref={ref} className={`fm-flow${on ? " on" : ""}`} tabIndex={0} role="region" aria-label={`${label}, scrolls sideways on small screens`}>
        <div className="fm-flow-board">
          <svg aria-hidden width={584} height={585} viewBox="0 0 584 585" fill="none">
            <defs>
              {["main", "side"].map((k) => (
                <marker key={k} id={`fm-${side}-${k}`} viewBox="0 0 6 8" refX="5" refY="4" markerWidth="6" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
                  <path className={k} d="M1 1L5 4L1 7" />
                </marker>
              ))}
            </defs>
            {sides.map((d) => <path key={d} className="side" d={d} markerEnd={`url(#fm-${side}-side)`} />)}
            {main.map((d, i) => <path key={d} className="main" style={{ transitionDelay: `${i * delay}ms` }} d={d} markerEnd={`url(#fm-${side}-main)`} />)}
          </svg>
          {screens.map(([name, c, r], i) => (
            <figure key={name} style={{ left: x(c), top: y(r) - 20 }}>
              <figcaption>{name}</figcaption>
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" width={screens.length * 192} height={417} loading="lazy" style={{ width: W * screens.length, marginLeft: -W * i }} />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </DemoStage>
  );
}
