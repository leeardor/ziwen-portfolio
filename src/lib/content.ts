// Site copy. Facts only from my CV and portfolios (see docs/content.md).

import type { Part } from "@/components/KeywordParagraph";
import type { Keyword } from "@/components/preview";

export type Discipline = {
  slug: string;
  label: string; // the highlighted word in the home intro
  name?: string; // the discipline's name everywhere else (list, page title, facts); defaults to the label
  preview: string; // fallback colour while the image loads
  image: string; // hover preview (temporary crops from the 2026 PDFs)
  chip: string; // keyword fill: a small strip of the same work
  ink?: boolean; // the preview is light at the bottom left: caption in ink
};

export const disciplines: Record<string, Discipline> = {
  brand: { slug: "brand", label: "brand identities", preview: "#8A8570", ink: true, image: "/keywords/brand.jpg", chip: "/keywords/brand-chip.webp" },
  "art-direction": { slug: "art-direction", label: "campaigns", name: "Art direction", preview: "#3A2F2B", image: "/keywords/art-direction.jpg", chip: "/keywords/art-direction-chip.webp" },
  production: { slug: "production", label: "productions", preview: "#26303D", image: "/keywords/production.jpg", chip: "/keywords/production-chip.webp" },
  "products-and-research": {
    slug: "products-and-research",
    label: "products and research",
    preview: "#074226", image: "/keywords/products-and-research.jpg", chip: "/keywords/products-and-research-chip.webp",
  },
};

export const disciplineKeyword = (d: Discipline): Keyword => ({
  label: d.label, href: `/${d.slug}`, preview: d.preview, image: d.image, chip: d.chip, ink: d.ink, caption: disciplineName(d),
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
  "colors-of-the-nature": { slug: "colors-of-the-nature", title: "Colors of the Nature", discipline: "brand", preview: "#C4432B", image: "/projects/colors-of-the-nature.jpg", chip: "/projects/colors-of-the-nature-chip.webp", type: "Photography / Art Direction", context: "Politecnico di Milano", year: "2022–2023" },
  "butterfly-lovers": { slug: "butterfly-lovers", title: "Butterfly Lovers", discipline: "brand", preview: "#2F4A4F", image: "/projects/butterfly-lovers.jpg", chip: "/projects/butterfly-lovers-chip.webp", wash: 0.5, type: "Game / Art Direction / Illustration", context: "Politecnico di Milano", year: "2023–2024" },
  "fermo-immagine": { slug: "fermo-immagine", title: "Fermo Immagine", discipline: "brand", preview: "#D4D4D6", image: "/projects/fermo-immagine.jpg", chip: "/projects/fermo-immagine-chip.webp", ink: true, type: "Poster Design", context: "Politecnico di Milano, MV Line", year: "2024–2025" },
  siena: { slug: "siena", title: "Siena", discipline: "brand", preview: "#8C9DB0", image: "/projects/siena.jpg", chip: "/projects/siena-chip.webp", ink: true, type: "Visual Identity", context: "Politecnico di Milano", year: "2023–2024" },
  "simply-vee": { slug: "simply-vee", title: "Simply Vee", discipline: "brand", preview: "#2B2B2B", image: "/projects/simply-vee.jpg", chip: "/projects/simply-vee-chip.webp", type: "Visual Identity / Lookbook / Website", context: "External project", year: "2024" },
  "bar-leone": { slug: "bar-leone", title: "Bar Leone", discipline: "brand", preview: "#2A2019", image: "/projects/bar-leone.jpg", chip: "/projects/bar-leone-chip.webp", wash: 0.55, type: "Brand Identity", context: "Panglossian Studio" },
  "bar-montana": { slug: "bar-montana", title: "Bar Montana", discipline: "brand", preview: "#B5675F", image: "/projects/bar-montana.jpg", chip: "/projects/bar-montana-chip.webp", wash: 0.45, type: "Brand Identity", context: "Panglossian Studio" },
  "sugar-king": { slug: "sugar-king", title: "Sugar King", discipline: "brand", preview: "#C23A35", image: "/projects/sugar-king.jpg", chip: "/projects/sugar-king-chip.webp", wash: 0.45, type: "Brand Identity", context: "Panglossian Studio" },
  "suma": { slug: "suma", title: "SUMA", discipline: "brand", preview: "#1F6B45", image: "/projects/suma.jpg", chip: "/projects/suma-chip.webp", wash: 0.45, type: "Brand Identity", context: "Panglossian Studio" },
  "ratafia-rossi": { slug: "ratafia-rossi", title: "Ratafia Rossi", discipline: "brand", preview: "#1A1A1A", image: "/projects/ratafia-rossi.jpg", chip: "/projects/ratafia-rossi-chip.webp", wash: 0.55, type: "Brand Identity", context: "Panglossian Studio" },
  "the-holywells": { slug: "the-holywells", title: "The Holywell’s", discipline: "brand", preview: "#E0A82E", image: "/projects/the-holywells.jpg", chip: "/projects/the-holywells-chip.webp", wash: 0.45, ink: true, type: "Brand Identity", context: "Panglossian Studio" },
  "mama-tiger": { slug: "mama-tiger", title: "Mama Tiger", discipline: "brand", preview: "#7A1F14", image: "/projects/mama-tiger.jpg", chip: "/projects/mama-tiger-chip.webp", wash: 0.45, type: "Brand Identity", context: "Panglossian Studio" },
  "da-q": { slug: "da-q", title: "Da Q", discipline: "brand", preview: "#B08A3C", image: "/projects/da-q.jpg", chip: "/projects/da-q-chip.webp", wash: 0.6, type: "Brand Identity", context: "Panglossian Studio" },
  "n-burger": { slug: "n-burger", title: "N+ Burger", discipline: "brand", preview: "#1F3324", image: "/projects/n-burger.jpg", chip: "/projects/n-burger-chip.webp", wash: 0.45, type: "Brand Identity", context: "Panglossian Studio" },
  "aesomed": { slug: "aesomed", title: "AESOMED", discipline: "brand", preview: "#1B1D22", image: "/projects/aesomed.jpg", chip: "/projects/aesomed-chip.webp", wash: 0.6, type: "Brand Identity", context: "Panglossian Studio" },
  ninetta: { slug: "ninetta", title: "Ninetta", discipline: "brand", preview: "#3D1F14", image: "/projects/ninetta.jpg", chip: "/projects/ninetta-chip.webp", wash: 0.45, type: "Brand Identity", context: "Panglossian Studio", year: "2026" },
  "3in-studio": { slug: "3in-studio", title: "3in Studio", discipline: "brand", preview: "#1C1C1C", image: "/projects/3in-studio.jpg", chip: "/projects/3in-studio-chip.webp", wash: 0.65, type: "Work Badge / Illustration", context: "China", year: "2026" },
  cyberstalking: { slug: "cyberstalking", title: "Cyberstalking", discipline: "brand", preview: "#1F2FC4", image: "/projects/cyberstalking.jpg", chip: "/projects/cyberstalking-chip.webp", type: "Social Campaign", context: "Politecnico di Milano", year: "2024–2026" },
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
  // School, then Panglossian Studio, then 3in Studio; the most important work comes first in each. This page is the archive, so the paragraph may run long and
  // link every project, past the usual 4 to 6 (Ziwen, 2027-01-02).
  brand: [
    "I studied Communication Design at Politecnico di Milano. I am very proud of ",
    project("cyberstalking"),
    ", our final studio project, a campaign about consent. In November 2026 the university hung our posters as large banners across its campuses. My friend Sara and I rebranded ",
    project("simply-vee"),
    ", a women’s outerwear brand, from the logo and labels to the lookbook and the website. Our team gave the historic center of ",
    project("siena"),
    " a new identity, with a logo, posters, a map and a passport to stamp along the way. ",
    project("fermo-immagine"),
    " is a series of posters for MV Line, inspired by the 1953 Japanese film Gate of Hell. ",
    project("butterfly-lovers"),
    " is a pixel art game we made from a Chinese tale, about love, gender equality and education. For ",
    project("colors-of-the-nature"),
    ", a set of cards about food, Sara and I photographed tomatoes, okras, blueberries and eggs. After graduating I joined Panglossian Studio as an in-house designer, working on identities for bars, restaurants and other brands. I designed the whole identity of ",
    project("ninetta"),
    ", an Italian trattoria in Central, Hong Kong. I also worked on ",
    project("bar-leone"),
    ", which brings together traditional shop signs and postmodern Italian design. ",
    project("bar-montana"),
    " goes back to the Cuba of the 1970s, and ",
    project("sugar-king"),
    ", a Havana bar in Hong Kong, takes its logo from a 1950s Havana baseball team. ",
    project("suma"),
    " is the bar at Shangri-La Kunming, inspired by Yunnan embroidery and paper-cutting. ",
    project("the-holywells"),
    " in Sheung Wan is a British-style café by day and a speakeasy by night, with a hand-drawn H as its logo. ",
    project("mama-tiger"),
    " is a Thai dining brand with a neon tiger eating noodles. ",
    project("n-burger"),
    " is a Hong Kong burger brand with its own pasture in Australia. ",
    project("da-q"),
    " is a gelato brand from Shanghai. Its logo is a child holding a gelato, inspired by the brushwork of Feng Zikai. ",
    project("ratafia-rossi"),
    " is a liqueur whose logo mirrors its two Rs. ",
    project("aesomed"),
    " combines regenerative medicine with aesthetics, and won a DFA Merit Award in 2025. For ",
    project("3in-studio"),
    " in China, I designed and illustrated new work badges.",
  ],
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
  "Currently exploring AI for design, prototyping and code.",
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
export const indexOrder: (keyof typeof disciplines)[] = ["products-and-research", "brand", "art-direction", "production"];

export const contact = [
  { label: "Email", href: "mailto:li.ziwen.5201@gmail.com" },
  { label: "Instagram", href: "https://www.instagram.com/l.ziwen/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ziwen-li" },
];

export const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
