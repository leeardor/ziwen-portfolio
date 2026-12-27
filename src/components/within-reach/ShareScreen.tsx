"use client";

import { useState } from "react";
import { StatusBar } from "./shared";

// "What you share", Rose's own settings (Figma 3c). The switches work. The order of who is told first
// is left out: everyone is now told at the same time.
const ROWS: [string, string, boolean][] = [
  ["Where you are", "Shared places on Map", true],
  ["Heart and activity", "Health tab", true],
  ["Steadiness", "Just you", false],
];

export default function ShareScreen() {
  const [on, setOn] = useState(ROWS.map((r) => r[2]));
  return (
    <div className="wr-page">
      <StatusBar />
      <p className="wr-back" aria-hidden>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        Family
      </p>
      <p className="wr-h1 wr-h-tight">What you share</p>
      <p className="wr-sub">With Mia and Anna</p>
      <ul className="wr-set">
        {ROWS.map(([name, sub], i) => (
          <li key={name}>
            <div><p className="wr-strong">{name}</p><p>{sub}</p></div>
            <button type="button" role="switch" aria-checked={on[i]} aria-label={name} onClick={() => setOn((o) => o.map((v, k) => (k === i ? !v : v)))} />
          </li>
        ))}
      </ul>
    </div>
  );
}
