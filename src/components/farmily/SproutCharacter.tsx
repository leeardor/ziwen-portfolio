"use client";

import { useEffect, useRef, useState } from "react";
import { DemoStage, Sprout, useLookAround, type Look } from "./shared";
import "./farmily.css";

// Sprout on the welcome screen (Figma "Farmily - UI" > Farmer Side v1 > Welcome, and the live
// prototype): big, on dark green, with the light leaf, looking around on its own. Here it also
// follows the pointer (or a finger) anywhere on the page while it is on screen: the eyes turn toward
// it, and it still blinks now and then; right on its face, it smiles. A tap makes it happy. When the pointer rests for a
// while, it goes back to looking around. The greeting is the prototype's.
const REST = 2500; // ms without movement before Sprout looks around on its own again

export default function SproutCharacter() {
  const face = useRef<HTMLButtonElement>(null);
  const [aim, setAim] = useState<{ x: number; y: number } | null>(null);
  const [happy, setHappy] = useState(false);
  const [near, setNear] = useState(false);
  const idle = useLookAround(!aim && !happy);
  const tapTimer = useRef<number | undefined>(undefined);
  const restTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    if (face.current) io.observe(face.current);
    const move = (e: PointerEvent) => {
      const r = face.current?.getBoundingClientRect();
      if (!seen || !r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.max(1, Math.hypot(dx, dy));
      setNear(d < r.width / 2); // right on its face: it smiles
      const k = Math.min(1, d / 320); // full turn once the pointer is a few hundred px away
      setAim({ x: (dx / d) * k, y: (dy / d) * k });
      window.clearTimeout(restTimer.current);
      restTimer.current = window.setTimeout(() => {
        setAim(null);
        setNear(false);
      }, REST);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
      window.clearTimeout(restTimer.current);
      window.clearTimeout(tapTimer.current);
    };
  }, []);

  const tap = () => {
    setHappy(true);
    window.clearTimeout(tapTimer.current);
    tapTimer.current = window.setTimeout(() => setHappy(false), 1200);
  };

  // While following, it still blinks now and then (every 2 to 5 s, sometimes twice), so it
  // stays alive rather than staring.
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    if (!aim) return;
    let t: number;
    const next = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        const twice = Math.random() < 0.3;
        window.setTimeout(() => setBlink(false), 130);
        if (twice) {
          window.setTimeout(() => setBlink(true), 260);
          window.setTimeout(() => setBlink(false), 390);
        }
        next();
      }, 2000 + Math.random() * 3000);
    };
    next();
    return () => window.clearTimeout(t);
  }, [aim === null]); // eslint-disable-line react-hooks/exhaustive-deps

  const look: Look = happy || near ? "Happy" : aim ? (blink ? "Blink" : "Center") : idle;
  return (
    <DemoStage label="Sprout, Farmily's AI character" tone="dark">
      <div className="fm-sprout">
        <button type="button" ref={face} className="fm-sprout-face" onClick={tap} aria-label="Tap Sprout">
          <Sprout size={128} look={look} leaf="#94D9AE" eyes={look === "Center" && aim ? { x: aim.x * 2.1, y: aim.y * 1.7 } : undefined} />
        </button>
        <p className="fm-sprout-hi">Hi, I&rsquo;m Sprout AI.</p>
      </div>
    </DemoStage>
  );
}
