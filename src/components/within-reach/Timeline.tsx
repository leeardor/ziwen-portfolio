import "./within-reach.css";

// Where the project stands, as a ruler in the same ticks as the other figures: a tall blue tick opens
// each stage, and the pale part is still to come.
// Dates: speaker notes of the team's deck, the 19 Nov presentation, the V4 deck of 3 Dec 2026.
const STEPS = [
  { when: "Sep 2026", what: ["Interviews and field visits, starting from loneliness"] },
  { when: "Oct", what: ["Focus moves to falls, and to a wristband"] },
  { when: "Nov", what: ["App screens designed, concept presented"] },
  { when: "Dec", what: ["Concept revised after feedback"] },
  { when: "Next semester", what: ["Band prototype, trying fabric and leather", "Six-week wear trial with families"], next: true },
];

export default function Timeline() {
  return (
    <ol className="wr-time">
      {STEPS.map((s) => (
        <li key={s.when} className={s.next ? "wr-next" : undefined}>
          <span className="wr-ruler" aria-hidden>
            {Array.from({ length: s.next ? 22 : 16 }, (_, i) => <i key={i} />)}
          </span>
          <div>
            <p>{s.when}</p>
            {s.what.map((w) => (
              <p key={w} className="text-small">{w}</p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
