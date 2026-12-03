"use client";

import { useEffect, useRef, useState } from "react";
import { Phone } from "./Homes";
import { Icon } from "./icons";
import { DemoStage, Sprout } from "./shared";
import "./farmily.css";

// Adding a product, as it runs in the live prototype (farmer side, Add product, v2): the app reads
// the photo, fills in the details, designs the packaging, and the product goes live. Screens,
// labels and values are the prototype's own showcase product, added by Mei of Delima Orchard (the
// made-up demo farmer); the opening photo is a stand-in, since the prototype keeps whatever photo
// the farmer takes. The packaging screen is v3 (Figma "Packaging v3 / Your packaging"): pick one of
// the farm's brand themes, then the form Sprout recommends, then confirm. The film ends where the
// design is applied: Saved in Products, with an AI-generated product photo of the chosen pack.
// Publishing to the marketplace is a separate flow and is not shown. Three steps the prototype also has
// (Saved, Check your details, Make it yours) are skipped here to keep the film short.
//
// It plays by itself, like Ask Sprout: it starts when the phone is mostly on screen, loops, and
// stops when scrolled away. With reduced motion it shows the last screen and does not move.
const PHOTO = "/projects/farmily/add/pomegranate-photo.jpg";
const SAVED = "/projects/farmily/add/ai-product-photo.jpg";
const FARM = "Delima Orchard";
const USED: [string, string][] = [
  ["Colour", "From your photo"],
  ["Fonts and band", "From Orchard warmth"],
  ["Shape", "Pulp cradle"],
];
const THEMES = [
  { name: "Orchard warmth", img: "/projects/farmily/add/theme-orchard.jpg", bag: "/projects/farmily/add/theme-orchard-bag.jpg", line: "Let each fruit ripen on the tree, and pick it only when it is ready", source: "philosophy" },
  { name: "Made with care", img: "/projects/farmily/add/theme-care.jpg", bag: "/projects/farmily/add/theme-care-bag.jpg", line: "We still pick every fruit by hand when the skin turns deep red, and bring them to the Sunday market ourselves", source: "story" },
  { name: "Fresh from the farm", img: "/projects/farmily/add/theme-fresh.jpg", bag: "/projects/farmily/add/theme-fresh-bag.jpg", line: "Fresh and seasonal", source: "growing practices" },
];
const FOUND = ["Pomegranate", "1 fruit", "Check the details next"];
const CATEGORIES = ["Vegetables", "Fruit", "Herbs", "Dairy", "Bakery"];
const FIELDS: [string, string, boolean][] = [
  ["Product name", "Pomegranate", true],
  ["Ingredients", "Pomegranate", false],
  ["Allergens", "No allergens declared", true],
];

type Screen = 0 | 1 | 2 | 3;
const FORMS = ["Pulp cradle", "Paper bag", "Tray", "Gift box"];
// The form tiles' icons, as in the prototype and Figma Choice tiles (feather style, 20px).
const FORM_ICONS = [
  "M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L4.6 14M11 19h8.2a1.8 1.8 0 0 0 1.6-2.7l-1.2-2M14 16l-3 3 3 3M8.3 13.6 7.2 9.5 3.1 10.6M9.3 5.8l.9-1.5a1.8 1.8 0 0 1 3.1 0l3.9 6.8M13.4 10.1l3.9 1.1 1.1-4.1",
  "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
  "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  "M21 8v13H3V8M1 3h22v5H1zM10 12h4",
];

export function Steps({ on }: { on: number }) {
  return (
    <span className="fm-ap-steps" aria-hidden>
      {[0, 1, 2].map((n) => (
        <i key={n} className={n === on ? "on" : n < on ? "done" : undefined} />
      ))}
    </span>
  );
}

export function Header({ back, step }: { back?: boolean; step: number }) {
  return (
    <div className="fm-ap-head">
      {back ? <Icon name="arrowLeft" size={22} className="fm-ap-back" /> : <span />}
      <Steps on={step} />
      <Icon name="close" size={22} className="fm-ap-close" />
    </div>
  );
}

export default function AddProduct() {
  const [screen, setScreen] = useState<Screen>(0);
  const [found, setFound] = useState(0);
  const [filled, setFilled] = useState(0);
  const [focus, setFocus] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [checked, setChecked] = useState(false);
  const [tap, setTap] = useState<string | null>(null);
  const [pack, setPack] = useState(0);
  const [form, setForm] = useState(0);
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
      setFound(s === 0 ? 0 : 3);
      setFilled(4);
      setFocus(false);
      setScrolled(false);
      setChecked(s > 1);
      setPack(0);
      setForm(0);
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
      // 1. Reading the photo: what Sprout recognises appears one by one.
      step(900, () => setFound(1));
      step(600, () => setFound(2));
      step(600, () => setFound(3));
      // 2. The details, already filled in from the photo (as in the app, all at once); the
      //    allergens are the line to check.
      step(1100, () => reset(1));
      step(1200, () => setFocus(true));
      step(1300, () => {
        setFocus(false);
        setScrolled(true);
      });
      step(800, () => setChecked(true));
      step(500, () => {});
      press("continue", () => reset(2));
      // 3. The packaging: look down the brand themes (Sprout's pick is first), then the form.
      step(1500, () => setPack(1));
      step(1600, () => setPack(2));
      step(1600, () => setPack(3));
      // Trying another form redraws every theme in it; then back to Sprout's suggestion.
      step(1200, () => setTap("form-1"));
      step(200, () => {
        setTap(null);
        setForm(1);
      });
      step(1900, () => setTap("form-0"));
      step(200, () => {
        setTap(null);
        setForm(0);
      });
      step(1200, () => {});
      press("design", () => reset(3));
      // 4. Saved in Products: the design applied to the product.
      step(4600, play);
    };
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? (still ? reset(3) : play()) : clear()),
      { threshold: 0.6 },
    );
    if (root.current) io.observe(root.current);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);

  const btn = (label: string, text: string, kind = "fm-ap-primary", off = false) => (
    <span className={`${kind}${off ? " fm-ap-off" : ""}${tap === label ? " fm-ap-tap" : ""}`}>{text}</span>
  );

  return (
    <DemoStage label="Farmily adding a product demo">
      <div className="fm-solo" ref={root}>
        <Phone>
          <div className="fm-ap" aria-live="polite">
            {/* 1. Reading your photo */}
            <section className={screen === 0 ? "fm-ap-screen on" : "fm-ap-screen"}>
              <Header step={0} />
              <div className="fm-ap-body">
                <h3 className="fm-ap-h1">Reading your photo&hellip;</h3>
                <div className="fm-ap-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={PHOTO} alt="" />
                  <span className="fm-ap-scan" />
                  <div className="fm-ap-found">
                    {FOUND.slice(0, found).map((f, i) => (
                      <span key={f}>
                        {i < 2 && <Icon name="check" size={14} />}
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="fm-ap-link">Cancel reading</p>
              </div>
              <div className="fm-ap-foot">{btn("x", "Continue", "fm-ap-primary", true)}</div>
            </section>

            {/* 2. Product details */}
            <section className={screen === 1 ? "fm-ap-screen on" : "fm-ap-screen"}>
              <Header back step={0} />
              <div className={scrolled ? "fm-ap-body fm-ap-scroll" : "fm-ap-body"}>
                <h3 className="fm-ap-h1">Product details</h3>
                <div className="fm-ap-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={PHOTO} alt="" />
                  <p>
                    <Icon name="sparkle" size={14} /> We&rsquo;ll use this photo to design your packaging.
                  </p>
                </div>
                <div>
                  <p className="fm-ap-label">Category</p>
                  <div className="fm-ap-cats">
                    {CATEGORIES.map((c) => (
                      <span key={c} className={c === "Fruit" && filled > 0 ? "on" : undefined}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                {FIELDS.map(([label, value, req], i) => (
                  <div key={label} className={label === "Allergens" && focus ? "fm-ap-field fm-ap-focus" : "fm-ap-field"}>
                    <p className="fm-ap-label">
                      {label}
                      {req && <b> *</b>}
                    </p>
                    <span className={label === "Ingredients" ? "fm-ap-input fm-ap-tall" : "fm-ap-input"}>
                      <em className={filled > i + 1 ? "in" : undefined}>{value}</em>
                      {label === "Allergens" && <Icon name="chevronDown" size={20} />}
                    </span>
                  </div>
                ))}
                <div className="fm-ap-pair">
                  {[
                    ["Quantity", "1 fruit"],
                    ["Price (SGD)", "SGD 5.00"],
                  ].map(([label, value]) => (
                    <div key={label} className="fm-ap-field">
                      <p className="fm-ap-label">
                        {label}
                        <b> *</b>
                      </p>
                      <span className="fm-ap-input">
                        <em className={filled > 3 ? "in" : undefined}>{value}</em>
                      </span>
                    </div>
                  ))}
                </div>
                <p className="fm-ap-check">
                  <span className={checked ? "on" : undefined}>{checked && <Icon name="check" size={14} />}</span>
                  All details are correct
                </p>
              </div>
              <div className="fm-ap-foot">{btn("continue", "Continue", "fm-ap-primary", !checked)}</div>
            </section>

            {/* 3. Your packaging */}
            <section className={screen === 2 ? "fm-ap-screen on" : "fm-ap-screen"}>
              <Header back step={1} />
              <div className="fm-ap-body fm-ap-pack" style={{ transform: `translateY(${[0, -250, -640, -1214][pack]}px)` }}>
                <div>
                  <h3 className="fm-ap-h1">Your packaging</h3>
                  <p className="fm-ap-sub">Sprout AI made packaging in each of your brand themes. Pick a theme, then a form.</p>
                </div>
                <div>
                  <p className="fm-ap-label">What we used</p>
                  <dl className="fm-ap-used">
                    {USED.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{k === "Shape" ? FORMS[form] : v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div>
                  <p className="fm-ap-label">Design theme</p>
                  <p className="fm-ap-picks">
                    <Sprout size={16} /> Sprout AI picks for you
                  </p>
                  <div className="fm-ap-opts">
                    {THEMES.map((o, i) => (
                      <div key={o.name} className={i === 0 ? "fm-ap-opt on" : "fm-ap-opt"}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={form === 1 ? o.bag : o.img} alt="" />
                        <p className="fm-ap-optName">
                          {o.name}
                          {i === 0 && <Icon name="check" size={16} />}
                        </p>
                        <p className="fm-ap-optLine">
                          <small>Line on the pack</small>
                          <span>&ldquo;{o.line}&rdquo;</span>
                          <small>From your {o.source}</small>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="fm-ap-label">Form</p>
                  <div className="fm-ap-forms">
                    {FORMS.map((f, i) => (
                      <div key={f} className={`fm-ap-form${i === form ? " on" : ""}${i === 2 ? " off" : ""}${tap === `form-${i}` ? " fm-ap-tap" : ""}`}>
                        <span className="fm-ap-formTop">
                          <span className="fm-ap-well">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                              <path d={FORM_ICONS[i]} />
                            </svg>
                          </span>
                          <span className="fm-ap-radio">{i === form && <Icon name="check" size={12} />}</span>
                        </span>
                        <strong>{f}</strong>
                        {i === 0 && <small>Suggested: 1 firm fruit, about 10 cm</small>}
                        {i === 2 && <small>For 2 to 6 pieces</small>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="fm-ap-foot fm-ap-row">
                {btn("x", "Back", "fm-ap-secondary")}
                {btn("design", "Confirm the design")}
              </div>
            </section>

            {/* 4. Saved in Products */}
            <section className={screen === 3 ? "fm-ap-screen on" : "fm-ap-screen"}>
              <Header back step={1} />
              <div className="fm-ap-body">
                <p className="fm-ap-savedBar">
                  <span>
                    <Icon name="check" size={14} />
                  </span>
                  <span>
                    <strong>Saved in Products</strong>
                    <small>You can now view and download your packaging design there.</small>
                  </span>
                </p>
                <div className="fm-ap-savedCard">
                  <div className="fm-ap-savedPhoto">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={SAVED} alt="A pomegranate in a pulp cradle with a red Delima Orchard band, AI-generated product photo" />
                    <i>AI</i>
                  </div>
                  <h3 className="fm-ap-h1">Pomegranate</h3>
                  <p className="fm-ap-farmName">{FARM}</p>
                  <p className="fm-ap-price">SGD 5.00 / 1 fruit</p>
                  <p className="fm-ap-allergen">Allergens: No allergens declared</p>
                </div>
              </div>
              <div className="fm-ap-foot fm-ap-row">
                {btn("x", "View catalogue", "fm-ap-secondary")}
                {btn("y", "Publish to marketplace")}
              </div>
            </section>
          </div>
        </Phone>
      </div>
    </DemoStage>
  );
}
