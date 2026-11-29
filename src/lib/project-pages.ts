// Project page content. Facts only from docs/content.md and the project's own Figma screens
// (Check-in: CDE5302 CHECK-IN file, Page 1, user flow frames).
// Notes are Ziwen's own words. The Check-in text was written with Ziwen paragraph by
// paragraph (2026-11-29); the earlier placeholder notes are gone.
// In text, *a few words* become the paragraph's one Garamond italic phrase (1 to 3 words);
// _a few words_ is the phrase underlined by hand, which the text block's note talks about.

import type { MarkKind } from "@/components/Mark";
import type { Note } from "@/components/MarginNote";
import type { Zoom } from "@/components/ZoomImage";

// note: handwritten lines in the margin, an arrow, and optionally a loop on the image.
// zoom: the image glides in on this detail once in view (see ZoomImage); for full screens
// whose interface text is too small to read at column width.
export type Figure = { src: string; alt: string; note?: Note; zoom?: Zoom };
export type Video = { video: string; poster?: string; alt: string; note?: Note };
// note: handwritten lines in the margin about the _underlined_ phrase.
// mark: how the phrase is marked (default underline; see components/Mark for the meanings).
// sketch: a small pen drawing in the note instead of (or after) its lines.
export type TextBlock = { text: string; note?: string[]; mark?: MarkKind; sketch?: "lamp-parts" };
// section: a small label that opens a group of blocks (Research, Concept, ...), set like the
// fact labels: Small 13, ink, regular.
export type Section = { section: string };
export type Block = TextBlock | Figure | Video | Section;

export type ProjectPage = {
  context: string;
  skills: string[];
  links: { label: string; href: string }[];
  // The right column from top to bottom. The first text blocks sit above a hairline;
  // after that, text and images alternate so no two images touch.
  intro: (string | TextBlock)[];
  story: Block[];
};

export const projectPages: Record<string, ProjectPage> = {
  "check-in": {
    context: "NUS",
    skills: ["Research", "Strategy", "UX/UI Design", "Animation"],
    links: [{ label: "Prototype", href: "https://check-in-prototype-design.vercel.app" }],
    intro: [
      "Created with a team of five for CDE5302 at NUS, Check-in is an AI design tool for industrial design students. It checks whether an idea can *actually be manufactured*.",
    ],
    story: [
      { src: "/projects/check-in/workspace-board.jpg", alt: "The Check-in workspace: a desk lamp concept with its shade, stem and base" },
      { section: "Research" },
      { text: "We are design students ourselves. Before designing anything, we tested AI design tools on each other, then with other design students and UI/UX teachers." },
      { text: "The most complete tool we tried was Hypersketch. It already supports brainstorming and renders a convincing model. That made the gap easier to see: none of the tools we tried ask whether an idea _can be manufactured_. This is odd, because breadth of knowledge is exactly what AI is good at. Materials, processes, how parts connect. Check-in puts that knowledge next to the idea, while the student is still shaping it.", note: ["hypersketch was already so complete,", "so we kept asking ourselves:", "what's still missing?"] },
      { text: "Interviews showed a second problem: 57% of students repeat their prompts because the AI misreads their intent." },
      { section: "Concept" },
      { text: "We planned the whole flow on a whiteboard first. To keep it concrete, we picked one product and one user: a design student redesigning a desk _*lamp*_ in the studio. A lamp has only a few simple parts, so every step of the flow could be tested against it. Students describe the concept, generate options, and break the lamp into parts. They keep the parts that work and replace the ones that do not.", note: [], mark: "asterisk", sketch: "lamp-parts" },
      { src: "/projects/check-in/whiteboard.jpg", alt: "The whole Check-in flow planned on a whiteboard, with handwritten notes", note: { lines: ["we talked through so many details here,", "and the nice part was,", "we all saw it the same way"], to: { x: 96, y: 24 } } },
      { section: "Design" },
      { text: "In Check-in, students start by stating their intent on a Keep, Explore and Constraints canvas: what must stay, what may change, and what limits the design." },
      { src: "/projects/check-in/canvas.jpg", alt: "The Keep, Explore and Constraints canvas beside the lamp's components", zoom: { x: 39, y: 3, w: 56 } },
      { text: "The AI then generates alternatives only within those priorities. The flow ends with reflection. Students review the feedback, compare options and refine their decisions." },
      { src: "/projects/check-in/alternatives.jpg", alt: "A design brief and the generated concept alternatives", zoom: { x: 27, y: 3, w: 66 } },
      { section: "Testing" },
      { text: "We built a working prototype, from Figma to Codex, and tested it with three industrial design students. They said it made design and portfolio work easier, kept the AI closer to their intent, and saved time, and they showed interest in using it. They also asked for more: guidance on manufacturing, assembly and prototyping, full reference flows to learn from, and clearer links between the component cards." },
      { text: "Their requests shaped the next version. We added *Check-in AI*, an assistant that goes through the design part by part: it suggests materials, explains how each part could be made, and gives step-by-step guidance on prototyping and assembly. We also added reference projects. Students can open _another designer's work_ and follow its whole exploration, from the first idea to how it was made.", note: ["they wanted to see how other designers", "come up with and make their work,", "so that's what we built next"] },
      { src: "/projects/check-in/assistant.jpg", alt: "Check-in AI explaining how each part of the lamp could be made, prototyped and assembled" },
      { section: "Demo" },
      { text: "Check-in is not a familiar kind of tool, and its flow has many steps. Screens alone would not show how those steps connect, so we made a demo video of the whole platform in use. It follows one student through the lamp scenario, from a rough sketch to a plan for building it, one step at a time, with a single short line on screen: break the idea into components, compare the options, see how to build it." },
      {
        video: "/projects/check-in/demo.mp4",
        poster: "/projects/check-in/demo-poster.jpg",
        alt: "Check-in demo video: one student takes a desk lamp from a rough sketch to a plan for building it",
        note: { lines: ["all of it was made with chatgpt,", "my first time trying that.", "there's a lot I'd redo now,", "but for a first go I'm happy with it"], to: { x: 96, y: 20 } },
      },
    ],
  },
};
