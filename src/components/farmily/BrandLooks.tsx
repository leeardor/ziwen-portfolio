"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Header } from "./AddProduct";
import { Phone } from "./Homes";
import { Icon } from "./icons";
import { DemoStage, Sprout } from "./shared";
import "./farmily.css";

// Making a brand, as it runs in the live prototype (farmer side, Brand v3): Sprout AI reads the farm
// story and suggests brand styles that fit it, the farmer browses them, tells Sprout what they want,
// fine-tunes the chosen one and saves it as the brand kit. The farm is Mei's Delima Orchard (the
// made-up demo farmer); styles, palettes, type, patterns and the quoted lines come from the prototype.
//
// It plays by itself, like Adding a product: it starts when the phone is mostly on screen, loops,
// and stops when scrolled away. With reduced motion it shows the brand kit and does not move.
const CREAM = "#FBF6EA";
const CARD = "#FCFCFA";
type Look = { name: string; meta: string; main: string; ink: string; onMain: string; face: string; logo: CSSProperties; pattern: string; source: string; quote: string };
const LOOKS: Look[] = [
  {
    name: "Orchard warmth",
    meta: "Pomegranate, Fraunces, Pomegranate seeds",
    main: "#B42A22",
    ink: "#3E1012",
    onMain: CREAM,
    face: "Fraunces",
    logo: { fontFamily: "var(--fm-fraunces)", fontWeight: 620, fontVariationSettings: "'opsz' 144, 'SOFT' 100", letterSpacing: "-0.02em" },
    pattern: "/projects/farmily/brand/pattern-orchard-warmth.svg",
    source: "philosophy",
    quote: "Let each fruit ripen on the tree, and pick it only when it is ready",
  },
  {
    name: "Made with care",
    meta: "Ochre, Caprasimo, Woven basket",
    main: "#C8891E",
    ink: "#3A1D0C",
    onMain: "#3A1D0C",
    face: "Caprasimo",
    logo: { fontFamily: "var(--fm-caprasimo)", fontWeight: 400 },
    pattern: "/projects/farmily/brand/pattern-made-with-care.svg",
    source: "story",
    quote: "We still pick every fruit by hand when the skin turns deep red, and bring them to the Sunday market ourselves",
  },
  {
    name: "Fresh from the farm",
    meta: "Leaf, Archivo, Leaf sprig",
    main: "#487226",
    ink: "#1F3214",
    onMain: CREAM,
    face: "Archivo",
    logo: { fontFamily: "var(--fm-archivo)", fontWeight: 820, fontStretch: "72%", fontVariationSettings: "'wdth' 72", letterSpacing: "0.04em", textTransform: "uppercase" },
    pattern: "/projects/farmily/brand/pattern-fresh-from-the-farm.svg",
    source: "growing practices",
    quote: "Fresh and seasonal",
  },
];
const ORCHARD = LOOKS[0];
const SUGGESTIONS = ["Bring out our orchard colours", "Bring out our handmade character", "Reflect our farm story"];
const ASK = SUGGESTIONS[0];
const TABS = ["Colour", "Type", "Logo", "Pattern"];
// The colours Sprout pulls from Mei's farm photos in the prototype's Colour tab.
const PHOTO_COLOURS = ["#535C26", "#857532", "#C29E53", "#DCD3A4", "#7E2620"];
const KIT: [string, string][] = [
  ["Brand colour", "Pomegranate"],
  ["Logo font", "Fraunces and Instrument Sans"],
  ["Mark", "Wordmark"],
  ["Pattern", "Pomegranate seeds"],
];
// What each Make it yours tab shows for Delima Orchard in the prototype (RefinedBrandFlow, Mei's
// profile): the board turns to that part of the brand, and Sprout AI picks two options with the
// line from her farm each one is based on.
// Card 1 is what the brand uses now (selected); card 2 is Sprout's next pick that looks different.
// Logo options are whole logos, never a bare icon (prototype round 7).
type Pick = { name: string; desc: string; from: string; sample: "pairing" | "caprasimo" | "wordmark" | "sunlogo" | "seeds" | "leafline"; on?: boolean };
const PHILOSOPHY = "Your philosophy: \u201cLet each fruit ripen on the tree, and pick it only when it is ready.\u201d";
const NOW = "In your brand now";
const PICKS: Record<string, Pick[]> = {
  Type: [
    { name: "Fraunces and Instrument Sans", desc: NOW, from: PHILOSOPHY, sample: "pairing", on: true },
    { name: "Caprasimo", desc: "Caprasimo gives the farm name bold, rounded letters that stand out on a market table.", from: PHILOSOPHY, sample: "caprasimo" },
  ],
  Logo: [
    { name: "Wordmark", desc: NOW, from: PHILOSOPHY, sample: "wordmark", on: true },
    { name: "Sun and name", desc: "The sun mark adds a bright, open shape to the farm identity.", from: PHILOSOPHY, sample: "sunlogo" },
  ],
  Pattern: [
    { name: "Pomegranate seeds", desc: NOW, from: PHILOSOPHY, sample: "seeds", on: true },
    { name: "Leaf line", desc: "Leaf lines carry a botanical detail around the edges of the product label.", from: "Your story: \u201cMy father planted our first pomegranate trees in 1998. We still pick every fruit by hand when the\u2026\u201d", sample: "leafline" },
  ],
};
const MARK = (name: string) => `/projects/farmily/brand/mark-${name}.svg`;
const FRAUNCES_LOGO = ORCHARD.logo;
const CAPRASIMO_LOGO = LOOKS[1].logo;

function MarkIcon({ name, color, size = 22 }: { name: string; color: string; size?: number }) {
  const url = `url(${MARK(name)})`;
  return <span aria-hidden className="fm-bl-mark" style={{ width: size, height: size, background: color, maskImage: url, WebkitMaskImage: url }} />;
}

function PickSample({ s }: { s: Pick["sample"] }) {
  if (s === "pairing" || s === "caprasimo")
    return <span className="fm-bl-typeSample" style={s === "pairing" ? FRAUNCES_LOGO : CAPRASIMO_LOGO}>Delima Orchard</span>;
  if (s === "wordmark" || s === "sunlogo")
    return (
      <span className="fm-bl-logoSample" style={{ background: CREAM, color: ORCHARD.main }}>
        {s === "sunlogo" && <MarkIcon name="sun" color={ORCHARD.main} size={20} />}
        <span style={{ ...FRAUNCES_LOGO, fontSize: 22 }}>Delima Orchard</span>
      </span>
    );
  return (
    <span className="fm-bl-patSample" style={{ backgroundColor: ORCHARD.main }}>
      {s === "seeds" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={ORCHARD.pattern} alt="" className="fm-bl-seeds" />
      ) : (
        (
          [
            ["a", 1, 6],
            ["a", 31, 6],
            ["b", 21, 31],
          ] as const
        ).map(([v, x, y]) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={`${x}-${y}`} src={MARK(`leafline-${v}`)} alt="" className={v === "b" ? "fm-bl-leafB" : undefined} style={{ left: x, top: y }} />
        ))
      )}
    </span>
  );
}

// The board on Make it yours turns to the part of the brand the tab is about.
function TuneBoard({ tab }: { tab: number }) {
  const red = ORCHARD.main;
  if (tab === 1)
    return (
      <div className="fm-bl-tune fm-bl-tuneType">
        <div style={{ background: CARD, color: red }}>
          <span style={{ ...FRAUNCES_LOGO, fontSize: 32 }}>Delima Orchard</span>
          <span>Fraunces and Instrument Sans</span>
        </div>
        <div style={{ background: red, color: CREAM }}>
          <b>Aa</b>
        </div>
        <div style={{ background: CREAM, color: red }}>
          <b className="fm-bl-abc">Abc 123</b>
        </div>
        <div style={{ background: CARD, color: red }}>
          <b className="fm-bl-sans">Aa</b>
          <span>Everything else</span>
        </div>
      </div>
    );
  if (tab === 2)
    return (
      <div className="fm-bl-tune fm-bl-tuneLogo">
        <div style={{ background: red, color: CREAM }}>
          <span style={{ ...FRAUNCES_LOGO, fontSize: 30 }}>Delima Orchard</span>
        </div>
        {[
          [CREAM, red],
          [red, CREAM],
          [CARD, red],
        ].map(([bg, ink]) => (
          <div key={bg} style={{ background: bg, color: ink }}>
            <span style={{ ...FRAUNCES_LOGO, fontSize: 13 }}>Delima Orchard</span>
          </div>
        ))}
      </div>
    );
  if (tab === 3)
    return (
      <div className="fm-bl-tune fm-bl-tunePattern" style={{ background: red }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ORCHARD.pattern} alt="" />
      </div>
    );
  return (
    <div className="fm-bl-tune">
      <div style={{ background: red, color: CREAM }}>
        <strong>Pomegranate</strong>
        <span>Main colour</span>
      </div>
      <div style={{ background: CREAM, color: red }}>
        <strong>Light</strong>
        <span>Backgrounds</span>
      </div>
      <div style={{ background: red, color: CREAM }}>
        <b>Aa</b>
        <span>Easy to read</span>
      </div>
      <div style={{ background: CREAM, color: red }}>
        <b>Aa</b>
        <span>Easy to read</span>
      </div>
    </div>
  );
}

const WHERE: [string, string][] = [
  ["Packaging labels", "On every product you add"],
  ["Farm page", "Your name and header colour"],
  ["Product cards", "The farm strip under each product"],
];

// The word's length in each face as Chrome sets it at 9px; Caprasimo is drawn a touch narrower so it
// keeps clear of the rim. Fixing the length keeps Safari, which sets these faces wider, inside the circle.
const SEAL_LENGTH: Record<string, number> = { "Orchard warmth": 48, "Made with care": 52, "Fresh from the farm": 50 };

function Board({ l }: { l: Look }) {
  return (
    <div className="fm-board fm-bl-board">
      <div className="fm-logo" style={{ background: l.main, color: l.onMain }}>
        <span style={l.logo}>Delima Orchard</span>
      </div>
      <div className="fm-pattern" style={{ background: l.main }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="fm-patternTile" src={l.pattern} alt="" />
      </div>
      <div className="fm-bottom">
        <div className="fm-palette">
          <i style={{ background: l.main }} />
          <i style={{ background: CREAM }} />
          <i style={{ background: l.ink }} />
        </div>
        <div className="fm-type">
          <span className="fm-specimen" style={{ ...l.logo, textTransform: "none", letterSpacing: 0, color: l.main }}>
            Aa
          </span>
          <span className="fm-small">{l.face}</span>
        </div>
        <div className="fm-seal" style={{ background: CREAM }}>
          <span className="fm-sealDot" style={{ background: l.main, color: l.onMain }}>
            <svg viewBox="0 0 54 12" aria-label="Hand-picked" role="img">
              <text x="27" y="9" textAnchor="middle" textLength={SEAL_LENGTH[l.name] ?? 50} lengthAdjust="spacingAndGlyphs" fill="currentColor" style={{ ...l.logo, letterSpacing: 0, fontSize: 9 }}>
                Hand-picked
              </text>
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

function Mic() {
  return (
    <span className="fm-bl-mic" aria-hidden>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
      </svg>
    </span>
  );
}

type Screen = 0 | 1 | 2;

export default function BrandLooks() {
  const [screen, setScreen] = useState<Screen>(0);
  const [card, setCard] = useState(0);
  const [picked, setPicked] = useState(false);
  const [typed, setTyped] = useState("");
  const [chip, setChip] = useState(false);
  const [tab, setTab] = useState(0);
  const [kitScroll, setKitScroll] = useState(false);
  const [askScroll, setAskScroll] = useState(false);
  const [tap, setTap] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const clear = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reset = (s: Screen) => {
      setScreen(s);
      setCard(0);
      setPicked(s > 0);
      setTyped(s > 0 ? ASK : "");
      setChip(false);
      setTab(0);
      setKitScroll(false);
      setAskScroll(s > 0);
      setTap(null);
    };
    const play = () => {
      clear();
      reset(0);
      let at = 0;
      const step = (ms: number, fn: () => void) => {
        at += ms;
        timers.current.push(window.setTimeout(fn, at));
      };
      const press = (label: string, next: () => void) => {
        step(0, () => setTap(label));
        step(260, () => setTap(null));
        step(160, next);
      };
      // 1. The styles Sprout suggests for Delima Orchard: look through them, keep Orchard warmth.
      step(1500, () => setCard(1));
      step(1700, () => setCard(2));
      step(1700, () => setCard(0));
      step(700, () => setPicked(true));
      // 2. Tell Sprout what you want: scroll to the box, and a suggestion fills it.
      step(500, () => setAskScroll(true));
      step(900, () => setChip(true));
      step(300, () => setChip(false));
      for (let i = 1; i <= ASK.length; i++) step(32, () => setTyped(ASK.slice(0, i)));
      step(900, () => {});
      press("customise", () => reset(1));
      // 3. Make it yours: colour first, then the other parts of the look.
      step(1600, () => setTab(1));
      step(1900, () => setTab(2));
      step(1900, () => setTab(3));
      step(1900, () => {});
      press("save", () => reset(2));
      // 4. Saved as the brand kit, then where it shows.
      step(2200, () => setKitScroll(true));
      step(3600, play);
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? (still ? reset(2) : play()) : clear()), { threshold: 0.6 });
    if (root.current) io.observe(root.current);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);

  const btn = (label: string, text: string) => <span className={`fm-ap-primary${tap === label ? " fm-ap-tap" : ""}`}>{text}</span>;

  return (
    <DemoStage id="farmily-brand" label="Farmily making a brand demo">
      <div className="fm-solo" ref={root}>
        <Phone>
          <div className="fm-ap" aria-live="polite">
            {/* 1. The styles Sprout suggests */}
            <section className={screen === 0 ? "fm-ap-screen on" : "fm-ap-screen"}>
              <Header back step={0} />
              <div className={askScroll ? "fm-ap-body fm-bl-body fm-bl-askScroll" : "fm-ap-body fm-bl-body"}>
                <div>
                  <h3 className="fm-ap-h1">Sprout AI made looks for your farm</h3>
                  <p className="fm-ap-sub">From your farm story and what you grow. Pick one, then change anything.</p>
                </div>
                <div className="fm-bl-rail">
                  <div className="fm-bl-track" style={{ transform: `translateX(${-card * 312}px)` }}>
                    {LOOKS.map((l, i) => (
                      <div key={l.name} className={i === 0 && picked ? "fm-bl-card on" : "fm-bl-card"}>
                        <Board l={l} />
                        <div className="fm-bl-copy">
                          <strong>{l.name}</strong>
                          <small>{l.meta}</small>
                          <p>
                            <Sprout size={16} />
                            <span>
                              Based on your {l.source}: &ldquo;{l.quote}&rdquo;
                            </span>
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="fm-ap-label">Tell Sprout AI what you want</p>
                  <div className="fm-bl-input">
                    {typed ? <span>{typed}</span> : <span className="fm-bl-ph">e.g. Bring out our orchard colours</span>}
                    <Mic />
                  </div>
                  <p className="fm-ap-picks fm-bl-picks">
                    <Sprout size={16} /> Sprout AI suggestions
                  </p>
                  <div className="fm-bl-chips">
                    {SUGGESTIONS.map((t, i) => (
                      <span key={t} className={i === 0 && chip ? "fm-bl-chip on" : "fm-bl-chip"}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="fm-ap-foot">{btn("customise", "Customise this look")}</div>
            </section>

            {/* 2. Make it yours */}
            <section className={screen === 1 ? "fm-ap-screen on" : "fm-ap-screen"}>
              <Header back step={1} />
              <div className="fm-ap-body fm-bl-body">
                <div>
                  <h3 className="fm-ap-h1">Make it yours</h3>
                  <p className="fm-ap-sub">Change anything, or tell Sprout AI what you want.</p>
                </div>
                <TuneBoard key={`board-${tab}`} tab={tab} />
                <div className="fm-bl-tabs">
                  <i style={{ transform: `translateX(${tab * 100}%)` }} />
                  {TABS.map((t, i) => (
                    <span key={t} className={i === tab ? "on" : undefined}>
                      {t}
                    </span>
                  ))}
                </div>
                {tab === 0 ? (
                  <div>
                    <p className="fm-ap-label">From your farm photos</p>
                    <p className="fm-bl-note">Pick the colour that feels most like your farm.</p>
                    <div className="fm-bl-swatches">
                      {PHOTO_COLOURS.map((c) => (
                        <i key={c} style={{ background: c, boxShadow: `0 0 0 3px #fcfcfa, 0 0 0 5px ${c}` }} />
                      ))}
                    </div>
                  </div>
                ) : (
                  <div key={`panel-${tab}`} className="fm-bl-panel">
                    <p className="fm-ap-picks fm-bl-picks">
                      <Sprout size={16} /> Sprout AI picks for you
                    </p>
                    <div className="fm-bl-pickList">
                      {PICKS[TABS[tab]].map((p) => (
                        <div key={p.name} className={`fm-bl-pick${["pairing", "caprasimo", "wordmark", "sunlogo"].includes(p.sample) ? " fm-bl-pickType" : ""}${p.on ? " on" : ""}`}>
                          <PickSample s={p.sample} />
                          <span>
                            <strong>{p.name}</strong>
                            <small>{p.desc}</small>
                            <em>{p.from}</em>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <p className="fm-ap-label">Tell Sprout AI what you want</p>
                  <div className="fm-bl-input">
                    <span>{ASK}</span>
                    <Mic />
                  </div>
                </div>
              </div>
              <div className="fm-ap-foot">{btn("save", "Save brand")}</div>
            </section>

            {/* 3. Your brand kit */}
            <section className={screen === 2 ? "fm-ap-screen on" : "fm-ap-screen"}>
              <div className="fm-ap-head">
                <span />
                <span />
                <Icon name="close" size={22} className="fm-ap-close" />
              </div>
              <div className={kitScroll ? "fm-ap-body fm-bl-body fm-bl-kitScroll" : "fm-ap-body fm-bl-body"}>
                <div>
                  <p className="fm-bl-saved">
                    <Icon name="check" size={16} /> Saved to your profile
                  </p>
                  <h3 className="fm-ap-h1">Your brand kit</h3>
                  <p className="fm-ap-sub">Sprout AI uses it on your packaging, farm page and product cards.</p>
                </div>
                <div className="fm-bl-kitLogo">
                  <div style={{ background: ORCHARD.main, color: CREAM }}>
                    <span style={ORCHARD.logo}>Delima Orchard</span>
                  </div>
                  <div style={{ background: ORCHARD.main }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={ORCHARD.pattern} alt="" />
                  </div>
                </div>
                <dl className="fm-ap-used">
                  {KIT.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>
                        {v} <Icon name="chevronRight" size={18} />
                      </dd>
                    </div>
                  ))}
                </dl>
                <div>
                  <p className="fm-ap-label">Where it shows</p>
                  <div className="fm-bl-where">
                    {WHERE.map(([t, s]) => (
                      <p key={t}>
                        <span>
                          <strong>{t}</strong>
                          <small>{s}</small>
                        </span>
                        <Icon name="chevronRight" size={20} />
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="fm-ap-foot">
                {btn("x", "Add your first product")}
                <p className="fm-ap-link fm-bl-center">Back to home</p>
              </div>
            </section>
          </div>
        </Phone>
      </div>
    </DemoStage>
  );
}
