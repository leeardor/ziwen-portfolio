"use client";

import { useEffect, useRef } from "react";

// A highlighted word that links somewhere and shows an image on hover.
export type Keyword = {
  label: string;
  href: string;
  preview: string; // fallback colour while the image loads (or when there is none yet)
  image?: string;
  chip?: string; // a different image for the keyword fill only, when the preview image reads badly that small (Check-in: its logo mark, close up)
  wash?: number; // ink wash over the image in the chip, 0 to 1; light images need more (default 0.35)
  caption?: string; // text in the hover preview; defaults to the label
  light?: boolean; // a light image on page-coloured paper (Check-in): no shadow, caption in ink, hairline edge
  plain?: boolean; // a flat dark image the caption reads on as it is (the paper's Enigma): no shadow
};

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// One hover preview box shared by every keyword on a page (desktop only).
// Pointer position goes straight to the DOM via a ref: no React render per frame.
// After Emil Kowalski's tooltip rule: the first preview fades in (150ms); moving straight on to
// the next keyword or row swaps the picture at once, with no fade out and in.
export function usePreview() {
  const ref = useRef<HTMLDivElement>(null);
  const hidAt = useRef(0);

  const show = (k: Keyword) => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    // No grey wash on the preview. Photos get a soft shadow at the bottom behind the off-white
    // caption; a light image gets none (over it the shadow read as a grey band), an ink caption
    // and a hairline so it keeps its edge over the text; a flat dark image needs neither.
    const img = k.image ? `url(${k.image}) center / cover, ` : "";
    const shadow = k.light || k.plain ? "" : "linear-gradient(to top, rgb(18 18 18 / 0.45), transparent 35%), ";
    el.style.background = `${shadow}${img}${k.preview}`;
    el.style.color = k.light ? "var(--foreground)" : "";
    el.style.border = k.light ? "1px solid var(--hairline)" : "none";
    el.textContent = k.caption ?? capitalise(k.label);
    el.style.transition = performance.now() - hidAt.current < 250 ? "none" : "";
    el.style.opacity = "1";
  };
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    // Right of the pointer first: near the right edge the box slides left just enough to fit
    // (it sits below the pointer, so it never covers it). Only vertically does it flip above.
    const cx = Math.max(8, Math.min(e.clientX + 16, window.innerWidth - el.offsetWidth - 8));
    const below = e.clientY + 16 + el.offsetHeight <= window.innerHeight - 8;
    const cy = Math.max(8, below ? e.clientY + 16 : e.clientY - 16 - el.offsetHeight);
    el.style.transform = `translate(${cx}px, ${cy}px)`;
  };
  const hide = () => {
    if (!ref.current) return;
    hidAt.current = performance.now();
    ref.current.style.transition = "";
    ref.current.style.opacity = "0";
  };

  // Clicking a keyword navigates away without a pointerleave, and Next keeps the page as it
  // was (cacheComponents), so coming back showed the old preview. Reset it, with no fade,
  // whenever the page is put away or comes back.
  useEffect(() => {
    const reset = () => {
      if (!ref.current) return;
      ref.current.style.transition = "none";
      ref.current.style.opacity = "0";
    };
    reset();
    window.addEventListener("pageshow", reset);
    return () => {
      window.removeEventListener("pageshow", reset);
      reset();
    };
  }, []);

  const box = (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 flex h-[240px] w-[360px] items-end p-2 text-caption text-on-accent opacity-0 transition-opacity duration-150"
    />
  );

  return { show, move, hide, box };
}
