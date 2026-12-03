"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { DemoStage, Sprout, useLookAround } from "./shared";
import { Icon, type IconName } from "./icons";
import "./farmily.css";

// The two homes side by side: the shopper's (Figma "Farmily - UI" > Customer Side v2 > Home) and
// the farmer's (Farmer Side v1 > Home v2). Text, prices, numbers and photos are the screens' own;
// the screens are laid out at their Figma size (402 wide) and scaled to fit the phone.
// What can be done here: scroll each home, pick a category, like a product, swipe the farm
// cards, and on the farmer side follow Sprout and "Your brand" down to the demos further on.
const IMG = "/projects/farmily/home";

// Local favourite strips take the farm's own brand colour (the three looks in BrandLooks).
const FARM = {
  gv: { name: "Green Valley Farm", av: "av-gv", colour: "#3f5a3c" },
  hh: { name: "Happy Hill Farm", av: "av-hh", colour: "#3e5566" },
  bg: { name: "Bee Good Apiary", av: "av-bg", colour: "#76602e" },
  rb: { name: "Riverbend Farm" },
  ff: { name: "Field and Flour" },
} as const;

type Product = {
  id: string;
  name: string;
  farm: keyof typeof FARM;
  img: string;
  price: string;
  was?: string;
  off?: string;
  tag?: "Low waste" | "Small batch" | "Local";
  local?: boolean;
  ai?: boolean;
};

const RECOMMENDED: Product[] = [
  {
    id: "r1",
    name: "Fresh spinach",
    farm: "rb",
    img: "spinach",
    price: "SGD 3.20",
    was: "SGD 4.00",
    off: "-20%",
    tag: "Low waste",
    ai: true,
  },
  {
    id: "r2",
    name: "Lemongrass Tea",
    farm: "gv",
    img: "lemongrass",
    price: "SGD 6.00",
    was: "SGD 7.30",
    off: "-18%",
    local: true,
    ai: true,
  },
  {
    id: "r3",
    name: "Sourdough loaf",
    farm: "ff",
    img: "sourdough-lg",
    price: "SGD 8.00",
    tag: "Local",
  },
];
const DEALS: Product[] = [
  {
    id: "d1",
    name: "Goat milk",
    farm: "hh",
    img: "goat-milk",
    price: "SGD 6.50",
    was: "SGD 8.00",
    off: "-19%",
    local: true,
    ai: true,
  },
  {
    id: "d2",
    name: "Fresh spinach",
    farm: "rb",
    img: "spinach",
    price: "SGD 3.20",
    was: "SGD 4.00",
    off: "-20%",
    tag: "Low waste",
    ai: true,
  },
  {
    id: "d3",
    name: "Lemongrass Tea",
    farm: "gv",
    img: "lemongrass",
    price: "SGD 6.00",
    was: "SGD 7.30",
    off: "-18%",
    local: true,
    ai: true,
  },
];
const DAIRY: Product[] = [
  {
    id: "h1",
    name: "Raw wildflower honey",
    farm: "bg",
    img: "honey",
    price: "SGD 12.00",
    local: true,
  },
  {
    id: "h2",
    name: "Goat cheese",
    farm: "hh",
    img: "goat-cheese-lg",
    price: "SGD 9.80",
    tag: "Small batch",
  },
  {
    id: "h3",
    name: "Goat milk",
    farm: "hh",
    img: "goat-milk",
    price: "SGD 6.50",
    was: "SGD 8.00",
    off: "-19%",
    local: true,
    ai: true,
  },
];
const CATEGORIES = [
  ["Honey", "cat-honey"],
  ["Preserves", "cat-preserves"],
  ["Vegetables", "cat-vegetables"],
  ["Bakery", "sourdough"],
  ["Dairy", "goat-cheese"],
] as const;
const FARMS = [
  {
    name: "Green Valley Farm",
    what: "Honey and tea",
    rating: "4.8",
    img: "farm-gv",
  },
  {
    name: "Bee Good Apiary",
    what: "Raw honey and jam",
    rating: "4.9",
    img: "farm-bg",
  },
  {
    name: "Happy Hill Farm",
    what: "Goat milk and cheese",
    rating: "4.7",
    img: "farm-hh",
  },
];
// The Fresh picks card stack, back to front.
const STACK = ["honey", "goat-cheese-lg", "tomatoes"];

function Wordmark({
  badge,
  children,
}: {
  badge: string;
  children?: ReactNode;
}) {
  return (
    <div className="fm-h-top">
      <span className="fm-h-word">
        <Sprout size={28} />
        Farmily
      </span>
      <span className="flex items-center gap-4">
        <span className="fm-h-badge">
          <Icon name="chat" />
          <b>{badge}</b>
        </span>
        {children}
      </span>
    </div>
  );
}

export function TabBar({ items, on = 0 }: { items: IconName[]; on?: number }) {
  return (
    <div className="fm-h-tabs" aria-hidden>
      {items.map((n, i) => (
        <span key={n} className={i === on ? "fm-h-tab fm-h-tab-on" : "fm-h-tab"}>
          <Icon name={n} />
        </span>
      ))}
    </div>
  );
}

function Header({ title, more = "See all" }: { title: string; more?: string }) {
  return (
    <div className="fm-h-row">
      <h3 className="fm-h-title">{title}</h3>
      <span className="fm-h-link">{more}</span>
    </div>
  );
}

function ProductCard({
  p,
  liked,
  onLike,
}: {
  p: Product;
  liked: boolean;
  onLike: () => void;
}) {
  const farm = FARM[p.farm];
  const local = p.local && "colour" in farm ? farm : null;
  return (
    <article
      className="fm-h-card"
      style={local ? { borderColor: local.colour } : undefined}
    >
      <div className="fm-h-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${IMG}/${p.img}.jpg`} alt="" loading="lazy" />
        {p.off && <span className="fm-h-off">{p.off}</span>}
        <button
          type="button"
          className="fm-h-heart"
          aria-pressed={liked}
          aria-label={`${liked ? "Unlike" : "Like"} ${p.name}`}
          onClick={onLike}
        >
          <Icon
            name="heart"
            size={20}
            fill={liked ? "currentColor" : undefined}
          />
        </button>
        {p.tag && (
          <span className="fm-h-tag">
            <Sprout size={14} />
            {p.tag}
          </span>
        )}
        {p.ai && <span className="fm-h-ai">AI</span>}
      </div>
      {local && (
        <div className="fm-h-local" style={{ background: local.colour }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/${local.av}.jpg`} alt="" loading="lazy" />
          Local favourite
        </div>
      )}
      <div className="fm-h-body">
        <p className="fm-h-name">{p.name}</p>
        <p className="fm-h-farm">{farm.name}</p>
        <p className="fm-h-price">
          {p.price}
          {p.was && <s>{p.was}</s>}
        </p>
      </div>
    </article>
  );
}

function Shopper() {
  const [cat, setCat] = useState<string | null>(null);
  const [liked, setLiked] = useState<string[]>([]);
  const like = (id: string) =>
    setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  const stack = STACK;
  const row = (list: Product[]) => (
    <div className="fm-h-scroll">
      {list.map((p) => (
        <ProductCard
          key={p.id}
          p={p}
          liked={liked.includes(p.id)}
          onLike={() => like(p.id)}
        />
      ))}
    </div>
  );
  return (
    <>
      <Wordmark badge="2">
        <Icon name="bell" />
      </Wordmark>
      <p className="fm-h-where">
        <Icon name="pin" size={20} />
        Singapore 560123
        <Icon name="chevronDown" size={18} />
      </p>
      <h2 className="fm-h-hero">
        Picked this morning,
        <br />
        on your table{" "}
        <span className="fm-h-tonight">
          tonight
          <svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none">
            <path d="M2 6c10-4 18 3 28-1s16-3 26 0 18 2 26-1 12-1 16 0" />
          </svg>
        </span>
      </h2>
      <div className="fm-h-searchrow">
        <div className="fm-h-search">
          <Icon name="search" size={20} />
          <span>Search farm products</span>
          <span className="fm-h-ask">
            <Sprout size={16} leaf="#94D9AE" />
            Ask Sprout AI
          </span>
        </div>
        <span className="fm-h-round">
          <Icon name="cart" size={22} />
        </span>
      </div>
      <div
        className="fm-h-scroll fm-h-cats"
        role="group"
        aria-label="Categories"
      >
        {CATEGORIES.map(([name, img]) => (
          <button
            key={name}
            type="button"
            className="fm-h-cat"
            aria-pressed={cat === name}
            onClick={() => setCat((c) => (c === name ? null : name))}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/${img}.jpg`} alt="" loading="lazy" />
            {name}
          </button>
        ))}
      </div>
      <div className="fm-h-picks">
        <div>
          <p className="fm-h-picks-title">Fresh picks</p>
          <p className="fm-h-picks-sub">
            Swipe right to discover farms you&rsquo;ll love!
          </p>
          {/* Farm match has its own section further down; the button takes you there. */}
          <a href="#farmily-swipe" className="fm-h-picks-btn fm-h-open">
            Start swiping
          </a>
        </div>
        <div className="fm-h-stack" aria-hidden>
          {stack.map((img, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={img}
              src={`${IMG}/${img}.jpg`}
              alt=""
              className={`fm-h-stack-${i}`}
            />
          ))}
        </div>
      </div>
      <Header title="Recommended for you" />
      <p className="fm-h-because">
        <Sprout size={16} />
        Based on your top picks
      </p>
      {row(RECOMMENDED)}
      <Header title="Deals ending soon" />
      {row(DEALS)}
      <Header title="Honey and dairy" />
      {row(DAIRY)}
      <Header title="Farms near you" />
      <div className="fm-h-scroll">
        {FARMS.map((f) => (
          <article key={f.name} className="fm-h-farmcard">
            <div className="fm-h-farmphoto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/${f.img}.jpg`} alt="" loading="lazy" />
              <span className="fm-h-tag fm-h-tag-top">
                <Sprout size={14} />
                Organic certified
              </span>
            </div>
            <div className="fm-h-body">
              <p className="fm-h-name fm-h-name-sm">{f.name}</p>
              <p className="fm-h-farm fm-h-rating">
                {f.what}
                <span>
                  <Icon
                    name="star"
                    size={14}
                    fill="#f5b82e"
                    className="fm-h-star"
                  />
                  {f.rating}
                </span>
              </p>
            </div>
          </article>
        ))}
      </div>
      <TabBar items={["home", "compass", "bag", "user"]} />
    </>
  );
}

const PRODUCTS = [
  {
    name: "Wildflower Honey",
    price: "SGD 14.00",
    size: "250 g",
    img: "wildflower",
    live: true,
  },
  {
    name: "Lemongrass Tea",
    price: "SGD 6.00",
    size: "20 bags",
    img: "lemongrass",
    live: true,
  },
  {
    name: "Pandan Kaya",
    price: "SGD 9.50",
    size: "200 g",
    img: "kaya",
    live: true,
  },
  {
    name: "Mango Jam",
    price: "SGD 8.00",
    size: "220 g",
    img: "mango",
    live: false,
  },
];
const STATS = [
  ["72", "Orders"],
  ["SGD 17.22", "Avg. order"],
  ["1,240", "Shop views"],
  ["86", "Followers"],
  ["64", "Customers"],
  ["12", "Repeat buyers"],
];
const REGIONS = [
  ["East", 42],
  ["Central", 29],
  ["West", 17],
  ["North", 12],
] as const;

function Farmer() {
  const look = useLookAround();
  return (
    <>
      <Wordmark badge="1" />
      <div className="fm-h-farmhead">
        <span className="fm-h-avatar">
          <svg
            aria-hidden
            width="24"
            height="24"
            viewBox="0 0 20 20"
            fill="none"
            stroke="#fcfcfa"
            strokeWidth="1.67"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9.17 16.67a5.83 5.83 0 0 1-1-11.58c4.75-.92 6-1.36 7.66-3.42.84 1.66 1.67 3.48 1.67 6.66 0 4.59-3.98 8.34-8.33 8.34Z" />
            <path d="M1.67 17.5c0-2.5 1.54-4.47 4.23-5 2.02-.4 4.1-1.67 4.93-2.5" />
          </svg>
        </span>
        <span>
          <span className="fm-h-farmname">Green Valley Farm</span>
          <span className="fm-h-farm">Lim Chu Kang</span>
        </span>
      </div>
      <div className="fm-h-panel fm-h-split">
        <div>
          <p className="fm-h-big">SGD 1,240</p>
          <p className="fm-h-farm">Sales this month</p>
        </div>
        <div>
          <p className="fm-h-big">4</p>
          <p className="fm-h-farm">Orders to prepare</p>
        </div>
      </div>
      {/* On the farmer's home this card opens the growth ideas; here it is only shown. */}
      <div className="fm-h-brief">
        <Sprout size={40} look={look} leaf="#94D9AE" />
        <span>
          <strong>Sprout AI has 2 opportunities for you</strong>
          <small>Explore sales opportunities</small>
        </span>
        <Icon name="chevronRight" />
      </div>
      <Header title="Your products" more="See all (4)" />
      <div className="fm-h-scroll">
        {PRODUCTS.map((p) => (
          <article key={p.name} className="fm-h-card fm-h-card-f">
            <div className="fm-h-photo fm-h-photo-f">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/${p.img}.jpg`} alt="" loading="lazy" />
            </div>
            <div className="fm-h-body">
              <p className="fm-h-name">{p.name}</p>
              <p className="fm-h-fprice">{p.price}</p>
              <p className="fm-h-farm">{p.size}</p>
              <div className="fm-h-status">
                <span
                  className={p.live ? "fm-h-pill fm-h-pill-live" : "fm-h-pill"}
                >
                  <i />
                  {p.live ? "Published" : "Draft"}
                </span>
                <Icon name="more" />
              </div>
            </div>
          </article>
        ))}
        <div className="fm-h-add">
          <Icon name="plus" />
          Add product
        </div>
      </div>
      <div className="fm-h-row">
        <h3 className="fm-h-title">My sales</h3>
        <span className="fm-h-select">
          Last 30 days
          <Icon name="chevronDown" size={18} />
        </span>
      </div>
      <div className="fm-h-panel">
        <p className="fm-h-farm">Lifetime earnings</p>
        <p className="fm-h-huge">SGD 12,480.00</p>
        <p className="fm-h-farm">
          <b className="fm-h-up">+12%</b> this month
        </p>
        <svg
          className="fm-h-chart"
          viewBox="0 0 338 120"
          aria-label="Sales over the last four weeks, rising"
        >
          <path
            d="M8 86C60 80 80 60 130 56s90 10 120 6 50-12 80-14V104H8Z"
            fill="#e2f5e9"
          />
          <path
            d="M8 86C60 80 80 60 130 56s90 10 120 6 50-12 80-14"
            fill="none"
            stroke="#19a35a"
            strokeWidth="2.5"
          />
          <circle cx="330" cy="48" r="4" fill="#19a35a" />
          <line x1="0" x2="338" y1="104" y2="104" stroke="#e0e0dc" />
        </svg>
        <div className="fm-h-weeks">
          <span>Week 1</span>
          <span>Week 2</span>
          <span>Week 3</span>
          <span>Week 4</span>
        </div>
        <div className="fm-h-stats">
          {STATS.map(([n, l]) => (
            <div key={l}>
              <p className="fm-h-mid">{n}</p>
              <p className="fm-h-farm">{l}</p>
            </div>
          ))}
        </div>
        <p className="fm-h-link fm-h-more">
          Sales report
          <Icon name="chevronRight" size={16} />
        </p>
      </div>
      <Header title="Your customers" />
      <div className="fm-h-panel">
        <div className="fm-h-split3">
          <div>
            <p className="fm-h-big">
              4.8{" "}
              <Icon
                name="star"
                size={18}
                fill="#f5b82e"
                className="fm-h-star"
              />
            </p>
            <p className="fm-h-farm">Rating</p>
          </div>
          <div>
            <p className="fm-h-big">130</p>
            <p className="fm-h-farm">Reviews</p>
          </div>
          <div>
            <p className="fm-h-big">94%</p>
            <p className="fm-h-farm">Positive</p>
          </div>
        </div>
        <div className="fm-h-review">
          <p className="fm-h-name fm-h-name-xs">Sarah W.</p>
          <p className="fm-h-farm">Wildflower Honey</p>
          <p className="fm-h-quote">
            &ldquo;Light and floral, lovely in my morning tea.&rdquo;
          </p>
        </div>
        <div className="fm-h-summary">
          <p className="fm-h-because fm-h-because-in">
            <Sprout size={18} />
            Sprout AI&rsquo;s review summary
            <span className="fm-h-chip">Mostly positive</span>
          </p>
          <p className="fm-h-text">
            Customers most often praise flavour and freshness. Quality is
            another positive theme. Price and delivery timing are the main areas
            to watch.
          </p>
          <div
            className="fm-h-bar"
            aria-label="Positive 94%, mixed 4%, negative 2%"
          >
            <i style={{ width: "94%", background: "#19a35a" }} />
            <i style={{ width: "4%", background: "#d9a441" }} />
            <i style={{ width: "2%", background: "#d9534f" }} />
          </div>
        </div>
      </div>
      <div className="fm-h-panel">
        <p className="fm-h-name fm-h-name-sm">Top regions</p>
        {REGIONS.map(([r, v]) => (
          <div key={r} className="fm-h-region">
            <span>{r}</span>
            <span className="fm-h-track">
              <i style={{ width: `${v}%` }} />
            </span>
            <span>{v}%</span>
          </div>
        ))}
      </div>
      <div className="fm-h-brand">
        <div>
          <p className="fm-h-brand-title">
            <Icon name="sparkle" size={20} />
            Your brand
          </p>
          <p>4 designs. Make a new one from your brand.</p>
          {/* "Open" leads to the brand looks demo further down the page. */}
          <a href="#farmily-brand" className="fm-h-picks-btn fm-h-open">
            Open
            <Icon name="arrowRight" size={18} />
          </a>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${IMG}/brand.jpg`} alt="" loading="lazy" />
      </div>
      <TabBar items={["home", "box", "sparkle", "doc", "user"]} />
    </>
  );
}

// Both phones at once on a wide column; one at a time, with a Customer / Farmer switch, on a
// narrow one. The screen slides across in 200ms so the switch reads as the other side of
// the same app, not a new page.
function StatusBar({ top }: { top?: "orange" | "dark" }) {
  return (
    <div className={top ? `fm-status fm-status-${top}` : "fm-status"} aria-hidden>
      <span>9:41</span>
      <span className="fm-status-icons">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 2.6c2.2 0 4.2.8 5.7 2.2l1.2-1.3A10 10 0 0 0 8 .8 10 10 0 0 0 1.1 3.5l1.2 1.3A8.2 8.2 0 0 1 8 2.6Zm0 3.6c1.2 0 2.3.4 3.2 1.2l1.2-1.3A6.6 6.6 0 0 0 8 4.4c-1.7 0-3.2.6-4.4 1.7l1.2 1.3c.9-.8 2-1.2 3.2-1.2Zm0 3.5c-.5 0-1 .2-1.4.5L8 11.6l1.4-1.4c-.4-.3-.9-.5-1.4-.5Z" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="23"
            height="12"
            rx="3.5"
            stroke="currentColor"
            opacity="0.4"
          />
          <rect x="2" y="2" width="20" height="9" rx="2" fill="currentColor" />
          <path
            d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z"
            fill="currentColor"
            opacity="0.5"
          />
        </svg>
      </span>
    </div>
  );
}

type Side = { name: string; aria: string; body: ReactNode; live?: string };

// The real prototype in the phone. The rebuilt home shows first, so the phone is never blank,
// and the live app fades in over it once it has loaded and drawn.
// The prototype reports what colour is at its top and whether it has scrolled (embedReport.ts in
// the team repo). The status bar takes that colour, with white text on a dark or bright one, as
// iOS does, and the blur under the status bar shows only while something has scrolled under it.
const darkEnough = (rgb: string) => {
  const [r, g, b] = (rgb.match(/[\d.]+/g) ?? []).map(Number);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.7;
};

function LiveScreen({ src, title, children }: { src: string; title: string; children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const d = e.data as { type?: string; color?: string; scrolled?: boolean } | null;
      if (e.source !== frame.current?.contentWindow || d?.type !== "farmily:top") return;
      const screen = box.current?.closest<HTMLElement>(".fm-screen");
      if (!screen || !box.current) return;
      if (typeof d.color === "string" && /^rgba?\([\d.,\s]+\)$/.test(d.color)) {
        screen.style.setProperty("--fm-bar", d.color);
        screen.classList.add("fm-bar");
        screen.classList.toggle("fm-bar-light", darkEnough(d.color));
      }
      box.current.classList.toggle("fm-scrolled", d.scrolled === true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);
  return (
    <div className="fm-live" ref={box}>
      <div className="fm-live-under" aria-hidden={ready}>
        {children}
      </div>
      <iframe ref={frame} src={src} title={title} className={ready ? "fm-live-on" : undefined} onLoad={() => window.setTimeout(() => setReady(true), 700)} />
      <span className="fm-live-edge" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

// The phone every Farmily screen sits in: status bar on top, home indicator at the bottom.
// `top` colours the status bar to match the top of the screen beneath it, as iOS does.
export function Phone({ children, top }: { children: ReactNode; top?: "orange" | "dark" }) {
  return (
    <div className="fm-device">
      <div className="fm-screen">
        <StatusBar top={top} />
        {children}
        <span className="fm-home-bar" aria-hidden />
      </div>
    </div>
  );
}

// Two phones side by side; on a narrow column, one at a time with a switch above. The labels and
// the switch are the site's (Small 13, ink, regular); only the screens are Farmily's.
export function PhonePair({ label, sides }: { label: string; sides: [Side, Side] }) {
  const [side, setSide] = useState<"buy" | "sell">("buy");
  return (
    <DemoStage label={label}>
      <div className="fm-homes" data-side={side}>
        <div className="fm-sides font-sans text-small text-foreground" role="group" aria-label="Choose a screen">
          {sides.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={side === (i ? "sell" : "buy")} onClick={() => setSide(i ? "sell" : "buy")}>
              {s.name}
            </button>
          ))}
        </div>
        <div className="fm-phones">
          {sides.map((s) => (
            <figure key={s.name} className="fm-phone-wrap">
              <figcaption className="font-sans text-small text-foreground">{s.name}</figcaption>
              <Phone>
                {s.live ? (
                  <LiveScreen src={s.live} title={s.aria}>
                    {s.body}
                  </LiveScreen>
                ) : (
                  <div className="fm-device-scroll" tabIndex={0} aria-label={s.aria}>
                    {s.body}
                  </div>
                )}
              </Phone>
            </figure>
          ))}
        </div>
      </div>
    </DemoStage>
  );
}

export function FarmerHome() {
  return (
    <div className="fm-h">
      <Farmer />
    </div>
  );
}

// The team's live prototype. Each phone opens straight on its home: the shopper side by its
// screen name, the farmer side with ?start=farmer, which signs in to the public demo farm.
const PROTO = "https://farmily-sg.vercel.app";
const FARMER_START = `${PROTO}/?start=farmer`;

export default function Homes() {
  return (
    <PhonePair
      label="Farmily home screens for shoppers and farmers"
      sides={[
        { name: "Customer", aria: "Customer home, live prototype", body: <div className="fm-h"><Shopper /></div>, live: `${PROTO}/customer/index.html#home` },
        { name: "Farmer", aria: "Farmer home, live prototype", body: <FarmerHome />, live: FARMER_START },
      ]}
    />
  );
}
