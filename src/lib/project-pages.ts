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
// Two strings: one caption under each half of a side-by-side image.
// w, h: the image's own size, when it is not the usual 3024 × 1964 screen.
export type Figure = { src: string; alt: string; note?: Note; zoom?: Zoom; credit?: string | [string, string]; w?: number; h?: number };
// demo: a live piece instead of an image (the paper's Enigma trial, see EnigmaDemo).
// Farmily's demos rebuild one real piece of the prototype each, in the manner of the demos on
// emilkowal.ski: the two homes, the visual identity, Sprout, brand looks, Ask Sprout, and the
// sales projection (see components/farmily).
export type Demo = { demo: "mt-people" | "mt-loss" | "mt-hub" | "mt-quotes" | "mt-heard" | "mt-truck" | "mt-results" | "mt-narrowing" | "mt-ratings" | "mt-cash" | "mt-split" | "enigma" | "farmily-homes" | "farmily-identity" | "farmily-character" | "farmily-dashboards" | "farmily-swipe" | "farmily-brand" | "farmily-sprout" | "farmily-growth" | "farmily-add" | "farmily-tools" | "farmily-process" | "farmily-flow" | "farmily-flow-farmer" | "farmily-numbers" | "wr-voices" | "wr-week" | "wr-logic" | "wr-join" | "wr-homes" | "wr-map" | "wr-fall" | "wr-timeline" | "of-wiring" | "of-airbag"; credit?: string };
export type Video = { video: string; poster?: string; alt: string; note?: Note };
// loop: a silent screen recording that plays by itself while it is on screen.
export type Loop = { loop: string; poster: string; alt: string; w: number; h: number; credit?: string };
// note: handwritten lines in the margin about the _underlined_ phrase.
// mark: how the phrase is marked (default underline; see components/Mark for the meanings).
// sketch: a small pen drawing in the note instead of (or after) its lines.
export type TextBlock = { text: string; note?: string[]; mark?: MarkKind; sketch?: "lamp-parts" | "sea-cucumber"; n?: number; dot?: true };
// n: a number in front, when the text names a few main points (1., 2.).
// section: a small label that opens a group of blocks (Research, Concept, ...), set like the
// fact labels: Small 13, ink, regular.
export type Section = { section: string };
export type Block = TextBlock | Figure | Video | Loop | Section | Demo;

export type ProjectPage = {
  title?: string; // the page heading, when it differs from the keyword (the paper's own title)
  context: string;
  skills?: string[]; // left out for the paper: the author list says who did it
  tools?: string[]; // the software used, under Skills
  authors?: string[]; // the paper's author list, in its order, in place of Skills

  links?: { label: string; href: string }[]; // left out while there is nothing public to open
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
    tools: ["Claude", "ChatGPT", "Figma", "GitHub", "Vercel"],
    links: [{ label: "Prototype", href: "https://farmily-sg.vercel.app" }],
    intro: [
      "Farmily helps local farmers turn their story into *packaging* and verified product info with AI, and gives them a marketplace where shoppers can discover and choose with confidence. I designed it with a team of four for CDE5311 at NUS.",
    ],
    story: [
      { demo: "farmily-homes", credit: "The shopper and farmer homes, in the live prototype." },
      { section: "Process" },
      { demo: "farmily-process" },
      { section: "Shopper flow" },
      { demo: "farmily-flow", credit: "Screens and links from the Figma prototype. Dark green is the main path, from the welcome to an order." },
      { section: "Farmer flow" },
      { demo: "farmily-flow-farmer", credit: "Screens from the Figma prototype. Dark green is the main path, from the welcome to a first product on sale." },
      { section: "Research" },
      { text: "Singapore has over 200 local farms. We visited farms, interviewed the people working there and their visitors, and ran a survey with shoppers. Farms sell through direct contact: \u201cYou can call or you can come here and ask us,\u201d one farm worker told us. Shoppers come across farm products by chance, and an unfamiliar label leaves them unsure about ingredients, allergens and origin." },
      { demo: "farmily-numbers" },
      { section: "Concept" },
      // Ziwen's reflection, 1.1.
      { text: "Farmily connects small farms with shoppers who care about fresh, less processed food. Packaging is one of the links between the two sides: it lets a farmer show who they are, and makes product information easier for shoppers to read." },
      { section: "Design" },
      // Design intent: the INSPIRE 2026 poster (AI assists, people verify; consistent yet each farm's
      // identity), Ziwen's reflection (product-led discovery, 2.2; data vs guidance, 2.5) and her own
      // account of the brand flow (farmers unfamiliar with such apps, AI touchpoints).
      { text: "Many farmers are not used to apps like this, so the AI helps at the steps that take the most effort. It reads a product photo and what the farmer writes about the farm, then designs *brand styles* and packaging that fit. The farmer picks one, refines it by talking to the AI, and checks everything before it goes live." },
      { demo: "farmily-brand", credit: "Making a brand for one farm." },
      { text: "Adding a product starts from one photo. The AI fills in the details, including ingredients and allergens, for the farmer to check." },
      { demo: "farmily-add", credit: "Adding a product, from one photo to its packaging." },
      { text: "Shoppers rarely go looking for farms, so the app brings farms to them. They swipe through farms picked for their interests, and can ask the AI for meal ideas with products from the farms." },
      { demo: "farmily-swipe", credit: "Farm match, where shoppers swipe through farms." },
      { text: "For farmers, data alone was not enough. The AI reads what customers order and suggests ways to sell more, each with the evidence behind it and a projection of the next four weeks. The decision stays with the farmer." },
      { demo: "farmily-growth", credit: "AI ideas for selling more, and the next four weeks with them." },
      // The two tones are Ziwen's account of the design; the details are the Figma file's.
      { text: "Both sides share one set of components, type and colour rules, each with its own mood. The shopper side is built for discovery. The farmer side stays *rational*: numbers first, plain cards." },
      { demo: "farmily-identity", credit: "Farmily\u2019s colours, type and visual language." },
      { section: "Sprout" },
      // From Ziwen's Figma sessions with Claude (31 Oct to 10 Nov 2026) and the Sprout component.
      { text: "The shopper side needed an AI that felt more playful. Claude sketched a small green face with a leaf and suggested the name Sprout, which became the *face of the AI* on both sides." },
      { demo: "farmily-character", credit: "Sprout, Farmily\u2019s AI." },
      { text: "Sprout answers shoppers from what the farm has told it. What it cannot answer goes to the farmer, with replies ready to send in *one tap*." },
      { demo: "farmily-sprout", credit: "Sprout answers a shopper, and hands the farmer what it can\u2019t answer." },
      { section: "Working with AI" },
      // Ziwen's account (30 Dec 2026) and reflection, 2.4 (the first farmer wireframes were made by hand).
      { text: "In this project, we handed the software work to AI. Claude and ChatGPT worked in Figma, wrote the code and ran GitHub and Vercel for us, while we led the ideas, talked through the options and made the *decisions*. Only the first farmer wireframes were made by hand." },
      { demo: "farmily-tools" },
      { text: "Claude followed one set of rules for components, colour and type. Before each change I talked through options with it, then reviewed the preview and checked the result. The two sides were first built separately and looked very different. This way, I brought them together in less than a week." },
      { loop: "/projects/farmily/ai-figma.mp4", poster: "/projects/farmily/ai-figma-poster.webp", alt: "Going through the Farmily file in Figma: the farmer wireframes, colours, type, components, the shopper screens and the farm brand screens", w: 1498, h: 788, credit: "The Farmily file in Figma, from wireframes to components and final screens." },
      { src: "/projects/farmily/ai-github.jpg", alt: "A list of merged pull requests in the Farmily repository on GitHub", w: 2400, h: 1342, credit: "Changes to the prototype on GitHub. Each merge updated the live site through Vercel." },
      { section: "Testing" },
      // Ziwen's reflection, 2.5.
      { text: "We tested the farmer side with two farmers: the owner of a dairy farm and the operations staff of a vegetable farm. They wanted sales and stock first, the sales trend next to the totals, and customer reviews, so those moved up the dashboard." },
      { demo: "farmily-dashboards", credit: "The farmer dashboard before and after testing." },
      { text: "Some of the AI was simulated and the samples were small. The next round would check whether farmers can complete the whole flow on their own." },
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
  "within-reach": {
    // An ongoing project. Facts only from the team's deck (V4, 3 Dec 2026), Ziwen's assignments and
    // notes, and the Figma file "Within Reach". The story (why people don't keep a device on, the
    // material, a band for the whole family) is Ziwen's own telling, 2026-12-27. The uncle
    // in the first picture is a team member's uncle (Ziwen, 2026-12-27). The band, the fall
    // detection and the screens are concepts, not yet tested.
    context: "NUS",
    skills: ["Research", "Product concept", "UX/UI Design"],
    intro: [
      "Within Reach is a wristband and an app for families, starting with older people who live alone. If someone falls, the band asks if they are okay, and tells their family if they don\u2019t answer. I\u2019m working on it with a team of four for CDE5301 at NUS, and it is still in progress.",
    ],
    story: [
      { src: "/projects/within-reach/uncle.jpg", alt: "Illustration of an older man lying on a wet toilet floor after a fall, with a clock showing three to four hours alone", w: 1536, h: 1024, credit: "A teammate\u2019s uncle fell in his HDB toilet. It took hours to get help." },
      { section: "Research" },
      { text: "There are already watches and alarms that can detect a fall. We talked to older people and their families to understand why many of them don\u2019t wear one." },
      { demo: "wr-voices", credit: "Quotes from the people we interviewed." },
      { text: "Some found smartwatches too complicated. When we asked three people to sort possible features, two of them called step tracking \u201ccreepy\u201d. They did want help in an emergency: all three put the help button and fall detection first." },
      { text: "Family usually visits at weekends, so a fall during the week may not be noticed for hours." },
      { demo: "wr-week", credit: "When family usually visits, from our interviews." },
      { section: "Concept" },
      { text: "We want to make a band that people are happy to wear every day, for a long time. Two things matter most to me." },
      { n: 1, text: "*The material*. It should be comfortable enough that you don\u2019t feel something foreign on your wrist, and it should look good. Silicone can feel cheap, so we plan to try *fabric* and *leather*." },
      { src: "/projects/within-reach/material-magnetic.jpg", alt: "A tan leather band from the front and a woven blue fabric band from the back, where one end lies over the other and closes with hidden magnets", w: 1536, h: 1024, credit: "Concept image of a leather and a fabric strap." },
      { n: 2, text: "*Equality*. Everyone in the family can wear one, including young children and grown-up children. If one of them needs help, the others know." },
      { src: "/projects/within-reach/family-magnetic.jpg", alt: "Three open bands laid flat with the same small dark module, on straps of different lengths, the shortest for a child", w: 1536, h: 1024, credit: "Concept image: the same module on straps of different lengths." },
      { section: "How it works" },
      { text: "This is our first idea, and we haven\u2019t tested it yet. We want to keep the band simple, without a screen." },
      { text: "Each line below is a moment of movement on the wrist. The tall orange one is a fall. The band asks if they are okay, and what happens next depends on the person wearing it." },
      { demo: "wr-logic" },
      { section: "The app" },
      { text: "The screens follow an example family: Rose, who lives alone, her daughter Anna, and Anna\u2019s daughter Mia, who is still at school. Mia calls Rose Grandma, so that is the name on her phone." },
      { text: "Everyone in the family uses the same app, with or without a band. One person shares a code and the rest of the family joins with it. Anyone who has a band connects it here." },
      { demo: "wr-join" },
      { text: "Rose sees Mia on her home page, the same way Mia sees Rose. From there they can call or leave a voice note." },
      { demo: "wr-homes" },
      { text: "The map shows the places each person has chosen to share, like home or the market. Each person decides what the others can see, and can change it at any time." },
      { demo: "wr-map" },
      { section: "After a fall" },
      { text: "Rose\u2019s family sees where she is and what has happened. When someone taps \u201cI\u2019m on it\u201d, everyone can see that help is on the way. They can also send a short message that plays on her band." },
      { text: "When Rose is okay, she lets them know herself." },
      { demo: "wr-fall", credit: "Concept screens, not yet tested." },
      { section: "Next" },
      { text: "Next semester we will ask families to wear a band for six weeks, to see if they keep it on. We are also thinking about small everyday uses, like sending each other a light buzz." },
      { demo: "wr-timeline" },
    ],
  },
  mediatek: {
    // Structure from the team's final presentation (MT5920, v2). The business figures are from the
    // final report, which replaced the presentation's plan for a new chip. 60 interviews: Ziwen,
    // 2027-01-02 (the last ones were never added to the slides). The notes are drafted from Ziwen's reflection.
    context: "NUS / MediaTek",
    skills: ["User research", "Market analysis", "Business strategy", "Storytelling", "Deck design"],
    // The team's final report. It names interviewees and says 57 interviews: see Ziwen before it goes live.
    links: [{ label: "Report", href: "/projects/mediatek/MediaTek-report.pdf" }],
    // Text and numbers follow the final report. 60 interviews: Ziwen, 2 Jan 2027 (the report lists 57).
    // Notes hold only what the text does not say, from Ziwen's own reflection paper.
    intro: [
      "MediaTek makes chips for phones and smart devices. For MT5920 at NUS, our team of five looked for a new use for its existing Genio chips. We proposed equipment monitoring for heavy industry, starting with mining trucks.",
      "I worked on strategy: choosing the opportunity, positioning it, and planning how MediaTek would reach customers.",
    ],
    story: [
      { section: "Research" },
      { demo: "mt-people" },
      { text: "people interviewed, in mining, industry, agriculture, semiconductors, automotive and investment, and at MediaTek. _The interviews_ shaped two decisions: which problem to work on, and how MediaTek could reach the people who have it.", note: ["at first I asked a teammate", "to join mine, in case I asked", "the wrong questions.", "later I ran them myself"] },
      { demo: "mt-heard", credit: "Words from four of the interviews, and the decision each one led to." },
      { section: "Choosing a market" },
      { text: "We started from what MediaTek\u2019s chips can already do, and looked for a problem they could solve. We screened the ideas by customer need, market potential, difficulty and fit with MediaTek." },
      { demo: "mt-narrowing" },
      { text: "We rated the last three side by side. The need for _AR glasses_ was unclear, and it was hard to tell how much farms could pay. Industrial equipment rated highest.", note: ["AR was the only one", "I knew a little about,", "so I guessed everyone", "was already doing it"] },
      { demo: "mt-ratings", credit: "Our ratings of market potential." },
      { text: "Mining gave us a specific problem. One truck failure caused three to four days of disruption, and one bearing failure in a plant meant months of reduced capacity. We chose trucks because a fleet has many similar machines, so a design can be tested on a few and then used on the rest." },
      { section: "The problem" },
      { demo: "mt-loss", credit: "Cost of unplanned downtime, estimated by Siemens. Photo: Peabody Energy, CC BY 3.0." },
      { text: "Mines already collect data from their equipment, but the warnings can come too late or be hard to read. Sensors leave blind spots, their signals sit in separate systems, and remote sites can\u2019t always count on a connection." },
      { demo: "mt-quotes" },
      { section: "The idea" },
      { text: "We proposed a small hub that links the sensors a truck already has and looks for early signs of failure. MediaTek would supply the modules inside it, made with its existing chips. Computer makers would build them into a rugged device, and equipment makers would develop the monitoring software." },
      { demo: "mt-hub", credit: "Concept image of the hub and the modules inside it." },
      { section: "Business" },
      { text: "MediaTek would sell a $640 set of modules for each truck. For the mine, that is about the cost of 15 minutes of downtime on one truck." },
      { demo: "mt-truck", credit: "What each company earns from one truck, and what the mine saves. Estimates from our financial model." },
      { text: "Our first plan assumed a new $60M chip. After more interviews, we rebuilt it around the chips MediaTek already has. We also compared selling chips alone with selling modules. In 2031, chips would bring in $6.5M and modules $50.7M, and only the modules would pay back within seven years." },
      { demo: "mt-results", credit: "The plan over seven years, before tax." },
      { demo: "mt-cash", credit: "Running total of money in and out, in US dollars. Estimates from our financial model." },
      { text: "Market share was the number we could confirm least, so we tested it. With 40% less share than planned, the plan still just covers its costs." },
      { section: "Conclusion" },
      { text: "Mining is where to start, and _the growth is outside it_. In 2031 mining would bring in $1.9M of the $50.7M. The rest would come from construction and other heavy industry, using the same modules.", note: ["a costly problem for the mine", "looked like a big market to us,", "until we did the numbers"] },
      { demo: "mt-split", credit: "Projected sales in 2031. Estimates from our financial model." },
      { text: "We recommended a $4M investment in two stages. The first $2.5M tests whether the hardware survives heat, cold and vibration, and whether the warnings are accurate. The next $1.5M pays for a trial on 10 to 20 trucks at one mine. Each stage has to pass before the next one starts." },
    ],
  },
  oceanfeel: {
    // Facts only from the team's final report (CDE5312, AY 2026/27), the final slides and Ziwen's
    // reflective log. Ziwen's parts (log): early concept, wearable design, the silicone airbags,
    // research on the animals, poster and video. The five testers were sighted and blindfolded, so
    // nothing here claims a result for visually impaired visitors.
    context: "NUS / OceanX",
    skills: ["User research", "HCI", "Accessible design", "Experience design", "Wearable design", "Testing"],
    // The team's course report, unpublished. This copy leaves out student numbers and the links
    // to the shared folder and the test sheets.
    links: [{ label: "Report", href: "/projects/oceanfeel/OceanFeel-report.pdf" }],
    intro: [
      "OceanFeel is an exhibit that lets visually impaired visitors explore deep-sea creatures through *touch*, sound and a haptic glove. I made it in a team of five for CDE5312 at NUS, around the discoveries of OceanX.",
    ],
    story: [
      { src: "/projects/oceanfeel/glove-on-model.jpg", alt: "A hand in the haptic glove resting on the large copper-covered model, with the small blue model beside it and wires running to the control box", w: 1415, h: 943 },
      { section: "Research" },
      { text: "In 2025, the NUS and OceanX expedition Into the Deep: Monsoon Rise sent remotely operated vehicles down to 5,000 metres and recorded animals such as sea cucumbers and whip corals. These discoveries reach the public mainly as images and videos, so visually impaired visitors have few ways to understand their shape and texture." },
      { text: "We interviewed Jason from the Singapore Association of the Visually Handicapped, who lost his sight later in life. At the aquarium, the animals were behind glass and he could only listen to other people describe them. The visit became meaningful at the touch pool, where he held a sea cucumber and a starfish. He set one condition for any exhibit: visitors must be able to use it _*on their own*_.", note: ["if blind visitors can't use it", "independently, it fails"] },
      { src: "/projects/oceanfeel/interview.jpg", alt: "Jason, in dark glasses, talking across a table with two members of the team", w: 2000, h: 1333, credit: "Our interview with Jason." },
      { text: "Some museums already pair touchable models with audio. The model still feels like the plastic it is printed in, and audio can only describe a texture. Other research shows that a wearable can change how soft or stiff a real object feels. OceanFeel brings the two together." },
      { section: "Concept" },
      { text: "OceanFeel combines a 3D-printed sea pig, a deep-sea sea cucumber, with a haptic glove and touch-triggered audio. The model gives the shape. The glove adds what hard plastic cannot hold: softness, bumps and movement. The audio explains what each part is and what the animal does with it. Visitors choose where to touch, in what order and for how long." },
      { src: "/projects/oceanfeel/exhibit.jpg", alt: "The whole prototype on white: the large black sea pig model, a small turquoise one, three coral models, the glove, the control box and a laptop", w: 2000, h: 1336, credit: "The final model is the large black one. The small turquoise one was for testing the audio, and the corals were printed for the display." },
      { section: "Design" },
      { n: 1, text: "Touch to listen. Copper tape on the mouth, body and rear senses the finger. One touch starts the description, and it keeps playing after the finger lifts, so visitors can listen while their hands explore the rest of the model." },
      { src: "/projects/oceanfeel/models.jpg", alt: "Close-up of the large black sea pig model and the small turquoise one, with copper tape on the touch areas and wires running between them", w: 1800, h: 1200, credit: "The final model, with the small turquoise one we used to test the audio." },
      { n: 2, text: "Touch to feel. The glove turns three processes inside the animal into sensations. Vibration at the mouth represents feeding. Vibration and air pressure along the body represent food moving through it. Air pressure at the _rear_ represents breathing. Each pattern repeats for as long as the finger stays, so visitors decide how long to feel it.", note: ["many sea cucumbers really do", "breathe through their bottom"], mark: "asterisk", sketch: "sea-cucumber" },
      { src: "/projects/oceanfeel/touch.jpg", alt: "A gloved hand exploring the large model, beside the corals and a laptop", w: 2000, h: 1336 },
      { text: "We first built and tested these separately, on two models. The final version is one larger model where they work *together*: a touch starts the description and the feeling at the same time." },
      { text: "The index and ring fingers carry the airbags and motors. The _middle finger_ stays free, to touch the model and trigger each part.", note: ["we started with three airbags,", "then freed a finger to touch"], mark: "circle" },
      { src: "/projects/oceanfeel/feel.jpg", alt: "The haptic glove on the blue model, with a silicone airbag under the index finger and copper tape on the body", w: 2000, h: 1333, credit: "The glove on an earlier, smaller model. The index and ring fingers press through their airbags, while the middle finger touches the copper tape." },
      { text: "The model and the glove each have their own ESP32, a small microcontroller. The one in the model senses the touch and sends it wirelessly to the one for the glove, which drives two pumps and two vibration motors. The audio plays from a laptop, because sending it over Bluetooth at the same time caused delays." },
      { demo: "of-wiring", credit: "How the prototype is wired. The ground and 3.3 V lines are left out." },
      { section: "Airbags" },
      { text: "I designed and made the silicone airbags. When one inflates, it puts a layer of air between the finger and the hard model, and the surface feels softer. How soft it feels depends on the amount of air." },
      { demo: "of-airbag" },
      { text: "The first version was moulded to curve around the finger, but it was _hard to seal_ and too large for our small pumps. The final version is smaller and flat, and for this prototype I left it as a simple rectangle. Testers described it as *\u201csquishy\u201d*.", note: ["we didn't need", "the bigger shape anyway"] },
      { src: "/projects/oceanfeel/gloves.jpg", alt: "Two gloves side by side: the first with an airbag on three fingers, and the second with tubes to two fingers", w: 1336, h: 880, credit: ["The first glove, with three airbags.", "The second glove, with two airbags. The middle finger is free."] },
      { section: "Testing" },
      { text: "Five sighted participants tried OceanFeel blindfolded, in two rounds, before we combined sound and feeling." },
      { dot: true, text: "In the first round, the audio was clear, but the air pressure could barely be felt and the wires limited the hand. We reduced the air leaks and made the pumps and vibration stronger." },
      { dot: true, text: "In the second round, the rating for feeling firmness rose from 1.0 to 4.7 out of 5, and for feeling texture from 2.0 to 4.0." },
      { text: "The groups were small, so we read this as early feedback." },
      { section: "Next" },
      { text: "OceanFeel was _selected_ for further development ~with OceanX~. The next steps are testing with visually impaired visitors, a finger-only wearable that is easier to clean and share, feedback that follows the hand as it moves, and more species.", note: ["yes!!"], mark: "circle" },
      { src: "/projects/oceanfeel/team.jpg", alt: "The five team members outdoors, holding the models, a laptop, the control box and the glove", w: 2000, h: 1335, credit: "The OceanFeel team with the prototype." },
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
