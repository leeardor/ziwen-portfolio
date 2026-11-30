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
// credit: a caption under the image for work that is not ours alone (paper figures).
// w, h: the image's own size, when it is not the usual 3024 × 1964 screen.
export type Figure = { src: string; alt: string; note?: Note; zoom?: Zoom; credit?: string; w?: number; h?: number };
// demo: a live piece instead of an image (the paper's Enigma trial, see EnigmaDemo).
// Farmily's demos rebuild one real piece of the prototype each, in the manner of the demos on
// emilkowal.ski: the two homes, the visual identity, Sprout, brand looks, Ask Sprout, and the
// sales projection (see components/farmily).
export type Demo = { demo: "enigma" | "farmily-homes" | "farmily-identity" | "farmily-character" | "farmily-dashboards" | "farmily-swipe" | "farmily-brand" | "farmily-sprout" | "farmily-growth"; credit?: string };
export type Video = { video: string; poster?: string; alt: string; note?: Note };
// note: handwritten lines in the margin about the _underlined_ phrase.
// mark: how the phrase is marked (default underline; see components/Mark for the meanings).
// sketch: a small pen drawing in the note instead of (or after) its lines.
export type TextBlock = { text: string; note?: string[]; mark?: MarkKind; sketch?: "lamp-parts" };
// section: a small label that opens a group of blocks (Research, Concept, ...), set like the
// fact labels: Small 13, ink, regular.
export type Section = { section: string };
export type Block = TextBlock | Figure | Video | Section | Demo;

export type ProjectPage = {
  title?: string; // the page heading, when it differs from the keyword (the paper's own title)
  context: string;
  skills?: string[]; // left out for the paper: the author list says who did it
  authors?: string[]; // the paper's author list, in its order, in place of Skills

  links: { label: string; href: string }[];
  // The right column from top to bottom. The first text blocks sit above a hairline;
  // after that, text and images alternate so no two images touch.
  intro: (string | TextBlock)[];
  story: Block[];
};

export const projectPages: Record<string, ProjectPage> = {
  farmily: {
    // Facts only from Ziwen's CDE5311 reflection, the team's final presentation (Canva, with
    // speaker notes), the INSPIRE 2026 poster, the Figma file "Farmily - UI" and the live
    // prototype. Ziwen's parts (reflection, section 5): the survey, the farmer-side wireframes
    // and flow with Jordan, the brand guidelines, bringing the two sides together, and farmer
    // testing with Jordan.
    context: "NUS",
    skills: ["Research", "Brand identity", "UX/UI Design", "Prototype and testing"],
    links: [{ label: "Prototype", href: "https://farmily-sg.vercel.app" }],
    intro: [
      "Created with a team of four for CDE5311 at NUS, Farmily is an app where small farms turn their story into *packaging* with AI, and sell to shoppers nearby.",
    ],
    story: [
      { demo: "farmily-homes", credit: "The team\u2019s live prototype, open on both homes. Scroll and tap as you would on a phone." },
      { section: "Research" },
      { text: "Singapore has over 200 local farms. Their food is fresher and travels less, yet without eye-catching packaging or a marketing budget, shoppers walk right past it." },
      { text: "We visited farms and ran interviews, and I ran the survey: six interviews and 35 responses in all. Farms sell through direct contact. \u201cYou can call or you can come here and ask us,\u201d one farm worker told us. Shoppers come across farm products by chance, and an unfamiliar label leaves them unsure about ingredients, allergens and origin." },
      { section: "Concept" },
      { text: "Coming from design, I saw packaging as the link between the two sides. It lets a farmer show who they are, and makes product information easier for shoppers to read. Sprout, Farmily\u2019s AI, helps with the parts farmers find unfamiliar: the brand, the packaging, the words." },
      { section: "Design" },
      { text: "I drew the first farmer-side wireframes in Figma and set the brand guidelines, and Jordan built the flow in code. Sprout reads the farm\u2019s story and what it grows, then offers *three looks*. The farmer picks one and changes anything." },
      { demo: "farmily-brand", credit: "Pick a look. The farm name stays; its colours, type and pattern change." },
      { text: "Two pairs built the two sides, and they looked very different. Once the main functions worked, I brought them together under one set of components, type and colour rules." },
      { demo: "farmily-identity", credit: "Farmily\u2019s colours, type and visual language, set again from the brand guidelines." },
      // Ziwen's reflection, 2.4 and 3.
      { text: "For this refinement I connected Claude to Figma and Git. Claude kept a components page and separate colour and type guidelines: existing components were reused, and new ones were recorded. We talked through options first, then I reviewed each preview and gave detailed feedback. A change in one place sometimes broke another screen, so I checked the results step by step. The round took less than a week, and it showed me the value of *shared rules* before generating anything." },
      // The two tones are Ziwen's account of the design; the details are the Figma file's.
      { text: "The two sides share one set of rules, but not one mood. Shoppers come across farm products by chance, so their side is made for discovery and plays a little: farms are swiped like a match, and Sprout\u2019s notes sit at an angle like stickers, swapping as each card arrives. Farmers are running a business, so theirs stays *rational*: numbers first, plain cards, and every idea from Sprout comes with its evidence." },
      { demo: "farmily-swipe", credit: "Drag the card, or tap Pass or Like. \u201cWhy this farm?\u201d turns it over." },
      { section: "Sprout" },
      // From Ziwen's Figma sessions with Claude (31 Oct to 10 Nov 2026) and the Sprout component.
      { text: "Sprout began as a side idea. I wanted the shopper\u2019s AI to feel more playful, and among the styles Claude sketched was a small green face with a leaf, called Sprout. We picked another style, but I asked to keep it for later." },
      { text: "It soon became the *face of the AI* on both sides. I wanted it on the welcome screen too, on dark green, with eyes that look around and the leaf on its head the way I pictured it. On the dark green its leaf disappeared, so that Sprout got a light one." },
      { demo: "farmily-character", credit: "Tap Sprout, or move the pointer near it." },
      { text: "Its looks are one Figma component with five states, which loop in the prototype so Sprout seems to be watching. It shows up wherever the AI acts: beside its answers, in the wordmark, and when a product goes live." },
      { text: "When a shopper asks something, Sprout answers from what the farm has told it, and says so. What it cannot answer goes to the farmer, with replies to send in *one tap*." },
      { demo: "farmily-sprout", credit: "It plays on its own. Sprout answers the first question and hands the second to the farmer." },
      { text: "On the sales screen, Sprout suggests ways to sell more, each with the evidence behind it. Choosing one shows how the next four weeks might change against the current trend. Costs are not included, and the farmer decides." },
      { demo: "farmily-growth", credit: "Tick an idea to see the projection change." },
      { section: "Testing" },
      { text: "We tested the shopper side in six remote sessions. Jordan and I interviewed two farmers: the owner of a dairy farm and a vegetable farm\u2019s operations staff. They wanted sales and stock first, the sales trend next to the totals, and customer reviews, so we moved those up the dashboard." },
      { demo: "farmily-dashboards", credit: "The farmer dashboard before and after testing. Version 2 puts sales, products and Sprout\u2019s ideas first." },
      { text: "Some of the AI was simulated and the samples were small, so this is a direction, not proof. The next round would test whether farmers can refine a brand and catch what Sprout gets wrong." },
      { section: "Video" },
      { text: "Our promotion video, shown at the final presentation." },
      { video: "/projects/farmily/promo.mp4", poster: "/projects/farmily/promo-poster.jpg", alt: "Farmily promotion video: a farmer snaps a photo and Sprout fills in the product, then a shopper asks Sprout what to cook" },
    ],
  },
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
  "enigma-paper": {
    // Facts only from the paper itself (Journal of Illusion 2026, 6: 13666) and Ziwen's words
    // (Hiroyuki Ito is Ziwen's tutor). Written in the shape of Ziwen's CDE5312 paper reviews.
    title: "Fast positive motion aftereffect arising in the afterimage of rotating \u2018Enigma\u2019",
    context: "Kyushu University / Journal of Illusion",
    // Initials, as the paper's own references abbreviate names; Ziwen chose this (2026-11-30).
    authors: ["H. Ito", "Z. Li", "W. Tong", "S. A. M. de Jesus"],
    links: [{ label: "Paper", href: "https://doi.org/10.47691/joi.v6.13666" }],
    intro: [
      "A Phenomenal Report in the Journal of Illusion (2026), written with my tutor at Kyushu University, Professor Hiroyuki Ito.",
    ],
    story: [
      { section: "Motivation" },
      { text: "*Enigma* (Leviant, 1996) is an Op art painting: rings on a radial sunburst, in which an illusory flow appears. Earlier work showed that after the pattern rotates, the flow in the still pattern tends to follow the rotation. But the still pattern makes a flow of its own, so the effect could only be measured as a bias." },
      { section: "Contribution" },
      { text: "We removed the pattern after it rotated. The sunburst leaves no afterimage, but the purple-magenta rings leave a yellow-green one, and that afterimage alone appears to rotate, in the same direction and faster, although the ring areas never moved." },
      { text: "Try it below. Look at the red cross and press play. The pattern holds still for 2 seconds, rotates for 6, then disappears. Keep looking at the cross." },
      { demo: "enigma", credit: "A recreation from the paper\u2019s parameters." },
      { section: "Approach" },
      { text: "Eleven observers watched the pattern rotate for 6 seconds, then pressed a button for the direction the afterimage turned and estimated its speed. A control replaced the sunburst with random dots." },
      { src: "/projects/enigma-paper/fig2-conditions.jpg", alt: "Fig. 2: the Enigma and random-dot stimuli, and the trial sequence: 2 s still, 6 s rotation, 8 s test period", w: 1979, h: 1297, credit: "Fig. 2, Ito et al., Journal of Illusion 2026, CC BY-NC-ND 4.0" },
      { section: "Findings" },
      { text: "With the rotation\u2019s speed set at 10, the afterimage averaged 13.1, significantly faster. With random dots it was 2.9. Movies varying the rays, contrast, adaptation time and speed suggest the effect appears only within a certain range of spatial frequencies." },
      { src: "/projects/enigma-paper/fig3-results.jpg", alt: "Fig. 3: button-press responses over time, and the estimated speed of the afterimage for Enigma and random dots", w: 2037, h: 1367, credit: "Fig. 3, Ito et al., Journal of Illusion 2026, CC BY-NC-ND 4.0" },
      { section: "Open questions" },
      { text: "Relative motion adaptation is a likely but incomplete explanation. Whether the flow in the still pattern and the flow in the afterimage are the same illusion is left to future study." },
    ],
  },
};
