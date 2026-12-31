// Site copy. Facts only from my CV and portfolios (see docs/content.md).

import type { Part } from "@/components/KeywordParagraph";
import type { Keyword } from "@/components/preview";

export type Discipline = {
  slug: string;
  label: string; // the highlighted word in the home intro
  name?: string; // the discipline's name everywhere else (list, page title, facts); defaults to the label
  preview: string; // fallback colour while the image loads
  image: string; // hover preview (temporary crops from the 2026 PDFs)
  chip: string; // keyword fill: the middle strip of the image, small
};

export const disciplines: Record<string, Discipline> = {
  brand: { slug: "brand", label: "brand identities", preview: "#2E3A33", image: "/keywords/brand.jpg", chip: "/keywords/brand-chip.webp" },
  "art-direction": { slug: "art-direction", label: "campaigns", name: "Art direction", preview: "#3A2F2B", image: "/keywords/art-direction.jpg", chip: "/keywords/art-direction-chip.webp" },
  production: { slug: "production", label: "productions", preview: "#26303D", image: "/keywords/production.jpg", chip: "/keywords/production-chip.webp" },
  "products-and-research": {
    slug: "products-and-research",
    label: "products and research",
    preview: "#074226", image: "/keywords/products-and-research.jpg", chip: "/keywords/products-and-research-chip.webp",
  },
};

export const disciplineKeyword = (d: Discipline): Keyword => ({
  label: d.label, href: `/${d.slug}`, preview: d.preview, image: d.image, chip: d.chip, caption: disciplineName(d),
});

// "Art direction", "Brand identities": the name shown for a discipline outside the home sentence.
export const disciplineName = (d: Discipline) => d.name ?? d.label.charAt(0).toUpperCase() + d.label.slice(1);

// Projects. A project is listed under one discipline page. Images are temporary frames
// from the project videos and renders; the paper's is the Enigma pattern redrawn from its parameters.
// type, context and year fill the Index columns (years confirmed by Ziwen 2026-11-26).
export type Project = {
  slug: string; title: string; discipline: string; preview: string; image?: string; chip?: string; wash?: number; light?: boolean; ink?: boolean; plain?: boolean;
  type: string; context: string; year?: string;
};

export const projects: Record<string, Project> = {
  farmily: { slug: "farmily", title: "Farmily", discipline: "products-and-research", preview: "#074226", image: "/projects/farmily.jpg", chip: "/projects/farmily-chip.webp", type: "AI / Strategy / Brand & UX/UI Design", context: "NUS", year: "2026" },
  "check-in": { slug: "check-in", title: "Check-in", discipline: "products-and-research", preview: "#FAFAFA", image: "/projects/check-in-preview-paper.png", light: true, chip: "/projects/check-in-chip.webp", wash: 0.55, type: "AI / Strategy / UX/UI Design", context: "NUS", year: "2026" },
  "within-reach": { slug: "within-reach", title: "Within Reach", discipline: "products-and-research", preview: "#263A4A", image: "/projects/within-reach-magnetic.jpg", chip: "/projects/within-reach-chip.webp", type: "Strategy / Product Concept / UX/UI Design", context: "NUS", year: "Ongoing" },
  oceanfeel: { slug: "oceanfeel", title: "OceanFeel", discipline: "products-and-research", preview: "#1F2F3D", image: "/projects/oceanfeel-glove.jpg", chip: "/projects/oceanfeel-chip.webp", ink: true, type: "Experience Design", context: "NUS / OceanX", year: "2026" },
  mediatek: { slug: "mediatek", title: "MediaTek", discipline: "products-and-research", preview: "#3A3328", image: "/projects/mediatek.jpg", chip: "/projects/mediatek-chip.webp", type: "Business Strategy", context: "NUS / MediaTek", year: "2026" },
  "enigma-paper": { slug: "enigma-paper", title: "paper", discipline: "products-and-research", preview: "#393A37", image: "/projects/enigma-paper-preview.jpg", chip: "/projects/enigma-paper-chip.webp", wash: 0.6, plain: true, type: "Perception Research", context: "Kyushu University / Journal of Illusion", year: "2025–2026" },
};

const project = (slug: string): { keyword: Keyword } => {
  const p = projects[slug];
  return { keyword: { label: p.title, href: `/${p.discipline}/${p.slug}`, preview: p.preview, image: p.image, chip: p.chip, wash: p.wash, light: p.light, ink: p.ink, plain: p.plain } };
};

// Discipline pages, Notes mode: one paragraph like the home intro; project names are the keywords.
// Plain, short sentences (references: rauno.me, emilkowal.ski).
export const disciplineNotes: Record<string, Part[]> = {
  "products-and-research": [
    "In Fukuoka I helped research an Op art illusion, which became a ",
    project("enigma-paper"),
    ". At NUS I work with people: interviews, field visits, tests. I look for the pain point ",
    { em: "no one has named" },
    ". ",
    project("farmily"),
    " is an app where small farms design their packaging with AI and sell to shoppers nearby. ",
    project("check-in"),
    " is an AI design tool that checks whether an idea can actually be manufactured, which general AI tools leave out. ",
    project("within-reach"),
    " is a wristband for older adults who live alone. If they fall, their family knows right away. ",
    project("oceanfeel"),
    " is an exhibit we made with OceanX. Visually impaired visitors can touch deep-sea creatures and hear what they are. For ",
    project("mediatek"),
    " we found a new market for its chips on mining trucks.",
  ],
};

// Home intro, Notes mode. Strings are plain text; objects are keyword links.
export type IntroPart = string | { discipline: keyof typeof disciplines } | { break: true };

export const intro: IntroPart[] = [
  "Ziwen Li, multidisciplinary designer between Milan and Singapore.",
  { break: true }, // each sentence group starts on its own line
  "At NUS I work on ",
  { discipline: "products-and-research" },
  ".",
  { break: true },
  "I design ",
  { discipline: "brand" },
  ", art-direct ",
  { discipline: "art-direction" },
  " and run ",
  { discipline: "production" },
  " for fashion and hospitality brands.",
  { break: true },
  "I work in Chinese, Italian and English.",
];

// Home intro, Index mode: one plain line, then the list below.
export const indexLine = "Ziwen Li, multidisciplinary designer between Milan and Singapore.";

// Order in the Index list (differs from the intro on purpose).
export const indexOrder: (keyof typeof disciplines)[] = [
  "products-and-research",
  "brand",
  "art-direction",
  "production",
];

export const contact = [
  { label: "Email", href: "mailto:li.ziwen.5201@gmail.com" },
  { label: "Instagram", href: "https://www.instagram.com/l.ziwen/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ziwen-li" },
];

export const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
