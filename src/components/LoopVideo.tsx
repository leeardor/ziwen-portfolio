"use client";

import { useEffect, useRef, useState } from "react";

// A silent screen recording that plays on a loop while it is on screen and rests when it is
// not. A click (or Enter) pauses it and plays it again. With reduced motion it waits on the
// poster for that click. Nothing loads but the poster until it is reached. `startAt` is how much
// of it must be visible before it plays.
export default function LoopVideo({ src, poster, alt, w, h, startAt = 0.35 }: { src: string; poster: string; alt: string; w: number; h: number; startAt?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    held.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        // A phone saving power may refuse to play; the poster stays and a tap still works.
        if (!e.isIntersecting) v.pause();
        else if (!held.current) v.play().catch(() => {});
      },
      { threshold: startAt },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      v.pause();
    };
  }, [startAt]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    held.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <button type="button" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} video: ${alt}`} className="block w-full cursor-pointer">
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={w}
        height={h}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full"
      />
    </button>
  );
}
