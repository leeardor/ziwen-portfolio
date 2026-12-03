"use client";

import { useEffect, useRef, useState } from "react";
import { Phone } from "./Homes";
import { Icon } from "./icons";
import { DemoStage, Sprout } from "./shared";
import "./farmily.css";

// The farmer's chat with a shopper (Figma "Farmily - UI" > Farmer Side v1 > Messages / Needs your
// reply, and the same chat in the live prototype). Every line is the prototype's. A question the
// farm's own information can answer, Sprout answers and says so; one it cannot, it hands to the
// farmer with replies to send in one tap (team presentation, slide 19).
//
// It sits in the same phone as the homes above and plays by itself: first Minh asks, then the
// farmer answers with one of Sprout's suggestions. Each chosen line is tapped, typed into the box
// and sent, as in a real chat.
const Q1 = "Is the Lemongrass Tea in stock?";
const Q2 = "Can I order 5 boxes for next Saturday?";
const REPLIES = [
  "Yes, I'll set 5 boxes aside for Saturday",
  "I can do 3 boxes, is that OK?",
  "Sorry, not this week",
];
const THINK = 1100; // Sprout "typing": long enough to read as work, short enough not to wait on
const KEY = 28; // ms per character as a chosen line types itself into the box
const CHOSEN = REPLIES[1];

type Msg = {
  id: number;
  from: "shopper" | "sprout" | "handoff" | "farmer" | "typing";
  text?: string;
};

function bubble(m: Msg) {
  if (m.from === "shopper")
    return <p className="fm-bubble fm-in fm-in-left">{m.text}</p>;
  if (m.from === "farmer")
    return <p className="fm-bubble fm-own fm-in fm-in-right">{m.text}</p>;
  if (m.from === "handoff")
    return (
      <div className="fm-handoff fm-swapin">
        <Icon name="chat" size={20} />
        <span>
          <strong>Waiting for your reply</strong>
          <small>Sprout AI couldn&rsquo;t answer this one</small>
        </span>
      </div>
    );
  return (
    <div className="fm-sproutRow fm-in fm-in-left">
      <Sprout size={26} look={m.from === "typing" ? "Right" : "Center"} />
      {m.from === "typing" ? (
        <span className="fm-bubble fm-typing" aria-label="Sprout is answering">
          <i />
          <i />
          <i />
        </span>
      ) : (
        <p className="fm-bubble fm-swapin">
          {m.text}
          <small>Sprout AI answered for you</small>
        </p>
      )}
    </div>
  );
}

export default function AskSprout() {
  const [log, setLog] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [options, setOptions] = useState<{
    turn: "shopper" | "farmer";
    list: string[];
  }>({ turn: "shopper", list: [Q1, Q2] });
  const [tapped, setTapped] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const id = useRef(0);

  // It plays on its own, like a short film of the feature: it starts when the phone is mostly on
  // screen, loops after a pause on the last message, and stops when scrolled away. With reduced
  // motion it shows the finished conversation and does not move.
  useEffect(() => {
    const clear = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    // Sprout's answer takes the place of its typing dots (same row, so it does not jump).
    const add = (m: Omit<Msg, "id">) =>
      setLog((l) => {
        const typing = l.find((x) => x.from === "typing");
        return [
          ...l.filter((x) => x !== typing),
          {
            ...m,
            id:
              typing && m.from !== "shopper" && m.from !== "farmer"
                ? typing.id
                : ++id.current,
          },
        ];
      });
    const finished: Msg[] = [
      { id: 1, from: "shopper", text: Q1 },
      { id: 2, from: "sprout", text: "Yes, 18 boxes left today." },
      { id: 3, from: "shopper", text: Q2 },
      { id: 4, from: "handoff" },
      { id: 5, from: "farmer", text: CHOSEN },
    ];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const showFinished = () => {
      setLog(finished);
      setOptions({ turn: "farmer", list: [] });
    };

    const play = () => {
      clear();
      setLog([]);
      setDraft("");
      setTapped(null);
      setOptions({ turn: "shopper", list: [Q1, Q2] });
      let at = 900;
      const at_ = (ms: number, fn: () => void) => {
        at += ms;
        timers.current.push(window.setTimeout(fn, at));
      };
      // Tap an option, watch it type into the box, then send it.
      const say = (text: string, from: "shopper" | "farmer") => {
        at_(0, () => setTapped(text));
        at_(320, () => setTapped(null));
        for (let i = 1; i <= text.length; i++)
          at_(KEY, () => setDraft(text.slice(0, i)));
        at_(260, () => {
          setDraft("");
          add({ from, text });
        });
      };
      say(Q1, "shopper");
      at_(300, () => add({ from: "typing" }));
      at_(THINK, () =>
        add({ from: "sprout", text: "Yes, 18 boxes left today." }),
      );
      at_(1400, () => {});
      say(Q2, "shopper");
      at_(300, () => add({ from: "typing" }));
      at_(THINK, () => add({ from: "handoff" }));
      at_(500, () => setOptions({ turn: "farmer", list: REPLIES }));
      at_(1600, () => {});
      say(CHOSEN, "farmer");
      at_(4000, play);
    };

    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? (still ? showFinished() : play()) : clear()),
      { threshold: 0.6 },
    );
    if (root.current) io.observe(root.current);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);

  const turn = options.turn;
  return (
    <DemoStage label="Farmily Ask Sprout demo">
      <div className="fm-solo" ref={root}>
        <Phone>
          <div className="fm-c">
            <div className="fm-c-top">
              <Icon name="chevronDown" size={22} className="fm-c-back" />
              <span className="fm-c-avatar">M</span>
              <div className="fm-c-who">
                <p>Minh</p>
                <p className="fm-c-sub">Shopper</p>
              </div>
            </div>

            {/* Newest at the bottom, laid out bottom-up: a new message opens its own height
                and the older ones glide up with it, so nothing jumps and nothing scrolls. */}
            <div className="fm-c-list" aria-live="polite">
              {[...log].reverse().map((m) => (
                <div key={m.id} className="fm-grow">
                  <div className="fm-grow-in">{bubble(m)}</div>
                </div>
              ))}
              <p className="fm-day">Today</p>
            </div>

            <div className="fm-c-dock">
              {/* The dock keeps one size the whole time: a tapped suggestion stays in place, and
                  each turn's set simply replaces the last one. */}
              <div className="fm-c-sugg">
                <div className="fm-c-sugg-in">
                  <p className="fm-c-hint" key={turn}>
                    {turn === "farmer" ? (
                      <>
                        <Sprout size={14} /> Sprout AI suggestions
                      </>
                    ) : (
                      "Suggested questions"
                    )}
                  </p>
                  <div
                    className="fm-c-options"
                    key={`${turn}-options`}
                    aria-hidden
                  >
                    {options.list.map((o, i) => (
                      <div
                        key={o}
                        className="fm-opt"
                      >
                        <div className="fm-opt-in">
                          <span
                            className={
                              tapped === o ? "fm-chip fm-chip-tap" : "fm-chip"
                            }
                            style={{ animationDelay: `${i * 40}ms` }}
                          >
                            {o}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="fm-c-box">
                <span
                  className={draft ? "fm-c-draft" : "fm-c-draft fm-c-empty"}
                >
                  {draft || "Message"}
                </span>
                <span
                  className={draft ? "fm-c-send fm-c-ready" : "fm-c-send"}
                  aria-hidden
                >
                  <Icon name="arrowRight" size={18} />
                </span>
              </div>
            </div>
          </div>
        </Phone>
      </div>
    </DemoStage>
  );
}
