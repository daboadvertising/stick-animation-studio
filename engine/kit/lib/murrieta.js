// murrieta.js — "They Toured an Outlaw's Head in a Jar for $1" (Joaquin Murrieta, the California Rangers, 1853-1906): sets & props.
// Drawn in the classic palette; the lamplit grade warms them. No gore: the head is a plain StickSense head (white circle, thick outline,
// moustache) floating in amber liquid; the hand is a simple three-fingered mitten shape.
// Sets:
//   exhibit   — 1853 San Francisco exhibit room: plank walls, striped canvas bunting, oil lamps, a draped table in the middle.
//               opts sign (painted board text, default 'THE HEAD OF THE RENOWNED JOAQUIN'; false = none), table (default true), crowd 0..1 (heads in the foreground).
//   goldriver — Gold Rush river in the Sierra foothills: pine hills, river, miners' tents, a sluice. opts tents (default true), water (river level 0..1, default 0.5).
//   cantua    — dry golden Coast Range hills at dawn with a creek and scrub oaks. opts camp (blankets, tethered horses, thin smoke), dawn (default true).
//   anatomy   — Dr Jordan's Pacific Museum of Anatomy and Science: shelves of specimen jars, gas lamps, sign. opts broken 0..1 (1906: tilted shelves, shards,
//               orange fire glow at the windows), sign (default 'PACIFIC MUSEUM OF ANATOMY').
//   gunshop   — 1850s San Francisco gun shop: rifle racks, counter, window. opts sign.
//   sf1906    — San Francisco skyline at dawn, 18 April 1906; opts shake 0..1 (buildings sway with t), fire 0..1 (smoke and glow).
//   chamber   — 1853 California legislature: panelled hall, desks, speaker's dais, tall windows.
// Props: headJar (o.eyes 'wide'|'shut'|'side', o.lid, o.glow, o.wax (nose slides off: wax fake)), handJar, cloth (drape over a jar; k 0..1 lifted),
//   showSign, tinBox, dollar, crate (k nailed), actPaper (JOAQUIN x5), reward ($ amount), handbill (one word), affidavit (stack n), plaque,
//   chalk (board with text), priceTag, novel (Ridge's book), mask (Zorro-style mask over a head at x,y), cape, smokePuffs, shards, priceBoard.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, clamp, lerp, ease } from '/engine/core.js';
export const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', GOLD = '#e0b043';
const PLANK = '#d9b98a', PLANK2 = '#c4a171', WOOD = '#a0703f', WOOD2 = '#6d4424', SAND = '#e9cf9c', SAND2 = '#dcb880', SKY = '#cfe6ea',
  PARCH = '#f2e3bd', PARCH2 = '#e0c992', GREEN = '#7d9a5a', GREEN2 = '#5c7a44', PINE = '#4f7050', GOLDH = '#e2c27a', GOLDH2 = '#cfa860',
  CANVAS = '#eadcbc', CANVAS2 = '#d6c59c', GREY = '#6f695e', CREAM = '#fbf4e2', GLASS = 'rgba(214,234,230,0.30)', AMBER = 'rgba(226,170,72,0.55)', WATER = '#8fbcc4';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; path(g, P); g.stroke(); } };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK, font = FONTS.ui) => text(g, s, x, y, { size, color: col, font, weight: 900 });
const serif = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.serif || FONTS.ui, weight: 700 });
export const glow = (g, x, y, r, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, alpha(c, a)); gr.addColorStop(1, alpha(c, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
const ground = (g, gy, c) => { g.fillStyle = c; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); };
const sky = (g, cols, y0 = -200, y1 = 900) => { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const cloud = (g, x, y, s, c = '#fff6e6') => { for (const [dx, dy, r] of [[0, 0, 50], [50, -20, 60], [110, 0, 48]]) circle(g, x + dx * s, y + dy * s, r * s, alpha(c, 0.9)); };
const lamp = (g, x, y, s = 1) => { glow(g, x, y + 40 * s, 220 * s, '#ffd98a', 0.45); seg(g, [[x, y - 60 * s], [x, y]], 4 * s, INK); oval(g, x, y + 40 * s, 30 * s, 40 * s, 'rgba(255,236,180,0.85)', 5 * s); box(g, x - 34 * s, y + 70 * s, 68 * s, 18 * s, '#b58a3a', 4 * s, 4 * s); };

// ---------------------------------------------------------------- the head in the jar (the whole video hangs on this prop)
// x, y = centre of the jar body. s = 1 -> jar ~260 px tall.
export function headJar(g, x, y, s = 1, o = {}) { const t = o.t || 0; g.save(); g.translate(x, y); g.scale(s, s);
  if (o.glow) glow(g, 0, 0, 260, '#ffe2a0', 0.5 * o.glow);
  box(g, -110, -120, 220, 250, GLASS, 0, 30);
  g.save(); rr(g, -104, -114, 208, 238, 26); g.clip(); g.fillStyle = AMBER; g.fillRect(-110, -90 + Math.sin(t * 2) * 3, 220, 240);
  for (let i = 0; i < 6; i++) { const u = ((t * 0.25 + i / 6) % 1); circle(g, -70 + (i * 37) % 140, 110 - u * 200, 4 + (i % 3) * 2, 'rgba(255,248,220,0.7)'); }
  // the head: plain StickSense head, slight bob
  const hb = Math.sin(t * 1.6) * 4; g.translate(0, 6 + hb); g.rotate(o.tilt ?? Math.sin(t * 0.9) * 0.05);
  circle(g, 0, 0, 72, '#fdfdfd'); ring(g, 0, 0, 72, 9, INK);
  const ey = -12, eyes = o.eyes || 'wide';
  for (const ex of [-26, 26]) { if (eyes === 'shut') { seg(g, [[ex - 12, ey], [ex + 12, ey]], 6, INK); continue; }
    circle(g, ex, ey, 17, '#ffffff'); ring(g, ex, ey, 17, 4, INK); circle(g, ex + (eyes === 'side' ? 7 : 0), ey + 2, 7, INK); }
  // moustache (droops) + small mouth
  g.fillStyle = INK; g.beginPath(); g.moveTo(-34, 30); g.quadraticCurveTo(-16, 14, 0, 22); g.quadraticCurveTo(16, 14, 34, 30); g.quadraticCurveTo(16, 26, 0, 30); g.quadraticCurveTo(-16, 26, -34, 30); g.fill();
  oval(g, 0, 44, 9, 6, '#3a1a14', 0);
  if (o.wax) { const k = clamp(o.wax); g.save(); g.translate(0, 8 + k * 90); g.rotate(k * 1.2); oval(g, 0, 0, 10, 14, '#f3e3cc', 4); g.restore(); if (k > 0) oval(g, 0, 8, 9, 11, '#e8cfa8', 0); }
  g.restore();
  // glass rim, shine, lid
  g.strokeStyle = INK; g.lineWidth = 7; rr(g, -110, -120, 220, 250, 30); g.stroke();
  seg(g, [[-78, -90], [-78, 60]], 9, 'rgba(255,255,255,0.65)'); seg(g, [[-60, -96], [-60, -40]], 5, 'rgba(255,255,255,0.55)');
  if (o.lid !== false) { box(g, -96, -150, 192, 34, o.waxLid ? '#b5523f' : '#8a6a44', 6, 8); box(g, -70, -166, 140, 20, '#6d4424', 5, 6); }
  g.restore(); }
// the hand jar: smaller, a three-fingered hand (no wound shown)
export function handJar(g, x, y, s = 1, o = {}) { const t = o.t || 0; g.save(); g.translate(x, y); g.scale(s, s);
  box(g, -70, -80, 140, 170, GLASS, 0, 22); g.save(); rr(g, -64, -74, 128, 158, 18); g.clip(); g.fillStyle = AMBER; g.fillRect(-70, -58, 140, 160); g.restore();
  g.save(); g.translate(0, 18 + Math.sin(t * 1.4) * 3); g.rotate(-0.15);
  box(g, -26, -10, 52, 56, '#fdfdfd', 6, 18); for (const [dx, h] of [[-18, 50], [0, 60], [18, 52]]) box(g, dx - 8, -10 - h, 16, h + 10, '#fdfdfd', 5, 8); box(g, 18, 6, 34, 16, '#fdfdfd', 5, 8); g.restore();
  g.strokeStyle = INK; g.lineWidth = 6; rr(g, -70, -80, 140, 170, 22); g.stroke(); seg(g, [[-48, -56], [-48, 40]], 7, 'rgba(255,255,255,0.6)');
  box(g, -60, -104, 120, 26, '#8a6a44', 5, 6); g.restore(); }
// a cloth over a jar; k = 0 covering, 1 whipped off (moves up-right and away)
export function cloth(g, x, y, s = 1, k = 0, col = '#c4463a') { if (k >= 1) return; g.save(); g.translate(x + k * 260 * s, y - k * 220 * s); g.rotate(k * 0.9); g.scale(s * (1 - k * 0.4), s);
  g.globalAlpha = 1 - clamp((k - 0.7) / 0.3); shape(g, [[-130, 140], [-120, -150], [-60, -186], [60, -186], [120, -150], [130, 140], [90, 120], [40, 146], [-10, 118], [-60, 146]], col, 6);
  for (const dx of [-60, 0, 60]) seg(g, [[dx, -170], [dx * 1.2, 120]], 4, alpha('#7a2a22', 0.6)); g.restore(); }
export function showSign(g, x, y, s = 1, lines = ['THE HEAD OF THE', 'RENOWNED JOAQUIN'], o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  const w = o.w || 620, h = 60 + lines.length * 62; box(g, -w / 2, -h / 2, w, h, '#f6e7c4', 7, 6); g.strokeStyle = RED; g.lineWidth = 5; g.strokeRect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32);
  lines.forEach((l, i) => serif(g, l, 0, -h / 2 + 64 + i * 62, o.size || 46, i === lines.length - 1 ? RED : INK)); if (o.price) { box(g, w / 2 - 120, h / 2 - 40, 150, 70, '#fff4d8', 5, 6); lbl(g, o.price, w / 2 - 45, h / 2 - 5, 44, RED); } g.restore(); }
export function tinBox(g, x, y, s = 1, n = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -80, -50, 160, 70, '#9aa0a0', 6, 6); box(g, -40, -56, 80, 12, INK, 0, 4);
  for (let i = 0; i < Math.min(n, 8); i++) oval(g, -50 + (i % 4) * 32, -6 + Math.floor(i / 4) * 12, 16, 8, '#dfe2e2', 3); g.restore(); }
export function dollar(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); circle(g, 0, 0, 34, '#e3e6e6'); ring(g, 0, 0, 34, 5, INK); ring(g, 0, 0, 24, 3, alpha(INK, 0.4)); lbl(g, '$1', 0, 2, 26, INK); g.restore(); }
export function crate(g, x, gy, s = 1, k = 1) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -150, -170, 300, 170, WOOD, 7, 4); for (const y of [-120, -60]) seg(g, [[-150, y], [150, y]], 5, alpha(INK, 0.6));
  seg(g, [[-150, -170], [150, 0]], 6, WOOD2); if (k < 1) { g.save(); g.translate(0, -170 - (1 - k) * 120); g.rotate((1 - k) * -0.4); box(g, -160, -20, 320, 22, PLANK2, 6, 3); g.restore(); } else box(g, -160, -190, 320, 22, PLANK2, 6, 3);
  lbl(g, 'FRAGILE', 0, -88, 30, RED); g.restore(); }
export function actPaper(g, x, y, s = 1, k = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); box(g, -230, -300, 460, 600, PARCH, 6, 4);
  serif(g, 'AN ACT', 0, -240, 40, INK); seg(g, [[-160, -206], [160, -206]], 3, alpha(INK, 0.5)); const N = ['JOAQUIN MURIATA', 'JOAQUIN OCOMORENIA', 'JOAQUIN VALENZUELA', 'JOAQUIN BOTELLIER', 'JOAQUIN CARRILLO'];
  const m = Math.floor(clamp(k) * 5 + 0.001); for (let i = 0; i < m; i++) { lbl(g, o.first ? 'JOAQUIN' : N[i], 0, -140 + i * 74, o.first ? 44 : 30, i % 2 ? RED : INK); }
  for (let i = 0; i < 3; i++) seg(g, [[-170, 230 + i * 18], [170, 230 + i * 18]], 3, alpha(INK, 0.3)); g.restore(); }
export function reward(g, x, y, s = 1, amt = '$1,000', o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); box(g, -170, -220, 340, 440, '#f3e6c4', 6, 4);
  serif(g, 'REWARD', 0, -160, 58, RED); lbl(g, amt, 0, -50, 80, INK); seg(g, [[-120, 30], [120, 30]], 4, INK); serif(g, o.sub || 'BY ORDER OF THE GOVERNOR', 0, 80, 22, INK); for (let i = 0; i < 3; i++) seg(g, [[-120, 130 + i * 24], [120, 130 + i * 24]], 3, alpha(INK, 0.3)); g.restore(); }
export function handbill(g, x, y, s = 1, word = 'JOAQUIN', o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0.04); g.scale(s, s); box(g, -150, -190, 300, 380, '#f3e6c4', 6, 3);
  serif(g, 'WANTED', 0, -130, 50, INK); lbl(g, word, 0, -10, 60, RED); circle(g, 0, 100, 50, alpha(INK, 0.12)); lbl(g, '?', 0, 104, 60, alpha(INK, 0.6)); seg(g, [[-150, -190], [-140, -200]], 5, INK); circle(g, 0, -176, 7, GREY); g.restore(); }
export function affidavit(g, x, y, s = 1, n = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < n; i++) { g.save(); g.translate((i % 3 - 1) * 4, -i * 10); g.rotate(((i * 37) % 7 - 3) * 0.01);
  box(g, -150, -100, 300, 200, PARCH, 4, 3); if (i === n - 1) { serif(g, 'I SWEAR', -40, -58, 24, INK); for (let j = 0; j < 4; j++) seg(g, [[-120, -20 + j * 22], [120, -20 + j * 22]], 3, alpha(INK, 0.3)); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(10, 78); g.bezierCurveTo(40, 50, 60, 96, 90, 70); g.bezierCurveTo(110, 56, 120, 84, 130, 74); g.stroke(); if (o.stamp) { ring(g, -90, 60, 30, 5, RED); lbl(g, 'SWORN', -90, 62, 14, RED); } }
  g.restore(); } g.restore(); }
export function plaque(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -14, -220, 28, 220, '#6d6a62', 5, 3); box(g, -170, -380, 340, 190, '#8a6a3a', 7, 10); box(g, -150, -362, 300, 154, '#b58a3a', 4, 8);
  lbl(g, 'CALIFORNIA', 0, -330, 26, '#3a2a14'); lbl(g, 'REGISTERED', 0, -298, 18, '#3a2a14'); lbl(g, 'HISTORICAL LANDMARK', 0, -272, 18, '#3a2a14'); for (let i = 0; i < 2; i++) seg(g, [[-110, -248 + i * 16], [110, -248 + i * 16]], 3, alpha('#3a2a14', 0.5)); g.restore(); }
export function chalk(g, x, y, s = 1, s1 = '$36', o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -170, -110, 340, 220, '#2f3b33', 8, 6); box(g, -190, -130, 380, 260, 'rgba(0,0,0,0)', 0); g.strokeStyle = WOOD; g.lineWidth = 14; g.strokeRect(-176, -116, 352, 232);
  lbl(g, s1, 0, 6, o.size || 100, '#f4f0e6'); if (o.sub) lbl(g, o.sub, 0, 80, 24, '#d8d4c8'); g.restore(); }
export function priceTag(g, x, y, s = 1, s1 = '$6,000', o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s * (1 - (o.crumple || 0) * 0.6)); shape(g, [[-60, -70], [140, -70], [140, 70], [-60, 70], [-120, 0]], o.col || '#f6e7c4', 6); circle(g, -70, 0, 12, CREAM); ring(g, -70, 0, 12, 4, INK);
  lbl(g, s1, 40, 4, o.size || 46, o.red ? RED : INK); g.restore(); }
export function novel(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -140, -190, 280, 380, '#5a2a22', 7, 6); box(g, -120, -170, 240, 340, 'rgba(0,0,0,0)', 0); g.strokeStyle = GOLD; g.lineWidth = 4; g.strokeRect(-120, -170, 240, 340);
  serif(g, 'THE LIFE', 0, -110, 28, GOLD); serif(g, 'AND ADVENTURES', 0, -76, 22, GOLD); serif(g, 'OF', 0, -48, 20, GOLD); serif(g, 'JOAQUIN', 0, -8, 40, '#fff2c8'); serif(g, 'MURIETA', 0, 34, 34, '#fff2c8'); serif(g, '"YELLOW BIRD"', 0, 120, 20, GOLD); serif(g, '1854', 0, 150, 20, GOLD); g.restore(); }
export function mask(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.moveTo(-30, -6); g.quadraticCurveTo(0, -18, 30, -6); g.lineTo(28, 8); g.quadraticCurveTo(0, 2, -28, 8); g.closePath(); g.fill();
  for (const ex of [-12, 12]) circle(g, ex, 0, 5, '#ffffff'); seg(g, [[-30, 0], [-44, 8]], 4, INK); g.restore(); }
export function cape(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); const w = Math.sin(t * 6) * 18; shape(g, [[0, 0], [-40, 10], [-160 - w, 60], [-200, 150 + w], [-60, 120], [-10, 60]], '#1f1f1f', 5); g.restore(); }
export function smokePuffs(g, x, y, t, n = 3, s = 1) { for (let i = 0; i < n; i++) { const u = clamp(t * 1.5 - i * 0.15); if (u <= 0) continue; circle(g, x + i * 40 * s + u * 60 * s, y - u * 70 * s, (20 + u * 50) * s, alpha('#f4efe4', 0.85 * (1 - u * 0.7))); ring(g, x + i * 40 * s + u * 60 * s, y - u * 70 * s, (20 + u * 50) * s, 4, alpha(INK, 0.4 * (1 - u))); } }
export function shards(g, x, gy, s = 1, n = 14) { const r = rng(9); for (let i = 0; i < n; i++) { const sx = x + (r() - 0.5) * 520 * s, sy = gy - r() * 14; shape(g, [[sx, sy], [sx + 20 * s * r(), sy - 26 * s], [sx + 36 * s, sy - 4]], 'rgba(214,234,230,0.6)', 3); } }
export function rope(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < 4; i++) oval(g, 0, i * 18, 46, 12, '#c9a46a', 5); g.restore(); }

// ---------------------------------------------------------------- sets
export function exhibit(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, PLANK); for (let x = -600; x < 2800; x += 110) seg(g, [[x, -400], [x, gy]], 4, alpha(PLANK2, 0.9));
    for (let i = -6; i < 24; i++) { g.fillStyle = i % 2 ? '#f3e4c4' : '#c4463a'; g.beginPath(); const x0 = -400 + i * 130; g.moveTo(x0, 0); g.quadraticCurveTo(x0 + 65, 120, x0 + 130, 0); g.closePath(); g.fill(); }
    seg(g, [[-600, 0], [2800, 0]], 8, WOOD2); lamp(g, 360, 120, 1); lamp(g, 1560, 120, 1);
    box(g, 160, 330, 300, 200, '#f3e6c4', 5, 4); serif(g, 'ADMISSION', 310, 380, 30, INK); lbl(g, '$1', 310, 450, 70, RED);
    if (o.sign !== false) showSign(g, 1420, 380, 0.75, typeof o.sign === 'string' ? [o.sign] : undefined); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#b98a5e'); for (let x = -1400; x < 3400; x += 140) seg(g, [[x, gy], [x - 90, E.H + 80]], 4, alpha('#8d6a45', 0.45));
    if (o.table !== false) { box(g, 700, gy - 230, 520, 40, '#c4463a', 6, 4); shape(g, [[700, gy - 190], [1220, gy - 190], [1250, gy], [670, gy]], '#b23c32', 6); for (const dx of [780, 900, 1020, 1140]) seg(g, [[dx, gy - 186], [dx + 10, gy - 6]], 4, alpha('#7a2a22', 0.6)); } });
  if (o.crowd) layer(g, cam, 1.05, (g) => { const r = rng(5); for (let i = 0; i < 9; i++) { const x = -100 + i * 260 + r() * 60, y = E.H + 40 - r() * 30; circle(g, x, y, 70, '#fdfdfd'); ring(g, x, y, 70, 8, INK); if (i % 3 === 0) { oval(g, x, y - 52, 84, 16, '#3a3a3a', 0); oval(g, x, y - 72, 44, 30, '#3a3a3a', 0); } } });
  return { GY: gy, TABLE: gy - 230 }; }

export function goldriver(g, t, cam, o = {}) { const gy = E.H * 0.8, wl = o.water ?? 0.5;
  layer(g, cam, 0.12, (g) => { sky(g, ['#cfe6ea', '#f8eed8']); cloud(g, 360, 140, 0.8); cloud(g, 1500, 100, 0.7); });
  layer(g, cam, 0.3, (g) => { shape(g, [[-400, gy - 200], [200, gy - 460], [700, gy - 300], [1200, gy - 520], [1800, gy - 330], [2400, gy - 440], [2400, gy], [-400, gy]], '#b9c48c', 5);
    const r = rng(7); for (let i = 0; i < 24; i++) { const px = r() * 2600 - 400, py = gy - 200 - r() * 220; shape(g, [[px, py - 80], [px - 26, py], [px + 26, py]], PINE, 3); } });
  layer(g, cam, 0.6, (g) => { if (o.tents !== false) for (const [x, c] of [[120, CANVAS], [420, '#f3e4c4'], [1560, CANVAS], [1840, '#f3e4c4']]) { shape(g, [[x, gy - 40], [x + 110, gy - 190], [x + 220, gy - 40]], c, 5); seg(g, [[x + 110, gy - 190], [x + 110, gy - 40]], 4, INK); }
    box(g, 700, gy - 120, 420, 34, WOOD, 5, 3); for (const dx of [720, 1080]) seg(g, [[dx, gy - 90], [dx, gy - 30]], 8, WOOD2); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#c9b48e'); g.fillStyle = WATER; g.fillRect(-E.W * 2, gy + 40 + (1 - wl) * 40, E.W * 6, 130 * (0.6 + wl)); for (let x = -600; x < 2800; x += 180) seg(g, [[x + (t * 60) % 180, gy + 90], [x + 80 + (t * 60) % 180, gy + 90]], 4, 'rgba(255,255,255,0.7)');
    const r = rng(3); for (let i = 0; i < 16; i++) oval(g, r() * 2600 - 300, gy + 20 + r() * 20, 30 + r() * 30, 14, '#a89a84', 4); });
  return { GY: gy }; }

export function cantua(g, t, cam, o = {}) { const gy = E.H * 0.8, dawn = o.dawn !== false;
  layer(g, cam, 0.12, (g) => { sky(g, dawn ? ['#f4b878', '#fbd9a6', '#fff0d6'] : ['#cfe6ea', '#f8eed8']); if (dawn) { glow(g, 1500, gy - 300, 500, '#fff2c8', 0.7); circle(g, 1500, gy - 280, 70, '#fff3d2'); } });
  layer(g, cam, 0.3, (g) => { shape(g, [[-400, gy - 160], [300, gy - 360], [800, gy - 240], [1400, gy - 400], [2000, gy - 230], [2400, gy - 320], [2400, gy], [-400, gy]], GOLDH, 5);
    shape(g, [[-400, gy - 80], [500, gy - 200], [1100, gy - 120], [1700, gy - 220], [2400, gy - 110], [2400, gy], [-400, gy]], GOLDH2, 5); });
  layer(g, cam, 0.6, (g) => { for (const [x, sc] of [[140, 1], [1740, 1.2], [2100, 0.8]]) { seg(g, [[x, gy], [x, gy - 140 * sc]], 18 * sc, WOOD2); for (const [dx, dy, r] of [[-60, -170, 70], [0, -210, 80], [70, -170, 70]]) circle(g, x + dx * sc, gy + dy * sc, r * sc, GREEN); }
    if (o.camp) { for (const x of [660, 860]) oval(g, x, gy - 14, 90, 26, ['#c4463a', '#3b6a8f'][x === 660 ? 0 : 1], 5); seg(g, [[1180, gy], [1180, gy - 120]], 8, WOOD2); for (let i = 0; i < 3; i++) circle(g, 1000 + Math.sin(t + i) * 10, gy - 60 - i * 50 - (t * 30) % 50, 16 + i * 8, alpha('#f4efe4', 0.6)); seg(g, [[970, gy - 4], [1030, gy - 4]], 10, '#5a3a22'); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#d9b46e'); g.fillStyle = WATER; g.beginPath(); g.moveTo(-E.W, gy + 80); g.bezierCurveTo(400, gy + 50, 900, gy + 140, 2800, gy + 90); g.lineTo(2800, gy + 150); g.bezierCurveTo(900, gy + 200, 400, gy + 110, -E.W, gy + 140); g.fill();
    const r = rng(2); for (let i = 0; i < 40; i++) { const x = r() * 2600 - 300, y = gy + 10 + r() * 60; seg(g, [[x, y], [x - 8, y - 22]], 3, alpha('#a07a3a', 0.8)); seg(g, [[x, y], [x + 8, y - 20]], 3, alpha('#a07a3a', 0.8)); } });
  return { GY: gy }; }

export function anatomy(g, t, cam, o = {}) { const gy = E.H * 0.8, br = clamp(o.broken || 0);
  layer(g, cam, 0.45, (g) => { all(g, '#e8d5b0'); for (let x = -600; x < 2800; x += 300) { box(g, x, 40, 18, gy, '#d4bd94', 0, 0); }
    for (const wx of [60, 1700]) { box(g, wx, 120, 200, 320, br ? '#f6a85a' : SKY, 7, 90); if (br) glow(g, wx + 100, 300, 300, '#ff9a3a', 0.5 * br); }
    for (let i = 0; i < 3; i++) { const y = 230 + i * 170; g.save(); g.translate(960, y); g.rotate(br * (i % 2 ? 0.06 : -0.05)); box(g, -620, 0, 1240, 18, WOOD2, 5, 2);
      for (let j = 0; j < 11; j++) { if (br && (i * 11 + j) % 3 === 0) continue; const x = -580 + j * 112, h = 70 + ((i + j) % 3) * 16; box(g, x, -h, 70, h, GLASS, 4, 10); g.save(); rr(g, x + 4, -h + 18, 62, h - 22, 8); g.clip(); g.fillStyle = AMBER; g.fillRect(x, -h + 18, 70, h); g.restore();
        circle(g, x + 35, -h / 2 + 4, 14 + (j % 3) * 4, ['#f3e3cc', '#e6c8b0', '#fdfdfd'][j % 3]); box(g, x + 6, -h - 10, 58, 12, '#8a6a44', 3, 3); } g.restore(); }
    lamp(g, 300, 60, 0.9); lamp(g, 1620, 60, 0.9);
    if (o.sign !== false) { box(g, 560, 30, 800, 90, '#2f1501', 6, 6); lbl(g, o.sign || 'PACIFIC MUSEUM OF ANATOMY', 960, 78, 40, '#f3d79a'); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#9a7a52'); for (let x = -1400; x < 3400; x += 160) seg(g, [[x, gy], [x - 100, E.H + 80]], 4, alpha('#6d5438', 0.4)); if (br) shards(g, 960, gy + 60, 1.6, 26); });
  if (br) layer(g, cam, 1, (g) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#ff8a2a', 0.08 * br + 0.04 * Math.sin(t * 9) * br); g.fillRect(0, 0, 4000, 4000); g.restore(); });
  return { GY: gy }; }

export function gunshop(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, PLANK); for (let x = -600; x < 2800; x += 110) seg(g, [[x, -400], [x, gy]], 4, alpha(PLANK2, 0.9));
    box(g, 120, 160, 420, 380, SKY, 8, 6); seg(g, [[330, 160], [330, 540]], 8, WOOD2); seg(g, [[120, 350], [540, 350]], 8, WOOD2);
    for (let i = 0; i < 7; i++) { const x = 900 + i * 130; seg(g, [[x, 140], [x + 10, 560]], 14, '#5a3a22'); seg(g, [[x + 10, 380], [x + 14, 560]], 22, '#8a5a32'); seg(g, [[x - 2, 140], [x + 2, 330]], 8, '#4a4a4a'); }
    box(g, 860, 120, 960, 18, WOOD2, 5, 2); box(g, 860, 570, 960, 18, WOOD2, 5, 2);
    if (o.sign !== false) { box(g, 1060, 40, 560, 70, '#2f1501', 5, 5); lbl(g, o.sign || 'GUNS · POWDER · SHOT', 1340, 76, 32, '#f3d79a'); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#b98a5e'); box(g, 600, gy - 220, 900, 40, WOOD, 6, 4); box(g, 620, gy - 180, 860, 180, '#8a5a32', 6, 4); });
  return { GY: gy, COUNTER: gy - 220 }; }

export function sf1906(g, t, cam, o = {}) { const gy = E.H * 0.8, sh = clamp(o.shake || 0), fi = clamp(o.fire || 0);
  layer(g, cam, 0.12, (g) => { sky(g, fi ? ['#f6a860', '#fbc98a', '#fde8c8'] : ['#f4b878', '#fbd9a6', '#fff0d6']); });
  layer(g, cam, 0.35, (g) => { const r = rng(11); for (let i = 0; i < 22; i++) { const x = -300 + i * 120, h = 200 + r() * 260, w = 90 + r() * 40; g.save(); g.translate(x + w / 2, gy); g.rotate(Math.sin(t * 22 + i) * 0.035 * sh); box(g, -w / 2, -h, w, h, ['#e8d0a8', '#d9c09a', '#f3e4c4', '#cdb38a'][i % 4], 5, 2); for (let wy = -h + 30; wy < -30; wy += 54) for (let wx = -w / 2 + 14; wx < w / 2 - 24; wx += 34) box(g, wx, wy, 18, 26, '#7e8aa0', 0, 2); g.restore(); }
    if (fi) for (let i = 0; i < 7; i++) { const x = 100 + i * 300, u = (t * 0.2 + i * 0.13) % 1; circle(g, x, gy - 420 - u * 300, 90 + u * 120, alpha('#6f695e', 0.45 * fi * (1 - u))); glow(g, x, gy - 260, 260, '#ff8a2a', 0.45 * fi); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#b0a48c'); });
  return { GY: gy }; }

export function chamber(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#d9c4a0'); for (let x = -600; x < 2800; x += 240) box(g, x, 0, 220, gy - 220, '#cdb38a', 4, 4);
    for (const wx of [140, 1580]) { box(g, wx, 60, 200, 380, SKY, 7, 90); }
    box(g, 660, 180, 600, 260, '#a0703f', 7, 6); box(g, 700, 110, 520, 80, '#f3e6c4', 6, 6); serif(g, 'STATE OF CALIFORNIA', 960, 150, 34, INK);
    box(g, 500, gy - 260, 920, 50, WOOD2, 6, 4); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#9a6a44'); for (let i = 0; i < 5; i++) { const x = -100 + i * 480; box(g, x, gy - 120, 380, 40, WOOD, 6, 4); box(g, x + 20, gy - 80, 340, 80, '#8a5a32', 5, 3); } });
  return { GY: gy }; }
