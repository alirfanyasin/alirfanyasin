// Generates the animated "ORBIT" (neon deep-space) SVGs used in README.md.
// Run:  node scripts/build-svg.mjs
// Edit the PROFILE object below to change names, stats, and flight-plan entries.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "assets");
mkdirSync(OUT, { recursive: true });

// ───────────────────────── profile data ─────────────────────────
const PROFILE = {
  name: "IRFAN YASIN",
  displayName: "Irfan Yasin",
  className: "Fullstack Developer",
  roles: ["Fullstack Developer", "Interface Crafter", "API Architect", "Open-source Explorer"],
  tagline: "Building web products end to end, from pixel to pipeline.",
  status: "OPEN TO COLLABORATION",
  quote: ["“Turn ideas into useful", "digital products.”"],
  bars: [
    { label: "FUEL", sub: "coffee", pct: 0.92, from: "#F472B6", to: "#FBBF24", note: "∞" },
    { label: "THRUST", sub: "creativity", pct: 0.84, from: "#A78BFA", to: "#F472B6", note: "84%" },
    { label: "SIGNAL", sub: "focus", pct: 0.78, from: "#5EEAD4", to: "#A78BFA", note: "78%" },
  ],
  stats: [
    ["LEVEL", "99"],
    ["CLASS", "Fullstack"],
    ["ALLIANCE", "Open Source"],
    ["MODE", "Ship & Iterate"],
  ],
  // [name, value 0–100]
  attributes: [
    ["Frontend", 90],
    ["Backend", 82],
    ["Database", 72],
    ["DevOps", 62],
    ["UI / UX", 74],
    ["Problem Solving", 92],
  ],
  flight: [
    { title: "UNDERSTAND", lines: ["Start with the user, the problem,", "and the outcome, not the framework."], gain: "+ CLARITY" },
    { title: "BUILD", lines: ["Ship clean, testable code through", "small and deliberate iterations."], gain: "+ STABILITY" },
    { title: "IMPROVE", lines: ["Measure, learn, and refine until", "the experience feels effortless."], gain: "+ GRACE" },
  ],
  nav: [
    { id: "about", label: "ABOUT", sub: "01 · dossier", color: "#5EEAD4" },
    { id: "stack", label: "STACK", sub: "02 · arsenal", color: "#A78BFA" },
    { id: "projects", label: "PROJECTS", sub: "04 · live repos", color: "#FBBF24" },
    { id: "contact", label: "CONTACT", sub: "05 · open channel", color: "#60A5FA" },
  ],
};

// ───────────────────────── shared bits ─────────────────────────
const C = {
  bg: "#05060F",
  panel: "#0A0D1F",
  line: "#1E2547",
  aqua: "#5EEAD4",
  violet: "#A78BFA",
  pink: "#F472B6",
  amber: "#FBBF24",
  sky: "#60A5FA",
  text: "#E6E9F5",
  dim: "#7C84A8",
};
const SANS = `'Segoe UI','Helvetica Neue',Helvetica,Arial,sans-serif`;
const MONO = `'JetBrains Mono','SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace`;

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
const f = (n) => +n.toFixed(2);

const defs = (W) => `
    <filter id="glow" x="-40%" y="-80%" width="180%" height="260%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="1.4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="haze" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
    <filter id="blur8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
    <linearGradient id="neon" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W / 2}" y2="0" spreadMethod="reflect">
      <stop offset="0" stop-color="${C.aqua}"/>
      <stop offset=".5" stop-color="${C.violet}"/>
      <stop offset="1" stop-color="${C.pink}"/>
      <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="${W} 0" dur="9s" repeatCount="indefinite"/>
    </linearGradient>
    <linearGradient id="rule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.aqua}" stop-opacity="0"/>
      <stop offset=".5" stop-color="${C.violet}" stop-opacity=".9"/>
      <stop offset="1" stop-color="${C.pink}" stop-opacity="0"/>
    </linearGradient>
    <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="1" fill="#fff" opacity=".025"/>
    </pattern>
    <radialGradient id="vignette" cx="50%" cy="50%" r="75%">
      <stop offset="60%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity=".7"/>
    </radialGradient>`;

const baseCss = `
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
    .tw { animation: tw 3s ease-in-out infinite; }
    @keyframes tw { 0%, 100% { opacity: .15; } 50% { opacity: 1; } }
    .blink { animation: blink 1.1s steps(2, start) infinite; }
    @keyframes blink { to { visibility: hidden; } }
    .pulse { animation: pulse 2.4s ease-in-out infinite; }
    @keyframes pulse { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }
    .drift1 { animation: drift1 22s ease-in-out infinite alternate; }
    .drift2 { animation: drift2 28s ease-in-out infinite alternate; }
    @keyframes drift1 { from { transform: translate(0, 0); } to { transform: translate(120px, 30px); } }
    @keyframes drift2 { from { transform: translate(0, 0); } to { transform: translate(-140px, -24px); } }
    .shoot { animation: shoot 9s ease-in infinite; opacity: 0; }
    @keyframes shoot { 0% { transform: translate(0, 0); opacity: 0; } 2% { opacity: 1; } 9% { transform: translate(520px, 210px); opacity: 0; } 100% { transform: translate(520px, 210px); opacity: 0; } }`;

function stars(seed, n, W, H) {
  const r = rng(seed);
  const tints = ["#FFFFFF", "#FFFFFF", "#FFFFFF", C.aqua, C.violet, C.pink];
  return Array.from({ length: n }, () => {
    const x = f(r() * W), y = f(r() * H), rad = f(0.35 + r() * r() * 1.5);
    const dur = f(2 + r() * 4), delay = f(r() * 6);
    const col = tints[Math.floor(r() * tints.length)];
    return `<circle class="tw" cx="${x}" cy="${y}" r="${rad}" fill="${col}" style="animation-duration:${dur}s;animation-delay:-${delay}s"/>`;
  }).join("");
}

const nebula = (W, H) => `
    <g filter="url(#haze)" opacity=".55">
      <ellipse class="drift1" cx="${W * 0.25}" cy="${H * 0.3}" rx="${W * 0.22}" ry="${H * 0.35}" fill="#4C1D95"/>
      <ellipse class="drift2" cx="${W * 0.78}" cy="${H * 0.65}" rx="${W * 0.2}" ry="${H * 0.4}" fill="#0E7490"/>
      <ellipse class="drift1" cx="${W * 0.6}" cy="${H * 0.1}" rx="${W * 0.16}" ry="${H * 0.22}" fill="#9D174D" opacity=".6"/>
    </g>`;

const brackets = (x, y, w, h, s = 22, col = C.aqua) => `
    <g stroke="${col}" stroke-width="2" fill="none" opacity=".85">
      <path d="M${x} ${y + s}V${y}H${x + s}"/><path d="M${x + w - s} ${y}H${x + w}V${y + s}"/>
      <path d="M${x} ${y + h - s}V${y + h}H${x + s}"/><path d="M${x + w - s} ${y + h}H${x + w}V${y + h - s}"/>
    </g>`;

const svgOpen = (W, H, label, extraCss = "", extraDefs = "") => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">
  <defs>${defs(W)}${extraDefs}
  </defs>
  <style>${baseCss}${extraCss}
  </style>
  <rect width="${W}" height="${H}" rx="18" fill="${C.bg}"/>`;

const svgClose = (W, H) => `
  <rect width="${W}" height="${H}" rx="18" fill="url(#scan)"/>
  <rect width="${W}" height="${H}" rx="18" fill="url(#vignette)"/>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="${C.line}"/>
</svg>`;

function write(name, svg) {
  writeFileSync(join(OUT, name), svg.trim() + "\n", "utf8");
  console.log("wrote assets/" + name);
}

// ───────────────────────── hero ─────────────────────────
function hero() {
  const W = 1200, H = 440, px = 905, py = 205, R = 86;
  const horizon = 345;
  // synthwave floor
  const vlines = Array.from({ length: 25 }, (_, i) => {
    const x2 = f(-1400 + i * (4000 / 24));
    return `<line x1="${W / 2}" y1="${horizon}" x2="${x2}" y2="${H}"/>`;
  }).join("");
  const hlines = Array.from({ length: 6 }, (_, i) =>
    `<line x1="0" x2="${W}" y1="${horizon}" y2="${horizon}"><animate attributeName="y1" values="${horizon};${H}" dur="3s" begin="-${f(i * 0.5)}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".6 0 1 1"/><animate attributeName="y2" values="${horizon};${H}" dur="3s" begin="-${f(i * 0.5)}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".6 0 1 1"/></line>`
  ).join("");

  const roleCss = PROFILE.roles.map((_, i) => `.role${i} { animation: role 12s ease-in-out infinite; animation-delay: ${i * 3}s; opacity: 0; }`).join("\n    ");
  const roles = PROFILE.roles.map((r, i) =>
    `<text class="mono role${i}" x="108" y="262" font-size="22" fill="${C.text}">${esc(r)}</text>`).join("");

  const extraDefs = `
    <radialGradient id="planet" cx="35%" cy="30%" r="75%">
      <stop offset="0" stop-color="#E9D5FF"/>
      <stop offset=".35" stop-color="#8B5CF6"/>
      <stop offset=".75" stop-color="#3B0764"/>
      <stop offset="1" stop-color="#0B0420"/>
    </radialGradient>
    <linearGradient id="ring" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.aqua}" stop-opacity=".1"/>
      <stop offset=".5" stop-color="${C.aqua}" stop-opacity=".9"/>
      <stop offset="1" stop-color="${C.pink}" stop-opacity=".2"/>
    </linearGradient>
    <linearGradient id="floorFade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#fff" stop-opacity="1"/>
    </linearGradient>
    <mask id="floorMask"><rect x="0" y="${horizon}" width="${W}" height="${H - horizon}" fill="url(#floorFade)"/></mask>
    <linearGradient id="trail" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/>
    </linearGradient>
    <clipPath id="pclip"><circle cx="${px}" cy="${py}" r="${R}"/></clipPath>
    <clipPath id="back"><rect x="${px - 300}" y="${py - 200}" width="600" height="200"/></clipPath>
    <clipPath id="front"><rect x="${px - 300}" y="${py}" width="600" height="200"/></clipPath>`;

  const extraCss = `
    ${roleCss}
    @keyframes role { 0% { opacity: 0; transform: translateY(10px); } 3% { opacity: 1; transform: none; } 22% { opacity: 1; transform: none; } 25% { opacity: 0; transform: translateY(-10px); } 100% { opacity: 0; } }
    .cta { animation: cta 2.4s ease-in-out infinite; }
    @keyframes cta { 0%, 100% { stroke-opacity: .5; } 50% { stroke-opacity: 1; } }
    .bands { animation: bands 30s linear infinite; }
    @keyframes bands { from { transform: translateX(0); } to { transform: translateX(-200px); } }`;

  const bands = Array.from({ length: 9 }, (_, i) => {
    const y = py - R + 12 + i * 20;
    const op = [0.25, 0.12, 0.3, 0.1, 0.22, 0.15, 0.28, 0.1, 0.2][i];
    return `<path d="M${px - 300} ${y} q50 ${(i % 2 ? 6 : -6)} 100 0 t100 0 t100 0 t100 0 t100 0 t100 0" stroke="${i % 3 === 0 ? C.pink : "#C4B5FD"}" stroke-width="${8 + (i % 3) * 4}" fill="none" opacity="${op}"/>`;
  }).join("");

  const orbit = (rx, ry, rot, dur, col, size, delay = 0) => {
    const d = `M${px - rx} ${py} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 -${rx * 2} 0`;
    return `<g transform="rotate(${rot} ${px} ${py})">
      <path d="${d}" fill="none" stroke="${col}" stroke-opacity=".22" stroke-dasharray="2 6"/>
      <g filter="url(#soft)"><circle r="${size}" fill="${col}"><animateMotion dur="${dur}s" begin="-${delay}s" repeatCount="indefinite" path="${d}"/></circle></g>
    </g>`;
  };

  return `${svgOpen(W, H, `${PROFILE.name}: ${PROFILE.className}. Click to launch the 3D orbit.`, extraCss, extraDefs)}
  ${nebula(W, H)}
  <g>${stars(7, 170, W, horizon)}</g>
  <g class="shoot"><line x1="80" y1="40" x2="200" y2="88" stroke="url(#trail)" stroke-width="2" stroke-linecap="round"/></g>
  <g class="shoot" style="animation-delay:-4.5s;animation-duration:11s"><line x1="430" y1="10" x2="520" y2="46" stroke="url(#trail)" stroke-width="1.5" stroke-linecap="round"/></g>

  <!-- synthwave floor -->
  <g mask="url(#floorMask)" stroke="${C.violet}" stroke-opacity=".55" stroke-width="1">${vlines}${hlines}</g>
  <line x1="0" y1="${horizon}" x2="${W}" y2="${horizon}" stroke="url(#rule)" stroke-width="2" filter="url(#glow)"/>

  <!-- planet system -->
  <circle cx="${px}" cy="${py}" r="${R + 40}" fill="#7C3AED" opacity=".35" filter="url(#blur8)"/>
  ${orbit(220, 70, -12, 14, C.aqua, 4, 3)}
  ${orbit(170, 120, 24, 9, C.pink, 3, 1)}
  <g transform="rotate(-16 ${px} ${py})">
    <g clip-path="url(#back)"><ellipse cx="${px}" cy="${py}" rx="165" ry="30" fill="none" stroke="url(#ring)" stroke-width="10" opacity=".75"/>
      <ellipse cx="${px}" cy="${py}" rx="140" ry="24" fill="none" stroke="${C.violet}" stroke-width="3" opacity=".5"/></g>
  </g>
  <circle cx="${px}" cy="${py}" r="${R}" fill="url(#planet)"/>
  <g clip-path="url(#pclip)"><g class="bands">${bands}</g>
    <circle cx="${px + 30}" cy="${py + 26}" r="${R}" fill="#05060F" opacity=".55" filter="url(#blur8)"/></g>
  <circle cx="${px}" cy="${py}" r="${R}" fill="none" stroke="${C.aqua}" stroke-opacity=".6" stroke-width="2" filter="url(#glow)"/>
  <g transform="rotate(-16 ${px} ${py})">
    <g clip-path="url(#front)"><ellipse cx="${px}" cy="${py}" rx="165" ry="30" fill="none" stroke="url(#ring)" stroke-width="10" opacity=".9"/>
      <ellipse cx="${px}" cy="${py}" rx="140" ry="24" fill="none" stroke="${C.violet}" stroke-width="3" opacity=".6"/></g>
  </g>
  ${orbit(260, 46, 8, 20, C.amber, 5, 8)}

  <!-- a little ship cruising past -->
  <g filter="url(#soft)">
    <g>
      <path d="M-6 0L-46 -2.5L-46 2.5Z" fill="${C.pink}" opacity=".55"><animate attributeName="opacity" values=".35;.75;.35" dur=".25s" repeatCount="indefinite"/></path>
      <path d="M-4 -3L-14 -5L-14 5L-4 3Z" fill="${C.pink}"/>
      <path d="M14 0L-6 -5L-10 -13L-2 -13L4 -4L-4 0L4 4L-2 13L-10 13L-6 5Z" fill="#D5DCF5"/>
      <path d="M14 0L-8 -4L-8 4Z" fill="#E6E9F5"/>
      <ellipse cx="4" cy="0" rx="4" ry="2" fill="${C.aqua}"/>
      <animateMotion dur="12s" repeatCount="indefinite" rotate="auto" path="M-60 80 C 260 30, 520 75, 700 45 S 1080 15, 1280 70"/>
    </g>
  </g>

  <!-- text -->
  <g class="mono" font-size="13" letter-spacing="3">
    <circle class="pulse" cx="86" cy="106" r="5" fill="${C.aqua}" filter="url(#soft)"/>
    <text x="102" y="111" fill="${C.aqua}">INCOMING TRANSMISSION</text>
    <text x="${W - 40}" y="46" text-anchor="end" fill="${C.dim}" font-size="11">SYS.ORBIT v3 · SECTOR 0x1F · ONLINE</text>
  </g>
  <text class="sans" x="80" y="196" font-size="76" font-weight="800" letter-spacing="3" fill="url(#neon)" filter="url(#soft)">${esc(PROFILE.name)}</text>
  <text class="mono" x="82" y="262" font-size="22" fill="${C.pink}">&gt;</text>
  ${roles}
  <text class="sans" x="82" y="298" font-size="17" fill="${C.dim}">${esc(PROFILE.tagline)}</text>

  <g>
    <rect class="cta" x="80" y="318" width="262" height="44" rx="22" fill="${C.panel}" stroke="${C.aqua}" stroke-width="1.6" filter="url(#soft)"/>
    <text class="mono" x="211" y="345" text-anchor="middle" font-size="14" font-weight="700" letter-spacing="3" fill="${C.text}">▶ LAUNCH 3D ORBIT</text>
    <text class="mono" x="360" y="345" font-size="12" fill="${C.dim}" letter-spacing="1">click the banner<tspan class="blink" fill="${C.aqua}"> █</tspan></text>
  </g>
  ${brackets(20, 20, W - 40, H - 40)}
${svgClose(W, H)}`;
}

// ───────────────────────── status / dossier ─────────────────────────
function status() {
  const W = 1200, H = 470;
  const cx1 = 210;
  const hex = (cx, cy, r) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${f(cx + Math.cos(a) * r)},${f(cy + Math.sin(a) * r)}`;
    }).join(" ");

  // telemetry bars
  const bx = 450, bw = 300;
  const bars = PROFILE.bars.map((b, i) => {
    const y = 132 + i * 62;
    return `
    <linearGradient id="bar${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${b.from}"/><stop offset="1" stop-color="${b.to}"/></linearGradient>
    <text class="mono" x="${bx}" y="${y}" font-size="13" font-weight="700" letter-spacing="2" fill="${C.text}">${b.label}<tspan fill="${C.dim}" font-weight="400" letter-spacing="0">  // ${esc(b.sub)}</tspan></text>
    <text class="mono" x="${bx + bw}" y="${y}" text-anchor="end" font-size="13" fill="${b.to}">${esc(b.note)}</text>
    <rect x="${bx}" y="${y + 10}" width="${bw}" height="12" rx="6" fill="${C.line}"/>
    <rect class="fill" style="animation-delay:${0.2 + i * 0.25}s" x="${bx}" y="${y + 10}" width="${f(bw * b.pct)}" height="12" rx="6" fill="url(#bar${i})" filter="url(#soft)"/>
    ${Array.from({ length: 10 }, (_, k) => `<rect x="${bx + (bw / 10) * (k + 1) - 1}" y="${y + 10}" width="2" height="12" fill="${C.bg}" opacity=".5"/>`).join("")}`;
  }).join("");

  const stats = PROFILE.stats.map(([k, v], i) => {
    const x = bx + (i % 2) * 160, y = 330 + Math.floor(i / 2) * 58;
    return `<rect x="${x}" y="${y}" width="150" height="48" rx="10" fill="${C.panel}" stroke="${C.line}"/>
    <text class="mono" x="${x + 14}" y="${y + 19}" font-size="10" letter-spacing="2" fill="${C.dim}">${k}</text>
    <text class="sans" x="${x + 14}" y="${y + 38}" font-size="15" font-weight="700" fill="${C.text}">${esc(v)}</text>`;
  }).join("");

  // radar
  const rx = 1022, ry = 268, rr = 96, n = PROFILE.attributes.length;
  const pt = (i, s) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [f(rx + Math.cos(a) * rr * s), f(ry + Math.sin(a) * rr * s)];
  };
  const rings = [0.25, 0.5, 0.75, 1].map((s) =>
    `<polygon points="${Array.from({ length: n }, (_, i) => pt(i, s).join(",")).join(" ")}" fill="none" stroke="${C.line}"/>`).join("");
  const spokes = Array.from({ length: n }, (_, i) => `<line x1="${rx}" y1="${ry}" x2="${pt(i, 1)[0]}" y2="${pt(i, 1)[1]}" stroke="${C.line}"/>`).join("");
  const poly = PROFILE.attributes.map(([, v], i) => pt(i, v / 100).join(",")).join(" ");
  const dots = PROFILE.attributes.map(([, v], i) => {
    const [x, y] = pt(i, v / 100);
    return `<circle cx="${x}" cy="${y}" r="4" fill="${C.aqua}" filter="url(#soft)"/>`;
  }).join("");
  const labels = PROFILE.attributes.map(([name, v], i) => {
    const [x, y] = pt(i, 1.22);
    const anchor = Math.abs(x - rx) < 10 ? "middle" : x > rx ? "start" : "end";
    return `<text class="mono" x="${x}" y="${y + 4}" text-anchor="${anchor}" font-size="10.5" fill="${C.dim}">${esc(name)} <tspan fill="${C.aqua}">${v}</tspan></text>`;
  }).join("");

  const extraCss = `
    .fill { transform-box: fill-box; transform-origin: left center; animation: grow 1.6s cubic-bezier(.2,.8,.2,1) both; }
    @keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
    .chip { animation: pulse 1.8s ease-in-out infinite; }
    .radar { animation: radar 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes radar { 0%, 100% { opacity: .75; } 50% { opacity: 1; } }`;

  const extraDefs = `
    <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.aqua}" stop-opacity="0"/><stop offset="1" stop-color="${C.aqua}" stop-opacity=".45"/>
    </linearGradient>
    <linearGradient id="emblem" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${C.aqua}"/><stop offset=".5" stop-color="${C.violet}"/><stop offset="1" stop-color="${C.pink}"/>
    </linearGradient>`;

  return `${svgOpen(W, H, `Mission dossier: ${PROFILE.displayName}, ${PROFILE.className}, ${PROFILE.status.toLowerCase()}.`, extraCss, extraDefs)}
  ${nebula(W, H)}
  <g opacity=".7">${stars(21, 90, W, H)}</g>

  <!-- header -->
  <rect x="24" y="24" width="${W - 48}" height="44" rx="10" fill="${C.panel}" stroke="${C.line}"/>
  <text class="mono" x="44" y="52" font-size="13" letter-spacing="3" fill="${C.text}">▣ MISSION DOSSIER <tspan fill="${C.dim}">· CREW #001 · CLEARANCE: PUBLIC</tspan></text>
  <circle class="pulse" cx="${W - 92}" cy="46" r="5" fill="#34D399" filter="url(#soft)"/>
  <text class="mono" x="${W - 80}" y="51" font-size="12" letter-spacing="2" fill="#34D399">LIVE</text>

  <!-- identity -->
  <g>
    <polygon points="${hex(cx1, 172, 74)}" fill="${C.panel}" stroke="url(#emblem)" stroke-width="2.5" filter="url(#soft)"/>
    <circle cx="${cx1}" cy="172" r="92" fill="none" stroke="${C.violet}" stroke-opacity=".5" stroke-dasharray="3 9">
      <animateTransform attributeName="transform" type="rotate" from="0 ${cx1} 172" to="360 ${cx1} 172" dur="40s" repeatCount="indefinite"/></circle>
    <circle r="4" fill="${C.pink}" filter="url(#soft)"><animateMotion dur="6s" repeatCount="indefinite" path="M${cx1 - 92} 172a92 92 0 1 0 184 0a92 92 0 1 0 -184 0"/></circle>
    <text class="sans" x="${cx1}" y="190" text-anchor="middle" font-size="50" font-weight="800" fill="url(#neon)">IY</text>
    <text class="sans" x="${cx1}" y="300" text-anchor="middle" font-size="28" font-weight="800" fill="${C.text}">${esc(PROFILE.displayName)}</text>
    <text class="mono" x="${cx1}" y="326" text-anchor="middle" font-size="13" letter-spacing="2" fill="${C.aqua}">${esc(PROFILE.className.toUpperCase())}</text>
    <rect class="chip" x="${cx1 - 120}" y="342" width="240" height="30" rx="15" fill="#052E2B" stroke="#34D399"/>
    <circle cx="${cx1 - 98}" cy="357" r="4" fill="#34D399"/>
    <text class="mono" x="${cx1 + 8}" y="361" text-anchor="middle" font-size="11" letter-spacing="2" fill="#6EE7B7">${esc(PROFILE.status)}</text>
    <text class="sans" x="${cx1}" y="404" text-anchor="middle" font-size="15" font-style="italic" fill="${C.dim}">${esc(PROFILE.quote[0])}</text>
    <text class="sans" x="${cx1}" y="425" text-anchor="middle" font-size="15" font-style="italic" fill="${C.dim}">${esc(PROFILE.quote[1])}</text>
  </g>

  <line x1="410" y1="100" x2="410" y2="440" stroke="${C.line}"/>
  <line x1="800" y1="100" x2="800" y2="440" stroke="${C.line}"/>

  <!-- telemetry -->
  <text class="mono" x="${bx}" y="104" font-size="11" letter-spacing="3" fill="${C.violet}">◇ TELEMETRY</text>
  ${bars}
  <text class="mono" x="${bx}" y="318" font-size="11" letter-spacing="3" fill="${C.violet}">◇ CORE STATS</text>
  ${stats}

  <!-- radar -->
  <text class="mono" x="830" y="104" font-size="11" letter-spacing="3" fill="${C.violet}">◇ SKILL RADAR</text>
  ${rings}${spokes}
  <path d="M${rx} ${ry}L${rx + rr} ${ry - 40}A${rr} ${rr} 0 0 1 ${rx + rr} ${ry}Z" fill="url(#sweep)">
    <animateTransform attributeName="transform" type="rotate" from="0 ${rx} ${ry}" to="360 ${rx} ${ry}" dur="5s" repeatCount="indefinite"/></path>
  <polygon class="radar" points="${poly}" fill="${C.violet}" fill-opacity=".25" stroke="${C.aqua}" stroke-width="2" filter="url(#soft)"/>
  ${dots}${labels}
${svgClose(W, H)}`;
}

// ───────────────────────── flight plan (chronicle) ─────────────────────────
function chronicle() {
  const W = 1200, H = 370;
  const nodes = [[200, 170], [600, 120], [1000, 170]];
  const cols = [C.aqua, C.violet, C.pink];
  const d = `M20 250 C110 250 140 170 200 170 S480 120 600 120 S880 170 1000 170 S1130 120 1180 90`;

  const blocks = PROFILE.flight.map((s, i) => {
    const [x, y] = nodes[i];
    const ty = y + 58;
    return `
    <circle cx="${x}" cy="${y}" r="26" fill="${cols[i]}" opacity=".18" filter="url(#blur8)"/>
    <circle cx="${x}" cy="${y}" r="16" fill="${C.bg}" stroke="${cols[i]}" stroke-width="2"/>
    <circle cx="${x}" cy="${y}" r="16" fill="none" stroke="${cols[i]}">
      <animate attributeName="r" values="16;34" dur="2.4s" begin="${i * 0.8}s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values=".9;0" dur="2.4s" begin="${i * 0.8}s" repeatCount="indefinite"/></circle>
    <text class="mono" x="${x}" y="${y + 5}" text-anchor="middle" font-size="12" font-weight="700" fill="${cols[i]}">0${i + 1}</text>
    <text class="sans" x="${x}" y="${ty}" text-anchor="middle" font-size="22" font-weight="800" letter-spacing="4" fill="${C.text}">${s.title}</text>
    <text class="sans" x="${x}" y="${ty + 26}" text-anchor="middle" font-size="14" fill="${C.dim}">${esc(s.lines[0])}</text>
    <text class="sans" x="${x}" y="${ty + 46}" text-anchor="middle" font-size="14" fill="${C.dim}">${esc(s.lines[1])}</text>
    <rect x="${x - 58}" y="${ty + 60}" width="116" height="24" rx="12" fill="none" stroke="${cols[i]}" stroke-opacity=".6"/>
    <text class="mono" x="${x}" y="${ty + 76}" text-anchor="middle" font-size="11" letter-spacing="2" fill="${cols[i]}">${s.gain}</text>`;
  }).join("");

  const extraCss = `
    .flow { animation: flow 1.2s linear infinite; }
    @keyframes flow { to { stroke-dashoffset: -32; } }`;
  const extraDefs = `
    <linearGradient id="path" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.aqua}"/><stop offset=".5" stop-color="${C.violet}"/><stop offset="1" stop-color="${C.pink}"/>
    </linearGradient>
    <linearGradient id="tail" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="${C.aqua}"/><stop offset="1" stop-color="${C.aqua}" stop-opacity="0"/>
    </linearGradient>`;

  return `${svgOpen(W, H, "Flight plan: 01 Understand, 02 Build, 03 Improve.", extraCss, extraDefs)}
  ${nebula(W, H)}
  <g opacity=".8">${stars(33, 80, W, H)}</g>
  <text class="mono" x="40" y="54" font-size="13" letter-spacing="3" fill="${C.aqua}">◇ FLIGHT PLAN <tspan fill="${C.dim}">// how every mission runs</tspan></text>
  <text class="mono" x="${W - 40}" y="54" text-anchor="end" font-size="11" letter-spacing="2" fill="${C.dim}">ETA: ALWAYS SHIPPING</text>
  <path d="${d}" fill="none" stroke="url(#path)" stroke-opacity=".25" stroke-width="6" filter="url(#blur8)"/>
  <path class="flow" d="${d}" fill="none" stroke="url(#path)" stroke-width="2" stroke-dasharray="10 6"/>
  <g filter="url(#soft)">
    <path d="M0 0L-70 -3L-70 3Z" fill="url(#tail)"/>
    <circle r="5" fill="#fff"/>
    <animateMotion dur="8s" repeatCount="indefinite" rotate="auto" path="${d}"/>
  </g>
  ${blocks}
${svgClose(W, H)}`;
}

// ───────────────────────── footer ─────────────────────────
function footer() {
  const W = 1200, H = 250;
  const wave = (amp, period, y) => {
    let d = `M-${period} ${y}`;
    for (let x = -period; x <= W + period * 2; x += period / 2) d += ` q${period / 4} ${x % period === 0 ? -amp * 2 : amp * 2} ${period / 2} 0`;
    return d;
  };
  const waves = [
    [12, 160, 92, C.aqua, 6, 0.8],
    [18, 220, 92, C.violet, 9, 0.6],
    [8, 120, 92, C.pink, 4.5, 0.7],
  ].map(([amp, period, y, col, dur, op]) =>
    `<path d="${wave(amp, period, y)}" fill="none" stroke="${col}" stroke-width="1.6" opacity="${op}">
      <animateTransform attributeName="transform" type="translate" from="0 0" to="-${period} 0" dur="${dur}s" repeatCount="indefinite"/></path>`).join("");

  const extraDefs = `
    <radialGradient id="world" cx="50%" cy="0%" r="60%">
      <stop offset="0" stop-color="#1E1B4B"/><stop offset="1" stop-color="${C.bg}"/>
    </radialGradient>`;

  return `${svgOpen(W, H, "End of transmission. Open a channel on GitHub.", "", extraDefs)}
  <g opacity=".8">${stars(55, 70, W, 150)}</g>
  <g opacity=".5" filter="url(#soft)">${waves}</g>
  <ellipse cx="${W / 2}" cy="${H + 520}" rx="900" ry="640" fill="url(#world)"/>
  <ellipse cx="${W / 2}" cy="${H + 520}" rx="900" ry="640" fill="none" stroke="${C.aqua}" stroke-width="2" filter="url(#glow)" opacity=".8"/>
  <ellipse cx="${W / 2}" cy="${H + 520}" rx="910" ry="650" fill="none" stroke="${C.violet}" stroke-width="10" opacity=".25" filter="url(#blur8)"/>
  <text class="mono" x="${W / 2}" y="60" text-anchor="middle" font-size="12" letter-spacing="6" fill="${C.dim}">— END OF TRANSMISSION —</text>
  <text class="sans" x="${W / 2}" y="140" text-anchor="middle" font-size="40" font-weight="800" letter-spacing="2" fill="url(#neon)" filter="url(#soft)">Thanks for tuning in, traveler.</text>
  <text class="mono" x="${W / 2}" y="180" text-anchor="middle" font-size="14" letter-spacing="2" fill="${C.text}">▶ open a channel · github.com/alirfanyasin<tspan class="blink" fill="${C.aqua}"> █</tspan></text>
  ${brackets(20, 20, W - 40, H - 40, 18, C.violet)}
${svgClose(W, H)}`;
}

// ───────────────────────── nav buttons ─────────────────────────
function navButton({ id, label, sub, color }, i) {
  const W = 290, H = 84;
  const extraDefs = `
    <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="pl" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${color}"/><stop offset="1" stop-color="#0B0420"/></radialGradient>`;
  const extraCss = `
    .sweep { animation: sweep 4s ease-in-out infinite; animation-delay: ${i * 0.6}s; }
    @keyframes sweep { 0% { transform: translateX(-160px); } 60%, 100% { transform: translateX(${W + 40}px); } }
    .edge { animation: edge 2.6s ease-in-out infinite; animation-delay: ${i * 0.4}s; }
    @keyframes edge { 0%, 100% { stroke-opacity: .35; } 50% { stroke-opacity: 1; } }`;
  const cx = 46, cy = H / 2;
  const orbitPath = `M${cx - 28} ${cy} a28 10 0 1 0 56 0 a28 10 0 1 0 -56 0`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}: ${esc(sub)}">
  <defs>${defs(W)}${extraDefs}
    <clipPath id="clip"><rect width="${W}" height="${H}" rx="16"/></clipPath>
  </defs>
  <style>${baseCss}${extraCss}
  </style>
  <g clip-path="url(#clip)">
    <rect width="${W}" height="${H}" fill="${C.panel}"/>
    <circle cx="${cx}" cy="${cy}" r="40" fill="${color}" opacity=".18" filter="url(#blur8)"/>
    ${stars(100 + i, 18, W, H)}
    <rect class="sweep" x="0" y="0" width="120" height="${H}" fill="url(#shine)"/>
  </g>
  <rect class="edge" x="1" y="1" width="${W - 2}" height="${H - 2}" rx="15" fill="none" stroke="${color}" stroke-width="1.5"/>
  <path d="${orbitPath}" fill="none" stroke="${color}" stroke-opacity=".4" transform="rotate(-18 ${cx} ${cy})"/>
  <circle cx="${cx}" cy="${cy}" r="13" fill="url(#pl)"/>
  <g transform="rotate(-18 ${cx} ${cy})"><circle r="3" fill="#fff" filter="url(#soft)"><animateMotion dur="${3 + i * 0.5}s" repeatCount="indefinite" path="${orbitPath}"/></circle></g>
  <text class="sans" x="92" y="40" font-size="20" font-weight="800" letter-spacing="3" fill="${C.text}">${label}</text>
  <text class="mono" x="92" y="60" font-size="11" letter-spacing="1" fill="${color}">${esc(sub)}</text>
  <text class="mono pulse" x="${W - 22}" y="${cy + 6}" text-anchor="end" font-size="18" fill="${color}">↗</text>
</svg>`;
}

write("hero.svg", hero());
write("status.svg", status());
write("chronicle.svg", chronicle());
write("footer.svg", footer());
PROFILE.nav.forEach((n, i) => write(`nav-${n.id}.svg`, navButton(n, i)));
