// Usage (from the website folder): node scripts/make-fee-pdf.mjs "<path to chrome.exe or msedge.exe>"
// Makes the official registration-fee sheet public/docs/forms/16th-CENTIES-Championship-2027-Registration-Fee.pdf
// (the "Download PDF" button under the fee table on /championship, and on the registration site's /fees page): A4, the CENTIES Association letterhead, the fee
// table from src/content/fees.ts, notes, and the CENTIES address stamp in the bottom-right corner. Printed by headless
// Chrome so the real fonts are used. Run it again after changing the fees, the event counts or the pictures in
// assets-src/fee/ (copies of the form site's receipt pictures).
import sharp from "sharp";
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [, , browser] = process.argv;
if (!browser) throw new Error("pass the path to chrome.exe or msedge.exe");

const OUT = "public/docs/forms/16th-CENTIES-Championship-2027-Registration-Fee.pdf";
const url = (p) => pathToFileURL(resolve(p)).href;
const tmp = mkdtempSync(join(tmpdir(), "fee-"));

// The fee slabs and the championship name, read from the site's own content so the PDF always matches the page.
const fees = readFileSync("src/content/fees.ts", "utf8");
const slabBlock = fees.match(/FEE_SLABS = \[([\s\S]*?)\];/)?.[1] ?? "";
const slabs = [...slabBlock.matchAll(/label: "([^"]+)", amount: (\d+)/g)].map((m) => ({ label: m[1], amount: Number(m[2]) }));
if (slabs.length < 3) throw new Error("could not read FEE_SLABS from src/content/fees.ts");
const event = readFileSync("src/content/event.ts", "utf8");
const edition = Number(event.match(/edition: (\d+)/)?.[1]);
const year = Number(event.match(/year: (\d+)/)?.[1]);
if (!edition || !year) throw new Error("could not read the edition and year from src/content/event.ts");

// The pictures as JPEG on white (the PNG originals would make the PDF about 1 MB).
const jpg = async (src, name, width) => {
  const file = join(tmp, name);
  await sharp(src).flatten({ background: "#ffffff" }).resize({ width, withoutEnlargement: true }).jpeg({ quality: 88, mozjpeg: true }).toFile(file);
  return url(file);
};
const pic = {
  head: await jpg("assets-src/fee/letterhead.png", "letterhead.jpg", 1400),
  addr: await jpg("assets-src/fee/address-seal.png", "address-seal.jpg", 560),
  mark: await jpg("public/images/logo/centies-logo-512.png", "logo.jpg", 512),
};

const inr = (n) => "₹ " + n.toLocaleString("en-IN");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const teams = (label) => esc(label.replace(/ – /g, " to ").replace(/(\d+) \+ teams/, "$1 or more teams"));
const issued = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

const html = `<!doctype html><html><head><meta charset="utf-8"><title>${edition}th CENTIES Championship ${year} — Registration Fee</title><style>
@font-face { font-family: "Inter"; font-weight: 100 900; src: url("${url("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")}") format("woff2"); }
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; }
body { font-family: "Inter", sans-serif; color: #141629; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { position: relative; width: 210mm; height: 297mm; padding: 12mm 15mm 0; overflow: hidden; }
.frame { position: absolute; inset: 7mm; border: 1.6pt solid #10184a; }
.frame::after { content: ""; position: absolute; inset: 1.4mm; border: 0.5pt solid #10184a; }
.mark { position: absolute; left: 50%; top: 54%; width: 120mm; transform: translate(-50%, -50%); opacity: 0.05; }
.head { position: relative; width: 100%; display: block; margin-top: 2mm; }
.rule { height: 0; border-top: 1.4pt solid #10184a; margin: 3.5mm 0 0; }
.meta { display: flex; justify-content: space-between; margin-top: 2.2mm; font-size: 8.5pt; color: #3d4356; }
h1 { margin: 8mm 0 0; text-align: center; font-size: 19pt; font-weight: 800; letter-spacing: 0.01em; color: #10184a; }
h1 sup { font-size: 0.55em; }
.sub { margin: 1.5mm 0 0; text-align: center; font-size: 11.5pt; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase; color: #cc3d14; }
table { position: relative; width: 100%; margin-top: 8mm; border-collapse: collapse; font-size: 11.5pt; }
th, td { border: 0.8pt solid #10184a; padding: 3mm 4.5mm; }
th { background: #10184a; color: #fff; font-weight: 700; text-align: left; font-size: 10.5pt; letter-spacing: 0.02em; }
td.no, th.no { width: 18mm; text-align: center; }
td.amt, th.amt { width: 55mm; text-align: right; font-variant-numeric: tabular-nums; }
td.amt { font-weight: 700; }
tbody tr:nth-child(even) td { background: #f3f5fb; }
.notes { position: relative; margin: 2mm 0 0; padding: 0 0 0 5mm; font-size: 10pt; line-height: 1.6; color: #2b3045; }
.notes li { margin: 0 0 1mm; }
.notes-h { position: relative; margin: 7mm 0 0; font-size: 10.5pt; font-weight: 700; color: #10184a; }
.sign { position: absolute; left: 15mm; right: 15mm; bottom: 26mm; display: flex; justify-content: flex-end; align-items: flex-end; }
.sign img.addr { width: 46mm; }
.foot { position: absolute; left: 15mm; right: 15mm; bottom: 12mm; border-top: 0.8pt solid #10184a; padding-top: 2mm; display: flex; justify-content: space-between; font-size: 8pt; color: #3d4356; }
</style></head><body><div class="page">
<div class="frame"></div>
<img class="mark" src="${pic.mark}" alt="">
<img class="head" src="${pic.head}" alt="CENTIES Association">
<div class="rule"></div>
<div class="meta"><span>For the ${edition}th CENTIES Championship ${year}</span><span>Date: ${issued}</span></div>
<h1>${edition}<sup>th</sup> CENTIES Championship ${year}</h1>
<p class="sub">Official Registration Fee</p>
<table>
<thead><tr><th class="no">S.No.</th><th>Number of teams entered</th><th class="amt">Registration fee</th></tr></thead>
<tbody>
${slabs.map((s, i) => `<tr><td class="no">${i + 1}</td><td>${teams(s.label)}</td><td class="amt">${inr(s.amount)}</td></tr>`).join("\n")}
</tbody>
</table>
<p class="notes-h">Notes</p>
<ul class="notes">
<li>Each event entered for men or for women counts as one team.</li>
<li>The fee is for the whole college, for all the teams entered, and is paid once at registration.</li>
<li>Payment is made online on the registration site (UPI, cards or net banking). Gateway charges and GST are borne by CENTIES — no extra charges.</li>
<li>The registration ID and receipt are emailed to the Physical Director and the Principal.</li>
<li>Register at www.centies.in</li>
</ul>
<div class="sign">
<img class="addr" src="${pic.addr}" alt="CENTIES Association address stamp">
</div>
<div class="foot"><span>CENTIES Association · TN Reg. No. SRG/CBE/40/2023</span><span>www.centies.in</span></div>
</div></body></html>`;
writeFileSync(join(tmp, "fee.html"), html);

const res = spawnSync(
  browser,
  ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=3000", "--allow-file-access-from-files", `--user-data-dir=${join(tmp, "profile")}`, `--print-to-pdf=${resolve(OUT)}`, url(join(tmp, "fee.html"))],
  { stdio: "ignore" },
);
if (res.status !== 0) throw new Error(`browser exited with ${res.status}`);
console.log(OUT, `${(statSync(OUT).size / 1024).toFixed(0)} KB`);

// The registration site's /fees page offers the same sheet: copy it there when that folder is next to this one.
const FORM_COPY = "../form/public/docs/16th-CENTIES-Championship-2027-Registration-Fee.pdf";
if (existsSync("../form/public/docs")) {
  copyFileSync(OUT, FORM_COPY);
  console.log("copied to", FORM_COPY);
}
