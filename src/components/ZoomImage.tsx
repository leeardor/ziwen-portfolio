"use client";

import Image from "next/image";
import { phoneSrc } from "@/lib/phone-src";
import { type PointerEvent, useEffect, useRef, useState } from "react";

// A whole-screen image that moves in on the part the text talks about, so small interface
// text can be read. It plays once: when the image is well in view it shows the whole screen,
// then after a beat glides in (800ms), holds 3s, and glides back out to rest on the whole screen
// (staying zoomed in felt stuck).
// With a mouse or trackpad, a click zooms in on the spot clicked; while zoomed, dragging moves
// around the screen and a click (without dragging) goes back to the whole screen (200ms, as fast
// as other interactions). The keyboard toggles the text's own detail. On touch screens there is
// no interaction: a drag there means scrolling the page. With reduced motion it simply starts on
// the detail. `to` is the detail's top-left corner and width, in percent of the image; its
// height follows from the image's own shape.
export type Zoom = { x: number; y: number; w: number };

const clamp = (v: number, max: number) => Math.min(Math.max(v, 0), max);

export default function ZoomImage({ src, alt, to }: { src: string; alt: string; to: Zoom }) {
  const box = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const [pos, setPos] = useState({ x: to.x, y: to.y });
  const [ms, setMs] = useState(800);
  const [fine, setFine] = useState(false); // a mouse or trackpad
  const [dragging, setDragging] = useState(false);
  // At rest on the whole screen the image is laid out at column width with no transform, so
  // the browser draws it with its best downscaling (a scaled-down layer looked soft in Safari).
  // The big layout is switched on just before zooming in and off again after zooming out.
  const [rest, setRest] = useState(true);
  // Off for the one frame the big layout takes over, so that switch is not animated (it made
  // the image jump big and bounce back before zooming).
  const [armed, setArmed] = useState(false);
  const timer = useRef(0);
  const drag = useRef<{ x: number; y: number; px: number; py: number; moved: boolean } | null>(null);
  const reduce = useRef(false);

  const zoomIn = () => {
    setArmed(false);
    setRest(false);
    // Let the big layout (same look, scaled down) paint once, unanimated, before moving in.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setArmed(true);
        setZoomed(true);
      }),
    );
  };
  const zoomOut = (instant: boolean) => {
    setZoomed(false);
    if (instant) setRest(true); // otherwise at the end of the move (onTransitionEnd)
  };

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) {
      setMs(0);
      setRest(false);
      setZoomed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        // Whole screen, a beat, glide in (800ms), hold 3s to read, glide back out and rest.
        timer.current = window.setTimeout(() => {
          zoomIn();
          timer.current = window.setTimeout(() => zoomOut(false), 800 + 3000);
        }, 700);
      },
      { threshold: 0.7 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer.current);
    };
  }, []);

  const s = 100 / to.w;
  const max = 100 - to.w; // the detail has the image's shape, so the same limit both ways

  const takeOver = () => {
    window.clearTimeout(timer.current); // the visitor takes over from the auto play
    setMs(reduce.current ? 0 : 200);
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine || e.button !== 0) return;
    takeOver();
    if (!zoomed) {
      // Zoom in centred on the spot clicked.
      const r = e.currentTarget.getBoundingClientRect();
      const fx = ((e.clientX - r.left) / r.width) * 100;
      const fy = ((e.clientY - r.top) / r.height) * 100;
      setPos({ x: clamp(fx - to.w / 2, max), y: clamp(fy - to.w / 2, max) });
      zoomIn();
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false };
  };

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 4) return;
    if (!d.moved) {
      d.moved = true;
      setDragging(true);
      setMs(0); // the image follows the hand directly
    }
    // A box-width of movement is one detail-width of the image.
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x: clamp(d.px - (dx / r.width) * to.w, max),
      y: clamp(d.py - (dy / r.height) * to.w, max),
    });
  };

  const up = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    setDragging(false);
    if (!d.moved) {
      setMs(reduce.current ? 0 : 200);
      zoomOut(reduce.current); // a click, not a drag: back to the whole screen
    }
  };

  const key = () => {
    takeOver();
    setPos({ x: to.x, y: to.y });
    if (zoomed) zoomOut(reduce.current);
    else zoomIn();
  };

  // The image is laid out at its zoomed-in size and shrunk for the whole-screen view, not the
  // other way round: Safari draws a scaled layer at its layout size, so growing a small image
  // made the detail blurry. Same function list both ways so the move interpolates cleanly.
  const at = zoomed ? pos : { x: 0, y: 0 };
  return (
    <div
      ref={box}
      role={fine ? "button" : undefined}
      tabIndex={fine ? 0 : undefined}
      aria-label={
        fine ? (zoomed ? `${alt}. Showing a detail; show the whole screen` : `${alt}. Showing the whole screen; zoom in`) : undefined
      }
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={(e) => {
        if (!fine || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        key();
      }}
      className={`relative block aspect-[3024/1964] w-full select-none overflow-hidden ${
        !fine ? "" : !zoomed ? "cursor-zoom-in" : dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <picture>
      <source media="(max-width: 767px)" srcSet={phoneSrc(src)} type="image/webp" />
      <Image
        src={src}
        alt={fine ? "" : alt}
        width={3024}
        height={1964}
        unoptimized // full resolution, so the detail stays sharp when zoomed in
        loading="eager"
        fetchPriority="low"
        draggable={false}
        onTransitionEnd={() => {
          if (!zoomed) setRest(true);
        }}
        className="pointer-events-none absolute left-0 top-0 block h-auto max-w-none origin-top-left"
        style={
          rest
            ? { width: "100%" }
            : {
                width: `${s * 100}%`,
                transform: zoomed ? `translate(-${at.x}%, -${at.y}%) scale(1)` : `translate(0%, 0%) scale(${1 / s})`,
                transition: armed ? `transform ${ms}ms cubic-bezier(0.22, 1, 0.36, 1)` : "none",
              }
        }
      />
      </picture>
    </div>
  );
}
