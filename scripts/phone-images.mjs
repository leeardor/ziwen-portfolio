// Phone copies of the project page images: 1290px wide, the full pixel width of the largest
// phones, so nothing gets softer. Run `node scripts/phone-images.mjs` after adding an image to
// src/lib/project-pages.ts; the page serves name-m.webp under 768px and the original above.
import { existsSync, readFileSync, statSync } from "node:fs";
import sharp from "sharp";

// The MediaTek figures hold one photo of their own (the mine).
const files = ["src/lib/project-pages.ts", "src/components/mediatek/Figures.tsx"];
const srcs = [...files.map((f) => readFileSync(f, "utf8")).join("").matchAll(/src[:=] ?"(\/[^"]+\.(?:jpg|png))"/g)].map((m) => m[1]);
await Promise.all(
  [...new Set(srcs)].map(async (src) => {
    const from = `public${src}`;
    const to = from.replace(/\.\w+$/, "-m.webp");
    if (existsSync(to) && statSync(to).mtimeMs > statSync(from).mtimeMs) return;
    await sharp(from).resize({ width: 1290, withoutEnlargement: true }).webp({ quality: 90, effort: 6, smartSubsample: true }).toFile(to);
    console.log(to, `${Math.round(statSync(from).size / 1024)}K to ${Math.round(statSync(to).size / 1024)}K`);
  }),
);
