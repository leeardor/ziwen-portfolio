"use client";

import { useEffect, useRef, useState } from "react";
import { DemoStage, Sprout, useLookAround, type Look } from "./shared";
import "./farmily.css";

// Sprout on the welcome screen (Figma "Farmily - UI" > Farmer Side v1 > Welcome, and the live
// prototype): big, on dark green, with the light leaf, looking around on its own. Here its eyes also
// follow the pointer (or a finger) anywhere on the page while it is on screen, and it still blinks
// now and then. The eyes ease toward the pointer every frame, so they glide rather than jump. When
// the pointer rests for a while, it goes back to looking around. The greeting is the prototype's.
const REST = 2500; // ms without movement before Sprout looks around on its own again
const EASE = 0.38; // share of the remaining distance the eyes cover each frame

export default function SproutCharacter() {
  const face = useRef<HTMLDivElement>(null);
  const [aim, setAim] = useState<{ x: number; y: number } | null>(null);
  const idle = useLookAround(!aim);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    let following = false;
    let raf = 0;
    let rest: number | undefined;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    if (face.current) io.observe(face.current);

    const step = () => {
      cur.x += (target.x - cur.x) * EASE;
      cur.y += (target.y - cur.y) * EASE;
      setAim({ x: cur.x, y: cur.y });
      if (following || Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.002) raf = requestAnimationFrame(step);
      else raf = 0;
    };
    const move = (e: PointerEvent) => {
      const r = face.current?.getBoundingClientRect();
      if (!seen || !r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.max(1, Math.hypot(dx, dy));
      const k = Math.min(1, d / 180); // full turn once the pointer is a little way off
      target.x = (dx / d) * k;
      target.y = (dy / d) * k;
      following = true;
      if (!raf) raf = requestAnimationFrame(step);
      window.clearTimeout(rest);
      rest = window.setTimeout(() => {
        following = false;
        cancelAnimationFrame(raf);
        raf = 0;
        cur.x = cur.y = target.x = target.y = 0;
        setAim(null);
      }, REST);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
      window.clearTimeout(rest);
      cancelAnimationFrame(raf);
    };
  }, []);

  // While following, it still blinks now and then (every 2 to 5 s, sometimes twice).
  const [blink, setBlink] = useState(false);
  const followingNow = aim !== null;
  useEffect(() => {
    if (!followingNow) return;
    let t: number;
    const next = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 130);
        if (Math.random() < 0.3) {
          window.setTimeout(() => setBlink(true), 260);
          window.setTimeout(() => setBlink(false), 390);
        }
        next();
      }, 2000 + Math.random() * 3000);
    };
    next();
    return () => window.clearTimeout(t);
  }, [followingNow]);

  // Looking around on its own, the glances glide the same way (the eyes ride the ball, so they
  // are moved here rather than by a CSS transition).
  const [glance, setGlance] = useState(0);
  const glanceTo = idle === "Left" ? -0.45 : idle === "Right" ? 0.45 : 0;
  useEffect(() => {
    if (followingNow) return;
    let raf = 0;
    const step = () => {
      setGlance((g) => {
        const n = g + (glanceTo - g) * EASE;
        if (Math.abs(glanceTo - n) > 0.002) raf = requestAnimationFrame(step);
        return Math.abs(glanceTo - n) > 0.002 ? n : glanceTo;
      });
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [glanceTo, followingNow]);

  const look: Look = aim ? (blink ? "Blink" : "Center") : idle === "Blink" || idle === "Happy" ? idle : "Center";
  const eyes = aim ?? { x: glance, y: 0 };
  return (
    <DemoStage label="Sprout, Farmily's AI character" tone="dark">
      <div className="fm-sprout">
        <div ref={face} className={aim ? "fm-sprout-face fm-sprout-follow" : "fm-sprout-face"}>
          <Sprout size={128} look={look} leaf="#94D9AE" eyes={eyes} />
        </div>
        <p className="fm-sprout-hi">Hi, I&rsquo;m Sprout AI.</p>
      </div>
    </DemoStage>
  );
}
