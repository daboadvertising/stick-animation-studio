// fugates.js — "Generations of This Family Were Born Blue" (the blue Fugates of Troublesome Creek, Kentucky, c.1820-1975): sets & props.
// Drawn in the classic palette; the lamplit grade warms them.
// Sets: fcabin (log-cabin bedroom: quilt bed, oil lamp, doorway right; opts bed (default true), door (x of open doorway, default 1600), night, window),
//   hollow (deep green Kentucky hollow: ridges, creek, cabins with chimney smoke; opts sign (creek sign x), lights 0..1 (lamp-lit windows), dusk,
//   road (dirt road across the foreground), train 0..1 (coal train passes), highway (paved road cut), kids (creek splashers), porch (big porch in front)),
//   gstore (general store: shelves, counter, flour sacks, door with bell), ridge (camera high over the hollow: steep ridges, tiny cabins),
//   vessel (cutaway of a blood vessel: cells drifting like rafts; opts brown 0..1 (share of brown cells), dye 0..1 (blue dye flowing in, cells turn red), worker (enzyme helper)),
//   alaska (snowy northern village: wooden houses, mountains, snow), clinic (1960s Hazard clinic: tiled wall, bench, filing cabinet, door; opt sign),
//   library (night library desk with stacks of journals and a green lamp), delivery (1970s delivery room / hospital nursery; opts glass (nursery window), incubator x).
// Figures: who(g, o, col) draws a picto figure in any skin colour (BLUE / PINK / ink), via a temporary style swap.
//   faceBig(g, x, y, s, pose, mode, f, o, col) big readable face on a coloured head: 'bulge' | 'scream' | 'grin' | 'calm' | 'smile'.
// Props: baby (newborn in a quilt bundle; o.col skin, o.kick, o.front), cloth, flourSack, blueCard, syringe (glowing blue dye), jar (NORMAL / FUGATE marbles),
//   journal (medical journal cover/page), analyser (1960s machine printing a strip), incubator, sign (wooden creek sign), nameBoard, yarn, familyTree,
//   mirror, knitting, pillBottle, outhouse, bus, car, ambulance, blackboard (chain of circles, one crossed out), planeNote (paper aeroplane), clock.
import { E, S, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, clamp, lerp, ease } from '/engine/core.js';
import { picto, pictoHead } from './picto.js';
import { POSES } from '/engine/rig2d.js';
export const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', BLUE = '#3b8fe6', BLUE2 = '#2a6fc0', PINK = '#e8958a', BROWN = '#6b3a22';
const PAPER = '#f4efe4', GREY = '#6f695e', WOOD = '#a0703f', WOOD2 = '#6d4424', LOG = '#9a6a3c', LOG2 = '#7a4f2a', QUILT = ['#d9483b', '#e0b043', '#3f6fb5', '#f3efe0', '#2f6b3a', '#f07a1a'],
  GREEN1 = '#3d6a3a', GREEN2 = '#5b8a4a', GREEN3 = '#7ea65e', TILE = '#e6ecdf', STEEL = '#c9ccc8', STEEL2 = '#9aa0a0';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; path(g, P); g.stroke(); } };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK, font = FONTS.ui) => text(g, s, x, y, { size, color: col, font, weight: 900 });
const sky = (g, cols) => { const gr = g.createLinearGradient(0, -200, 0, 900); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const glow = (g, x, y, r, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, alpha(c, a)); gr.addColorStop(1, alpha(c, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
const ground = (g, gy, c) => { g.fillStyle = c; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); };
const mix = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
export { mix };

// ---------------------------------------------------------------- coloured figures
export function tinted(col, draw) { const st = S(); const old = st.ink; if (col) st.ink = col; try { draw(); } finally { st.ink = old; } }
export function who(g, o, col) { tinted(col, () => picto(g, o)); }
export function faceBig(g, x, y, s, pose, mode = 'bulge', f = 1, o = {}, col = INK) { const P = typeof pose === 'string' ? POSES[pose] : pose; const [hx, hy] = pictoHead({ x, y, s, pose: P, facing: f }); const r = 25 * s; g.save(); g.translate(hx + 2 * s * f, hy);
  circle(g, 0, 0, r * 1.02, col); if (col !== INK) ring(g, 0, 0, r * 1.02, Math.max(3, r * 0.07), INK);
  const ey = -0.12 * r;
  if (mode === 'sing') { g.strokeStyle = '#fdfdfd'; g.lineWidth = r * 0.1; g.lineCap = 'round'; for (const ex of [-0.36, 0.36]) { g.beginPath(); g.arc(ex * r, ey + r * 0.06, r * 0.17, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } }
  else for (const ex of [-0.36, 0.36]) { const er = r * (mode === 'calm' || mode === 'smile' ? 0.22 : 0.31); circle(g, ex * r, ey, er, '#fdfdfd');
    if (mode === 'bulge' || mode === 'scream') { g.strokeStyle = '#d8262a'; g.lineWidth = 2.2 * s / 2; for (const a of [0.3, 1.2, 2.4, 3.4, 4.6, 5.6]) { g.beginPath(); g.moveTo(ex * r + Math.cos(a) * er * 0.95, ey + Math.sin(a) * er * 0.95); g.lineTo(ex * r + Math.cos(a + 0.2) * er * 0.5, ey + Math.sin(a + 0.2) * er * 0.5); g.stroke(); } }
    circle(g, ex * r + (o.look || 0) * er * 0.4, ey + 0.04 * r, r * 0.08, INK); }
  g.fillStyle = '#fdfdfd'; g.strokeStyle = '#fdfdfd'; g.lineCap = 'round';
  if (mode === 'sad') { g.lineWidth = r * 0.08; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * r * 0.62, -r * 0.46); g.lineTo(d * r * 0.2, -r * 0.62); g.stroke(); } }
  if (mode === 'sing') { g.beginPath(); g.ellipse(0, r * 0.46, r * 0.2 + Math.sin((o.t || 0) * 9) * r * 0.03, r * 0.26 + Math.sin((o.t || 0) * 7) * r * 0.05, 0, 0, Math.PI * 2); g.fill(); circle(g, 0, r * 0.52, r * 0.1, '#8a1a1a'); }
  else if (mode === 'scream') { g.beginPath(); g.ellipse(0, r * 0.48, r * 0.24, r * 0.32, 0, 0, Math.PI * 2); g.fill(); circle(g, 0, r * 0.56, r * 0.13, '#8a1a1a'); }
  else if (mode === 'grin') { g.beginPath(); g.moveTo(-r * 0.5, r * 0.28); g.quadraticCurveTo(0, r * 0.95, r * 0.5, r * 0.28); g.closePath(); g.fill(); }
  else if (mode === 'calm' || mode === 'smile') { g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(-r * 0.3, r * 0.36); g.quadraticCurveTo(0, r * (mode === 'smile' ? 0.7 : 0.58), r * 0.3, r * 0.36); g.stroke(); }
  else { g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(-r * 0.18, r * 0.5); g.quadraticCurveTo(0, r * 0.4, r * 0.18, r * 0.5); g.stroke(); }
  if (o.sweat) { const k = ((o.t || 0) * 0.7) % 1; g.fillStyle = '#9fd4ec'; g.beginPath(); g.ellipse(r * 0.9, -r * 0.3 + k * r * 0.8, r * 0.09, r * 0.14, 0, 0, Math.PI * 2); g.fill(); }
  if (o.scarf) { g.fillStyle = o.scarf; g.beginPath(); g.ellipse(-r * 0.05, -r * 0.2, r * 1.12, r * 1.12, 0, Math.PI * 0.95, Math.PI * 2.05); g.lineTo(r * 0.9, r * 0.2); g.lineTo(-r * 1.0, r * 0.2); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = Math.max(3, r * 0.06); g.stroke(); }
  if (o.tears) { g.fillStyle = '#9fd4ec'; for (const ex of [-0.36, 0.36]) { g.beginPath(); g.ellipse(ex * r, ey + r * 0.34, r * 0.06, r * 0.1, 0, 0, Math.PI * 2); g.fill(); } }
  g.restore(); }

// ---------------------------------------------------------------- sets
export function fcabin(g, t, cam, o = {}) { const gy = E.H * 0.8, night = o.night !== false, dx = o.door ?? 1600;
  layer(g, cam, 0.5, (g) => { all(g, '#c99a62');
    for (let y = -300; y < gy; y += 58) { box(g, -600, y, 3200, 50, y % 116 ? LOG : LOG2, 4, 24); for (let x = -500 + (y % 3) * 70; x < 2600; x += 380) seg(g, [[x, y + 14], [x + 90, y + 18]], 3, alpha(INK, 0.25)); }
    if (o.window !== false) { box(g, 300, 170, 260, 230, night ? '#273248' : '#cfe3ea', 8, 4); seg(g, [[430, 170], [430, 400]], 6, INK); seg(g, [[300, 285], [560, 285]], 6, INK); if (night) circle(g, 500, 220, 18, '#fff6d8'); }
    if (dx != null) { box(g, dx - 130, 110, 260, gy - 110, '#3a2a1c', 8, 4); seg(g, [[dx - 130, gy], [dx + 130, gy]], 8, INK); box(g, dx + 130, 110, 40, gy - 110, WOOD, 5, 2); }
    box(g, 840, 260, 200, 14, WOOD2, 4, 2); for (let i = 0; i < 3; i++) box(g, 860 + i * 60, 214, 40, 46, ['#d9c9a6', '#8fb0c4', '#c0603a'][i], 3, 6); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#8a5a32'); for (let x = -400; x < 2600; x += 160) seg(g, [[x, gy + 10], [x + 60, gy + 220]], 3, alpha(INK, 0.3));
    if (o.bed !== false) { const bx = o.bedX ?? 780; box(g, bx - 330, gy - 230, 40, 230, WOOD2, 5, 4); box(g, bx + 290, gy - 170, 40, 170, WOOD2, 5, 4); box(g, bx - 300, gy - 160, 610, 70, WOOD, 6, 6);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) box(g, bx - 300 + i * 76, gy - 186 + j * 34, 76, 34, QUILT[(i + j * 3) % QUILT.length], 3, 2);
      oval(g, bx - 230, gy - 200, 70, 26, '#f6f1e2', 5); }
    const lx = o.lampX ?? 1220, sw = Math.sin(t * 2.2) * 3; box(g, lx - 90, gy - 230, 180, 20, WOOD2, 5, 3); seg(g, [[lx - 70, gy - 210], [lx - 70, gy]], 10, WOOD2); seg(g, [[lx + 70, gy - 210], [lx + 70, gy]], 10, WOOD2);
    glow(g, lx, gy - 300, 520, '#ffd890', 0.55); oval(g, lx, gy - 250, 40, 20, '#c9883a', 5); box(g, lx - 26, gy - 330 + sw * 0.2, 52, 80, alpha('#fff2c4', 0.75), 4, 20); g.fillStyle = '#ffb347'; g.beginPath(); g.ellipse(lx, gy - 296, 8, 16 + sw, 0, 0, Math.PI * 2); g.fill(); });
  return { GY: gy }; }

function cabinHouse(g, x, gy, s, lit = 0, t = 0, smoke = true) { g.save(); g.translate(x, gy); g.scale(s, s);
  box(g, -120, -150, 240, 150, LOG, 5, 2); for (let y = -140; y < 0; y += 28) seg(g, [[-120, y], [120, y]], 3, alpha(LOG2, 0.8)); shape(g, [[-150, -146], [0, -250], [150, -146]], '#5a4a3a', 5);
  box(g, 60, -250, 34, 80, '#8a7a6a', 4, 2); box(g, -30, -90, 50, 90, '#3a2a1c', 4, 2); box(g, -100, -110, 50, 44, lit > 0 ? mix('#4a5a6a', '#ffd36a', lit) : '#4a5a6a', 4, 2);
  if (lit > 0) glow(g, -75, -88, 90, '#ffd36a', 0.5 * lit);
  if (smoke) for (let i = 0; i < 5; i++) { const k = ((t * 0.25 + i / 5) % 1); circle(g, 77 + Math.sin(k * 6 + i) * 16 * k, -270 - k * 220, 14 + k * 26, alpha('#e8e4dc', 0.6 * (1 - k))); }
  g.restore(); }
export function hollow(g, t, cam, o = {}) { const gy = E.H * 0.8, dusk = !!o.dusk, lit = o.lights ?? (dusk ? 1 : 0);
  layer(g, cam, 0.1, (g) => { sky(g, dusk ? ['#f0b98a', '#f6d7a6', '#fbeed2'] : ['#bfe0ea', '#e6f1e2', '#fbf1da']); if (dusk) circle(g, 1500, 420, 90, alpha('#fff0c0', 0.8)); });
  layer(g, cam, 0.25, (g) => { shape(g, [[-600, gy - 60], [-100, 120], [420, 360], [900, 90], [1400, 330], [1900, 60], [2600, 300], [2600, gy], [-600, gy]], '#4f7a52', 6);
    const r = rng(3); for (let i = 0; i < 70; i++) { const x = -500 + r() * 3000, y = 200 + r() * 420; oval(g, x, y, 26, 34, r() > 0.5 ? GREEN1 : GREEN2, 3); } });
  layer(g, cam, 0.5, (g) => { shape(g, [[-600, gy], [-600, 420], [200, 560], [700, 470], [1250, 580], [1800, 450], [2600, 560], [2600, gy]], GREEN2, 6);
    const n = o.cabins ?? 3; for (let i = 0; i < n; i++) cabinHouse(g, 300 + i * 620, 640 + (i % 2) * 30, 0.8, lit, t + i, true);
    if (o.highway) { shape(g, [[1500, 640], [1640, 470], [1900, 470], [1760, 640]], '#9a9a92', 5); seg(g, [[1630, 620], [1820, 490]], 4, '#f3efe0'); } });
  layer(g, cam, 0.8, (g) => { ground(g, gy - 120, GREEN3);
    const wy = gy - 40; g.fillStyle = '#7ec3d6'; g.beginPath(); g.moveTo(-800, wy - 30); for (let x = -800; x <= 2800; x += 80) g.lineTo(x, wy - 30 + Math.sin(x * 0.01 + t * 2) * 8); g.lineTo(2800, wy + 60); g.lineTo(-800, wy + 60); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
    for (let i = 0; i < 12; i++) seg(g, [[-600 + i * 260 + ((t * 60) % 260), wy], [-560 + i * 260 + ((t * 60) % 260), wy]], 4, alpha('#ffffff', 0.8));
    ground(g, gy + 60, '#8a6a3a');
    if (o.road) { box(g, -800, gy + 20, 3600, 60, '#b08a5a', 0, 0); for (let x = -700; x < 2700; x += 200) oval(g, x, gy + 50, 30, 8, alpha('#7a5a3a', 0.6), 0); }
    if (o.sign != null) sign(g, o.sign, gy - 40, 1, o.signText || 'TROUBLESOME CREEK');
    if (o.train) { const k = clamp(o.train); train(g, lerp(-900, 2600, k), gy - 120, 0.9, t); } });
  return { GY: gy }; }
export function ridge(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.1, (g) => { sky(g, ['#bfe0ea', '#e6f1e2', '#fbf1da']); });
  layer(g, cam, 0.3, (g) => { shape(g, [[-600, 1200], [-600, 200], [300, 40], [960, 520], [1620, 40], [2600, 200], [2600, 1200]], GREEN1, 6); const r = rng(9); for (let i = 0; i < 90; i++) { const x = -500 + r() * 3000, y = 100 + r() * 700; if (Math.abs(x - 960) < (y - 300) * 0.9) continue; oval(g, x, y, 24, 30, r() > 0.5 ? '#2f5a32' : GREEN2, 3); } });
  layer(g, cam, 0.6, (g) => { shape(g, [[700, 1200], [900, 700], [1020, 700], [1220, 1200]], GREEN3, 5); seg(g, [[960, 700], [930, 1200]], 14, '#7ec3d6'); for (let i = 0; i < 4; i++) cabinHouse(g, 880 + (i % 2) * 150, 760 + i * 90, 0.28, o.lights || 0, t + i, true); });
  return { GY: gy }; }
export function gstore(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.5, (g) => { all(g, '#e7d3a6'); for (let x = -400; x < 2600; x += 70) seg(g, [[x, -300], [x, gy]], 3, alpha('#c9ad78', 0.8));
    for (let j = 0; j < 3; j++) { box(g, 200, 160 + j * 130, 900, 16, WOOD2, 4, 2); for (let i = 0; i < 11; i++) { const c = ['#d9483b', '#3f6fb5', '#e0b043', '#2f6b3a', '#f3efe0'][(i + j) % 5]; box(g, 220 + i * 80, 100 + j * 130, 52, 60, c, 3, 6); } }
    box(g, 1420, 120, 280, gy - 120, '#3a2a1c', 8, 4); box(g, 1450, 160, 220, 200, '#cfe3ea', 5, 2); lbl(g, 'GENERAL STORE', 1560, 260, 26, INK); circle(g, 1440, 110, 14, '#e0b043'); ring(g, 1440, 110, 14, 4, INK); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#9a6a3c'); box(g, 300, gy - 230, 800, 230, WOOD, 6, 4); box(g, 280, gy - 250, 840, 28, WOOD2, 6, 4); for (let i = 0; i < 3; i++) flourSack(g, 1200 + i * 90, gy, 0.9);
    box(g, 520, gy - 300, 120, 50, '#c9ccc8', 4, 4); });
  return { GY: gy }; }
export function vessel(g, t, cam, o = {}) { const gy = E.H * 0.8, br = o.brown ?? 0, dye = o.dye ?? 0;
  layer(g, cam, 0.4, (g) => { all(g, '#f3c9b8'); const r = rng(4); for (let i = 0; i < 30; i++) oval(g, r() * 2400 - 200, r() * 1200 - 100, 60 + r() * 80, 30 + r() * 30, alpha('#e9a996', 0.6), 0); });
  layer(g, cam, 0.7, (g) => { box(g, -600, 220, 3200, 640, '#f6e2d2', 0, 0); shape(g, [[-600, 220], [2600, 220], [2600, 250], [-600, 250]], '#d98a7a', 4); shape(g, [[-600, 830], [2600, 830], [2600, 860], [-600, 860]], '#d98a7a', 4);
    if (dye > 0) { const k = clamp(dye); const gr = g.createLinearGradient(-600, 0, -600 + k * 3600, 0); gr.addColorStop(0, alpha(BLUE, 0.35)); gr.addColorStop(1, alpha(BLUE, 0)); g.fillStyle = gr; g.fillRect(-600, 250, 3200, 580); }
    const r = rng(11); for (let i = 0; i < 26; i++) { const x0 = r() * 3000 - 500, y = 300 + r() * 480, sp = 60 + r() * 60, x = ((x0 + t * sp) % 3000) - 500; const isB = r() < br; const cured = dye > 0 && x < -600 + dye * 3600; const c = isB && !cured ? BROWN : '#d23a32';
      g.save(); g.translate(x, y); g.rotate(Math.sin(t + i) * 0.3); oval(g, 0, 0, 58, 34, c, 5); oval(g, 0, 0, 30, 14, alpha('#000000', 0.15), 0); g.restore(); }
    if (o.worker) { const wx = 700 + Math.sin(t * 1.5) * 300, wy = 520 + Math.sin(t * 3) * 60; g.save(); g.translate(wx, wy); picto(g, { x: 0, y: 40, s: 0.5, pose: POSES[t % 1 < 0.5 ? 'reach' : 'cheer'], items: ['flatcap'], expr: 'joy', shadow: false, t }); seg(g, [[30, -50], [60, -80]], 8, STEEL2); g.restore(); } });
  return { GY: gy }; }
export function alaska(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.15, (g) => { sky(g, ['#cfe3ea', '#e9f1f2', '#fbf6ea']); shape(g, [[-400, gy], [200, 200], [600, 420], [1100, 150], [1600, 400], [2400, 250], [2600, gy]], '#e9eef0', 6); for (const [x, y] of [[200, 200], [1100, 150]]) shape(g, [[x - 60, y + 90], [x, y], [x + 60, y + 90]], '#ffffff', 4); });
  layer(g, cam, 0.5, (g) => { for (let i = 0; i < 4; i++) { const x = 200 + i * 520; box(g, x, gy - 240, 300, 200, ['#8a5a32', '#6d4424', '#9a6a3c', '#7a4f2a'][i], 6, 2); shape(g, [[x - 30, gy - 236], [x + 150, gy - 330], [x + 330, gy - 236]], '#f4f4f0', 5); box(g, x + 120, gy - 130, 60, 90, '#3a2a1c', 4, 2); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#f4f4f0'); const r = rng(2); for (let i = 0; i < 50; i++) { const y = ((r() * 1200 + t * 60) % 1200) - 100; circle(g, r() * 2200 - 100, y, 4, '#ffffff'); } });
  return { GY: gy }; }
export function clinic(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.5, (g) => { all(g, TILE); for (let y = 0; y < gy; y += 60) seg(g, [[-600, y], [2600, y]], 2, alpha('#b9c4b0', 0.8)); for (let x = -600; x < 2600; x += 60) seg(g, [[x, 380], [x, gy]], 2, alpha('#b9c4b0', 0.8)); box(g, -600, 360, 3200, 20, '#8fa38a', 0, 0);
    box(g, 1400, 130, 260, gy - 130, '#a9b8a2', 8, 4); box(g, 1440, 170, 180, 150, '#dfeef2', 5, 2); lbl(g, o.sign || 'CLINIC', 1530, 360, 28, INK);
    box(g, 160, 180, 360, 160, '#f6f1e2', 5, 4); lbl(g, o.plaque || 'HAZARD, KENTUCKY', 340, 260, (o.plaque || '').length > 16 ? 20 : 26, GREY); circle(g, 900, 180, 46, '#f3efe0'); ring(g, 900, 180, 46, 5, INK); seg(g, [[900, 180], [900, 148]], 4, INK); seg(g, [[900, 180], [922, 190]], 4, INK); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#bfb59a'); if (o.bench !== false) { box(g, 200, gy - 130, 520, 26, WOOD, 5, 4); for (const dx of [230, 690]) seg(g, [[dx, gy - 104], [dx, gy]], 10, WOOD2); }
    if (o.cabinet !== false) { box(g, 1820, gy - 420, 200, 420, '#8a8f84', 6, 4); for (let i = 0; i < 4; i++) box(g, 1836, gy - 404 + i * 100, 168, 86, '#a3a89c', 4, 4); } });
  return { GY: gy }; }
export function library(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.5, (g) => { all(g, '#5a3a2a'); for (let j = 0; j < 5; j++) { box(g, -200, 60 + j * 140, 2600, 14, WOOD2, 3, 0); const r = rng(j + 3); for (let x = -180; x < 2400; x += 34 + r() * 20) box(g, x, 60 + j * 140 - 100 - r() * 20, 28, 100 + r() * 20, ['#7a2f2a', '#2f4f6a', '#3d5a3a', '#8a6a3a', '#5a3a6a'][Math.floor(r() * 5)], 2, 2); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#7a4f2a'); box(g, 400, gy - 240, 1100, 30, WOOD, 6, 4); for (const dx of [440, 1460]) seg(g, [[dx, gy - 210], [dx, gy]], 14, WOOD2);
    for (let i = 0; i < 6; i++) box(g, 520 + (i % 3) * 14, gy - 270 - i * 22, 180, 22, ['#f3efe0', '#e0d6b8', '#d9c9a6'][i % 3], 3, 2); for (let i = 0; i < 4; i++) box(g, 1240 + (i % 2) * 10, gy - 270 - i * 22, 170, 22, ['#e0d6b8', '#f3efe0'][i % 2], 3, 2);
    glow(g, 1060, gy - 330, 360, '#fff0b0', 0.55); seg(g, [[1000, gy - 240], [1000, gy - 330]], 6, '#b9853a'); shape(g, [[940, gy - 330], [1060, gy - 330], [1040, gy - 370], [960, gy - 370]], '#2f6b3a', 4); });
  return { GY: gy }; }
export function delivery(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.5, (g) => { all(g, '#e9efe6'); box(g, -600, 420, 3200, 20, '#9ab2a6', 0, 0); for (let x = -600; x < 2600; x += 80) seg(g, [[x, 440], [x, gy]], 2, alpha('#b9c4b0', 0.8));
    if (o.glass) { box(g, 300, 160, 1300, 420, '#dfeef2', 8, 4); for (let x = 300 + 325; x < 1600; x += 325) seg(g, [[x, 160], [x, 580]], 6, INK); lbl(g, 'NURSERY', 950, 130, 30, GREY); }
    else { box(g, 1500, 120, 260, gy - 120, '#a9b8a2', 8, 4); glow(g, 900, 60, 500, '#fff6d8', 0.5); oval(g, 900, 60, 180, 40, '#f3efe0', 5); }
    lbl(g, '1975', 200, 200, 34, alpha(GREY, 0.0)); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#cfd3c6'); if (o.incubator != null) incubator(g, o.incubator, gy, 1, t, o.babyCol || BLUE); });
  return { GY: gy }; }

// ---------------------------------------------------------------- props
export function baby(g, x, y, s = 1, t = 0, o = {}) { const col = o.col || BLUE; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  const kick = o.kick ? Math.sin(t * 10) : 0, punch = o.kick ? Math.sin(t * 8 + 1) : 0;
  if (o.kick) { for (const sd of [-1, 1]) seg(g, [[sd * 20, 70], [sd * 30 + kick * 10 * sd, 120 + kick * 12]], 16, col); for (const sd of [-1, 1]) seg(g, [[sd * 40, 0], [sd * 70, -40 - punch * 20 * sd]], 14, col); for (const sd of [-1, 1]) circle(g, sd * 72, -46 - punch * 20 * sd, 13, col); }
  shape(g, [[-62, -10], [62, -10], [70, 70], [40, 110], [-40, 110], [-70, 70]], o.blanket || '#f3efe0', 5); for (let i = 0; i < 3; i++) seg(g, [[-50, 20 + i * 26], [50, 14 + i * 26]], 4, alpha(QUILT[i], 0.9));
  circle(g, 0, -52, 46, col); ring(g, 0, -52, 46, 5, INK);
  const crying = o.cry; for (const ex of [-16, 16]) { if (crying) { g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - 8, -58); g.lineTo(ex + 8, -54); g.stroke(); } else circle(g, ex, -58, 6, '#ffffff'); }
  if (crying) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(0, -30, 12 + Math.abs(Math.sin(t * 9)) * 4, 10 + Math.abs(Math.sin(t * 9)) * 6, 0, 0, Math.PI * 2); g.fill(); circle(g, 0, -28, 6, '#8a1a1a'); }
  else { g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-12, -34); g.quadraticCurveTo(0, -24, 12, -34); g.stroke(); }
  g.restore(); }
export function cloth(g, x, y, s = 1, rot = 0, col = '#f6f1e2') { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); shape(g, [[-40, -30], [40, -36], [46, 30], [-36, 34]], col, 4); seg(g, [[-30, -10], [36, -14]], 3, alpha(GREY, 0.5)); g.restore(); }
export function flourSack(g, x, gy, s = 1, label = 'FLOUR') { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-50, 0], [50, 0], [56, -110], [30, -140], [-30, -140], [-56, -110]], '#efe6cf', 5); seg(g, [[-26, -134], [26, -134]], 6, '#b9853a'); lbl(g, label, 0, -60, 22, GREY); g.restore(); }
export function blueCard(g, x, y, s = 1, rot = 0, col = BLUE) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -36, -50, 72, 100, '#ffffff', 5, 8); box(g, -26, -40, 52, 80, col, 0, 6); circle(g, 0, 0, 16, '#ffffff'); g.restore(); }
export function syringe(g, x, y, s = 1, rot = -0.4, fill = 1, t = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); glow(g, 0, 0, 160, BLUE, 0.35 + 0.1 * Math.sin(t * 4));
  box(g, -110, -22, 180, 44, alpha('#ffffff', 0.85), 5, 6); box(g, -106, -18, 172 * clamp(fill), 36, BLUE, 0, 4); seg(g, [[70, 0], [150, 0]], 4, STEEL2); seg(g, [[-110, -30], [-110, 30]], 6, INK); seg(g, [[-110, 0], [-170, 0]], 8, STEEL2); seg(g, [[-170, -22], [-170, 22]], 8, INK);
  for (let i = 1; i < 5; i++) seg(g, [[-110 + i * 36, -22], [-110 + i * 36, -10]], 3, INK); g.restore(); }
export function jar(g, x, gy, s = 1, nBrown = 1, label = 'NORMAL') { g.save(); g.translate(x, gy); g.scale(s, s); const r = rng(label.length + 1); const pts = []; for (let i = 0; i < 26; i++) pts.push([-70 + r() * 140, -20 - r() * 170]);
  pts.forEach(([a, b], i) => oval(g, a, b, 16, 16, i < nBrown ? BROWN : '#d23a32', 3)); box(g, -90, -220, 180, 220, alpha('#dfeef2', 0.35), 6, 20); box(g, -70, -240, 140, 24, '#b9853a', 5, 4); box(g, -70, -110, 140, 46, '#fbf4e2', 4, 4); lbl(g, label, 0, -86, 24); g.restore(); }
export function journal(g, x, y, s = 1, title = ['ARCHIVES OF', 'INTERNAL MEDICINE'], sub = '1964', o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); box(g, -170, -230, 340, 460, o.col || '#2f4f6a', 6, 6); [].concat(title).forEach((l, i) => lbl(g, l, 0, -140 + i * 40, 28, '#f6e7c8')); seg(g, [[-120, -70], [120, -70]], 4, '#e0b043'); if (sub) lbl(g, sub, 0, 150, 34, '#f6e7c8');
  if (o.tree) { const N = [[0, -20], [-60, 30], [60, 30], [-90, 80], [-30, 80], [30, 80], [90, 80]]; seg(g, [[0, -20], [-60, 30]], 3, '#f6e7c8'); seg(g, [[0, -20], [60, 30]], 3, '#f6e7c8'); for (const [a, b] of [[-60, 30], [60, 30]]) { seg(g, [[a, b], [a - 30, 80]], 3, '#f6e7c8'); seg(g, [[a, b], [a + 30, 80]], 3, '#f6e7c8'); } N.forEach(([a, b], i) => circle(g, a, b, 12, [1, 4, 6].includes(i) ? BLUE : '#f6e7c8')); }
  g.restore(); }
export function analyser(g, x, gy, s = 1, t = 0, txt = 'NEGATIVE', k = 1) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -180, -300, 360, 300, '#c9c2a8', 6, 8); box(g, -150, -270, 160, 90, '#2a3a2a', 5, 4); for (let i = 0; i < 3; i++) { circle(g, 70 + i * 40, -230, 14, ['#d9483b', '#e0b043', '#2f6b3a'][i]); ring(g, 70 + i * 40, -230, 14, 3, INK); }
  seg(g, [[-130, -220], [-100, -240], [-70, -200], [-40, -230], [-10, -225]], 3, '#8fe08a'); const len = 200 * clamp(k); box(g, -60, -160, 120, len, '#fbfbf6', 4, 2); if (k > 0.6) lbl(g, txt, 0, -160 + Math.min(len, 120) - 30, 20, RED); g.restore(); }
export function incubator(g, x, gy, s = 1, t = 0, col = BLUE) { g.save(); g.translate(x, gy); g.scale(s, s); for (const dx of [-140, 140]) seg(g, [[dx, 0], [dx, -200]], 10, STEEL2); box(g, -200, -230, 400, 40, STEEL, 5, 6); baby(g, 0, -270, 0.6, t, { col }); box(g, -200, -400, 400, 170, alpha('#dfeef2', 0.35), 6, 30); g.restore(); }
export function sign(g, x, gy, s = 1, txt = 'TROUBLESOME CREEK') { g.save(); g.translate(x, gy); g.scale(s, s); seg(g, [[0, 0], [0, -240]], 14, WOOD2); box(g, -230, -330, 460, 100, '#c9a06a', 6, 4); lbl(g, txt, 0, -280, txt.length > 14 ? 34 : 42); g.restore(); }
export function nameBoard(g, x, y, s = 1, txt = 'FUGATE', col = '#c9a06a') { g.save(); g.translate(x, y); g.scale(s, s); box(g, -110, -34, 220, 68, col, 5, 4); lbl(g, txt, 0, 0, 34); g.restore(); }
export function yarn(g, pts, k = 1, col = RED) { g.save(); g.strokeStyle = col; g.lineWidth = 5; g.lineCap = 'round'; const n = Math.max(1, Math.floor(pts.length * clamp(k))); for (let i = 0; i < n; i++) { const [a, b] = pts[i]; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 80, b[0], b[1]); g.stroke(); } g.restore(); }
export function familyTree(g, x, y, s = 1, k = 1, blueDots = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -420, -260, 840, 520, '#f3eedf', 6, 4); const r = rng(5); const N = []; for (let row = 0; row < 4; row++) for (let i = 0; i <= row * 2; i++) N.push([-(row * 2) * 50 + i * 100, -200 + row * 130]);
  const m = Math.floor(N.length * clamp(k)); for (let i = 1; i < m; i++) { const [a, b] = N[i], [c, d] = N[Math.floor(r() * i)]; g.strokeStyle = alpha(INK, 0.7); g.lineWidth = 3; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 + 40, (b + d) / 2, c, d); g.stroke(); }
  for (let i = 0; i < m; i++) circle(g, N[i][0], N[i][1], 16, i % 3 === 1 && i / N.length < blueDots + 0.01 ? BLUE : '#c9b896'); g.restore(); }
export function mirror(g, x, y, s = 1, col = PINK, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); oval(g, 0, 0, 90, 120, '#b9853a', 8); oval(g, 0, 0, 72, 100, '#dfeef2', 4); g.save(); g.beginPath(); g.ellipse(0, 0, 72, 100, 0, 0, Math.PI * 2); g.clip(); circle(g, 0, 10, 50 * k, col); ring(g, 0, 10, 50 * k, 4, INK); for (const ex of [-17, 17]) circle(g, ex, 2, 8, '#ffffff'); g.restore(); g.restore(); }
export function knitting(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); oval(g, 0, 20, 60, 24, '#d9483b', 4); seg(g, [[-50, -30 + Math.sin(t * 6) * 6], [30, 30]], 5, '#c9ccc8'); seg(g, [[50, -30 - Math.sin(t * 6) * 6], [-30, 30]], 5, '#c9ccc8'); circle(g, 80, 50, 22, '#3f6fb5'); ring(g, 80, 50, 22, 3, INK); g.restore(); }
export function pillBottle(g, x, y, s = 1, label = 'METHYLENE BLUE') { g.save(); g.translate(x, y); g.scale(s, s); box(g, -50, -130, 100, 130, alpha('#c9883a', 0.85), 5, 10); box(g, -56, -160, 112, 36, '#f3efe0', 5, 4); box(g, -44, -96, 88, 50, '#f3efe0', 3, 2); lbl(g, 'M. BLUE', 0, -72, 18, BLUE2); g.restore(); }
export function outhouse(g, x, gy, s = 1, open = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -90, -300, 180, 300, '#9a6a3c', 6, 2); shape(g, [[-110, -296], [0, -360], [110, -296]], '#6d4424', 5); g.save(); g.translate(-80, -280); g.scale(1 - open * 0.8, 1); box(g, 0, 0, 160, 280, '#a0703f', 5, 2); g.restore(); if (!open) { g.save(); g.translate(0, -230); shape(g, [[-10, -16], [8, -18], [12, 0], [0, 14], [-12, 0]], '#3a2a1c', 0); g.restore(); } g.restore(); }
export function car(g, x, gy, s = 1, t = 0, col = '#3f6f8f', o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); const b = Math.sin(t * 14) * (o.bump ? 4 : 0); g.translate(0, b);
  shape(g, [[-220, -50], [-210, -120], [-120, -130], [-70, -200], [90, -200], [140, -130], [220, -120], [230, -50]], col, 6); box(g, -50, -186, 70, 52, '#dfeef2', 4, 4); box(g, 34, -186, 80, 52, '#dfeef2', 4, 4);
  if (o.ambulance) { box(g, -210, -190, 150, 60, '#ffffff', 4, 4); seg(g, [[-150, -176], [-150, -144]], 8, RED); seg(g, [[-166, -160], [-134, -160]], 8, RED); circle(g, 0, -212, 14, Math.sin(t * 12) > 0 ? RED : '#ffd2c8'); ring(g, 0, -212, 14, 3, INK); }
  for (const wx of [-130, 140]) { circle(g, wx, -40, 42, INK); circle(g, wx, -40, 18, '#c9ccc8'); seg(g, [[wx, -40], [wx + Math.cos(t * 12) * 18, -40 + Math.sin(t * 12) * 18]], 4, INK); }
  if (o.mud) for (let i = 0; i < 6; i++) { const k = ((t * 2 + i / 6) % 1); circle(g, -180 - k * 160, -30 - Math.sin(k * 3) * 60, 10 * (1 - k), '#6d4424'); }
  g.restore(); }
export function bus(g, x, gy, s = 1, t = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -320, -260, 640, 220, '#e0b043', 6, 20); for (let i = 0; i < 5; i++) box(g, -290 + i * 110, -230, 90, 70, '#dfeef2', 4, 4); lbl(g, 'LEXINGTON', 0, -130, 30); for (const wx of [-200, 200]) { circle(g, wx, -40, 42, INK); circle(g, wx, -40, 18, '#c9ccc8'); } g.restore(); }
export function train(g, x, gy, s = 1, t = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -150, -220, 300, 180, '#2a2a2a', 6, 8); box(g, 60, -300, 70, 90, '#2a2a2a', 5, 4); for (let i = 0; i < 5; i++) { const k = ((t * 0.8 + i / 5) % 1); circle(g, 95 - k * 200, -310 - k * 160, 20 + k * 30, alpha('#d8d4cc', 0.7 * (1 - k))); }
  for (let c = 1; c < 5; c++) { box(g, -150 - c * 330, -180, 310, 140, '#5a4a3a', 5, 4); shape(g, [[-140 - c * 330, -180], [150 - c * 330, -180], [130 - c * 330, -210], [-120 - c * 330, -210]], '#1a1a1a', 4); for (const wx of [-90, 90]) { circle(g, wx - c * 330, -30, 26, INK); } }
  for (const wx of [-90, 0, 90]) circle(g, wx, -30, 30, INK); g.restore(); }
export function blackboard(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -360, -200, 720, 400, '#2f4a3a', 10, 6); const n = 5; for (let i = 0; i < n; i++) { if (i / n > k) break; const cx = -260 + i * 130; ring(g, cx, 0, 40, 5, '#f3efe0'); if (i < n - 1) seg(g, [[cx + 42, 0], [cx + 88, 0]], 5, '#f3efe0'); if (i === 2 && k > 0.7) { seg(g, [[cx - 40, -40], [cx + 40, 40]], 8, RED); seg(g, [[cx + 40, -40], [cx - 40, 40]], 8, RED); } } g.restore(); }
export function planeNote(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); shape(g, [[-60, -10], [70, 0], [-60, 14], [-40, 0]], '#f6f1e2', 4); seg(g, [[-40, 0], [70, 0]], 3, INK); g.restore(); }
export function clock(g, x, y, r = 50, t = 0, speed = 1) { circle(g, x, y, r, '#f3efe0'); ring(g, x, y, r, 5, INK); const a = t * speed, b = t * speed / 12; seg(g, [[x, y], [x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8]], 4, INK); seg(g, [[x, y], [x + Math.sin(b) * r * 0.5, y - Math.cos(b) * r * 0.5]], 6, INK); }
export function washtub(g, x, gy, s = 1, t = 0) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-160, -150], [160, -150], [130, 0], [-130, 0]], '#9aa0a0', 6); oval(g, 0, -150, 160, 30, '#c9ccc8', 6); oval(g, 0, -150, 140, 22, '#bfe0ea', 0); for (let i = 0; i < 5; i++) { const k = ((t * 1.2 + i / 5) % 1); circle(g, -80 + i * 40, -170 - k * 50, 10 * (1 - k), alpha('#ffffff', 0.8)); } g.restore(); }
export function note(g, x, y, s = 1, lines = [], rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -220, -150, 440, 300, '#f6f1e2', 6, 6); for (let i = 0; i < 5; i++) seg(g, [[-180, -70 + i * 44], [180, -70 + i * 44]], 2, alpha('#8fa3b8', 0.6)); lines.forEach((t, i) => lbl(g, t, 0, -40 + i * 70, 40, INK)); g.restore(); }
