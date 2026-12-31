"use client";

import { useEffect, useState } from "react";
import { DemoStage, useSeen } from "./shared";

// The six steps of the project, each with something real from it. When it is scrolled to it goes
// through the steps once; pointing at a step or tapping it takes over.
// Facts: Ziwen's reflection (2.1 to 2.5) and the team final presentation (slides 4 and 22).
// Images: Ziwen's photo from the goat farm (a selfie, mirrored back so the sign reads), progress
// presentation (persona, storyboard), the Figma pages "Farmer Side" (wireframes v2) and "Farmer
// Side · v2" (prototype), final presentation slide 22 (session replay).
const STEPS = [
  { id: "research", name: "Research", what: "Farm visits, in-person interviews and a survey", alt: "The team at Hay Dairies, a goat farm we visited" },
  { id: "personas", name: "Personas", what: "Drafted with AI, revised with real answers", alt: "The persona of Lim Wei Ming, a small-farm owner" },
  { id: "journeys", name: "Journeys", what: "2 user journeys, storyboards drawn by hand", alt: "A hand-drawn storyboard of a goat milk farmer using Farmily" },
  { id: "wireframes", name: "Wireframes", what: "The first screens and flows in Figma", alt: "Early wireframes of the farmer app in Figma" },
  { id: "prototype", name: "Prototype", what: "Both sides built with AI, then brought together", alt: "Three farmer screens in Figma, for choosing a brand colour, type and logo" },
  { id: "testing", name: "Testing", what: "6 shoppers and 2 farmers", alt: "A shopper's test session, with a dot on each tap" },
];
const STAY = 2400;

export default function Process() {
  const { ref, live } = useSeen<HTMLDivElement>();
  const [at, setAt] = useState(0);
  const [taken, setTaken] = useState(false);
  const take = (i: number) => {
    setTaken(true);
    setAt(i);
  };

  useEffect(() => {
    if (!live || taken || at === STEPS.length - 1) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setAt(at + 1), STAY);
    return () => clearTimeout(t);
  }, [live, taken, at]);

  return (
    <DemoStage label="The project in six steps">
      <div ref={ref} className="fm-steps">
        <div className="fm-steps-view">
          {STEPS.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.id} src={`/projects/farmily/process/${s.id}.webp`} alt={s.alt} width={1100} height={825} loading="lazy" className={i === at ? "on" : undefined} />
          ))}
        </div>
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.id} className={i === at ? "on" : undefined}>
              <button type="button" aria-current={i === at ? "step" : undefined} onClick={() => take(i)} onPointerEnter={(e) => e.pointerType === "mouse" && take(i)}>
                <span>{i + 1}</span>
                {s.name}
              </button>
              <div className="fm-steps-more">
                <p>{s.what}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </DemoStage>
  );
}
