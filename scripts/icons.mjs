/**
 * Regenerates the PNG/ICO favicons from public/favicon.svg.
 *   node scripts/icons.mjs
 * Needs Chrome (or set CHROME_PATH). Only re-run when the mark changes.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright-core";

const svg = readFileSync("public/favicon.svg", "utf8");
const sizes = {
  "favicon-16x16.png": 16,
  "favicon-32x32.png": 32,
  "apple-touch-icon.png": 180,
  "android-chrome-192x192.png": 192,
  "android-chrome-512x512.png": 512,
  "mstile-150x150.png": 150,
};

const launch = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" };
const browser = await chromium.launch(launch);
const page = await browser.newPage();

async function render(size, { padded = false } = {}) {
  // Apple and Android icons get a full-bleed background (they apply their own mask).
  const inner = padded ? Math.round(size * 0.74) : size;
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<html><body style="margin:0;width:${size}px;height:${size}px;display:grid;place-items:center;background:${padded ? "#111827" : "transparent"}">
      <div style="width:${inner}px;height:${inner}px">${svg.replace("<svg ", `<svg width="${inner}" height="${inner}" `)}</div>
    </body></html>`
  );
  return page.screenshot({ omitBackground: !padded, type: "png" });
}

const pngs = {};
for (const [file, size] of Object.entries(sizes)) {
  const padded = size >= 150;
  pngs[size] = await render(size, { padded });
  writeFileSync(`public/${file}`, pngs[size]);
  console.log("wrote", file);
}
const png48 = await render(48);
await browser.close();

// favicon.ico: an ICO container holding PNG images (supported by all current browsers).
const images = [
  [16, pngs[16]],
  [32, pngs[32]],
  [48, png48],
];
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = 6 + 16 * images.length;
const entries = images.map(([size, data]) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(size, 0);
  e.writeUInt8(size, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(data.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += data.length;
  return e;
});
writeFileSync("public/favicon.ico", Buffer.concat([header, ...entries, ...images.map(([, d]) => d)]));
console.log("wrote favicon.ico");
