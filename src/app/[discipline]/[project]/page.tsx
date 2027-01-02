import Image from "next/image";
import { notFound } from "next/navigation";
import BackLink from "@/components/BackLink";
import Facts from "@/components/Facts";
import Footer from "@/components/Footer";
import Copy from "@/components/Copy";
import MarginNote from "@/components/MarginNote";
import TextNote from "@/components/TextNote";
import EnigmaDemo from "@/components/EnigmaDemo";
import AskSprout from "@/components/farmily/AskSprout";
import Homes from "@/components/farmily/Homes";
import Identity from "@/components/farmily/Identity";
import SproutCharacter from "@/components/farmily/SproutCharacter";
import Dashboards from "@/components/farmily/Dashboards";
import Swipe from "@/components/farmily/Swipe";
import AddProduct from "@/components/farmily/AddProduct";
import BrandLooks from "@/components/farmily/BrandLooks";
import Numbers from "@/components/farmily/Numbers";
import Process from "@/components/farmily/Process";
import Flow from "@/components/farmily/Flow";
import Tools from "@/components/farmily/Tools";
import Growth from "@/components/farmily/Growth";
import AfterFall from "@/components/within-reach/AfterFall";
import { Voices, Week } from "@/components/within-reach/Research";
import { Homes as WrHomes, Join, MapAndShare } from "@/components/within-reach/AppScreens";
import Logic from "@/components/within-reach/Logic";
import Timeline from "@/components/within-reach/Timeline";
import { Airbag, Wiring } from "@/components/oceanfeel/Diagrams";
import { Cash, Count, Heard, Hub, Loss, Narrowing, Quotes, Ratings, Results, Split, Truck } from "@/components/mediatek/Figures";
import LoopVideo from "@/components/LoopVideo";
import VideoPlayer from "@/components/VideoPlayer";
import { phoneSrc } from "@/lib/phone-src";
import ZoomImage from "@/components/ZoomImage";
import { capitalise, disciplineName, disciplines, projects } from "@/lib/content";
import {
  type Demo,
  type Figure,
  type TextBlock,
  type Loop,
  type Video,
  projectPages,
} from "@/lib/project-pages";

export function generateStaticParams() {
  return Object.values(projects).map((p) => ({
    discipline: p.discipline,
    project: p.slug,
  }));
}

// One image or video, the full width of the article column (about 668px at a 1440 window),
// framed by a 1px hairline with 12px corners; Ziwen's handwritten note sits in the right
// margin (from 1280px) or under it. Videos wait for a click and play with sound. A credit
// (figures from the paper) sits under the frame in Caption 12, ink like the rest.
function Shot({ f, priority }: { f: Figure | Video | Loop | Demo; priority?: boolean }) {
  const note = "note" in f ? f.note : undefined;
  const credit = "credit" in f ? f.credit : undefined;
  // The timeline, big numbers and quotes are part of the text, so they have no frame.
  const bare = "demo" in f && ["wr-timeline", "mt-people", "mt-quotes"].includes(f.demo);
  return (
    <MarginNote note={note}>
      <div className={bare ? undefined : "overflow-hidden rounded-xl border border-hairline"}>
        {"demo" in f ? (
          { enigma: <EnigmaDemo />, "farmily-homes": <Homes />, "farmily-identity": <Identity />, "farmily-character": <SproutCharacter />, "farmily-dashboards": <Dashboards />, "farmily-swipe": <Swipe />, "farmily-brand": <BrandLooks />, "farmily-sprout": <AskSprout />, "farmily-growth": <Growth />, "farmily-add": <AddProduct />, "farmily-tools": <Tools />, "farmily-process": <Process />, "farmily-flow": <Flow />, "farmily-flow-farmer": <Flow side="farmer" />, "farmily-numbers": <Numbers />, "wr-voices": <Voices />, "wr-week": <Week />, "wr-logic": <Logic />, "wr-join": <Join />, "wr-homes": <WrHomes />, "wr-map": <MapAndShare />, "wr-fall": <AfterFall />, "wr-timeline": <Timeline />, "mt-people": <Count to={60} />, "mt-loss": <Loss />, "mt-hub": <Hub />, "mt-quotes": <Quotes />, "mt-heard": <Heard />, "mt-truck": <Truck />, "mt-results": <Results />, "mt-narrowing": <Narrowing />, "mt-ratings": <Ratings />, "mt-cash": <Cash />, "mt-split": <Split />, "of-wiring": <Wiring />, "of-airbag": <Airbag /> }[f.demo]
        ) : "loop" in f ? (
          <LoopVideo src={f.loop} poster={f.poster} alt={f.alt} w={f.w} h={f.h} />
        ) : "video" in f ? (
          <VideoPlayer src={f.video} poster={f.poster} alt={f.alt} />
        ) : f.zoom ? (
          <ZoomImage src={f.src} alt={f.alt} to={f.zoom} />
        ) : (
          <picture>
          {/* Phones get a copy at their own pixel width (scripts/phone-images.mjs). */}
          <source media="(max-width: 767px)" srcSet={phoneSrc(f.src)} type="image/webp" />
          <Image
            src={f.src}
            alt={f.alt}
            width={f.w ?? 1512}
            height={f.h ?? 982}
            // All load up front (a handful per page), so Safari does not stop to fetch and
            // decode an image mid-scroll, which made scrolling stutter.
            loading="eager"
            fetchPriority={priority ? "high" : "low"}
            // Served as exported (2x screens, about 3000px wide): resized copies made small
            // interface text soft, especially in Safari.
            unoptimized
            className="block h-auto w-full"
          />
          </picture>
        )}
      </div>
      {typeof credit === "string" && <p className="mt-2 text-pretty text-caption">{credit}</p>}
      {Array.isArray(credit) && (
        <div className="mt-2 grid grid-cols-2 gap-2 text-pretty text-caption">
          {credit.map((c) => <p key={c}>{c}</p>)}
        </div>
      )}
    </MarginNote>
  );
}

// A text block, as wide as the images so edges line up. With a note, one phrase is
// underlined by hand and the note sits in the margin beside it.
function Text({ b }: { b: TextBlock }) {
  const copy = b.note ? (
    <TextNote text={b.text} note={b.note} mark={b.mark} sketch={b.sketch} />
  ) : (
    <Copy text={b.text} />
  );
  // The number or dot sits in the text column and the lines hang beside it.
  return b.n || b.dot ? (
    <div className="flex gap-2">
      <span className="tabular">{b.n ? `${b.n}.` : "\u2022"}</span>
      <div className="min-w-0 flex-1">{copy}</div>
    </div>
  ) : (
    copy
  );
}

// Project page, read like an article in one centred column (see Facts): title, facts, a
// hairline, a short intro, then text and images taking turns.
export default async function ProjectPage({
  params,
}: PageProps<"/[discipline]/[project]">) {
  const { discipline, project } = await params;
  const p = projects[project];
  if (!p || p.discipline !== discipline) notFound();
  const d = disciplines[discipline];
  const page = projectPages[project];
  const title = (
    <p>
      {page?.title ?? capitalise(p.title)}
      {p.year && <span className="tabular"> / {p.year}</span>}
    </p>
  );

  return (
    <main className="relative flex min-h-svh flex-col px-4 pb-8 pt-24 md:px-10 md:pb-10 md:pt-32">
      <BackLink href={`/${d.slug}`} label={`Back to ${disciplineName(d).toLowerCase()}`} />
      {page ? (
        <Facts
          title={title}
          facts={[
            { label: "Discipline", value: disciplineName(d) },
            { label: "Context", value: page.context },
            ...(page.skills
              ? [
                  {
                    label: "Skills",
                    value: (
                      <ul>
                        {page.skills.map((k) => (
                          <li key={k}>{k}</li>
                        ))}
                      </ul>
                    ),
                  },
                ]
              : []),
            ...(page.tools
              ? [
                  {
                    label: "Tools",
                    value: (
                      <ul>
                        {page.tools.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    ),
                  },
                ]
              : []),
            ...(page.authors
              ? [
                  {
                    label: "Authors",
                    // One name per line, like Skills.
                    value: (
                      <ul>
                        {page.authors.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    ),
                  },
                ]
              : []),
            ...(page.links
              ? [
                  {
                    label: "Links",
                    value: (
                      <ul>
                        {page.links.map((l) => (
                          <li key={l.href}>
                            <a
                              href={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rise-host"
                            >
                              <span className="rise">{l.label}</span>
                              {/* The usual mark for a link that opens elsewhere, so it reads as clickable. */}
                              <svg aria-hidden viewBox="0 0 12 12" className="rise-arrow ml-1 inline-block size-[0.75em] align-[-0.05em]" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 9L9 3M4 3H9V8" vectorEffect="non-scaling-stroke" />
                              </svg>
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    ),
                  },
                ]
              : []),
          ]}
        >
          <div className="space-y-6">
            {page.intro.map((b, i) => (
              <Text key={i} b={typeof b === "string" ? { text: b } : b} />
            ))}
          </div>
          {/* Paragraph to paragraph: 24, the same as the intro (one article, read like
              Emil Kowalski's). Between text and an image: 48 on phones, 64 from md. A section
              label opens a group: 64 / 96 above it, 16 below. */}
          <div className="mt-8">
            {page.story.map((b, i) => {
              const prev = page.story[i - 1];
              const gap =
                i === 0
                  ? project === "mediatek" ? "mt-16 md:mt-24" : "" // opens with a section
                  : "section" in b
                    ? "mt-16 md:mt-24"
                    : prev && "section" in prev
                      ? "mt-4"
                      : "text" in b && prev && "text" in prev
                        ? b.dot && prev.dot ? "mt-4" : "mt-6"
                        : b && "demo" in b && b.demo === "mt-quotes"
                          ? "mt-6" // part of the text
                        : "text" in b && prev && "demo" in prev && prev.demo === "mt-people"
                          ? "mt-4" // the sentence carries on from the number
                          : "mt-12 md:mt-16";
              return (
                <div key={i} className={gap}>
                  {"section" in b ? (
                    <h2 className="text-small">{b.section}</h2>
                  ) : "text" in b ? (
                    <Text b={b} />
                  ) : (
                    <Shot f={b} priority={i === 0} />
                  )}
                </div>
              );
            })}
          </div>
        </Facts>
      ) : (
        <>
          {title}
          <p className="mt-4">This project page is on the way.</p>
        </>
      )}
      <Footer toTop />
    </main>
  );
}
