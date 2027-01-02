"use client";

import { useEffect, useRef, useState } from "react";
import Mark, { type MarkKind } from "../Mark";
import { useSteps } from "../within-reach/shared";
import "./mediatek.css";

// Starts once, when it is scrolled to. "still" is the finished state: what the page is served with, and
// what reduced motion keeps.
function useOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<"still" | "wait" | "draw">("still");
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      setState(e.isIntersecting ? "draw" : "wait");
      if (e.isIntersecting) io.disconnect();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, state] as const;
}

// A number in Display size; the sentence under it is the page's own text and carries on from it.
// 60 interviews: Ziwen, 2 Jan 2027. $59M: Siemens, True Cost of Downtime 2024 (final presentation, slide 5).
export function Count({ to, before = "", after = "" }: { to: number; before?: string; after?: string }) {
  const [ref, state] = useOnce<HTMLParagraphElement>();
  const num = useRef<HTMLSpanElement>(null); // written directly, so React does not render every frame
  useEffect(() => {
    if (state === "still") return;
    const start = performance.now();
    let raf = requestAnimationFrame(function step(now) {
      const t = state === "wait" ? 0 : Math.min(Math.max((now - start) / 1200, 0), 1);
      if (num.current) num.current.textContent = String(Math.round(to * (1 - (1 - t) ** 3)));
      if (state === "draw" && t < 1) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [state, to]);
  return (
    <p ref={ref} className="text-display md:text-display-lg">
      <span aria-hidden>{before}<span ref={num}>{to}</span>{after}</span>
      <span className="sr-only">{before}{to}{after}</span>
    </p>
  );
}

// Final presentation, slide 5. By role only.
const QUOTES = [
  { quote: "A leaf spring pack broke with no warning, and we lost 3 to 4 days.", who: "Head of maintenance, mining transport" },
  { quote: "Our sensors aren\u2019t connected to each other. The failures that hurt us are the combined signals no one catches in time.", who: "Deputy manager of digital transformation, mineral processing" },
];
export function Quotes() {
  return (
    <div className="mt-quotes">
      {QUOTES.map((q) => (
        <figure key={q.who} className="mt-quote">
          <blockquote className="font-serif text-body">&ldquo;{q.quote}&rdquo;</blockquote>
          <figcaption className="text-small">{q.who}</figcaption>
        </figure>
      ))}
    </div>
  );
}

// A phrase with one of the site's hand-drawn marks over it, drawn when `.note-on` is set above.
function Marked({ kind, start, children }: { kind: MarkKind; start: number; children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <span ref={ref} className={`mt-marked ${kind}`}>
      {children}
      {box && <Mark kind={kind} w={box.w} h={box.h} ms={kind === "circle" ? 700 : 250} start={start} />}
    </span>
  );
}

// Word for word from the interview records (interviews 13, 25, 10 and 55), by role only. What each
// led to is in the final report (1.1 and the business model). The one circle is the focus.
const HEARD = [
  { quote: "If it\u2019s not broken, don\u2019t fix it.", who: "Process engineer, cement", led: "Work with equipment makers" },
  { quote: "Industrial Edge AI is too broad.", who: "Investor", led: "Pick one specific problem" },
  { quote: "Maintenance is always reactive, never proactive.", who: "Digital transformation, mineral processing", led: "Start here", pick: true },
  { quote: "We really need suppliers who can guarantee stable supply.", who: "Former project manager, industrial computers", led: "Keep modules in stock" },
];
export function Heard() {
  const [ref, state] = useOnce<HTMLTableElement>();
  return (
    <div className="mt">
      <table ref={ref} className={`mt-heard text-body ${state === "wait" ? "" : "note-on"}`}>
        <thead className="text-small"><tr><th scope="col">What we heard</th><th scope="col">Where it led us</th></tr></thead>
        <tbody>
          {HEARD.map((r) => (
            <tr key={r.who}>
              <td>
                <figure className="mt-quote">
                  <blockquote className="font-serif">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="text-small">{r.who}</figcaption>
                </figure>
              </td>
              <td>{r.pick ? <Marked kind="circle" start={200}>{r.led}</Marked> : r.led}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// From eight ideas to one, crossed out by hand. The first seven ideas are on slide 3 of the final
// presentation, industrial equipment is from the report (1.1); the three are from worksheet 2.
const STEPS = [
  { label: "Eight ideas", keep: ["AR glasses", "Farm robots", "Industrial equipment"], all: ["Self-driving cars", "AR glasses", "Call assistants", "Learning assistants", "Farm robots", "Health monitoring", "Developer kits", "Industrial equipment"] },
  { label: "Three compared", keep: ["Industrial equipment"], all: ["AR glasses", "Robot mowers", "Industrial equipment"] },
  { label: "One to start with", keep: [], all: ["Mining trucks"] },
];
export function Narrowing() {
  const [ref, state] = useOnce<HTMLOListElement>();
  return (
    <div className="mt">
      <ol ref={ref} className={`mt-narrow ${state === "wait" ? "" : "note-on"}`}>
        {STEPS.map((s, i) => (
          <li key={s.label}>
            <p className="text-small">{s.label}</p>
            <ul>
              {s.all.map((n, k) => (
                <li key={n}>
                  {i === 2 ? <Marked kind="circle" start={1900}>{n}</Marked> : s.keep.includes(n) ? n : <Marked kind="strike" start={i * 1200 + k * 120}>{n}</Marked>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

// $59M over a real mine. Photo: Peabody Energy, North Antelope Rochelle mine, CC BY 3.0
// (commons.wikimedia.org/wiki/File:Coal_Haul_Truck_at_North_Antelope_Rochelle.png), made smaller.
export function Loss() {
  return (
    <div className="mt-loss">
      <picture>
        <source media="(max-width: 767px)" srcSet="/projects/mediatek/mine-m.webp" />
        <img src="/projects/mediatek/mine.jpg" width={1920} height={1280} alt="A mining truck being loaded in an open pit coal mine, with a cliff of rock behind it" />
      </picture>
      <div>
        <Count to={59} before="$" after="M" />
        <p className="text-small">lost every year at one mining site</p>
      </div>
    </div>
  );
}

// How the hub works (final report, 1.3). Each step lights the part of the concept image that does it:
// the sensor sockets, the modules, the two antenna sockets, the status light. Choosing a step stops the loop.
const HUB = [
  { name: "Connect", text: "The hub links the engine, brake, tire and camera sensors." },
  { name: "Detect", text: "It looks for signs of failure on the truck itself, so it keeps working without a connection." },
  { name: "Warn", text: "It sends a warning by satellite or mobile network when there is a signal." },
  { name: "Act", text: "The maintenance team can act before a breakdown." },
];
const HUB_MS = HUB.map(() => 4000);
export function Hub() {
  const [ref, { step, pick }] = useSteps(HUB_MS);
  return (
    <div ref={ref} className="mt mt-hub">
      <div className="mt-hub-photo">
        <picture>
          <source media="(max-width: 767px)" srcSet="/projects/mediatek/hub-m.webp" />
          <img src="/projects/mediatek/hub.jpg" width={1536} height={1024} alt="A rugged black metal box with a row of round connectors and an orange light, next to two small circuit boards" />
        </picture>
        {HUB.map((h, i) => (
          <picture key={h.name} className={`mt-lit mt-lit-${i + 1} ${i === step ? "on" : ""}`}>
            <source media="(max-width: 767px)" srcSet="/projects/mediatek/hub-m.webp" />
            <img src="/projects/mediatek/hub.jpg" width={1536} height={1024} alt="" />
          </picture>
        ))}
      </div>
      <ol className="mt-hub-steps text-small">
        {HUB.map((h, i) => (
          <li key={h.name}>
            <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => pick(i)}><i aria-hidden />{h.name}</button>
          </li>
        ))}
      </ol>
      <div className="mt-hub-text text-heading md:text-heading-lg">
        {HUB.map((h, i) => <p key={h.name} className={i === step ? "on" : undefined}>{h.text}</p>)}
      </div>
    </div>
  );
}

// What each company earns from one truck, and what the mine saves (final report, section 2).
const TRUCK = [
  { who: "MediaTek", what: "Set of modules", v: 640, label: "$640", pick: true },
  { who: "Computer maker", what: "Rugged computer", v: 3000, label: "$3,000" },
  { who: "Equipment maker", what: "Monitoring kit, installed", v: 15000, label: "$15,000" },
  { who: "Mine", what: "Saved every year", v: 38000, label: "$38,000" },
];
export function Truck() {
  const [ref, state] = useOnce<HTMLUListElement>();
  return (
    <div className="mt">
      <ul ref={ref} className="mt-truck text-small">
        {TRUCK.map((r) => (
          <li key={r.who} className={r.pick ? "pick" : undefined}>
            <p>{r.who}</p>
            <p>{r.what}</p>
            <i aria-hidden className={`mt-${state}`}><b style={{ width: `${(r.v / 38000) * 100}%` }} /></i>
            <p>{r.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The results of the base case, seven years, before tax (final report, financial returns).
const RESULTS = [
  ["5 years", "to pay back"],
  ["$15.6M", "value today (NPV)"],
  ["32.7%", "yearly return (IRR)"],
  ["$11.2M", "needed at the peak"],
];
export function Results() {
  return (
    <div className="mt">
      <dl className="mt-results">
        {RESULTS.map(([n, what]) => (
          <div key={what}><dt className="text-small">{what}</dt><dd className="text-heading md:text-heading-lg">{n}</dd></div>
        ))}
      </dl>
    </div>
  );
}

// The team's own ratings, 1 to 4 (worksheet 2, Market Potential).
const LEVEL = ["", "Low", "Medium", "High", "Very high"];
const RATINGS: { name: string; pick?: boolean; r: number[] }[] = [
  { name: "Industrial equipment", pick: true, r: [3, 4, 3] },
  { name: "Robot mowers", r: [3, 2, 1] },
  { name: "AR glasses", r: [2, 3, 2] },
];
export function Ratings() {
  return (
    <div className="mt">
      <ul className="mt-rate text-small">
        {RATINGS.map((o) => (
          <li key={o.name} className={o.pick ? "pick" : undefined}>
            <p>{o.name}</p>
            <dl>
              {["Need", "Market size", "Economic value"].map((c, i) => (
                <div key={c}>
                  <dt>{c}</dt>
                  <dd aria-hidden>{[1, 2, 3, 4].map((n) => <i key={n} className={n <= o.r[i] ? "on" : undefined} />)}</dd>
                  <dd>{LEVEL[o.r[i]]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Cumulative cash, US$M (final report, financial projections, base case).
const CASH = [-8, -10.9, -11.2, -7.7, 0.2, 13, 30.5];
const x = (i: number) => ((i + 0.5) / 7) * 100;
const y = (v: number) => ((32 - v) / 46) * 100;
const at = (i: number) => ({ left: `${x(i)}%`, top: `${y(CASH[i])}%` });
export function Cash() {
  const [ref, state] = useOnce<HTMLDivElement>();
  return (
    <div className="mt">
      <div ref={ref} className="mt-cash text-small" role="img" aria-label="Total money in and out. Lowest in 2029 at minus 11.2 million dollars, back to zero in 2031, and 30.5 million dollars in 2033.">
        <div className={`mt-cash-plot mt-${state}`}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path className="zero" d={`M0 ${y(0)}H100`} />
            <path d={`M${CASH.map((v, i) => `${x(i)} ${y(v)}`).join("L")}`} />
          </svg>
          <b style={at(2)} /><b className="pick" style={at(4)} /><b style={at(6)} />
          <span style={{ ...at(2), marginTop: 12 }}>{"\u2212"}$11.2M</span>
          <span style={{ ...at(4), marginTop: -32, translate: "-100% 0" }}>Pays back</span>
          <span style={{ ...at(6), marginTop: -32 }}>$30.5M</span>
        </div>
        <ol>{CASH.map((_, i) => <li key={i}>{2027 + i}</li>)}</ol>
      </div>
    </div>
  );
}

// Projected sales in 2031, $50.7M in all (final report, base case).
export function Split() {
  const [ref, state] = useOnce<HTMLDivElement>();
  return (
    <div className="mt">
      <div ref={ref} className="mt-split text-small">
        <div aria-hidden className={`mt-split-bar mt-${state}`}><i /><i /></div>
        <ul>
          <li>Mining $1.9M</li>
          <li>Other heavy industry $48.8M</li>
        </ul>
      </div>
    </div>
  );
}
