// Generates the animated dark-fantasy SVGs used in README.md.
// Run:  node scripts/build-svg.mjs
// Edit the PROFILE object below to change names, stats, and chronicle entries.

import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "assets");
mkdirSync(OUT, { recursive: true });

// ───────────────────────── profile data ─────────────────────────
const PROFILE = {
  name: "Irfan Yasin",
  role: "FULLSTACK DEVELOPER",
  level: 99,
  className: "Fullstack Developer",
  covenant: "Open Source",
  status: "Open to collaboration",
  quote: "“Turn ideas into useful digital products.”",
  bars: [
    { label: "HP", sub: "Coffee", pct: 0.92, from: "#7A1C1C", to: "#E04A3A", note: "∞ / ∞" },
    { label: "FP", sub: "Creativity", pct: 0.84, from: "#1F3C8A", to: "#5B8CFF", note: "840 / 1000" },
    { label: "SP", sub: "Focus", pct: 0.76, from: "#2E5E2A", to: "#7DCB63", note: "760 / 1000" },
  ],
  // [name, value 1–99]
  attributes: [
    ["Frontend", 45],
    ["Backend", 40],
    ["Database", 35],
    ["DevOps", 30],
    ["UI / UX", 35],
    ["Problem Solving", 45],
  ],
  chronicle: [
    { title: "Understand", lines: ["Start with the user, the problem,", "and the outcome—not the framework."], grant: "Clarity" },
    { title: "Build", lines: ["Ship clean, testable code through", "small and deliberate iterations."], grant: "Stability" },
    { title: "Improve", lines: ["Measure, learn, and refine until", "the experience feels effortless."], grant: "Grace" },
  ],
};

// ───────────────────────── shared bits ─────────────────────────
const C = {
  bg: "#07060A",
  panel: "#0E0C13",
  gold: "#D9B45A",
  pale: "#F3E2A9",
  ember: "#FF8A3D",
  ash: "#8C8273",
  text: "#E8DFC8",
};
const SERIF = `'Cinzel','Trajan Pro','Times New Roman',Georgia,serif`;

function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const defs = () => `
    <filter id="glow" x="-30%" y="-80%" width="160%" height="260%">
      <feGaussianBlur stdDeviation="5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="soft" x="-30%" y="-80%" width="160%" height="260%">
      <feGaussianBlur stdDeviation="2" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="blur12" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .06 0"/>
    </filter>
    <linearGradient id="goldText" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFF4CF"/>
      <stop offset=".5" stop-color="${C.gold}"/>
      <stop offset="1" stop-color="#8C6A28"/>
    </linearGradient>
    <linearGradient id="rule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.gold}" stop-opacity="0"/>
      <stop offset=".5" stop-color="${C.gold}" stop-opacity=".9"/>
      <stop offset="1" stop-color="${C.gold}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="vignette" cx="50%" cy="50%" r="72%">
      <stop offset="55%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity=".8"/>
    </radialGradient>`;

const baseCss = `
    text { font-family: ${SERIF}; }
    .fadePulse { animation: fadePulse 3.2s ease-in-out infinite; }
    @keyframes fadePulse { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }
    .breathe { animation: breathe 4s ease-in-out infinite; }
    @keyframes breathe { 0%, 100% { opacity: .7; } 50% { opacity: 1; } }
    .spin { animation: spin 90s linear infinite; }
    .spinR { animation: spin 60s linear infinite reverse; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .flicker { animation: flicker 1.7s ease-in-out infinite; }
    @keyframes flicker { 0%, 100% { opacity: 1; } 20% { opacity: .55; } 35% { opacity: .9; } 60% { opacity: .65; } 80% { opacity: .95; } }
    .ember1 { animation: rise1 7s linear infinite; }
    .ember2 { animation: rise2 9s linear infinite; }
    @keyframes rise1 { 0% { transform: translate(0, 0); opacity: 0; } 10% { opacity: 1; } 100% { transform: translate(40px, -330px); opacity: 0; } }
    @keyframes rise2 { 0% { transform: translate(0, 0); opacity: 0; } 10% { opacity: .9; } 100% { transform: translate(-35px, -300px); opacity: 0; } }`;

function embers(seed, n, x0, x1, y0, y1) {
  const r = rng(seed);
  return Array.from({ length: n }, () => {
    const x = (x0 + r() * (x1 - x0)).toFixed(1), y = (y0 + r() * (y1 - y0)).toFixed(1);
    const rad = (0.8 + r() * 1.8).toFixed(2);
    const cls = r() > 0.5 ? "ember1" : "ember2";
    const dur = (5 + r() * 6).toFixed(2), delay = (r() * 10).toFixed(2);
    const col = r() > 0.35 ? C.ember : C.pale;
    return `<circle class="${cls}" cx="${x}" cy="${y}" r="${rad}" fill="${col}" filter="url(#soft)" style="animation-duration:${dur}s;animation-delay:-${delay}s"/>`;
  }).join("");
}

/** Ornamental divider: line — ◆ — line, centred on cx. */
const ornament = (cx, y, half) => `
  <g>
    <path d="M${cx - half} ${y}H${cx - 14}M${cx + 14} ${y}H${cx + half}" stroke="url(#rule)" stroke-width="1.2"/>
    <path d="M${cx} ${y - 7}L${cx + 7} ${y}L${cx} ${y + 7}L${cx - 7} ${y}Z" fill="none" stroke="${C.gold}" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${y}" r="2" fill="${C.gold}"/>
  </g>`;

/** Ornate corner flourishes for a frame. */
const corners = (x, y, w, h, s = 26) => {
  const c = (px, py, sx, sy) =>
    `<path d="M${px} ${py + sy * s}V${py}H${px + sx * s}" fill="none" stroke="${C.gold}" stroke-width="1.6"/>` +
    `<path d="M${px + sx * 6} ${py + sy * 14}V${py + sy * 6}H${px + sx * 14}" fill="none" stroke="${C.gold}" stroke-opacity=".6"/>` +
    `<circle cx="${px}" cy="${py}" r="3" fill="${C.gold}"/>`;
  return c(x, y, 1, 1) + c(x + w, y, -1, 1) + c(x, y + h, 1, -1) + c(x + w, y + h, -1, -1);
};

const frame = (W, H) => `
  <rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="4" fill="${C.bg}"/>
  <rect x="12" y="12" width="${W - 24}" height="${H - 24}" fill="none" stroke="${C.gold}" stroke-opacity=".55"/>
  <rect x="18" y="18" width="${W - 36}" height="${H - 36}" fill="none" stroke="${C.gold}" stroke-opacity=".18"/>
  ${corners(12, 12, W - 24, H - 24)}`;

/** An original eight-pointed sigil: rings, a star, tick marks. Centred on 0,0. */
function sigil(R) {
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2, r1 = R * 0.86, r2 = R * (i % 6 === 0 ? 0.78 : 0.83);
    return `M${(Math.cos(a) * r1).toFixed(1)} ${(Math.sin(a) * r1).toFixed(1)}L${(Math.cos(a) * r2).toFixed(1)} ${(Math.sin(a) * r2).toFixed(1)}`;
  }).join("");
  const star = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2, r = i % 2 === 0 ? R * 0.7 : R * 0.3;
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  const nodes = [0, 1, 2, 3].map((i) => {
    const a = (i / 4) * Math.PI * 2;
    const x = +(Math.cos(a) * R).toFixed(1), y = +(Math.sin(a) * R).toFixed(1);
    return `<path d="M${x} ${y - 7}L${x + 5} ${y}L${x} ${y + 7}L${x - 5} ${y}Z" fill="${C.gold}"/>`;
  }).join("");
  return `
    <g class="spin"><circle r="${R}" fill="none" stroke="${C.gold}" stroke-width="1.6"/>${nodes}
      <path d="${ticks}" stroke="${C.gold}" stroke-width="1.2"/></g>
    <g class="spinR"><circle r="${R * 0.62}" fill="none" stroke="${C.gold}" stroke-width="1" stroke-dasharray="2 6"/>
      <polygon points="${star}" fill="none" stroke="${C.gold}" stroke-width="1.1"/></g>
    <circle r="${R * 0.18}" fill="none" stroke="${C.pale}" stroke-width="1.4"/>`;
}

function write(name, svg) {
  writeFileSync(join(OUT, name), svg.trim() + "\n", "utf8");
  console.log("✓ assets/" + name);
}

// ───────────────────────── 1. hero / title screen ─────────────────────────
function hero() {
  const W = 1200, H = 460, CX = 600, SY = 150;
  const r = rng(11);
  const stars = Array.from({ length: 70 }, () =>
    `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * 300).toFixed(0)}" r="${(0.4 + r() * 1.1).toFixed(2)}" fill="#fff" class="fadePulse" style="animation-delay:-${(r() * 3).toFixed(2)}s;animation-duration:${(2.5 + r() * 3).toFixed(2)}s"/>`
  ).join("");

  const rays = Array.from({ length: 7 }, (_, i) => {
    const a = -0.55 + i * 0.18, len = 520;
    const p = (ang) => `${(CX + Math.sin(ang) * len).toFixed(0)},${(SY + Math.cos(ang) * len).toFixed(0)}`;
    return `<polygon points="${CX},${SY} ${p(a - 0.03)} ${p(a + 0.03)}" fill="${C.gold}" opacity=".05" class="breathe" style="animation-delay:-${(i * 0.6).toFixed(1)}s"/>`;
  }).join("");

  const castle = `820,392 820,302 836,302 836,272 846,252 856,272 856,302 880,302 880,236 892,196 904,236 904,302 928,302 928,176 944,112 960,176 960,302 988,302 988,226 1001,198 1014,226 1014,302 1040,302 1040,262 1050,246 1060,262 1060,302 1096,302 1096,330 1150,342 1200,350 1200,392`;
  const windows = [[938, 200], [948, 230], [893, 250], [1001, 250], [846, 286], [1050, 280], [960, 270]]
    .map(([x, y], i) => `<rect x="${x}" y="${y}" width="5" height="9" fill="${C.ember}" class="flicker" filter="url(#soft)" style="animation-delay:-${(i * 0.37).toFixed(2)}s"/>`).join("");

  const tree = `M160 392 C164 340 158 300 170 262 C150 244 128 240 104 222 M170 262 C176 232 196 214 222 200 M168 300 C140 290 124 276 116 252 M196 214 C204 192 200 176 210 160 M150 246 C146 228 150 214 140 196`;

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(PROFILE.name)} — ${esc(PROFILE.role)} dark fantasy title screen">
  <defs>${defs()}
    <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#040409"/>
      <stop offset=".55" stop-color="#151021"/>
      <stop offset=".85" stop-color="#3A2418"/>
      <stop offset="1" stop-color="#5A3A1E"/>
    </linearGradient>
    <radialGradient id="halo" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#FFD98A" stop-opacity=".55"/>
      <stop offset=".4" stop-color="${C.gold}" stop-opacity=".18"/>
      <stop offset="1" stop-color="${C.gold}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <style>${baseCss}
    .drift { animation: drift 18s ease-in-out infinite alternate; }
    .drift2 { animation: drift 24s ease-in-out infinite alternate-reverse; }
    @keyframes drift { from { transform: translateX(-60px); } to { transform: translateX(60px); } }
  </style>

  <rect width="${W}" height="${H}" fill="url(#skyG)"/>
  ${stars}
  ${rays}
  <circle cx="${CX}" cy="${SY}" r="260" fill="url(#halo)" class="breathe"/>
  <g transform="translate(${CX} ${SY})" opacity=".75" filter="url(#soft)">${sigil(128)}</g>

  <!-- distant ridge, castle, dead tree -->
  <path d="M0 360 C120 330 220 352 330 334 C430 318 520 346 640 336 C760 326 840 350 980 338 C1080 330 1150 344 1200 340 V${H} H0Z" fill="#1A1220" opacity=".9"/>
  <polygon points="${castle}" fill="#0B0910"/>
  ${windows}
  <path d="${tree}" stroke="#0B0910" stroke-width="7" fill="none" stroke-linecap="round"/>

  <!-- planted sword -->
  <g transform="translate(300 392) rotate(-8)">
    <rect x="-3" y="-86" width="6" height="86" fill="#26222C"/>
    <rect x="-20" y="-92" width="40" height="6" fill="#3A3240"/>
    <rect x="-3" y="-116" width="6" height="24" fill="#2A2430"/>
    <circle cx="0" cy="-120" r="5" fill="${C.gold}" class="flicker"/>
  </g>

  <!-- fog -->
  <g opacity=".12" filter="url(#blur12)">
    <ellipse class="drift" cx="320" cy="400" rx="380" ry="40" fill="#CFC6E0"/>
    <ellipse class="drift2" cx="900" cy="414" rx="420" ry="44" fill="#CFC6E0"/>
  </g>
  <path d="M0 400 C200 384 380 404 600 394 C820 384 1000 404 1200 394 V${H} H0Z" fill="#06050A"/>

  ${embers(3, 46, 0, W, 360, 470)}

  <!-- title -->
  <text x="${CX}" y="208" fill="#000" opacity=".6" font-size="76" font-weight="700" letter-spacing="14" text-anchor="middle" filter="url(#blur12)">${esc(PROFILE.name.toUpperCase())}</text>
  <text class="breathe" x="${CX}" y="208" fill="url(#goldText)" font-size="76" font-weight="700" letter-spacing="14" text-anchor="middle" filter="url(#soft)">${esc(PROFILE.name.toUpperCase())}</text>
  ${ornament(CX, 236, 250)}
  <text x="${CX}" y="272" fill="${C.pale}" font-size="20" letter-spacing="12" text-anchor="middle">${esc(PROFILE.role)}</text>

  <text class="fadePulse" x="${CX}" y="438" fill="${C.pale}" font-size="17" letter-spacing="8" text-anchor="middle">— PRESS ANY BUTTON —</text>

  <rect width="${W}" height="${H}" fill="url(#vignette)"/>
  <rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg>`;
}

// ───────────────────────── 2. status screen ─────────────────────────
function status() {
  const W = 1200, H = 540;
  const barX = 560, barW = 470;

  const gradients = PROFILE.bars.map((b, i) =>
    `<linearGradient id="bar${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${b.from}"/><stop offset="1" stop-color="${b.to}"/></linearGradient>`
  ).join("");

  const bars = PROFILE.bars.map((b, i) => {
    const y = 256 + i * 36, w = ((barW - 4) * b.pct).toFixed(0);
    return `
    <text x="400" y="${y + 10}" fill="${C.pale}" font-size="17" font-weight="700" letter-spacing="2">${b.label}</text>
    <text x="440" y="${y + 10}" fill="${C.ash}" font-size="13" font-style="italic">${esc(b.sub)}</text>
    <rect x="${barX}" y="${y - 2}" width="${barW}" height="14" fill="#000" stroke="${C.gold}" stroke-opacity=".45"/>
    <rect class="lag" x="${barX + 2}" y="${y}" width="${w}" height="10" fill="#E9C46A" opacity=".55" style="animation-delay:${i * 0.3}s"/>
    <rect class="fill" x="${barX + 2}" y="${y}" width="${w}" height="10" fill="url(#bar${i})" style="animation-delay:${i * 0.3}s"/>
    <text x="${barX + barW + 16}" y="${y + 10}" fill="${C.text}" font-size="13" letter-spacing="1">${esc(b.note)}</text>`;
  }).join("");

  const attrs = PROFILE.attributes.map(([name, v], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 400 + col * 390, y = 398 + row * 30, end = x + 340;
    return `
    <text x="${x}" y="${y}" fill="${C.text}" font-size="16" letter-spacing="1">${esc(name)}</text>
    <path d="M${x + 170} ${y - 4}H${end - 40}" stroke="${C.ash}" stroke-opacity=".6" stroke-dasharray="1 5"/>
    <text x="${end}" y="${y}" fill="${C.pale}" font-size="18" font-weight="700" text-anchor="end"${v >= 45 ? ` class="breathe"` : ""}>${v}</text>`;
  }).join("");

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Status: ${esc(PROFILE.name)}, level ${PROFILE.level}, ${esc(PROFILE.className)}">
  <defs>${defs()}${gradients}
    <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#B9B8C2"/><stop offset=".45" stop-color="#5C5B66"/><stop offset="1" stop-color="#1E1D24"/>
    </linearGradient>
    <linearGradient id="steelDark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4A4954"/><stop offset="1" stop-color="#15141A"/>
    </linearGradient>
    <radialGradient id="aura" cx="50%" cy="42%" r="55%">
      <stop offset="0" stop-color="${C.gold}" stop-opacity=".45"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/>
    </radialGradient>
    <mask id="quoteMask"><rect class="wipe" x="0" y="470" width="${W}" height="50" fill="#fff"/></mask>
    <clipPath id="portrait"><rect x="44" y="84" width="292" height="332"/></clipPath>
  </defs>
  <style>${baseCss}
    .fill { transform-box: fill-box; transform-origin: left center; animation: fill 8s cubic-bezier(.2,.8,.2,1) infinite; }
    .lag { transform-box: fill-box; transform-origin: left center; animation: fill 8s cubic-bezier(.6,0,.3,1) infinite; }
    @keyframes fill { 0% { transform: scaleX(0); } 25%, 100% { transform: scaleX(1); } }
    .knight { animation: knight 5s ease-in-out infinite; }
    @keyframes knight { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
    .visor { animation: visor 3s ease-in-out infinite; }
    @keyframes visor { 0%, 100% { opacity: .7; } 50% { opacity: 1; } }
    .wipe { transform-box: fill-box; transform-origin: left center; animation: wipe 9s ease-out infinite; }
    @keyframes wipe { 0% { transform: scaleX(0); opacity: 1; } 35%, 92% { transform: scaleX(1); opacity: 1; } 100% { transform: scaleX(1); opacity: 0; } }
  </style>

  ${frame(W, H)}
  <text x="44" y="58" fill="url(#goldText)" font-size="22" font-weight="700" letter-spacing="8">STATUS</text>
  <text x="${W - 44}" y="58" fill="${C.ash}" font-size="13" letter-spacing="4" text-anchor="end">SAVE DATA · SLOT I</text>
  <path d="M40 70H${W - 40}" stroke="url(#rule)"/>

  <!-- portrait -->
  <rect x="44" y="84" width="292" height="332" fill="#0A090E" stroke="${C.gold}" stroke-opacity=".5"/>
  <g clip-path="url(#portrait)">
    <ellipse cx="190" cy="230" rx="170" ry="190" fill="url(#aura)" class="breathe"/>
    <g transform="translate(190 210)" opacity=".35">${sigil(110)}</g>
    <g class="knight">
      <path d="M44 416 C60 330 90 300 130 292 L250 292 C290 300 320 330 336 416 Z" fill="#3B1712"/>
      <path d="M70 416 C82 340 104 314 138 306 L242 306 C276 314 298 340 310 416 Z" fill="url(#steelDark)"/>
      <ellipse cx="104" cy="318" rx="56" ry="34" fill="url(#steel)" stroke="${C.gold}" stroke-width="2"/>
      <ellipse cx="276" cy="318" rx="56" ry="34" fill="url(#steel)" stroke="${C.gold}" stroke-width="2"/>
      <path d="M150 360 L190 412 L230 360" fill="none" stroke="${C.gold}" stroke-width="2"/>
      <rect x="150" y="272" width="80" height="32" rx="6" fill="url(#steelDark)" stroke="${C.gold}" stroke-opacity=".6"/>
      <path d="M190 130 C214 96 268 92 300 128 C270 116 236 122 214 150 Z" fill="#7A1C1C"/>
      <path d="M144 214 Q140 140 190 126 Q240 140 236 214 L230 268 Q190 288 150 268 Z" fill="url(#steel)" stroke="#0B0A0E" stroke-width="2"/>
      <path d="M190 126 V276" stroke="${C.gold}" stroke-width="3"/>
      <path d="M150 250 Q190 262 230 250" fill="none" stroke="#0B0A0E" stroke-width="2"/>
      <g class="visor" filter="url(#glow)">
        <rect x="156" y="198" width="68" height="7" rx="2" fill="#FFD27A"/>
        <rect x="186" y="205" width="8" height="40" rx="2" fill="#FFD27A"/>
      </g>
    </g>
    ${embers(21, 16, 50, 330, 380, 430)}
  </g>
  ${corners(44, 84, 292, 332, 18)}
  <text x="190" y="446" fill="${C.ash}" font-size="12" letter-spacing="6" text-anchor="middle">THE CRAFTSMAN</text>

  <!-- identity -->
  <text x="400" y="126" fill="url(#goldText)" font-size="42" font-weight="700" letter-spacing="4">${esc(PROFILE.name)}</text>
  <text x="${W - 60}" y="104" fill="${C.ash}" font-size="13" letter-spacing="6" text-anchor="end">LEVEL</text>
  <text x="${W - 60}" y="146" fill="${C.pale}" font-size="44" font-weight="700" text-anchor="end" filter="url(#soft)">${PROFILE.level}</text>

  <g font-size="16" letter-spacing="1">
    <text x="400" y="170" fill="${C.ash}">Class<tspan x="530" fill="${C.text}">${esc(PROFILE.className)}</tspan></text>
    <text x="400" y="198" fill="${C.ash}">Covenant<tspan x="530" fill="${C.text}">${esc(PROFILE.covenant)}</tspan></text>
    <text x="400" y="226" fill="${C.ash}">Status<tspan x="530" fill="${C.pale}">${esc(PROFILE.status)}</tspan></text>
  </g>
  <circle cx="516" cy="221" r="4" fill="${C.ember}" class="fadePulse" filter="url(#soft)"/>

  ${bars}

  <text x="400" y="368" fill="${C.gold}" font-size="14" letter-spacing="8">ATTRIBUTES</text>
  <path d="M580 363H${W - 60}" stroke="url(#rule)"/>
  ${attrs}

  <!-- quote -->
  <path d="M60 470H${W - 60}" stroke="url(#rule)" stroke-opacity=".6"/>
  <text x="${W / 2}" y="503" fill="${C.pale}" font-size="20" font-style="italic" letter-spacing="2" text-anchor="middle" mask="url(#quoteMask)">${esc(PROFILE.quote)}</text>

  <rect width="${W}" height="${H}" fill="url(#vignette)" opacity=".5"/>
  <rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg>`;
}

// ───────────────────────── 3. chronicle ─────────────────────────
function chronicle() {
  const W = 1200, H = 340, CW = 356, GAP = 26, CY = 90, CH = 220, CYCLE = 10;
  const numerals = ["I", "II", "III", "IV", "V"];
  const cards = PROFILE.chronicle.map((q, i) => {
    const x = 44 + i * (CW + GAP), d = (i * 1.8).toFixed(1);
    return `
  <g>
    <rect x="${x}" y="${CY}" width="${CW}" height="${CH}" fill="${C.panel}" stroke="${C.gold}" stroke-opacity=".4"/>
    ${corners(x, CY, CW, CH, 14)}
    <text x="${x + 28}" y="${CY + 56}" fill="url(#goldText)" font-size="40" font-weight="700">${numerals[i]}</text>
    <text x="${x + 100}" y="${CY + 50}" fill="${C.pale}" font-size="22" font-weight="700" letter-spacing="4">${esc(q.title.toUpperCase())}</text>
    <g transform="translate(${x + CW - 34} ${CY + 40})">
      <rect x="-5" y="0" width="10" height="20" fill="#CFC2A3"/>
      <ellipse class="flicker" cx="0" cy="-8" rx="5" ry="10" fill="${C.ember}" filter="url(#glow)" style="animation-delay:-${(i * 0.5).toFixed(1)}s"/>
      <ellipse cx="0" cy="-5" rx="2" ry="5" fill="#FFF1C1"/>
    </g>
    <path d="M${x + 28} ${CY + 76}H${x + CW - 28}" stroke="url(#rule)"/>
    ${q.lines.map((l, j) => `<text x="${x + 28}" y="${CY + 110 + j * 24}" fill="${C.text}" font-size="15" font-style="italic">${esc(l)}</text>`).join("")}
    <text x="${x + 28}" y="${CY + 178}" fill="${C.ash}" font-size="12" letter-spacing="3">GRANTS <tspan fill="${C.gold}">${esc(q.grant.toUpperCase())}</tspan></text>
    <rect x="${x + 28}" y="${CY + 192}" width="${CW - 56}" height="4" fill="#1C1824"/>
    <rect class="prog" x="${x + 28}" y="${CY + 192}" width="${CW - 56}" height="4" fill="${C.gold}" filter="url(#soft)" style="animation-delay:${d}s"/>
    <text class="attained" x="${x + CW - 28}" y="${CY + 178}" fill="${C.pale}" font-size="12" letter-spacing="3" text-anchor="end" style="animation-delay:${d}s">✦ ATTAINED</text>
  </g>`;
  }).join("");

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Chronicle: I Understand, II Build, III Improve">
  <defs>${defs()}</defs>
  <style>${baseCss}
    .prog { transform-box: fill-box; transform-origin: left center; animation: prog ${CYCLE}s ease-in-out infinite; }
    @keyframes prog { 0% { transform: scaleX(0); } 18%, 100% { transform: scaleX(1); } }
    .attained { opacity: 0; animation: attained ${CYCLE}s ease-out infinite; }
    @keyframes attained { 0%, 18% { opacity: 0; } 24%, 90% { opacity: 1; } 100% { opacity: 0; } }
  </style>
  ${frame(W, H)}
  <text x="44" y="58" fill="url(#goldText)" font-size="22" font-weight="700" letter-spacing="8">CHRONICLE</text>
  <text x="${W - 44}" y="58" fill="${C.ash}" font-size="13" letter-spacing="4" text-anchor="end">THE WAY OF THE CRAFT</text>
  <path d="M40 70H${W - 40}" stroke="url(#rule)"/>
  ${cards}
  <rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg>`;
}

// ───────────────────────── 4. footer banner ─────────────────────────
function footer() {
  const W = 1200, H = 250, CX = 600;
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="The journey continues — summon me for co-op">
  <defs>${defs()}
    <linearGradient id="band" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity="0"/>
      <stop offset=".2" stop-color="#000" stop-opacity=".85"/>
      <stop offset=".8" stop-color="#000" stop-opacity=".85"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <style>${baseCss}
    .banner { animation: banner 8s ease-in-out infinite; }
    @keyframes banner { 0%, 8% { opacity: 0; } 22%, 78% { opacity: 1; } 92%, 100% { opacity: 0; } }
    .bannerText { animation: bannerText 8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes bannerText { 0%, 8% { opacity: 0; transform: scale(1.06); } 26%, 78% { opacity: 1; transform: scale(1); } 92%, 100% { opacity: 0; transform: scale(.98); } }
  </style>
  <rect width="${W}" height="${H}" rx="4" fill="${C.bg}"/>
  ${embers(41, 34, 0, W, 210, 260)}
  <g class="banner">
    <rect x="0" y="54" width="${W}" height="110" fill="url(#band)"/>
    <path d="M120 54H${W - 120}M120 164H${W - 120}" stroke="url(#rule)"/>
  </g>
  <text class="bannerText" x="${CX}" y="126" fill="url(#goldText)" font-size="46" font-weight="700" letter-spacing="12" text-anchor="middle" filter="url(#soft)">THE JOURNEY CONTINUES</text>
  <text x="${CX}" y="204" fill="${C.pale}" font-size="17" letter-spacing="4" text-anchor="middle" class="breathe">Summon me for co-op — let’s build something legendary</text>
  ${ornament(CX, 228, 180)}
  <rect width="${W}" height="${H}" fill="url(#vignette)" opacity=".6"/>
</svg>`;
}

// Remove the old arcade assets if they are still around.
for (const old of ["player-status.svg", "quest-log.svg", "game-over.svg"]) rmSync(join(OUT, old), { force: true });

write("hero.svg", hero());
write("status.svg", status());
write("chronicle.svg", chronicle());
write("footer.svg", footer());
