"use client";

import { useEffect, useRef, useState } from "react";

// A project video that waits to be played: the poster with a plain play icon in the middle
// (a 1px ink outline on paper, like the Top pill; outline and triangle turn rose on hover). Clicking it plays the video with sound and hands over to the browser's
// own controls. Nothing loads but the poster and the video's first bytes until then.
export default function VideoPlayer({ src, poster, alt }: { src: string; poster?: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // Leaving the page pauses the video. Next keeps a page you leave alive but hidden, and a
  // playing video in it would go on sounding; this cleanup runs when the page is hidden.
  useEffect(() => {
    const v = ref.current;
    return () => v?.pause();
  }, []);

  const play = () => {
    setStarted(true);
    ref.current?.play();
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={alt}
        preload="metadata"
        playsInline
        controls={started}
        className="block h-auto w-full"
      />
      {!started && (
        // Only the icon itself is the button: the rest of the poster neither reacts to hover
        // nor plays.
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            onClick={play}
            aria-label={`Play video: ${alt}`}
            className="group pointer-events-auto cursor-pointer rounded-full"
          >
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
