import "./within-reach.css";

// Interview quotes, redrawn from the team's deck (V4, 3 Dec 2026). The portraits show the person spoken about, so each line says who is speaking.
const VOICES = [
  { img: "grandmother", quote: "She might wear it if it looks like\njewellery, not a medical device.", who: "A grandson, about his grandmother" },
  { img: "aunt", quote: "She\u2019s renting a room because\nshe doesn\u2019t want to be a burden.", who: "A nephew, about his aunt" },
  { img: "auntie", quote: "My kids bought me a smartwatch.\nToo complex for me.", who: "An auntie" },
  { img: "temple", quote: "I would be proud to show friends\nthat my children care for me.", who: "A temple group" },
];

export function Voices() {
  return (
    <div className="wr-voices-box">
      <div className="wr-voices">
        {VOICES.map((v) => (
          <figure key={v.img}>
            <blockquote className="font-serif text-body">&ldquo;{v.quote}&rdquo;</blockquote>
            <figcaption className="text-small">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/projects/within-reach/voice-${v.img}.png`} alt="" />
              {v.who}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

// When family usually visits (deck V4): one person on weekdays, family there at the weekend.
export function Week() {
  return (
    <div className="wr-week text-small" role="img" aria-label="Monday to Friday on their own, Saturday and Sunday with family visiting">
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
        <div key={i} className={i > 4 ? "wr-day wr-day-on" : "wr-day"}>
          {d}
          <svg viewBox="0 0 24 24">
            {i > 4 ? (
              <path d="M5 7.5a4 4 0 1 0 8 0a4 4 0 1 0-8 0M1.5 20.5V19a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v1.5M15.5 3.6a4 4 0 0 1 0 7.8M18.5 14.2a5 5 0 0 1 4 4.8v1.5" />
            ) : (
              <path d="M8 7.5a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4.5 20.5V19a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v1.5" />
            )}
          </svg>
        </div>
      ))}
      <span className="wr-week-a">On their own</span>
      <span className="wr-week-b">Family visits</span>
    </div>
  );
}
