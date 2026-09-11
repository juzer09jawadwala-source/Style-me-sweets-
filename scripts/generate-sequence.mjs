/**
 * Generates placeholder frames for the scroll-linked hero sequence so the site
 * looks finished on the very first `npm run dev`.
 *
 * REPLACE THESE WITH REAL PHOTOGRAPHY.
 * Shoot the brownie on a turntable (or orbit the phone), export ~90 frames at
 * 1600px wide, name them frame_0001.jpg … frame_0090.jpg, drop them in
 * /public/sequence, then set `sequence.ext` to "jpg" in lib/site.ts.
 *
 * This script never overwrites frames that already exist, so your photos are safe.
 */

import { mkdirSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public", "sequence");
const FRAMES = 90;
const W = 1600;
const H = 1000;

mkdirSync(OUT, { recursive: true });

const existing = readdirSync(OUT).filter((f) => /\.(jpg|jpeg|png|webp|avif)$/i.test(f));
if (existing.length > 0) {
  console.log(
    `[sequence] ${existing.length} real frame(s) found in public/sequence — skipping placeholders.`
  );
  process.exit(0);
}

if (existsSync(join(OUT, "frame_0001.svg"))) {
  console.log("[sequence] Placeholder frames already generated — skipping.");
  process.exit(0);
}

/** Deterministic PRNG so every frame agrees on where the walnuts are. */
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20260816);
const walnuts = Array.from({ length: 14 }, () => ({
  x: 0.12 + rand() * 0.76,
  y: 0.12 + rand() * 0.76,
  r: 14 + rand() * 20,
  rot: rand() * 360,
}));

const crackles = Array.from({ length: 9 }, () => ({
  x: 0.08 + rand() * 0.84,
  y: 0.08 + rand() * 0.84,
  len: 40 + rand() * 130,
  rot: rand() * 180,
}));

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function frameSvg(i) {
  const t = i / (FRAMES - 1);
  const e = easeInOut(t);

  const rotate = -16 + e * 32; // slow orbit
  const scale = 0.82 + e * 0.42; // push in
  const tilt = 0.9 - e * 0.16; // vertical squash → reads as camera lowering
  const glow = 0.25 + e * 0.45;
  const drizzle = Math.max(0, (t - 0.35) / 0.5); // white chocolate draws on late
  const size = 560;

  const walnutEls = walnuts
    .map(
      (n) =>
        `<ellipse cx="${(n.x * size).toFixed(1)}" cy="${(n.y * size).toFixed(1)}" rx="${n.r.toFixed(
          1
        )}" ry="${(n.r * 0.72).toFixed(1)}" transform="rotate(${n.rot.toFixed(
          1
        )} ${(n.x * size).toFixed(1)} ${(n.y * size).toFixed(
          1
        )})" fill="url(#walnut)" opacity="0.92"/>`
    )
    .join("");

  const crackleEls = crackles
    .map(
      (c) =>
        `<rect x="${(c.x * size).toFixed(1)}" y="${(c.y * size).toFixed(
          1
        )}" width="${c.len.toFixed(1)}" height="2.4" rx="1.2" transform="rotate(${c.rot.toFixed(
          1
        )} ${(c.x * size).toFixed(1)} ${(c.y * size).toFixed(
          1
        )})" fill="#C79A6A" opacity="0.22"/>`
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="78%">
      <stop offset="0%" stop-color="#4A2C19"/>
      <stop offset="52%" stop-color="#1C110B"/>
      <stop offset="100%" stop-color="#0B0706"/>
    </radialGradient>
    <radialGradient id="glow" cx="50%" cy="42%" r="52%">
      <stop offset="0%" stop-color="#C8A45C" stop-opacity="${glow.toFixed(3)}"/>
      <stop offset="100%" stop-color="#C8A45C" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="top" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#5C3A22"/>
      <stop offset="55%" stop-color="#3A2214"/>
      <stop offset="100%" stop-color="#22140D"/>
    </linearGradient>
    <linearGradient id="side" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2A1710"/>
      <stop offset="100%" stop-color="#120A07"/>
    </linearGradient>
    <radialGradient id="walnut" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#D9A96F"/>
      <stop offset="100%" stop-color="#7A4B25"/>
    </radialGradient>
    <linearGradient id="drizzle" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFF6E6"/>
      <stop offset="100%" stop-color="#EBD7B4"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <g transform="translate(${W / 2} ${H / 2 + 20}) rotate(${rotate.toFixed(
    2
  )}) scale(${scale.toFixed(3)} ${(scale * tilt).toFixed(3)}) translate(${-size / 2} ${
    -size / 2
  })">
    <!-- side / depth -->
    <rect x="0" y="46" width="${size}" height="${size}" rx="34" fill="url(#side)"/>
    <!-- top face -->
    <rect x="0" y="0" width="${size}" height="${size}" rx="34" fill="url(#top)"/>
    ${crackleEls}
    ${walnutEls}
    <!-- white chocolate drizzle, drawn on as the scroll progresses -->
    <g stroke="url(#drizzle)" stroke-width="9" stroke-linecap="round" fill="none" opacity="0.95">
      <path d="M40 130 C 180 60, 380 210, ${size - 40} 120"
            stroke-dasharray="720" stroke-dashoffset="${(720 * (1 - Math.min(1, drizzle))).toFixed(
              1
            )}"/>
      <path d="M40 280 C 190 210, 370 360, ${size - 40} 268"
            stroke-dasharray="720" stroke-dashoffset="${(
              720 * (1 - Math.min(1, drizzle * 0.86))
            ).toFixed(1)}"/>
      <path d="M40 430 C 200 356, 360 500, ${size - 40} 412"
            stroke-dasharray="720" stroke-dashoffset="${(
              720 * (1 - Math.min(1, drizzle * 0.72))
            ).toFixed(1)}"/>
    </g>
    <rect x="0" y="0" width="${size}" height="${size}" rx="34" fill="none" stroke="#7A4E2C" stroke-opacity="0.35" stroke-width="2"/>
  </g>

  <rect width="${W}" height="${H}" fill="none"/>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>
  <defs>
    <radialGradient id="vig" cx="50%" cy="45%" r="72%">
      <stop offset="55%" stop-color="#0B0706" stop-opacity="0"/>
      <stop offset="100%" stop-color="#0B0706" stop-opacity="0.85"/>
    </radialGradient>
  </defs>
</svg>`;
}

for (let i = 0; i < FRAMES; i++) {
  const name = `frame_${String(i + 1).padStart(4, "0")}.svg`;
  writeFileSync(join(OUT, name), frameSvg(i), "utf8");
}

console.log(`[sequence] Wrote ${FRAMES} placeholder frames to public/sequence.`);
console.log("[sequence] Swap in real photos and set sequence.ext = 'jpg' in lib/site.ts.");
