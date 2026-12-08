// Small copies of big pictures, so phones download less. Run from website/ after changing a sport illustration or the
// home banner:  node scripts/make-small-images.mjs
//   ../form/public/images/sports/<code>.webp → public/images/sports/thumb/<code>.webp  (shown at 44px; 132px wide for sharp phone screens)
//   assets-src/bg/bgn2.png           → public/images/bg/bgn2-phone.webp        (left part only: all a phone shows of the banner)
import { mkdirSync, readdirSync } from "node:fs";
import sharp from "sharp";

const SPORTS = "../form/public/images/sports"; // the big pictures are only on the form site
const THUMBS = "public/images/sports/thumb";
mkdirSync(THUMBS, { recursive: true });
for (const f of readdirSync(SPORTS).filter((f) => f.endsWith(".webp"))) {
  const r = await sharp(`${SPORTS}/${f}`).resize({ width: 132, height: 132, fit: "inside" }).webp({ quality: 84 }).toFile(`${THUMBS}/${f}`);
  console.log(f, r.width, "x", r.height, r.size, "bytes");
}
const { width, height } = await sharp("assets-src/bg/bgn2.png").metadata();
const b = await sharp("assets-src/bg/bgn2.png")
  .extract({ left: 0, top: 0, width: Math.round(width * 0.6), height })
  .webp({ quality: 84 })
  .toFile("public/images/bg/bgn2-phone.webp");
console.log("bgn2-phone", b.width, "x", b.height, b.size, "bytes (full picture:", width, "x", height + ")");
