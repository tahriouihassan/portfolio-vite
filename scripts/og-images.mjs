/**
 * Social preview images (1200×630) for the main pages, generated from the
 * BUILT site so the text always matches the page: eyebrow + H1 come from
 * dist/<page>/index.html. Case studies also show their hero screenshot.
 *
 *   npm run og        (builds, then writes public/og/*.png and public/og.png)
 *
 * Needs Chrome (or set CHROME_PATH). Re-run after changing a page's H1.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright-core";

const DIST = "dist";
if (!existsSync(join(DIST, "index.html"))) {
  console.error("Run `npm run build` first.");
  process.exit(1);
}

const font = (p) => `data:font/woff2;base64,${readFileSync(p).toString("base64")}`;
const sans = font("node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2");
const mono = font("node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2");
const mark = readFileSync("public/favicon.svg", "utf8").replace("<svg ", '<svg width="44" height="44" ');

/** [output name, built page path, kind] */
const PAGES = [
  ["og", "/", "page"],
  ["services", "/services/", "page"],
  ["agencies", "/agencies/", "page"],
  ["for-founders", "/for-founders/", "page"],
  ["laravel-developer", "/laravel-developer/", "page"],
  ["nextjs-developer", "/nextjs-developer/", "page"],
  ["laravel-rescue", "/laravel-rescue/", "page"],
  ["website-maintenance", "/website-maintenance/", "page"],
  ["checkout-audit", "/checkout-audit/", "page"],
  ["nextjs-performance", "/nextjs-performance/", "page"],
  ["fractional-technical-lead", "/fractional-technical-lead/", "page"],
  ["visitfootball", "/projects/visitfootball/", "case"],
  ["tracefox", "/projects/tracefox/", "case"],
  ["openmatch", "/projects/openmatch/", "case"],
];

const decode = (s) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Eyebrows to use where the page's own (the one just above its H1) isn't right. */
const EYEBROW = { og: "", agencies: "For digital agencies" };

function extract(html, kind, name) {
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const h1 = decode(h1Match?.[1] ?? "");
  // The eyebrow that belongs to the H1 is the last one shortly before it.
  const before = html.slice(Math.max(0, (h1Match?.index ?? 0) - 2500), h1Match?.index ?? 0);
  const eyebrows = [...before.matchAll(/class="eyebrow[^"]*"[^>]*>([\s\S]*?)<\/(?:p|span)>/g)];
  const eyebrow = name in EYEBROW ? EYEBROW[name] : decode(eyebrows.at(-1)?.[1] ?? "");
  let image = null;
  let position = "left top";
  let lead = "";
  if (kind === "case") {
    lead = decode(html.match(/<p class="lead[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? "");
    // Largest candidate of the hero image's srcset.
    const img = html.slice(html.indexOf("<main")).match(/<img[^>]+>/)?.[0] ?? "";
    const src = img.match(/srcset="([^"]+)"/)?.[1]?.split(",").pop().trim().split(" ")[0];
    if (src) image = join(DIST, decodeURIComponent(src.split("?")[0]));
    if (img.includes("object-center")) position = "center";
  }
  return { h1, eyebrow, lead, image, position };
}

function template({ h1, eyebrow, lead, image, position }) {
  const img = image && existsSync(image) ? `data:image/webp;base64,${readFileSync(image).toString("base64")}` : null;
  const long = h1.length > 62;
  return `<!doctype html><html><head><style>
    @font-face { font-family: Geist; src: url(${sans}) format("woff2"); font-weight: 100 900; }
    @font-face { font-family: GeistMono; src: url(${mono}) format("woff2"); font-weight: 100 900; }
    * { box-sizing: border-box; margin: 0; }
    body { width: 1200px; height: 630px; font-family: Geist; color: #111827; background: #fff; position: relative; overflow: hidden; }
    .grid { position: absolute; inset: 0; background-image: linear-gradient(#EEF0F3 1px, transparent 1px), linear-gradient(90deg, #EEF0F3 1px, transparent 1px);
      background-size: 40px 40px; -webkit-mask-image: radial-gradient(ellipse at 100% 0%, #000 0%, transparent 60%); }
    .wrap { position: absolute; inset: 0; padding: 64px 72px; display: flex; flex-direction: column; }
    .brand { display: flex; align-items: center; gap: 14px; font-size: 24px; font-weight: 600; letter-spacing: -0.01em; }
    .brand small { display: block; font-family: GeistMono; font-size: 15px; font-weight: 500; color: #667085; letter-spacing: 0; margin-top: 2px; }
    .body { margin-top: auto; display: flex; gap: 48px; align-items: flex-end; }
    .text { flex: 1; min-width: 0; }
    .eyebrow { font-family: GeistMono; font-size: 18px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em; color: #2457E6; display: flex; align-items: center; gap: 12px; margin-bottom: 22px; }
    .eyebrow::before { content: ""; width: 10px; height: 10px; background: #2457E6; border-radius: 2px; }
    h1 { font-size: ${img ? (long ? 46 : 54) : long ? 56 : 66}px; line-height: 1.08; font-weight: 600; letter-spacing: -0.035em; text-wrap: balance; }
    .lead { margin-top: 20px; font-size: 22px; line-height: 1.4; color: #525866; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    .shot { width: 460px; height: 300px; flex-shrink: 0; border-radius: 16px; border: 1px solid #E6E8EC; overflow: hidden; background: #F7F8FA;
      box-shadow: 0 24px 48px -12px rgba(16,24,40,.18); }
    .shot img { width: 100%; height: 100%; object-fit: cover; }
    .foot { margin-top: 44px; padding-top: 22px; border-top: 1px solid #E6E8EC; display: flex; justify-content: space-between; font-family: GeistMono; font-size: 17px; color: #667085; }
    .foot b { color: #111827; font-weight: 500; }
  </style></head><body>
    <div class="grid"></div>
    <div class="wrap">
      <div class="brand">${mark}<div>Hassan Tahrioui<small>Senior Full-Stack Engineer &amp; Technical Lead</small></div></div>
      <div class="body">
        <div class="text">
          ${eyebrow ? `<div class="eyebrow">${esc(eyebrow)}</div>` : ""}
          <h1>${esc(h1)}</h1>
          ${lead ? `<p class="lead">${esc(lead)}</p>` : ""}
        </div>
        ${img ? `<div class="shot"><img src="${img}" style="object-position:${position}"></div>` : ""}
      </div>
      <div class="foot"><span>Laravel · Next.js · Node.js · Remote from Morocco</span><b>tahrioui.me</b></div>
    </div>
  </body></html>`;
}

const launch = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" };
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
mkdirSync("public/og", { recursive: true });
mkdirSync(join(DIST, "og"), { recursive: true });

for (const [name, path, kind] of PAGES) {
  const file = join(DIST, path, "index.html");
  if (!existsSync(file)) {
    console.warn("skip (not built):", path);
    continue;
  }
  const data = extract(readFileSync(file, "utf8"), kind, name);
  await page.setContent(template(data), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const out = name === "og" ? "public/og.png" : `public/og/${name}.png`;
  writeFileSync(out, await page.screenshot({ type: "png" }));
  copyFileSync(out, join(DIST, out.replace(/^public\//, "")));
  console.log("wrote", out, "·", data.h1.slice(0, 60));
}
await browser.close();
