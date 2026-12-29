// A small pen sketch for a margin note: a sea cucumber from the side, with water going in and
// out at the rear, which is how many of them breathe (OceanFeel report, audio script, sensor 3).
// Drawn stroke by stroke with the shared .note-arrow dash animation: the body, then the
// details, then the two arrows. `start` is when the first stroke begins (ms).
const strokes: { d: string; ms: number }[] = [
  // body in one line, from the rear over the back (with soft spikes) to the mouth, then the belly
  { d: "M129 33C126 25 121 20 115 18L112 11L106 15C101 13 97 12 93 12L89 5L84 11C78 11 73 12 69 13L64 7L60 15C54 17 49 20 45 22L39 18L37 27C32 31 28 36 27 42", ms: 420 },
  { d: "M27 42C26 50 30 57 39 59C49 61 57 55 68 52C82 48 98 52 111 51C120 50 127 46 129 41", ms: 260 },
  // the opening at the rear
  { d: "M129 33C132 33 133 41 129 41C126 41 126 33 129 33", ms: 80 },
  // branching tentacles around the mouth
  { d: "M27 42C21 40 17 37 14 32M19 39C16 40 13 39 10 37", ms: 80 },
  { d: "M27 47C20 48 15 48 9 46M17 48C14 50 12 52 11 54", ms: 80 },
  { d: "M29 53C24 56 21 60 20 65M23 58C20 58 17 60 15 62", ms: 80 },
  // a few spots on the skin
  { d: "M52 35C54 33 56 35 54 37", ms: 40 },
  { d: "M72 27C74 25 76 27 74 29", ms: 40 },
  { d: "M88 36C90 34 92 36 90 38", ms: 40 },
  { d: "M106 30C108 28 110 30 108 32", ms: 40 },
  // tube feet
  { d: "M46 59C45 63 47 65 49 64C51 63 51 60 50 57", ms: 50 },
  { d: "M72 52C71 56 73 58 75 57C77 56 77 54 76 51", ms: 50 },
  { d: "M96 51C95 55 97 57 99 56C101 55 101 53 100 51", ms: 50 },
  // water in, then out
  { d: "M174 24C162 23 149 27 138 34", ms: 160 },
  { d: "M142.5 26L138 34L147 33.5", ms: 80 },
  { d: "M138 41C149 48 162 52 174 51", ms: 160 },
  { d: "M165.5 47.5L174 51L166.5 56", ms: 80 },
];

export default function SeaCucumber({ start = 0 }: { start?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 180 70" className="note-arrow mt-3 block h-[70px] w-[180px] overflow-visible" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      {strokes.map((s, i) => {
        const delay = start + strokes.slice(0, i).reduce((sum, t) => sum + t.ms, 0);
        return <path key={s.d} pathLength={1} style={{ transitionDuration: `${s.ms}ms`, transitionDelay: `${delay}ms` }} d={s.d} />;
      })}
    </svg>
  );
}
