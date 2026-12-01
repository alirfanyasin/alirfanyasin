// Generates the animated, game-themed SVGs used in README.md.
// Run:  node scripts/build-svg.mjs
// Edit the PROFILE object below to change names, stats, and quests.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "assets");
mkdirSync(OUT, { recursive: true });

// ───────────────────────── profile data ─────────────────────────
const PROFILE = {
  name: "IRFAN YASIN",
  role: "FULLSTACK DEVELOPER",
  level: 99,
  className: "Fullstack Developer",
  guild: "Open Source",
  status: "Open to collaboration",
  quote: "Turn ideas into useful digital products.",
  bars: [
    { label: "HP", sub: "COFFEE", pct: 0.92, color: "#FF2E88", note: "∞ CUPS" },
    { label: "MP", sub: "CREATIVITY", pct: 0.86, color: "#00E5FF", note: "FULL" },
    { label: "XP", sub: "EXPERIENCE", pct: 0.74, color: "#C6FF4A", note: "NEXT LV ▸" },
  ],
  attributes: [
    ["FRONTEND", 9],
    ["BACKEND", 8],
    ["DATABASE", 7],
    ["DEVOPS", 6],
    ["UI / UX", 7],
    ["PROBLEM SOLVING", 9],
  ],
  quests: [
    {
      title: "UNDERSTAND",
      lines: ["Start with the user, the problem,", "and the outcome—not the framework."],
      reward: "+ CLARITY",
    },
    {
      title: "BUILD",
      lines: ["Ship clean, testable code through", "small and deliberate iterations."],
      reward: "+ STABILITY",
    },
    {
      title: "IMPROVE",
      lines: ["Measure, learn, and refine until", "the experience feels effortless."],
      reward: "+ DELIGHT",
    },
  ],
};

// ───────────────────────── shared bits ─────────────────────────
const C = {
  bg: "#0D0221",
  panel: "#120828",
  lime: "#C6FF4A",
  pink: "#FF2E88",
  cyan: "#00E5FF",
  yellow: "#FFD23F",
  purple: "#7B2CBF",
  text: "#E9E4FF",
  dim: "#8A7FB0",
};
const FONT = `'Press Start 2P','Courier New',Courier,monospace`;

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
    <filter id="glow" x="-20%" y="-50%" width="140%" height="200%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="softglow" x="-20%" y="-50%" width="140%" height="200%">
      <feGaussianBlur stdDeviation="2" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="1" fill="#000" opacity="0.35"/>
    </pattern>
    <radialGradient id="vignette" cx="50%" cy="50%" r="75%">
      <stop offset="60%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.65"/>
    </radialGradient>`;

const baseCss = `
    text { font-family: ${FONT}; }
    .blink { animation: blink 1.1s steps(1, end) infinite; }
    @keyframes blink { 0%, 55% { opacity: 1; } 56%, 100% { opacity: 0; } }
    .pulse { animation: pulse 1.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .45; transform: scale(.7); } }
    .bob { animation: bob 2.4s ease-in-out infinite; }
    @keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
    .twinkle { animation: twinkle 3s ease-in-out infinite; }
    @keyframes twinkle { 0%, 100% { opacity: .15; } 50% { opacity: 1; } }`;

/** Draws a pixel sprite. rows: array of strings; palette: char -> color. Returns grouped paths per colour. */
function sprite(rows, palette, px, ox = 0, oy = 0) {
  const byColor = {};
  rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      const col = palette[ch];
      if (!col) return;
      (byColor[col] ??= []).push(`M${ox + x * px} ${oy + y * px}h${px}v${px}h-${px}z`);
    })
  );
  return Object.entries(byColor)
    .map(([col, d]) => `<path fill="${col}" d="${d.join("")}"/>`)
    .join("");
}

function write(name, svg) {
  writeFileSync(join(OUT, name), svg.trim() + "\n", "utf8");
  console.log("✓ assets/" + name);
}

// ───────────────────────── 1. hero ─────────────────────────
function hero() {
  const W = 1200, H = 420, HZ = 280, VX = 600;
  const r = rng(7);

  const stars = Array.from({ length: 55 }, () => {
    const x = (r() * W).toFixed(1), y = (20 + r() * (HZ - 40)).toFixed(1);
    const rad = (0.6 + r() * 1.6).toFixed(2);
    const d = (r() * 4).toFixed(2), dur = (2 + r() * 3).toFixed(2);
    return `<circle class="twinkle" cx="${x}" cy="${y}" r="${rad}" fill="${r() > 0.8 ? C.cyan : "#fff"}" style="animation-delay:-${d}s;animation-duration:${dur}s"/>`;
  }).join("");

  const vlines = Array.from({ length: 25 }, (_, i) => {
    const k = i - 12;
    return `<line x1="${VX}" y1="${HZ}" x2="${VX + k * 170}" y2="${H}"/>`;
  }).join("");

  const N = 10, DUR = 3.2;
  const hlines = Array.from({ length: N }, (_, i) =>
    `<line x1="0" x2="${W}" y1="${HZ}" y2="${HZ}">
      <animate attributeName="y1" values="${HZ};${H}" dur="${DUR}s" begin="-${((i * DUR) / N).toFixed(2)}s" repeatCount="indefinite" calcMode="spline" keySplines="0.75 0 1 1" keyTimes="0;1"/>
      <animate attributeName="y2" values="${HZ};${H}" dur="${DUR}s" begin="-${((i * DUR) / N).toFixed(2)}s" repeatCount="indefinite" calcMode="spline" keySplines="0.75 0 1 1" keyTimes="0;1"/>
    </line>`
  ).join("");

  // Sun stripes (gaps grow toward the horizon)
  const SUN_R = 105, SUN_Y = HZ - 15;
  const gaps = Array.from({ length: 7 }, (_, i) => {
    const y = SUN_Y - 40 + i * 14;
    return `<rect x="${VX - SUN_R}" y="${y}" width="${SUN_R * 2}" height="${1.5 + i * 1.3}" fill="#000"/>`;
  }).join("");

  const mountains = (pts, color) =>
    `<polygon points="${pts}" fill="#1A0B3D" stroke="${color}" stroke-width="1.5" stroke-opacity=".8" stroke-linejoin="round"/>`;

  const alien = [
    "..#..#..",
    "...##...",
    ".######.",
    "##.##.##",
    "########",
    "#.####.#",
    "#.#..#.#",
    "...##...",
  ];

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(PROFILE.name)} — ${esc(PROFILE.role)} arcade title screen">
  <defs>${defs()}
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#05010F"/>
      <stop offset=".65" stop-color="#1B0638"/>
      <stop offset="1" stop-color="#3A0B4F"/>
    </linearGradient>
    <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.yellow}"/>
      <stop offset=".55" stop-color="#FF7A45"/>
      <stop offset="1" stop-color="${C.pink}"/>
    </linearGradient>
    <linearGradient id="floorFade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0A0118" stop-opacity="1"/>
      <stop offset=".35" stop-color="#0A0118" stop-opacity="0"/>
    </linearGradient>
    <mask id="sunMask"><rect width="${W}" height="${H}" fill="#fff"/>${gaps}</mask>
    <clipPath id="skyClip"><rect width="${W}" height="${HZ}"/></clipPath>
    <clipPath id="floor"><rect y="${HZ}" width="${W}" height="${H - HZ}"/></clipPath>
  </defs>
  <style>${baseCss}
    .glitchA { animation: gA 3.5s steps(1, end) infinite; }
    .glitchB { animation: gB 3.5s steps(1, end) infinite; }
    @keyframes gA { 0%, 88%, 100% { transform: translate(-3px, 0); } 90% { transform: translate(-10px, -2px); } 93% { transform: translate(6px, 2px); } 96% { transform: translate(-4px, 0); } }
    @keyframes gB { 0%, 88%, 100% { transform: translate(3px, 0); } 90% { transform: translate(9px, 2px); } 93% { transform: translate(-7px, -1px); } 96% { transform: translate(4px, 0); } }
    .ufo { animation: ufo 14s linear infinite; }
    @keyframes ufo { 0% { transform: translate(-120px, 70px); } 100% { transform: translate(1320px, 40px); } }
    .sun { animation: sunGlow 4s ease-in-out infinite; }
    @keyframes sunGlow { 0%, 100% { opacity: 1; } 50% { opacity: .85; } }
  </style>

  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <g clip-path="url(#skyClip)">${stars}
    <g class="ufo">
      <ellipse cx="0" cy="0" rx="26" ry="7" fill="${C.cyan}" filter="url(#softglow)"/>
      <ellipse cx="0" cy="-6" rx="11" ry="8" fill="#9AF7FF" opacity=".85"/>
      <circle cx="-14" cy="1" r="2" fill="${C.yellow}" class="blink"/><circle cx="0" cy="2" r="2" fill="${C.yellow}" class="blink" style="animation-delay:.3s"/><circle cx="14" cy="1" r="2" fill="${C.yellow}" class="blink" style="animation-delay:.6s"/>
    </g>
    <g class="sun"><circle cx="${VX}" cy="${SUN_Y}" r="${SUN_R}" fill="url(#sun)" mask="url(#sunMask)" filter="url(#softglow)"/></g>
    ${mountains(`0,${HZ} 70,230 130,252 210,196 290,244 350,218 420,${HZ}`, C.pink)}
    ${mountains(`780,${HZ} 850,226 930,250 1010,190 1080,238 1140,214 1200,236 1200,${HZ}`, C.cyan)}
  </g>

  <rect y="${HZ}" width="${W}" height="${H - HZ}" fill="#0A0118"/>
  <g clip-path="url(#floor)" stroke="${C.pink}" stroke-width="1.6" opacity=".9" filter="url(#softglow)">
    ${vlines}${hlines}
  </g>
  <rect y="${HZ}" width="${W}" height="${H - HZ}" fill="url(#floorFade)"/>
  <line x1="0" x2="${W}" y1="${HZ}" y2="${HZ}" stroke="${C.pink}" stroke-width="2.5" filter="url(#glow)"/>

  <!-- HUD -->
  <g font-size="16" font-weight="700" letter-spacing="2">
    <text x="36" y="38" fill="${C.pink}">1UP</text>
    <text x="90" y="38" fill="#fff">000000</text>
    <text x="${VX}" y="38" fill="${C.pink}" text-anchor="middle">HI-SCORE <tspan fill="#fff">999999</tspan></text>
    <text x="${W - 36}" y="38" fill="${C.cyan}" text-anchor="end">CREDIT <tspan fill="#fff">01</tspan></text>
  </g>

  <!-- pixel aliens -->
  <g class="bob">${sprite(alien, { "#": C.pink }, 6, 110, 150)}</g>
  <g class="bob" style="animation-delay:-1.2s">${sprite(alien, { "#": C.cyan }, 6, 1042, 150)}</g>

  <!-- title -->
  <g font-size="80" font-weight="900" letter-spacing="10" text-anchor="middle">
    <text class="glitchA" x="${VX}" y="118" fill="${C.cyan}" opacity=".85">${esc(PROFILE.name)}</text>
    <text class="glitchB" x="${VX}" y="118" fill="${C.pink}" opacity=".85">${esc(PROFILE.name)}</text>
    <text x="${VX}" y="118" fill="${C.lime}" filter="url(#glow)">${esc(PROFILE.name)}</text>
  </g>
  <text x="${VX}" y="160" fill="#fff" font-size="22" font-weight="700" letter-spacing="6" text-anchor="middle">&lt; ${esc(PROFILE.role)} /&gt;</text>

  <!-- press start -->
  <g class="blink">
    <text x="${VX}" y="372" fill="${C.yellow}" font-size="28" font-weight="900" letter-spacing="6" text-anchor="middle" filter="url(#softglow)">▶ PRESS START</text>
  </g>
  <text x="${VX}" y="402" fill="${C.dim}" font-size="13" letter-spacing="3" text-anchor="middle">LV.${PROFILE.level}  ·  CLASS: WEB WIZARD  ·  STATUS: OPEN TO CO-OP</text>

  <rect width="${W}" height="${H}" fill="url(#scan)" pointer-events="none"/>
  <rect width="${W}" height="${H}" fill="url(#vignette)" pointer-events="none"/>
</svg>`;
}

// ───────────────────────── 2. player status ─────────────────────────
function playerStats() {
  const W = 1200, H = 480;
  const avatar = [
    "....HHHHHHHH....",
    "...HHHHHHHHHH...",
    "..HHHHHHHHHHHH..",
    "..HHSSSSSSSSHH..",
    "..HSSSSSSSSSSH..",
    "..SGGGGSSGGGGS..",
    "..SGGGGGGGGGGS..",
    "..SGGGGSSGGGGS..",
    "..SSSSSSSSSSSS..",
    "...SSSMMMMSSS...",
    "....SSSSSSSS....",
    "...BBBLBBLBBB...",
    "..BBBBBLLBBBBB..",
    ".BBBKKKKKKKKBBB.",
    ".SSBKkkLLkkKBSS.",
    "...BKKKKKKKKB...",
  ];
  const eyes = [
    "................", "................", "................", "................", "................",
    "................",
    "....E.....E.....",
  ];
  const PX = 14, AX = 78, AY = 100;
  const pal = {
    H: "#2B1B17", S: "#F1C27D", G: C.cyan, B: C.purple, L: C.lime,
    K: "#9AA0B4", k: "#4A4F63", M: "#A0522D",
  };

  const barX = 560, barW = 470;
  const bars = PROFILE.bars.map((b, i) => {
    const y = 236 + i * 34;
    return `
    <text x="400" y="${y + 14}" fill="${b.color}" font-size="18" font-weight="900">${b.label}</text>
    <text x="446" y="${y + 14}" fill="${C.dim}" font-size="12" letter-spacing="1">${b.sub}</text>
    <rect x="${barX}" y="${y}" width="${barW}" height="18" rx="3" fill="#1E1240" stroke="#3A2A6B"/>
    <rect class="fill" x="${barX + 2}" y="${y + 2}" width="${((barW - 4) * b.pct).toFixed(0)}" height="14" rx="2" fill="${b.color}" style="animation-delay:${i * 0.25}s" filter="url(#softglow)"/>
    <text x="${barX + barW + 14}" y="${y + 14}" fill="#fff" font-size="13" font-weight="700">${esc(b.note)}</text>`;
  }).join("");

  const attrs = PROFILE.attributes.map(([name, lvl], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 400 + col * 390, y = 352 + row * 24;
    const pips = Array.from({ length: 10 }, (_, p) => {
      const on = p < lvl;
      return `<rect ${on ? `class="pip" style="animation-delay:${(i * 0.15 + p * 0.07).toFixed(2)}s"` : ""} x="${x + 190 + p * 17}" y="${y - 12}" width="13" height="13" rx="2" fill="${on ? C.lime : "#2A1E4F"}"/>`;
    }).join("");
    return `<text x="${x}" y="${y}" fill="${C.text}" font-size="13" font-weight="700" letter-spacing="1">${esc(name)}</text>${pips}`;
  }).join("");

  // typing reveal for the dialog
  const quote = PROFILE.quote;
  const CH = 10.8; // approx glyph advance at 18px monospace
  const startX = 172, steps = quote.length;
  const widths = Array.from({ length: steps + 1 }, (_, i) => (i * CH).toFixed(1));
  const typeVals = [...widths, ...Array(Math.round(steps * 0.8)).fill(widths[steps])].join(";");

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Player status: ${esc(PROFILE.name)}, ${esc(PROFILE.className)}">
  <defs>${defs()}
    <clipPath id="type"><rect x="${startX}" y="410" width="0" height="40">
      <animate attributeName="width" values="${typeVals}" dur="${(steps * 0.08 * 1.8).toFixed(2)}s" calcMode="discrete" repeatCount="indefinite"/>
    </rect></clipPath>
  </defs>
  <style>${baseCss}
    .fill { transform-box: fill-box; transform-origin: left center; animation: fill 7s cubic-bezier(.2,.8,.2,1) infinite; }
    @keyframes fill { 0% { transform: scaleX(0); } 22%, 100% { transform: scaleX(1); } }
    .pip { animation: pip 7s steps(1, end) infinite; }
    @keyframes pip { 0% { opacity: .12; } 8%, 100% { opacity: 1; } }
    .eyes { animation: eyes 4s steps(1, end) infinite; }
    @keyframes eyes { 0%, 92% { opacity: 1; } 93%, 97% { opacity: 0; } }
    .shadow { animation: shadow 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes shadow { 0%, 100% { transform: scaleX(1); opacity: .5; } 50% { transform: scaleX(.8); opacity: .3; } }
  </style>

  <rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="16" fill="${C.bg}" stroke="${C.lime}" stroke-width="2"/>
  <path d="M8 60h${W - 16}" stroke="${C.lime}" stroke-opacity=".35"/>
  <rect x="9" y="9" width="${W - 18}" height="50" rx="15" fill="#160A33"/>
  <text x="40" y="42" fill="${C.lime}" font-size="18" font-weight="900" letter-spacing="3">◆ PLAYER STATUS</text>
  <text x="${W - 40}" y="42" fill="${C.dim}" font-size="13" letter-spacing="2" text-anchor="end">SAVE SLOT 01 · <tspan fill="${C.lime}" class="blink">AUTO-SAVED</tspan></text>

  <!-- avatar -->
  <rect x="40" y="80" width="300" height="300" rx="12" fill="${C.panel}" stroke="${C.cyan}" stroke-opacity=".45"/>
  <g stroke="${C.cyan}" stroke-width="3" fill="none">
    <path d="M40 104v-24h24"/><path d="M316 80h24v24"/><path d="M40 356v24h24"/><path d="M316 380h24v-24"/>
  </g>
  <ellipse class="shadow" cx="190" cy="336" rx="90" ry="10" fill="#000"/>
  <g class="bob">
    ${sprite(avatar, pal, PX, AX, AY)}
    <g class="eyes">${sprite(eyes, { E: "#0B0B18" }, PX, AX, AY)}</g>
  </g>
  <text x="190" y="370" fill="${C.cyan}" font-size="12" letter-spacing="3" text-anchor="middle">PLAYER 1</text>

  <!-- identity -->
  <text x="400" y="116" fill="${C.lime}" font-size="34" font-weight="900" letter-spacing="4" filter="url(#softglow)">${esc(PROFILE.name)}</text>
  <rect x="${400 + PROFILE.name.length * 26}" y="90" width="92" height="32" rx="4" fill="${C.pink}"/>
  <text x="${400 + PROFILE.name.length * 26 + 46}" y="112" fill="#fff" font-size="16" font-weight="900" text-anchor="middle">LV.${PROFILE.level}</text>

  <g font-size="15" letter-spacing="1">
    <text x="400" y="152" fill="${C.dim}">CLASS  <tspan fill="#fff" font-weight="700">${esc(PROFILE.className)}</tspan></text>
    <text x="400" y="178" fill="${C.dim}">GUILD  <tspan fill="#fff" font-weight="700">${esc(PROFILE.guild)}</tspan></text>
    <text x="400" y="204" fill="${C.dim}">STATUS <tspan fill="${C.lime}" font-weight="700">${esc(PROFILE.status)}</tspan></text>
  </g>
  <circle class="pulse" cx="${400 + (7 + PROFILE.status.length) * 10 + 14}" cy="199" r="6" fill="${C.lime}"/>

  ${bars}

  <text x="400" y="334" fill="${C.pink}" font-size="13" font-weight="900" letter-spacing="3">ATTRIBUTES</text>
  <path d="M520 330h${W - 560}" stroke="${C.pink}" stroke-opacity=".35" stroke-dasharray="4 4"/>
  ${attrs}

  <!-- dialog -->
  <rect x="40" y="404" width="${W - 80}" height="50" rx="8" fill="#0A0418" stroke="#fff" stroke-width="2"/>
  <text x="60" y="435" fill="${C.yellow}" font-size="18" font-weight="900">IRFAN:</text>
  <text x="${startX}" y="435" fill="#fff" font-size="18" clip-path="url(#type)">${esc(quote)}</text>
  <text x="${W - 64}" y="440" fill="#fff" font-size="16" class="blink">▼</text>

  <rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="16" fill="url(#scan)" opacity=".5" pointer-events="none"/>
</svg>`;
}

// ───────────────────────── 3. quest log ─────────────────────────
function questLog() {
  const W = 1200, H = 300, CW = 360, GAP = 20, CY = 64, CH = 210, CYCLE = 9;
  const cards = PROFILE.quests.map((q, i) => {
    const x = 40 + i * (CW + GAP);
    const delay = (i * 1.6).toFixed(1);
    return `
  <g>
    <rect x="${x}" y="${CY}" width="${CW}" height="${CH}" rx="12" fill="${C.panel}" stroke="${[C.pink, C.cyan, C.lime][i]}" stroke-opacity=".6" stroke-width="2"/>
    <text x="${x + 22}" y="${CY + 32}" fill="${[C.pink, C.cyan, C.lime][i]}" font-size="13" font-weight="900" letter-spacing="3">QUEST 0${i + 1}</text>
    <text x="${x + CW - 22}" y="${CY + 32}" fill="${C.dim}" font-size="12" text-anchor="end">MAIN STORY</text>
    <text x="${x + 22}" y="${CY + 70}" fill="#fff" font-size="26" font-weight="900" letter-spacing="3">${esc(q.title)}</text>
    ${q.lines.map((l, j) => `<text x="${x + 22}" y="${CY + 102 + j * 22}" fill="${C.text}" font-size="14">${esc(l)}</text>`).join("")}
    <text x="${x + 22}" y="${CY + 160}" fill="${C.yellow}" font-size="12" font-weight="700" letter-spacing="2">REWARD ${esc(q.reward)}</text>
    <rect x="${x + 22}" y="${CY + 174}" width="${CW - 44}" height="14" rx="3" fill="#1E1240"/>
    <rect class="prog" x="${x + 24}" y="${CY + 176}" width="${CW - 48}" height="10" rx="2" fill="${[C.pink, C.cyan, C.lime][i]}" style="animation-delay:${delay}s"/>
    <g class="stamp" style="animation-delay:${delay}s">
      <g transform="translate(${x + CW - 80} ${CY + 82}) rotate(-12)">
        <rect x="-62" y="-20" width="124" height="38" rx="5" fill="none" stroke="${C.lime}" stroke-width="3"/>
        <text x="0" y="7" fill="${C.lime}" font-size="18" font-weight="900" text-anchor="middle" letter-spacing="2">CLEAR!</text>
      </g>
    </g>
  </g>`;
  }).join("");

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Quest log: Understand, Build, Improve">
  <defs>${defs()}</defs>
  <style>${baseCss}
    .prog { transform-box: fill-box; transform-origin: left center; animation: prog ${CYCLE}s ease-in-out infinite; }
    @keyframes prog { 0% { transform: scaleX(0); } 16%, 100% { transform: scaleX(1); } }
    .stamp { opacity: 0; animation: stamp ${CYCLE}s ease-out infinite; }
    @keyframes stamp { 0%, 16% { opacity: 0; } 19%, 92% { opacity: 1; } 100% { opacity: 0; } }
  </style>
  <rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="16" fill="${C.bg}" stroke="${C.yellow}" stroke-opacity=".7" stroke-width="2"/>
  <text x="40" y="44" fill="${C.yellow}" font-size="18" font-weight="900" letter-spacing="3">◆ QUEST LOG</text>
  <text x="${W - 40}" y="44" fill="${C.dim}" font-size="13" letter-spacing="2" text-anchor="end">HOW I WORK · <tspan fill="${C.yellow}">3 / 3 ACTIVE</tspan></text>
  ${cards}
  <rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="16" fill="url(#scan)" opacity=".5" pointer-events="none"/>
</svg>`;
}

// ───────────────────────── 4. game over / footer ─────────────────────────
function gameOver() {
  const W = 1200, H = 260;
  const digits = Array.from({ length: 10 }, (_, i) =>
    `<text class="digit" x="700" y="158" fill="#fff" font-size="34" font-weight="900" style="animation-delay:${i}s">${9 - i}</text>`
  ).join("");
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Thanks for playing — insert coin to collaborate">
  <defs>${defs()}
    <linearGradient id="coin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFF3A6"/><stop offset="1" stop-color="#E0A100"/>
    </linearGradient>
  </defs>
  <style>${baseCss}
    .digit { opacity: 0; animation: digit 10s steps(1, end) infinite; }
    @keyframes digit { 0% { opacity: 1; } 10%, 100% { opacity: 0; } }
  </style>
  <rect width="${W}" height="${H}" rx="16" fill="#05010F"/>
  <text x="${W / 2}" y="92" fill="${C.lime}" font-size="54" font-weight="900" letter-spacing="8" text-anchor="middle" filter="url(#glow)">THANKS FOR PLAYING!</text>
  <text x="680" y="158" fill="${C.pink}" font-size="34" font-weight="900" letter-spacing="6" text-anchor="end">CONTINUE?</text>
  ${digits}
  <g transform="translate(330 204)">
    <ellipse cx="0" cy="0" rx="16" ry="16" fill="url(#coin)" stroke="#B37F00" stroke-width="2">
      <animate attributeName="rx" values="16;2;16" dur="1.2s" repeatCount="indefinite"/>
    </ellipse>
  </g>
  <text class="blink" x="${W / 2 + 20}" y="212" fill="${C.yellow}" font-size="22" font-weight="900" letter-spacing="4" text-anchor="middle">INSERT COIN ▸ LET'S COLLABORATE</text>
  <text x="${W / 2}" y="244" fill="${C.dim}" font-size="12" letter-spacing="4" text-anchor="middle">DESIGN · BUILD · SHIP · REPEAT</text>
  <rect width="${W}" height="${H}" rx="16" fill="url(#scan)" pointer-events="none"/>
</svg>`;
}

write("hero.svg", hero());
write("player-status.svg", playerStats());
write("quest-log.svg", questLog());
write("game-over.svg", gameOver());
