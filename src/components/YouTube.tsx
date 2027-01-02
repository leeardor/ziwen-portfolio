"use client";

import { useEffect, useRef, useState } from "react";
import { phoneSrc } from "@/lib/phone-src";

const HOST = "https://www.youtube-nocookie.com";

const onScreen = (el: Element) => {
  const r = el.getBoundingClientRect();
  return Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= r.height * 0.3;
};

// A YouTube video that plays in the page. It starts by itself, silent, when its middle reaches
// the middle of the screen, and pauses when most of it has left; YouTube's own controls turn
// the sound on. With reduced motion the still waits for a click. Nothing loads from YouTube
// before the video is reached.
export default function YouTube({ id, poster, title }: { id: string; poster: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const middle = useRef<HTMLSpanElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState<"muted" | "sound" | null>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    let wait = 0;
    const send = (m: object) => frame.current?.contentWindow?.postMessage(JSON.stringify(m), HOST);
    const say = (func: string) => send({ event: "command", func, args: [] });

    const start = new IntersectionObserver(
      ([e]) => {
        clearTimeout(wait);
        if (!e.isIntersecting || still) return;
        // A short rest, so a video you only scroll past never starts.
        wait = window.setTimeout(() => {
          seen = true;
          say("playVideo");
          setPlaying((now) => now ?? "muted");
        }, 200);
      },
      { rootMargin: "-25% 0px" },
    );
    const stop = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.3) return;
        seen = false;
        say("pauseVideo");
      },
      { threshold: 0.3 },
    );
    if (middle.current) start.observe(middle.current);
    if (box.current) stop.observe(box.current);

    // A player still loading misses the pause above, so stop it if it starts out of sight.
    const heard = (e: MessageEvent) => {
      if (e.origin !== HOST || e.source !== frame.current?.contentWindow || seen) return;
      try {
        if (JSON.parse(e.data).info?.playerState === 1 && box.current && !onScreen(box.current)) say("pauseVideo");
      } catch {}
    };
    window.addEventListener("message", heard);

    return () => {
      clearTimeout(wait);
      start.disconnect();
      stop.disconnect();
      window.removeEventListener("message", heard);
      // Next keeps a page you leave alive but hidden; taking the player away stops its sound.
      setPlaying(null);
    };
  }, []);

  return (
    <div ref={box} className="relative aspect-video">
      <span ref={middle} aria-hidden className="pointer-events-none absolute top-1/2 h-px w-full" />
      {/* The still stays underneath, so there is no black moment while the player loads. */}
      <picture>
        <source media="(max-width: 767px)" srcSet={phoneSrc(poster)} type="image/webp" />
        <img src={poster} alt="" width={1920} height={1080} loading="lazy" decoding="async" className="block h-full w-full object-cover" />
      </picture>
      {playing ? (
        <iframe
          ref={frame}
          src={`${HOST}/embed/${id}?autoplay=1&mute=${playing === "muted" ? 1 : 0}&loop=1&playlist=${id}&rel=0&playsinline=1&enablejsapi=1`}
          title={title}
          onLoad={() => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id }), HOST)}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <button type="button" onClick={() => setPlaying("sound")} aria-label={`Play video: ${title}`} className="group pointer-events-auto cursor-pointer rounded-full">
            <span className="play flex size-12 items-center justify-center rounded-full border border-foreground bg-background text-foreground group-active:scale-[0.97]">
              <svg aria-hidden viewBox="0 0 24 24" className="ml-0.5 size-5 overflow-visible" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
                <path d="M7 4.5v15l12.5-7.5Z" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
