import type { ReactNode } from "react";
import BackLink from "@/components/BackLink";
import Footer from "@/components/Footer";
import LoopVideo from "@/components/LoopVideo";
import OutLink from "@/components/OutLink";
import YouTube from "@/components/YouTube";
import { phoneSrc } from "@/lib/phone-src";

// Cyberstalking, laid out like pages 4 to 13 of Ziwen's undergraduate portfolio (PDF): the same
// order, words, crops and places. A PDF spread is two halves of six columns; it stays that way
// from 1024px and becomes one column below. The part on 25 November and the digital posters are
// newer than the PDF. Square corners and no frames (Ziwen, 2027-01-02).

const dir = "/projects/cyberstalking/";
const spread = "grid grid-cols-4 gap-x-4 px-4 md:px-10 lg:grid-cols-12 lg:gap-x-6";
const half = "col-span-4 lg:col-span-6";
const words = "max-w-[40rem] space-y-6 text-pretty";

function Photo({ n, alt, w, h, small, first, className = "" }: { n: string; alt: string; w: number; h: number; small?: boolean; first?: boolean; className?: string }) {
  return (
    <picture className={`block ${className}`}>
      {!small && <source media="(max-width: 767px)" srcSet={phoneSrc(`${dir}${n}.webp`)} type="image/webp" />}
      <img src={`${dir}${n}.webp`} alt={alt} width={w} height={h} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : "auto"} decoding="async" className="block h-auto w-full object-cover" style={{ aspectRatio: `${w} / ${h}` }} />
    </picture>
  );
}

const Caption = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`text-pretty text-small ${className}`}>{children}</p>
);

// Words at the foot of a half, as in the PDF.
const Foot = ({ children }: { children: ReactNode }) => (
  <div className={`${words} mt-8 lg:mt-auto lg:max-w-2/3 lg:pt-16`}>{children}</div>
);

const facts = [
  { label: "Discipline", value: ["NGO"] },
  { label: "Role", value: ["Concept ideation", "Research", "Poster design", "Kinetic posters", "Motion graphics", "Video editing"] },
  { label: "Team", value: ["S. Crescenzo", "F. Genovese", "L. Palatiello", "J. Mo", "Z. Li", "S. Xu"] },
  { label: "Tutor", value: ["V. Bucchetti", "F. Casnati", "U. Tolino", "P. Visconti"] },
];

const questions: { q: string; found: ReactNode; answers: [number, string][] }[] = [
  {
    q: "What does this chat make you feel?",
    found: <>The most common terms are anxiety (1), disrespectful (2–3), violation, and discomfort.</>,
    answers: [[1, "Ansia"], [2, "Non rispettoso"], [3, "Un po’ indiscreto"]],
  },
  {
    q: "Who do you think received these messages?",
    found: "About 90% of respondents saw the victim as a woman.",
    answers: [[4, "Una bella ragazza"], [5, "Una donna"], [6, "Un po’ introversa di carattere"]],
  },
  {
    q: "Where is the line between interest and harassment?",
    found: "Almost every respondent gave a different answer, confirming how subjective the concept of “boundary” is.",
    answers: [[7, "Il limite è molto relativo alle varie situazioni"], [8, "L’orario, quante volte al giorno"], [9, "Il limite sta nel rispetto dell’altra persona"]],
  },
];

const nn = (i: number) => String(i + 1).padStart(2, "0");

export default function CyberstalkingPage({ title, year, back }: { title: string; year?: string; back: { href: string; label: string } }) {
  return (
    <main className="relative flex min-h-svh flex-col pb-8 md:pb-10">
      <BackLink {...back} />
      <article className="space-y-24 lg:space-y-32">
        {/* One screen: the whole poster stays in view on the right, the words fit beside it. */}
        <section className={`${spread} gap-y-12`}>
          <div className="col-span-4 flex flex-col pt-24 md:pt-32 lg:col-span-6 lg:min-h-svh lg:pb-10 xl:col-span-7">
            <h1 className="text-display md:text-display-lg">{title}</h1>
            <p className="mt-6 text-pretty">We Say Stop: graphic design to combat violence against women</p>
            <p>
              Final synthesis
              {year && <span className="tabular"> / {year}</span>}
            </p>
            <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-x-6 lg:grid-cols-2 xl:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label}>
                  <p className="text-small">{f.label}</p>
                  <ul className="mt-1">{f.value.map((v) => <li key={v}>{v}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className={`${words} mt-12 lg:mt-auto lg:pt-12`}>
              <p>In the final synthesis workshop, a social campaign was created targeting the Politecnico community, aiming to prevent a specific form of gender-based violence. The brief required the development of a visual system composed of a series of posters, a large-scale editorial piece, a motion graphic, and two optional artifacts.</p>
              <p>The campaign addresses the phenomenon of cyberstalking, emphasizing education on consent through an approach that directly holds perpetrators of violent behavior accountable. The project aims to make online violence dynamics visible, promote a clear understanding of rejection signals, and provide tools to recognize and stop abusive behaviors.</p>
              <p>The goal is to foster collective awareness, particularly among potential aggressors, about the violent nature of such actions.</p>
            </div>
          </div>
          <div className="col-span-4 -mx-4 md:mx-0 lg:col-span-6 lg:-mr-10 xl:col-span-5">
            <Photo n="cover" w={1869} h={2805} alt="One of the posters on a window in the sun, with the shadow of a hand holding a phone" first className="lg:sticky lg:top-0 lg:h-svh md:max-lg:[&>img]:h-[85svh] md:max-lg:[&>img]:w-auto lg:[&>img]:h-full" />
          </div>
        </section>

        <section className={`${spread} gap-y-8 lg:gap-y-12`}>
          <h2 className="sr-only">25 November 2026</h2>
          <p className="col-span-4 max-w-[40rem] text-pretty lg:col-span-4 xl:col-span-3">In 2026 Politecnico di Milano selected the campaign for 25 November, the International Day for the Elimination of Violence against Women, and showed our posters across its campuses.</p>
          <div className="col-span-4 grid gap-4 md:grid-cols-2 lg:col-span-12 lg:gap-6">
            <Photo n="campus-building" w={2} h={1} alt="The campaign on a large blue fabric cube in front of a campus building with red lines on its facade" className="md:col-span-2" />
            <Photo n="campus-front" w={4} h={3} alt="The blue side of a cube, with the date 25 novembre 2026" />
            <Photo n="campus-white" w={4} h={3} alt="The white side of a cube with the poster, some of its words blurred" />
          </div>
          <div className="col-span-4 -mx-4 bg-foreground px-4 py-12 md:-mx-10 lg:col-span-12 lg:py-16">
            <div className="mx-auto max-w-[24rem]">
              <LoopVideo src={`${dir}reel-25-november.mp4`} poster={`${dir}reel-25-november.webp`} alt="The poster animated for 25 November: the blurred words become readable, then the message of the campaign" w={1080} h={1920} startAt={0.5} />
            </div>
          </div>
        </section>

        <section className={`${spread} gap-y-12`}>
          <h2 className="sr-only">Interviews</h2>
          <div className={`${half} -mx-4 flex flex-col bg-foreground px-4 py-12 text-background md:-mx-10 md:px-10 lg:mr-0 lg:pr-6`}>
            <div className={`${words} lg:max-w-[26rem]`}>
              <p className="[text-box:trim-start_cap_alphabetic]">In the survey conducted with 82 students, the results showed that almost every respondent has a different understanding and definition of cyberstalking, highlighting a high degree of subjectivity and context dependence.</p>
              <p>This phenomenon aligns with research findings that emphasize the difficulty of establishing a single standard, both in academic and legal contexts.</p>
            </div>
            <div className="mt-12 lg:mt-auto lg:pt-16">
              <Caption className="mb-4">Students answer the questions based on the provided chat.</Caption>
              <YouTube id="d8rGLmVIxOE" poster={`${dir}video-interview.webp`} title="Interviews with students at Politecnico di Milano" />
            </div>
          </div>
          <div className={`${half} divide-y divide-hairline lg:py-12 lg:pl-4`}>
            {questions.map((x) => (
              <div key={x.q} className="grid grid-cols-2 gap-x-4 py-8 first:pt-0 last:pb-0 md:gap-x-6 lg:py-12">
                <div>
                  <p className="flex aspect-[1.61] items-center justify-center text-balance bg-foreground px-4 text-center text-small text-background md:text-body">{x.q}</p>
                  <Caption className="mt-4">{x.found}</Caption>
                </div>
                <ul className="space-y-2">
                  {x.answers.map(([n, a]) => (
                    <li key={n} className="grid grid-cols-[1.5rem_1fr]">
                      <span aria-hidden className="tabular text-caption">({n})</span>
                      <Photo n={`answer-${n}`} w={1418} h={408} alt={`Answer ${n}: ${a}`} small />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="sr-only">Posters</h2>
          <div className={`${spread} gap-y-8`}>
            <div className={`col-span-4 ${words} lg:col-span-3`}>
              <p>The poster explores language as a space of abuse and power, showing how the victim’s refusal is distorted and manipulated by the aggressor. Using layered typography and selective graphic erasure, the project makes the psychological violence of cyberstalking visible.</p>
              <p>The claim “Refusal is non-negotiable” and the definition of the phenomenon conclude the poster with a clear stance, turning the message into a tool for awareness and accountability.</p>
            </div>
            <div className="col-span-4 lg:col-span-9">
              <Photo n="corridor" w={806} h={550} alt="Students walking down a corridor past one of the posters" />
              <div className="mt-4 max-w-[40rem] text-small lg:columns-2 lg:gap-6">
                <p className="text-pretty">The original message in the poster 1: Hi, look, I don’t know how to put this more clearly, but I really don’t want to keep hearing from you anymore. It’s important that you understand that I have no interest in you. I’m asking you to respect my boundaries and not contact me again, neither here nor through any other channels. I hope you can understand this, because the fact that you keep insisting is unacceptable. Thank you.</p>
              </div>
            </div>
          </div>
          <div className="mt-16 bg-foreground px-4 py-12 md:px-10 md:py-16 lg:mt-24 lg:py-24">
            <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
              <Photo n="poster-1" w={8456} h={12080} alt="Poster 1: Ciao, guarda, non so come dirtelo in modo più chiaro" />
              <Photo n="poster-2" w={8456} h={12080} alt="Poster 2: Te lo dico un’ultima volta: devi smetterla" />
              <Photo n="poster-3" w={8456} h={12080} alt="Poster 3: Ti prego, basta, puoi evitare di scrivermi ogni giorno?" />
            </div>
          </div>
          <div className={`${spread} mt-4 gap-y-8 lg:mt-6`}>
            <div className="col-span-4 flex flex-col lg:col-span-8">
              <YouTube id="tVrZ2ThJ6ME" poster={`${dir}video-posters.webp`} title="Cyberstalking dynamic posters" />
              <div className={`${words} mt-8`}>
                <p>To avoid a stereotypical and monolithic representation of the victim, the project is presented in three textual versions, each expressing a different way of responding to trauma. This design choice intends to highlight the multiplicity of experiences, recognizing that the legitimacy of refusal does not depend on the form it takes, but on the fact that it is expressed.</p>
              </div>
            </div>
            <div className="col-span-4">
              <Photo n="door" w={735} h={850} alt="One of the posters on a glass door" />
              <Caption className="mt-4">The three posters displayed in building B2 of the Politecnico di Milano, Bovisa campus.</Caption>
            </div>
          </div>
        </section>

        <section className={`${spread} gap-y-4`}>
          <h2 className="sr-only">Editorial</h2>
          <div className={`${half} flex flex-col`}>
            <Photo n="paper" w={363} h={203} alt="A student reads the newspaper, its headline says that the online threat is a gender issue" />
            <Caption className="mt-4 lg:max-w-1/2">Pages of the editorial illustrating data, reflections, and implications related to online gender-based violence.</Caption>
            <Foot>
              <p>The editorial piece was aimed to provide clear and accessible information on cyberstalking. Inspired by the visual language of newspapers, it guides the reader through a structured path covering definitions, typical behaviors, social media evolution, stalkerware, and links to gender-based violence.</p>
            </Foot>
          </div>
          <div className={`${half} mt-4 space-y-4 lg:mt-0 lg:space-y-6`}>
            <Photo n="paper-page" w={363} h={203} alt="A page on how social media strengthened cyberstalking" />
            <Photo n="paper-open" w={363} h={203} alt="A spread with charts on the emotional consequences and the laws" />
            <Photo n="paper-data" w={363} h={203} alt="A spread with data on how online and offline stalking overlap" />
          </div>
        </section>

        <section>
          <h2 className="sr-only">Motion graphics</h2>
          <div className={`${spread} gap-y-12`}>
            <div className={`${half} flex flex-col lg:py-10`}>
              <Photo n="laptop" w={494} h={310} alt="Someone watching the motion piece on a laptop, pointing at the sentence about the aggressor" />
              <Caption className="mt-4 lg:max-w-1/2">Frame from the motion providing information about the aggressor.</Caption>
              <Foot>
                <p>The motion piece explores cyberstalking through the victim’s subjective perspective, conveying an intense and progressive emotional experience: from initial disorientation to awareness, culminating in collective action. The digital environment turns to an immersive narrative space, with the final transition to the real world prompting shared responsibility.</p>
              </Foot>
            </div>
            <div className={`${half} -mx-4 bg-foreground px-4 py-4 text-background md:-mx-10 md:px-10 md:py-10 lg:ml-0 lg:pl-6`}>
              <div className="grid grid-cols-3 gap-2 md:gap-4">
                {Array.from({ length: 18 }, (_, i) => <Photo key={i} n={`sketch-${nn(i)}`} w={7} h={4} alt="" small />)}
              </div>
              <Caption className="mt-4">Storyboard of the motion graphics.</Caption>
            </div>
          </div>
          <div className="-mt-px bg-foreground px-4 pb-4 md:px-10 md:pb-10">
            <YouTube id="IdmorR0Q49Y" poster={`${dir}video-motion.webp`} title="Cyberstalking motion graphics" />
          </div>
        </section>

        <section>
          <h2 className="sr-only">Board game</h2>
          <div className={`${spread} gap-y-4 lg:gap-y-6`}>
            <div className={`${half} flex flex-col`}>
              <Photo n="box" w={539} h={310} alt="The box of the board game Cyberscape in blue and white" />
              <Caption className="mt-4 lg:max-w-1/2">Packaging and instructions for the game Cyberscape.</Caption>
              <Foot>
                <p>“Cyberscape” is an educational board game aimed to prevent cyberstalking in a university context through experiential learning. Inspired by the investigative dynamics of Cluedo, it turns the gameplay into a tool for active awareness, fostering empathy, critical thinking, and understanding of the psychological and social implications of online violence.</p>
              </Foot>
            </div>
            <div className={`${half} mt-4 space-y-4 lg:mt-0 lg:space-y-6`}>
              <Photo n="guide" w={539} h={310} alt="The blue guide to the investigation, standing open" />
              <Photo n="rules" w={539} h={310} alt="Two hands hold the open instructions" />
            </div>
          </div>
          <div className={`${spread} mt-16 gap-y-4 lg:mt-24 lg:gap-y-6`}>
            <div className={`${half} flex flex-col`}>
              <div className="grid grid-cols-2 gap-4 lg:gap-6">
                <Photo n="folder" w={244} h={152} alt="Three cards coming out of the crime folder" />
                <Photo n="notes" w={244} h={152} alt="Filling in the investigation sheet with a pencil" />
                <Photo n="deck" w={244} h={152} alt="A hand on the deck of question cards" />
                <Photo n="play" w={244} h={152} alt="A hand holds a character card over the board" />
              </div>
              <Caption className="mt-4 lg:max-w-1/2">It includes a board, thematic cards, character tokens, and investigative materials.</Caption>
              <Foot>
                <p>Players take on exclusively the role of investigators to avoid justifying or empathizing with perpetrators. The game has blue cards with data and insights, white cards with useful prevention strategies, and a neutral, stereotype-free visual design.</p>
              </Foot>
            </div>
            <div className={`${half} mt-4 lg:mt-0`}>
              <Photo n="game" w={500} h={629} alt="The game laid out: crime folder, character tokens, dice and board" />
            </div>
          </div>
          <div className={`${spread} mt-16 lg:mt-24`}>
            <div className="col-span-4 grid grid-cols-3 gap-2 md:gap-6 lg:col-span-8 lg:col-start-3">
              {([["characters", "character"], ["methods", "method"], ["platforms", "platform"]] as const).map(([n, a]) => (
                // The outline printed at the very edge of the cards is drawn here instead, whole.
                <div key={n} className="overflow-hidden rounded-[9.4%/6.4%] border border-foreground">
                  <LoopVideo src={`${dir}cards-${n}.mp4`} poster={`${dir}cards-${n}.webp`} alt={`The ${a} cards of the game, one after another`} w={770} h={1124} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${spread} gap-y-4 lg:gap-y-12`}>
          <h2 className="sr-only">Instagram</h2>
          {/* The phone is as tall as the posts beside it; the captions share the row below. */}
          <div className="col-span-4 grid gap-y-4 lg:col-span-12 lg:grid-cols-subgrid">
            <Photo n="phone" w={438} h={406} alt="A hand holds a phone with the campaign’s Instagram profile" className="lg:relative lg:col-span-5 lg:[&>img]:absolute lg:[&>img]:inset-0 lg:[&>img]:h-full" />
            <div className="text-small lg:col-span-5 lg:row-start-2">
              <p>Instagram profile</p>
              <OutLink href="https://www.instagram.com/wesaystop.cyberstalking/" label="@wesaystop.cyberstalking" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 md:grid-cols-4 md:gap-4 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:mt-0">
              {Array.from({ length: 12 }, (_, i) => <Photo key={i} n={`post-${nn(i)}`} w={1} h={1} alt="" small />)}
            </div>
            <Caption className="lg:col-span-7 lg:col-start-6 lg:row-start-2">Selection of posts published on the Instagram profile.</Caption>
          </div>
          <div className={`col-span-4 mt-4 ${words} lg:col-span-5 lg:mt-0 xl:col-span-3`}>
            <p>The Instagram page serves as an educational space to raise awareness about cyberstalking. The feed is organized around themes such as informational carousels, testimonials, a CyberGlossary, myth-busting posts, and a practical guide—an interactive format designed to engage primarily young people.</p>
          </div>
        </section>
      </article>
      <div className="px-4 md:px-10">
        <Footer toTop />
      </div>
    </main>
  );
}
