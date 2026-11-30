"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Phone, TabBar } from "./Homes";
import { Icon } from "./icons";
import { DemoStage, Sprout } from "./shared";
import "./farmily.css";

// Farm match, the shopper's swipe (Figma "Farmily - UI" > Customer Side v2 > 4 Explore: Swipe,
// Why this farm, Liked, All done, Nothing liked). Every line and both farms are the file's; the
// deck there is two farms deep. The card can be dragged or flung, or use Pass and Like. Sprout's
// tilted note pops onto each new card, and "Why this farm?" flips the card to Sprout's reasons.
const IMG = "/projects/farmily/home";
type Farm = { name: string; short: string; img: string; best: string; meta: string; note: [string, string]; why?: string[] };
const FARMS: Farm[] = [
  {
    name: "Green Valley Farm",
    short: "GV",
    img: "match-gv",
    best: "Best at: honey and tea",
    meta: "4.8 from 130 neighbours, 4.2 km away",
    note: ["Psst Minh, you’ll like them", "They grow what you cook at home"],
    why: ["You cook at home a lot, and they grow salad basics", "4.2 km away, so it reaches you the same day", "Neighbours rate them 4.8 from 130 reviews"],
  },
  {
    name: "Bee Good Apiary",
    short: "BG",
    img: "match-bg",
    best: "Best at: raw honey and apricot jam",
    meta: "4.9 from 86 neighbours, 5 km away",
    note: ["Psst, sweet tooth?", "Their raw honey sells out every week"],
  },
];
const FLING = 90; // px of drag past which the card goes

export default function Swipe() {
  const [i, setI] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);
  const [dx, setDx] = useState(0);
  const [drag, setDrag] = useState(false);
  const [out, setOut] = useState<0 | 1 | -1>(0);
  const [flip, setFlip] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const start = useRef(0);
  const toastT = useRef<number | undefined>(undefined);

  const farm = FARMS[i];
  const done = i >= FARMS.length;

  const decide = (dir: 1 | -1) => {
    if (out || done) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setOut(dir);
    setFlip(false);
    if (dir === 1) {
      setLiked((l) => [...l, farm.name]);
      setToast(farm.name);
      window.clearTimeout(toastT.current);
      toastT.current = window.setTimeout(() => setToast(null), 2400);
    }
    window.setTimeout(
      () => {
        setI((n) => n + 1);
        setOut(0);
        setDx(0);
      },
      still ? 0 : 220,
    );
  };

  const down = (e: PointerEvent) => {
    if (out) return;
    start.current = e.clientX;
    setDrag(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  // The phone is drawn at a fraction of its size, so the finger's travel is scaled back up.
  const move = (e: PointerEvent) => drag && setDx((e.clientX - start.current) / 0.6);
  const up = () => {
    if (!drag) return;
    setDrag(false);
    if (Math.abs(dx) > FLING) decide(dx > 0 ? 1 : -1);
    else setDx(0);
  };

  const x = out ? out * 520 : dx;
  const cardStyle = { transform: `translateX(${x}px) rotate(${x / 22}deg)`, transition: drag ? "none" : undefined };
  const lean = Math.max(-1, Math.min(1, dx / FLING));

  return (
    <DemoStage label="Farmily Farm match, swipe to like or pass" id="farmily-swipe">
      <div className="fm-solo">
        <Phone>
          <div className="fm-s">
            <div className="fm-s-head">
              <p className="fm-s-title">Fresh picks</p>
              <p className="fm-s-tabs">
                <span>Products</span>
                <span className="fm-s-tab-on">Farms</span>
              </p>
              <p className="fm-s-sub">
                <Icon name="sparkle" size={16} /> Farms picked for your interests
              </p>
              <div className="fm-s-seg">
                <span className="fm-s-seg-on">
                  For you <b>{Math.max(0, FARMS.length - i)}</b>
                </span>
                <span>
                  Liked <b>{liked.length}</b>
                </span>
              </div>
            </div>

            <div className="fm-s-deck">
              {done ? (
                <div className="fm-s-done fm-swapin">
                  <Sprout size={56} look="Happy" />
                  {liked.length ? (
                    <>
                      <p className="fm-s-done-title">You liked {liked.length} farm{liked.length > 1 ? "s" : ""}</p>
                      <p className="fm-s-done-text">{liked.join(" and ")} {liked.length > 1 ? "are" : "is"} in your chats now. Ask them anything before you buy.</p>
                    </>
                  ) : (
                    <>
                      <p className="fm-s-done-title">You&rsquo;ve seen every pick</p>
                      <p className="fm-s-done-text">Nothing caught your eye this time. Go through them again, or come back when farms add new picks.</p>
                    </>
                  )}
                  <button type="button" className="fm-s-btn fm-s-like" onClick={() => { setI(0); setLiked([]); }}>
                    Go through again
                  </button>
                </div>
              ) : (
                <>
                  {FARMS[i + 1] && (
                    <div className="fm-s-card fm-s-under" aria-hidden>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${IMG}/${FARMS[i + 1].img}.jpg`} alt="" />
                    </div>
                  )}
                  <div
                    key={farm.name}
                    className={flip ? "fm-s-card fm-s-top fm-s-flipped" : "fm-s-card fm-s-top"}
                    style={cardStyle}
                    onPointerDown={down}
                    onPointerMove={move}
                    onPointerUp={up}
                    onPointerCancel={up}
                  >
                    <div className="fm-s-front">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`${IMG}/${farm.img}.jpg`} alt={`${farm.name}, the farm`} draggable={false} />
                      <span className="fm-s-stamp fm-s-stamp-like" style={{ opacity: Math.max(0, lean) }}>Like</span>
                      <span className="fm-s-stamp fm-s-stamp-pass" style={{ opacity: Math.max(0, -lean) }}>Pass</span>
                      <div className="fm-s-info">
                        <span className="fm-s-tag">
                          <Sprout size={14} /> Organic certified
                        </span>
                        <p className="fm-s-name">{farm.name}</p>
                        <p>{farm.best}</p>
                        <p>{farm.meta}</p>
                        {farm.why && (
                          <button type="button" className="fm-s-why" onPointerDown={(e) => e.stopPropagation()} onClick={() => setFlip(true)}>
                            <Icon name="info" size={16} /> Why this farm?
                          </button>
                        )}
                      </div>
                    </div>
                    {farm.why && (
                      <button type="button" className="fm-s-back" onPointerDown={(e) => e.stopPropagation()} onClick={() => setFlip(false)} aria-label="Flip the card back">
                        <Sprout size={40} />
                        <p className="fm-s-back-title">Why Sprout AI picked them</p>
                        <ul>
                          {farm.why.map((w) => (
                            <li key={w}>{w}</li>
                          ))}
                        </ul>
                        <p className="fm-s-back-foot">From your interests and what they sell. Tap the card to flip back.</p>
                      </button>
                    )}
                  </div>
                  {/* Sprout's note: tilted like a sticker, it pops onto each new card. */}
                  <div key={`note-${farm.name}`} className={out || flip ? "fm-s-note fm-s-note-off" : "fm-s-note"} aria-live="polite">
                    <Sprout size={30} />
                    <p>
                      <strong>{farm.note[0]}</strong>
                      {farm.note[1]}
                    </p>
                  </div>
                </>
              )}
              {toast && (
                <div className="fm-s-toast" key={toast}>
                  <span className="fm-s-av">{FARMS.find((f) => f.name === toast)?.short}</span>
                  <p>
                    <strong>You liked {toast}</strong>
                    They&rsquo;re in your chats, with 10% off your first order
                  </p>
                </div>
              )}
            </div>

            <div className="fm-s-actions">
              <button type="button" className="fm-s-btn" disabled={done} onClick={() => decide(-1)}>
                <Icon name="plus" size={18} className="fm-s-x" /> Pass
              </button>
              <span className="fm-s-chat" aria-hidden>
                <Icon name="chat" size={18} />
              </span>
              <button type="button" className="fm-s-btn fm-s-like" disabled={done} onClick={() => decide(1)}>
                <Icon name="heart" size={18} /> Like
              </button>
            </div>
            <p className="fm-s-hint">Swipe right to like, left to pass</p>
            <TabBar items={["home", "compass", "bag", "user"]} on={1} />
          </div>
        </Phone>
      </div>
    </DemoStage>
  );
}
