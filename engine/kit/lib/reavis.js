// reavis.js — "He Forged Papers That Said He Owned Arizona" (James Addison Reavis, the "Baron of Arizona", 1843-1914): sets & props.
// Drawn in the classic palette; the lamplit grade warms them.
// Sets:
//   surveyor  — the Surveyor General's office, Tucson 1883: adobe plaster walls, wooden vigas, open window onto a desert sunset with a saguaro,
//               shelves of document boxes. opts sign (wall text), window (default true).
//   archive   — old Spanish archive (Guadalajara / Mexico City / Seville): tall shelves of ribboned bundles, a high window, candle glow. opts dim 0..1.
//   farm      — Arizona desert farm near Phoenix: mountains, adobe farmhouse with a door, fence, field rows, saguaros. opts notice (paper on the door),
//               empty (no smoke, door open), dusk.
//   mine      — Silver King mine mouth: rocky hill, timber-framed tunnel, ore-cart rails, sign. opts sign.
//   arizola   — the Arizola mansion: red brick and redwood house behind a stone wall with a gate, desert, palm. opts gate 0..1 open.
//   tent      — Civil War camp tent interior at night: canvas, lantern, cot, camp table. opts open (flap view of camp).
//   madrid    — sunny Spanish street: stone arcades, balconies with flowers, church tower. opts crowd 0..1.
//   desertrail — open desert with a railroad line across it; opts poles (telegraph poles).
// Props: trunk (open k), parchment (o.seal 'pressed'|'glued'|false, o.peel 0..1, o.glue strip, o.erase patch, o.ribbon, o.title, o.lines, o.fold),
//   waxSeal (handle stamp), sealBlob, claimMap (Arizona + New Mexico, the Phoenix-Silver City claim; o.k draws the boundary, o.fill, o.labels),
//   doorNotice, quitclaim, cheque (amount), scrap (greasy pencil deed), quill, inkpot, nibs (goose quill vs steel nib), portrait (framed noble),
//   marker (stone monument), docPile (stack of papers), docTables (three tables piled with papers), handcuffs, saguaro, sash (over a figure's chest),
//   lawsuit (with a dollar amount), decree (1748 royal decree), register (church register page), lantern, pass (army pass), coinsPile.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, clamp, lerp, ease } from '/engine/core.js';
export const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', GOLD = '#e0b043';
const PLASTER = '#f1e2c4', PLASTER2 = '#e2cfa8', WOOD = '#a0703f', WOOD2 = '#6d4424', SAND = '#e9cf9c', SAND2 = '#dcb880', SKY = '#cfe6ea',
  PARCH = '#f2e3bd', PARCH2 = '#e0c992', WAX = '#c0392b', WAX2 = '#8e2a20', GREEN = '#6f9a54', GREEN2 = '#4f7a3c', BRICK = '#b5523f', BRICK2 = '#8e3c2e',
  STONE = '#d8cdb8', STONE2 = '#b9ab92', CANVAS = '#eadcbc', CANVAS2 = '#d6c59c', GREY = '#6f695e', CREAM = '#fbf4e2', STEEL = '#c9ccc8', STEEL2 = '#9aa0a0';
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

// ---------------------------------------------------------------- small props
export function saguaro(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); const C = GREEN;
  box(g, -26, -330, 52, 330, C, 6, 26); box(g, -96, -230, 40, 120, C, 6, 20); box(g, -96, -130, 80, 36, C, 6, 18); box(g, 56, -270, 40, 140, C, 6, 20); box(g, 16, -150, 80, 36, C, 6, 18);
  for (const xx of [-8, 8]) seg(g, [[xx, -310], [xx, -10]], 3, alpha(GREEN2, 0.8)); g.restore(); }
export function trunk(g, x, gy, s = 1, k = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -170, -150, 340, 150, '#8a5a32', 7, 8); for (const xx of [-120, 120]) box(g, xx - 14, -150, 28, 150, '#5a3a22', 5, 2);
  seg(g, [[-170, -100], [170, -100]], 6, '#5a3a22'); circle(g, 0, -120, 12, GOLD); ring(g, 0, -120, 12, 4, INK);
  if (k > 0.02) { const kk = clamp(k); for (let i = 0; i < 4; i++) { g.save(); g.translate(-110 + i * 70, -150 - 10 * i % 2); g.rotate(-0.1 + i * 0.07); box(g, -50, -40 - 20 * kk, 100, 60, PARCH, 4, 3); seg(g, [[-40, -20 - 20 * kk], [40, -20 - 20 * kk]], 3, alpha(GREY, 0.7)); if (i % 2 === 0) { oval(g, 30, 4 - 20 * kk, 14, 14, WAX, 3); } g.restore(); }
    g.save(); g.translate(0, -150); g.rotate(-1.9 * kk); box(g, -170, -14, 340, 60, '#7a4c2a', 7, 10); g.restore(); }
  else { box(g, -176, -186, 352, 50, '#7a4c2a', 7, 14); }
  g.restore(); }
export function sealBlob(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot ?? 0);
  const P = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = 42 + (i % 2 ? 6 : -2); P.push([Math.cos(a) * r, Math.sin(a) * r]); } shape(g, P, o.col || WAX, 5);
  ring(g, 0, 0, 26, 4, WAX2); poly(g, [[-14, 8], [-14, -8], [-6, 2], [0, -12], [6, 2], [14, -8], [14, 8]], WAX2); if (o.ribbon) { poly(g, [[-10, 40], [-26, 110], [-6, 96], [4, 112], [8, 40]], o.ribbonCol || RED); } g.restore(); }
export function waxSeal(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  shape(g, [[-22, -170], [22, -170], [30, -40], [-30, -40]], WOOD, 6); oval(g, 0, -180, 34, 26, WOOD2, 6); box(g, -46, -44, 92, 30, '#c9a050', 6, 6); box(g, -40, -16, 80, 16, WAX2, 5, 3); g.restore(); }
export function parchment(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); const w = o.w ?? 300, h = o.h ?? 400;
  shape(g, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2 - 6, h / 2 - 20], [w / 2 - 30, h / 2], [-w / 2, h / 2]], o.col || PARCH, 6);
  for (let i = 0; i < 4; i++) circle(g, -w / 2 + 40 + i * 70, -h / 2 + 50 + (i * 37) % 90, 18, alpha(PARCH2, 0.5));
  if (o.title) serif(g, o.title, 0, -h / 2 + 50, o.ts ?? 34, INK); const n = o.lines ?? 8;
  for (let i = 0; i < n; i++) { const yy = -h / 2 + (o.title ? 100 : 60) + i * 30; seg(g, [[-w / 2 + 34, yy], [w / 2 - 34 - (i % 3) * 30, yy]], 3, alpha('#7a5a3a', 0.6)); }
  if (o.sig !== false) { g.strokeStyle = alpha('#3a2a1a', 0.9); g.lineWidth = 4; g.beginPath(); g.moveTo(-w / 2 + 40, h / 2 - 70); for (let i = 0; i < 6; i++) g.quadraticCurveTo(-w / 2 + 60 + i * 26, h / 2 - 110 + (i % 2) * 50, -w / 2 + 70 + i * 26, h / 2 - 70); g.stroke(); }
  if (o.erase) { const [ex, ey] = o.erase; oval(g, ex, ey, 80, 24, alpha('#fbf6e6', 0.95), 0); for (let i = 0; i < 6; i++) seg(g, [[ex - 70 + i * 24, ey - 18], [ex - 60 + i * 24, ey + 18]], 2, alpha(PARCH2, 0.9)); serif(g, o.eraseText || 'PERALTA', ex, ey + 2, 26, '#2a1e12'); }
  if (o.glue) { const k = clamp(o.glue); box(g, -w / 2 - 8, -h / 2 + 20, 22, (h - 40) * k, alpha('#fff8c8', 0.9), 3, 4); for (let i = 0; i < 5; i++) circle(g, -w / 2 + 3, -h / 2 + 40 + i * 60 * k, 5, alpha('#e8d86a', 0.9)); }
  if (o.seal) { const px = o.sealX ?? w / 2 - 70, py = o.sealY ?? h / 2 - 70, pk = clamp(o.peel ?? 0);
    if (o.seal === 'glued' && pk > 0) { g.save(); g.translate(px + 40, py - 40); g.rotate(-0.9 * pk); g.translate(-40, 40); sealBlob(g, 0, -10 * pk, 0.9, { ribbon: o.ribbon }); g.restore(); seg(g, [[px - 30, py + 10], [px + 30, py + 10]], 4, alpha('#e8d86a', 0.9 * pk)); }
    else sealBlob(g, px, py, 0.9, { ribbon: o.ribbon }); }
  if (o.fold) { seg(g, [[-w / 2, 0], [w / 2, 0]], 4, alpha('#a08060', 0.8)); seg(g, [[0, -h / 2], [0, h / 2]], 4, alpha('#a08060', 0.8)); }
  if (o.stamp) { g.save(); g.rotate(-0.2); g.strokeStyle = RED; g.lineWidth = 8; g.strokeRect(-w * 0.38, -36, w * 0.76, 72); lbl(g, o.stamp, 0, 2, o.stampSize ?? 40, RED); g.restore(); }
  g.restore(); }
export function decree(g, x, y, s = 1, o = {}) { parchment(g, x, y, s, { title: 'REAL CÉDULA', ts: 30, lines: 7, seal: o.seal || 'pressed', peel: o.peel, ribbon: true, ...o });
  g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); lbl(g, o.year || '1748', 0, -60, 52, o.yearCol || '#7a2a1a'); g.restore(); }
export function register(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); box(g, -260, -170, 520, 340, '#5a3a24', 7, 10); box(g, -246, -158, 242, 316, '#f6eedb', 4, 4); box(g, 4, -158, 242, 316, '#f6eedb', 4, 4);
  serif(g, o.title || 'BAPTISMS', -125, -120, 24, INK); for (let i = 0; i < 8; i++) { seg(g, [[-230, -84 + i * 30], [-30, -84 + i * 30]], 3, alpha('#8a8070', 0.6)); seg(g, [[30, -84 + i * 30], [230, -84 + i * 30]], 3, alpha('#8a8070', 0.6)); }
  if (o.entry) { box(g, 26, -40, 200, 60, alpha('#fff2a8', 0.7), 0, 4); serif(g, o.entry, 126, -8, 20, '#2a1e12'); }
  if (o.forged) { g.save(); g.translate(126, -10); g.rotate(-0.15); g.strokeStyle = RED; g.lineWidth = 7; g.strokeRect(-100, -30, 200, 60); lbl(g, 'FORGED', 0, 2, 34, RED); g.restore(); }
  g.restore(); }
export function claimMap(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const ox = -560, oy = -370;
  box(g, -640, -430, 1280, 860, o.paper || PARCH, 7, 12); for (let i = 0; i < 6; i++) circle(g, -560 + i * 220, -340 + (i * 151) % 600, 40, alpha(PARCH2, 0.35));
  const AZ = [[30, 0], [560, 0], [560, 700], [300, 700], [0, 560], [12, 470], [-20, 380], [22, 300], [0, 180], [40, 120], [30, 0]].map(([a, b]) => [ox + a, oy + b]);
  const NM = [[560, 0], [1080, 0], [1080, 690], [640, 690], [640, 730], [560, 730]].map(([a, b]) => [ox + a, oy + b]);
  shape(g, NM, '#efdcae', 5); shape(g, AZ, '#f6e6bb', 6);
  lbl(g, 'ARIZONA', ox + 270, oy + 90, 40, alpha('#6d4424', 0.75)); lbl(g, 'NEW MEXICO', ox + 820, oy + 90, 34, alpha('#6d4424', 0.6));
  const CL = [[170, 330], [420, 300], [700, 410], [730, 600], [560, 650], [260, 560], [150, 470]].map(([a, b]) => [ox + a, oy + b]);
  const k = clamp(o.k ?? 1);
  if (o.fill && k >= 1) { poly(g, CL, alpha(RED, 0.22 * clamp(o.fill))); }
  if (k > 0) { g.strokeStyle = RED; g.lineWidth = 9; g.setLineDash([22, 12]); g.beginPath(); const n = CL.length, tot = n * k; for (let i = 0; i <= Math.floor(tot); i++) { const a = CL[i % n], b = CL[(i + 1) % n], f = Math.min(1, tot - i); if (i === 0) g.moveTo(a[0], a[1]); g.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); if (f < 1) break; } g.stroke(); g.setLineDash([]); }
  const pin = (n, a, b, dy = -34, col = ACC) => { circle(g, ox + a, oy + b, 14, col); ring(g, ox + a, oy + b, 14, 5, INK); lbl(g, n, ox + a, oy + b + dy, 28); };
  if (o.labels !== false) { pin('PHOENIX', 230, 430); pin('SILVER CITY', 650, 560, 40); if (o.tucson) pin('TUCSON', 330, 600, 38, '#8a8070'); }
  if (o.seal) sealBlob(g, o.sealX ?? 120, o.sealY ?? 40, o.sealS ?? 1.4);
  g.restore(); }
export function doorNotice(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? 0.04); g.scale(s, s); box(g, -110, -150, 220, 300, '#fbf6e6', 5, 3); serif(g, 'NOTICE', 0, -110, 34, INK); seg(g, [[-80, -86], [80, -86]], 3, INK);
  for (let i = 0; i < 6; i++) seg(g, [[-80, -50 + i * 26], [80 - (i % 3) * 24, -50 + i * 26]], 3, alpha(GREY, 0.7)); serif(g, 'BARONY OF', 0, 110, 18, RED); serif(g, 'ARIZONA', 0, 132, 18, RED); circle(g, 0, -142, 8, STEEL2); ring(g, 0, -142, 8, 3, INK); g.restore(); }
export function quitclaim(g, x, y, s = 1, o = {}) { parchment(g, x, y, s, { w: 260, h: 340, title: 'QUITCLAIM', ts: 30, lines: 6, seal: 'pressed', sealX: 60, sealY: 110, ...o }); }
export function cheque(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.05); g.scale(s, s); box(g, -300, -120, 600, 240, '#eef3e2', 6, 6); box(g, -300, -120, 600, 40, '#9ab88a', 6, 6);
  serif(g, o.from || 'SOUTHERN PACIFIC R.R.', -60, -100, 22, INK); lbl(g, o.amount || '$50,000', 150, 10, 64, INK); for (let i = 0; i < 2; i++) seg(g, [[-260, 60 + i * 30], [-40, 60 + i * 30]], 3, alpha(GREY, 0.7));
  if (o.signK != null) { const k = clamp(o.signK); g.strokeStyle = '#2a3a6a'; g.lineWidth = 4; g.beginPath(); g.moveTo(40, 80); for (let i = 0; i < 8 * k; i++) g.lineTo(60 + i * 22, 80 + (i % 2 ? -18 : 10)); g.stroke(); }
  g.restore(); }
export function scrap(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.12); g.scale(s, s);
  shape(g, [[-160, -110], [120, -124], [170, -60], [150, 110], [-120, 124], [-170, 40]], '#e6d7b0', 5); for (const [a, b, r] of [[-60, -30, 50], [80, 50, 40], [20, 70, 30]]) oval(g, a, b, r, r * 0.7, alpha('#b89a5a', 0.45), 0);
  g.strokeStyle = alpha('#555', 0.8); g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-130, -70 + i * 34); for (let j = 0; j < 10; j++) g.lineTo(-120 + j * 26, -70 + i * 34 + (j % 2 ? -5 : 4)); g.stroke(); } g.restore(); }
export function quill(g, x, y, s = 1, rot = -0.6) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); shape(g, [[0, 0], [-14, -160], [-6, -260], [12, -170], [6, 0]], '#fbf6ea', 4); seg(g, [[0, -10], [0, -240]], 3, GREY); seg(g, [[0, 0], [2, 26]], 5, INK); g.restore(); }
export function inkpot(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-40, 0], [-46, -50], [-24, -70], [24, -70], [46, -50], [40, 0]], '#2a2a3a', 5); box(g, -20, -84, 40, 18, '#4a4a5a', 4, 3); g.restore(); }
export function nibs(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); quill(g, -200, 140, 1.1, -0.2); lbl(g, 'QUILL', -220, 200, 30, GREY);
  if (k > 0) { g.globalAlpha = clamp(k); g.save(); g.translate(200, 120); g.rotate(0.2); box(g, -16, -260, 32, 200, WOOD2, 5, 8); shape(g, [[-18, -60], [18, -60], [10, 10], [0, 40], [-10, 10]], STEEL, 5); seg(g, [[0, -40], [0, 34]], 3, INK); g.restore(); lbl(g, 'STEEL NIB', 220, 200, 30, RED); lbl(g, '1800s', 220, 240, 26, GREY); g.globalAlpha = 1; } g.restore(); }
export function portrait(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -170, -220, 340, 440, '#c9a050', 8, 10); box(g, -140, -190, 280, 380, '#5a4a3a', 5, 4);
  if (o.blank) { box(g, -140, -190, 280, 380, '#f6eedb', 5, 4); g.restore(); return; }
  // noble bust: wig, ruff, sash
  oval(g, 0, 110, 120, 90, '#7a2a2a', 0); poly(g, [[-120, 190], [-110, 100], [110, 100], [120, 190]], '#7a2a2a'); poly(g, [[-80, 100], [60, 190], [90, 190], [-50, 100]], GOLD);
  for (let i = 0; i < 9; i++) circle(g, -60 + i * 15, 70, 14, '#fbf6ea'); oval(g, 0, -30, 60, 72, '#f6e8d0', 5); for (const sx of [-1, 1]) { oval(g, sx * 62, -10, 28, 60, '#e8e0cc', 4); } circle(g, -20, -40, 6, INK); circle(g, 20, -40, 6, INK); seg(g, [[-20, 2], [20, 2]], 4, INK); seg(g, [[-24, -8], [24, -8]], 5, '#5a3a24');
  g.restore(); }
export function marker(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-60, 0], [-50, -240], [0, -280], [50, -240], [60, 0]], STONE, 6); for (let i = 0; i < 4; i++) seg(g, [[-40, -200 + i * 40], [40, -200 + i * 40]], 3, alpha(STONE2, 0.9)); g.restore(); }
export function docPile(g, x, gy, s = 1, n = 8) { g.save(); g.translate(x, gy); g.scale(s, s); for (let i = 0; i < n; i++) { const r = rng(i + 4)(); g.save(); g.translate((r - 0.5) * 30, -i * 22); g.rotate((r - 0.5) * 0.12); box(g, -130, -22, 260, 22, i % 3 ? PARCH : '#efe2c0', 4, 2); if (i % 4 === 1) box(g, -12, -24, 24, 26, RED, 0, 2); g.restore(); } g.restore(); }
export function docTables(g, gy, s = 1, k = 1) { for (let i = 0; i < 3; i++) { const x = 400 + i * 560; box(g, x - 240, gy - 240, 480, 30, WOOD, 6, 4); box(g, x - 220, gy - 210, 24, 210, WOOD2, 5, 2); box(g, x + 196, gy - 210, 24, 210, WOOD2, 5, 2);
    const n = Math.round(clamp(k * 3 - i) * 12); for (let j = 0; j < 3; j++) docPile(g, x - 150 + j * 150, gy - 240, 0.55, n); } }
export function handcuffs(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); ring(g, -50, 0, 40, 12, STEEL2); ring(g, 50, 0, 40, 12, STEEL2); ring(g, -50, 0, 40, 3, INK); ring(g, 50, 0, 40, 3, INK); seg(g, [[-12, 0], [12, 0]], 10, STEEL2); g.restore(); }
export function sash(g, hx, hy, s = 1, f = 1) { g.save(); g.translate(hx, hy); g.scale(s * f, s); g.globalAlpha = 0.95; seg(g, [[-30, 40], [30, 140]], 22, RED); seg(g, [[-30, 40], [30, 140]], 4, INK); g.restore(); }
export function lawsuit(g, x, y, s = 1, o = {}) { parchment(g, x, y, s, { w: 340, h: 440, title: 'IN THE COURT OF CLAIMS', ts: 18, lines: 6, seal: false, col: '#fbf6e6', ...o });
  g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); lbl(g, o.amount || '$11,000,000', 0, 40, 46, RED); g.restore(); }
export function pass(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.06); g.scale(s, s); box(g, -170, -100, 340, 200, '#fbf6e6', 5, 3); serif(g, 'PASS', 0, -64, 36, INK); for (let i = 0; i < 3; i++) seg(g, [[-130, -20 + i * 26], [130, -20 + i * 26]], 3, alpha(GREY, 0.7));
  g.strokeStyle = '#2a3a6a'; g.lineWidth = 4; g.beginPath(); g.moveTo(10, 70); for (let i = 0; i < 7; i++) g.lineTo(24 + i * 18, 70 + (i % 2 ? -16 : 8)); g.stroke(); g.restore(); }
export function lantern(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); glow(g, 0, 0, 260, '#ffe2a0', 0.5); seg(g, [[0, -80], [0, -50]], 5, INK); box(g, -34, -50, 68, 90, alpha('#fff3c0', 0.95), 5, 8); oval(g, 0, -6, 10, 18 + Math.sin(t * 9) * 2, '#f5b04a', 0); box(g, -40, 40, 80, 16, '#4a4a4a', 4, 3); g.restore(); }
export function coinsPile(g, x, y, s = 1, n = 10) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < n; i++) { const c = i % 4, r = Math.floor(i / 4); oval(g, -60 + c * 40 + (r % 2) * 20, -r * 16, 26, 10, i % 3 ? GOLD : '#d9b25a', 3); } g.restore(); }

// ---------------------------------------------------------------- sets
export function surveyor(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, PLASTER); for (let i = 0; i < 18; i++) { const r = rng(i + 2); circle(g, r() * 2400 - 200, r() * 700, 30 + r() * 50, alpha(PLASTER2, 0.35)); }
    if (o.window !== false) { const wx = 160, wy = 150; g.save(); rr(g, wx, wy, 460, 400, 10); g.clip(); sky(g, ['#f4a860', '#fbd29a', '#fff0d0'], wy, wy + 400); circle(g, wx + 320, wy + 250, 60, alpha('#fff6dc', 0.95));
      shape(g, [[wx - 20, wy + 330], [wx + 140, wy + 250], [wx + 260, wy + 300], [wx + 480, wy + 240], [wx + 480, wy + 420], [wx - 20, wy + 420]], '#c98c5e', 4); g.fillStyle = SAND2; g.fillRect(wx, wy + 350, 460, 60); saguaro(g, wx + 110, wy + 380, 0.55); g.restore();
      box(g, wx - 20, wy - 20, 500, 440, 'rgba(0,0,0,0)', 0); g.strokeStyle = WOOD2; g.lineWidth = 22; g.strokeRect(wx - 6, wy - 6, 472, 412); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(wx - 18, wy - 18, 496, 436); seg(g, [[wx + 230, wy], [wx + 230, wy + 400]], 8, WOOD2); }
    for (let i = 0; i < 3; i++) { const y = 190 + i * 130; box(g, 1240, y, 600, 16, WOOD2, 5, 2); for (let j = 0; j < 7; j++) box(g, 1260 + j * 82, y - 90, 70, 90, j % 2 ? '#d8c49a' : '#c9b080', 4, 3); }
    for (let x = -400; x < 2600; x += 260) { box(g, x, -20, 60, 60, WOOD2, 5, 6); } seg(g, [[-400, 40], [2600, 40]], 6, INK);
    if (o.sign) { box(g, 680, 70, 520, 80, '#fbf3dd', 6, 6); serif(g, o.sign, 940, 112, 34, INK); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#b98a5e'); for (let x = -1400; x < 3400; x += 140) seg(g, [[x, gy], [x - 90, E.H + 80]], 4, alpha('#8d6a45', 0.45)); });
  return { GY: gy }; }

export function archive(g, t, cam, o = {}) { const gy = E.H * 0.8, d = o.dim ?? 0;
  layer(g, cam, 0.45, (g) => { all(g, '#e6d3ad'); box(g, 860, 30, 200, 260, SKY, 7, 90); glow(g, 960, 200, 600, '#fff2c8', 0.45 - d * 0.25);
    for (const sx of [-260, 160, 1160, 1580]) { box(g, sx, 40, 380, gy - 40, WOOD2, 7, 4); for (let r = 0; r < 6; r++) { const y = 80 + r * 120; box(g, sx + 16, y + 86, 348, 14, '#4a2e18', 0, 2);
        const rr2 = rng(sx + r * 7); for (let i = 0; i < 7; i++) { const bx = sx + 26 + i * 48, bh = 60 + rr2() * 24; box(g, bx, y + 86 - bh, 42, bh, i % 3 === 0 ? PARCH2 : PARCH, 3, 3); seg(g, [[bx, y + 86 - bh * 0.5], [bx + 42, y + 86 - bh * 0.5]], 5, RED); } } } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#a07a52'); for (let x = -1400; x < 3400; x += 180) seg(g, [[x, gy], [x - 100, E.H + 80]], 4, alpha('#6d4a2e', 0.4)); if (d > 0) { g.fillStyle = alpha('#2a1a10', d * 0.35); g.fillRect(-E.W * 2, -E.H * 2, E.W * 5, E.H * 5); } });
  return { GY: gy }; }

export function farm(g, t, cam, o = {}) { const gy = E.H * 0.8, dusk = !!o.dusk;
  layer(g, cam, 0.1, (g) => { sky(g, dusk ? ['#f4b878', '#fcd9a4', '#fff2d8'] : ['#bfe0e6', '#f3ecd6', '#fff6e2']); if (!dusk) { cloud(g, 300, 150, 0.8); cloud(g, 1460, 110, 0.6); } });
  layer(g, cam, 0.25, (g) => { shape(g, [[-400, gy - 180], [200, gy - 330], [420, gy - 300], [620, gy - 420], [820, gy - 260], [1300, gy - 300], [1700, gy - 230], [2400, gy - 200], [2400, gy], [-400, gy]], '#d9a274', 6); });
  layer(g, cam, 0.55, (g) => { shape(g, [[-600, gy - 90], [700, gy - 120], [2600, gy - 100], [2600, gy], [-600, gy]], SAND2, 5); saguaro(g, 260, gy - 60, 0.6); saguaro(g, 1760, gy - 70, 0.75); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = SAND; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK);
    for (let i = 0; i < 6; i++) seg(g, [[-400 + i * 90, gy + 20 + i * 30], [600 + i * 40, gy + 20 + i * 30]], 6, alpha(GREEN2, 0.6));
    // adobe farmhouse
    const hx = 980; box(g, hx, gy - 330, 560, 330, '#e7c896', 7, 4); for (let i = 0; i < 6; i++) circle(g, hx + 30 + i * 90, gy - 312, 12, WOOD2); box(g, hx + 60, gy - 220, 120, 110, SKY, 6, 3);
    const door = o.empty ? '#3a2614' : WOOD; box(g, hx + 320, gy - 240, 140, 240, door, 7, 4); if (!o.empty) circle(g, hx + 440, gy - 120, 8, GOLD);
    if (o.notice) doorNotice(g, hx + 390, gy - 150, 0.42);
    if (!o.empty) for (let i = 0; i < 4; i++) { const k = (t * 0.3 + i / 4) % 1; circle(g, hx + 500 + Math.sin(k * 6) * 14, gy - 360 - k * 200, 18 + k * 20, alpha('#ffffff', 0.6 * (1 - k))); }
    box(g, hx + 470, gy - 400, 50, 80, '#d8b480', 5, 2);
    for (let x = -300; x < 900; x += 120) { seg(g, [[x, gy], [x, gy - 110]], 8, WOOD2); } seg(g, [[-300, gy - 90], [860, gy - 90]], 6, WOOD2); seg(g, [[-300, gy - 50], [860, gy - 50]], 6, WOOD2); });
  return { GY: gy }; }

export function mine(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.1, (g) => { sky(g, ['#bfe0e6', '#f3ecd6', '#fff6e2']); cloud(g, 1500, 120, 0.7); });
  layer(g, cam, 0.4, (g) => { shape(g, [[-400, gy], [200, gy - 520], [700, gy - 640], [1200, gy - 560], [1700, gy - 380], [2400, gy - 200], [2400, gy]], '#b88a64', 7); for (let i = 0; i < 12; i++) { const r = rng(i + 9); oval(g, 300 + r() * 1200, gy - 100 - r() * 380, 30 + r() * 30, 18, alpha('#8a6446', 0.6), 0); }
    box(g, 760, gy - 340, 300, 340, '#2a1a10', 0, 140); box(g, 740, gy - 360, 40, 360, WOOD, 6, 2); box(g, 1040, gy - 360, 40, 360, WOOD, 6, 2); box(g, 720, gy - 390, 380, 50, WOOD2, 6, 2);
    if (o.sign !== false) { box(g, 760, gy - 470, 300, 70, '#fbf3dd', 6, 4); lbl(g, o.sign || 'SILVER KING', 910, gy - 434, 34, INK); } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#d6b484'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); for (const dx of [-40, 40]) seg(g, [[910 + dx, gy], [910 + dx * 6, E.H + 100]], 7, STEEL2); for (let i = 0; i < 6; i++) { const y = gy + 20 + i * 40; seg(g, [[910 - 50 - i * 40, y], [910 + 50 + i * 40, y]], 8, WOOD2); } });
  return { GY: gy }; }

export function arizola(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.1, (g) => { sky(g, ['#f6d49a', '#fce8c2', '#fff6e2']); cloud(g, 300, 140, 0.7); });
  layer(g, cam, 0.3, (g) => { shape(g, [[-400, gy - 160], [600, gy - 260], [1400, gy - 200], [2400, gy - 240], [2400, gy], [-400, gy]], '#d9a274', 6); });
  layer(g, cam, 0.6, (g) => { const hx = 560; box(g, hx, gy - 460, 800, 460, BRICK, 7, 4); for (let r = 0; r < 10; r++) seg(g, [[hx, gy - 440 + r * 44], [hx + 800, gy - 440 + r * 44]], 3, alpha(BRICK2, 0.8));
    shape(g, [[hx - 60, gy - 460], [hx + 400, gy - 640], [hx + 860, gy - 460]], '#8a4a2a', 7); box(g, hx - 40, gy - 260, 880, 40, '#9a5a32', 6, 2); for (let i = 0; i < 6; i++) box(g, hx + 20 + i * 150, gy - 220, 26, 220, '#a0603a', 5, 2);
    for (let i = 0; i < 4; i++) { box(g, hx + 70 + i * 190, gy - 410, 100, 120, SKY, 6, 3); } box(g, hx + 340, gy - 200, 120, 200, WOOD2, 6, 4);
    seg(g, [[1600, gy], [1620, gy - 420]], 16, '#8a6a4a'); for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.5; seg(g, [[1620, gy - 420], [1620 + Math.cos(a) * 170, gy - 420 + Math.sin(a) * 120 + 60]], 14, GREEN); } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = SAND; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK);
    for (const [x0, x1] of [[-400, 820], [1100, 2400]]) { box(g, x0, gy - 120, x1 - x0, 120, STONE, 6, 2); for (let x = x0; x < x1; x += 70) seg(g, [[x, gy - 120], [x + 10, gy]], 3, alpha(STONE2, 0.9)); }
    const k = clamp(o.gate ?? 0); for (const sd of [-1, 1]) { g.save(); g.translate(960 + sd * 140, gy - 140); g.scale(1 - k * 0.8, 1); box(g, sd < 0 ? 0 : -130, 0, 130, 140, 'rgba(0,0,0,0)', 0); for (let i = 0; i < 6; i++) seg(g, [[sd * (10 + i * 22), 0], [sd * (10 + i * 22), 140]], 5, '#3a3a3a'); g.restore(); } });
  return { GY: gy }; }

export function tent(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, CANVAS); for (let i = 0; i < 8; i++) seg(g, [[-200 + i * 320, -200], [960 + (i - 3.5) * 120, gy]], 5, alpha(CANVAS2, 0.9)); seg(g, [[960, -200], [960, gy]], 12, WOOD2);
    if (o.open) { g.save(); path(g, [[1300, gy], [1500, 200], [1700, gy]]); g.clip(); sky(g, ['#2e3550', '#4a4a6a'], 200, gy); for (let i = 0; i < 3; i++) { shape(g, [[1350 + i * 120, gy], [1410 + i * 120, gy - 120], [1470 + i * 120, gy]], '#d6c59c', 3); } g.restore(); shape(g, [[1300, gy], [1500, 200], [1700, gy]], 'rgba(0,0,0,0)', 6); }
    lantern(g, 960, 170, 1, t); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#8a7a56'); box(g, 260, gy - 120, 420, 40, '#7a6a4a', 6, 4); box(g, 280, gy - 80, 20, 80, WOOD2, 4, 2); box(g, 640, gy - 80, 20, 80, WOOD2, 4, 2); });
  return { GY: gy }; }

export function madrid(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.1, (g) => { sky(g, ['#bfe0e6', '#f3ecd6', '#fff6e2']); });
  layer(g, cam, 0.3, (g) => { box(g, 1380, 60, 160, 600, STONE, 6, 2); shape(g, [[1360, 60], [1460, -60], [1560, 60]], '#b85a3a', 6); box(g, 1430, 120, 60, 90, '#5a4a3a', 4, 30); });
  layer(g, cam, 0.6, (g) => { for (let i = 0; i < 4; i++) { const x = -200 + i * 620; box(g, x, 120, 560, gy - 120, i % 2 ? '#efd9b0' : '#f4e4c4', 7, 2); for (let j = 0; j < 3; j++) { box(g, x + 60 + j * 170, 200, 100, 140, SKY, 5, 3); box(g, x + 40 + j * 170, 336, 140, 20, '#3a3a3a', 4, 2); for (let f = 0; f < 3; f++) circle(g, x + 70 + j * 170 + f * 40, 330, 12, f % 2 ? RED : '#f0a0b0'); }
      for (let j = 0; j < 3; j++) { g.save(); g.beginPath(); g.moveTo(x + 40 + j * 170, gy); g.lineTo(x + 40 + j * 170, gy - 180); g.arc(x + 110 + j * 170, gy - 180, 70, Math.PI, 0); g.lineTo(x + 180 + j * 170, gy); g.closePath(); g.fillStyle = alpha('#8a6a4a', 0.55); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.restore(); } } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#d9c4a0'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); for (let r = 0; r < 4; r++) for (let x = -400; x < 2600; x += 90) oval(g, x + (r % 2) * 45, gy + 30 + r * 40, 36, 12, alpha('#b9a27e', 0.7), 0); });
  return { GY: gy }; }

export function desertrail(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.1, (g) => { sky(g, ['#f6d49a', '#fce8c2', '#fff6e2']); cloud(g, 400, 150, 0.8); cloud(g, 1500, 110, 0.6); });
  layer(g, cam, 0.25, (g) => { shape(g, [[-400, gy - 150], [300, gy - 300], [600, gy - 260], [1000, gy - 380], [1500, gy - 240], [2400, gy - 200], [2400, gy], [-400, gy]], '#d59b62', 6); });
  layer(g, cam, 0.55, (g) => { shape(g, [[-600, gy - 60], [2600, gy - 80], [2600, gy], [-600, gy]], SAND2, 5); saguaro(g, 180, gy - 40, 0.6); saguaro(g, 1700, gy - 50, 0.5);
    if (o.poles !== false) for (let x = -200; x < 2600; x += 420) { seg(g, [[x, gy - 40], [x, gy - 300]], 8, WOOD2); seg(g, [[x - 40, gy - 280], [x + 40, gy - 280]], 6, WOOD2); } if (o.poles !== false) { g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); for (let x = -200; x < 2600; x += 420) { g.moveTo(x, gy - 280); g.quadraticCurveTo(x + 210, gy - 250, x + 420, gy - 280); } g.stroke(); } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = SAND; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); for (let x = -1400; x < 3400; x += 60) seg(g, [[x, gy + 10], [x, gy + 40]], 10, WOOD2); seg(g, [[-1400, gy + 14], [3400, gy + 14]], 6, STEEL2); seg(g, [[-1400, gy + 36], [3400, gy + 36]], 6, STEEL2); });
  return { GY: gy }; }
