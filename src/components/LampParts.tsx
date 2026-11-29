// A small pen sketch for a margin note: the Check-in desk lamp pulled apart into the three
// parts the tool works with (shade, stem, base, as named in the Check-in screens), each part
// drawn in turn with the shared .note-arrow dash animation, then labelled in the note hand.
// `start` is when the first stroke begins (ms, after the mark in the text has been drawn).
const STROKE = 260; // ms per part

const parts: { label: string; y: number; d: string[] }[] = [
  {
    label: "shade",
    y: 26,
    d: [
      "M17 44C19 20 42 8 60 8C79 8 101 21 103 45",
      "M15 45C39 52 82 52 105 45C83 39 38 39 15 45",
    ],
  },
  {
    label: "stem",
    y: 84,
    d: [
      "M47 63C45 69 46 75 49 77C56 80 65 80 71 77C74 75 75 69 73 63C65 60 55 60 47 63Z",
      "M46 80C44 86 46 92 48 94C56 97 65 97 72 94C75 92 76 86 74 80",
      "M47 97C45 103 46 109 49 111C56 114 65 114 71 111C74 109 75 103 73 97",
    ],
  },
  {
    label: "base",
    y: 128,
    d: ["M34 127C33 133 35 138 38 139C52 143 70 143 84 139C87 138 88 133 86 127C70 123 50 123 34 127Z"],
  },
];

export default function LampParts({ start = 0, perLine = 360 }: { start?: number; perLine?: number }) {
  const labelsAt = start + parts.length * STROKE + 60;
  return (
    <span className="relative mt-1 block h-[150px] w-[190px]">
      {/* The asterisk's twin, like a footnote, at the top left of the sketch. */}
      <svg aria-hidden viewBox="-5 -5 10 10" className="note-arrow absolute left-0 top-0 size-[0.6em] overflow-visible" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path pathLength={1} style={{ transitionDuration: "200ms", transitionDelay: `${start - 200}ms` }} d="M0 -4.5V4.5M-3.9 -2.25L3.9 2.25M3.9 -2.25L-3.9 2.25" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg aria-hidden viewBox="0 0 120 150" className="note-arrow absolute left-3 top-0 h-[150px] w-[120px] overflow-visible" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        {parts.map((p, i) =>
          p.d.map((d, j) => (
            <path
              key={`${i}-${j}`}
              pathLength={1}
              style={{ transitionDuration: `${STROKE / p.d.length}ms`, transitionDelay: `${start + i * STROKE + (j * STROKE) / p.d.length}ms` }}
              d={d}
            />
          )),
        )}
      </svg>
      {parts.map((p, i) => (
        <span
          key={p.label}
          className="note-line absolute left-[136px] block w-fit whitespace-nowrap"
          style={{ top: `${p.y - 12}px`, transitionDuration: `${perLine}ms`, transitionDelay: `${labelsAt + i * 200}ms` }}
        >
          {p.label}
        </span>
      ))}
    </span>
  );
}
