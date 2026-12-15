// demara.js — "He Faked Being a Monk, a Professor and a Surgeon" (Ferdinand "Fred" Demara, 1921-1982): sets & props.
// Drawn in the classic palette; the lamplit grade warms them.
// Sets: sickbay (destroyer sickbay: riveted cream walls, porthole, swinging lamp, operating table; opts table (default true), patient, ladder, roll 0..1 tilt, night),
//   destroyer (grey destroyer at sea; opts night, guns (flashes), x ship position, port (harbour skyline)), cabin (ship cabin: bunk, desk, porthole, books; opt night),
//   messdeck (ship mess: long table, pipes, hammocks), cloister (stone monastery cloister; opt snow, sign), lecture (college lecture hall: chalkboard, podium, rows; opt sign, board text),
//   recruit (1951 navy recruiting office: poster, desk; opt sign), ward (hospital ward with beds; opts night, beds), kitchen (Grand Falls breakfast kitchen, snowy window),
//   blaine (pine-forest border post; opt sign), cellblock (prison corridor with barred cells; opt sign), islandschool (one-room island schoolhouse, sea window), radio (ship radio room at night),
//   lawrence (1930s mill-town street with a big house; opt small: the smaller house).
// Props: robe (brown monk's robe over a figure, rip 0..1 flies off), scalpel, textbook (open book; k flips pages), stretcher, opTable (with blanket patient), tray (instruments),
//   idCard, dogTag, diploma, folder, signal, pliers, tooth, dish (with bullet), pills, envelope, keys, lifeMag, beerGlass, collar (clerical), stethoscope, report, cabinet,
//   stamp (rubber stamp + form), basin, bookCover, marquee, faceBig (big readable face: 'bulge' | 'scream' | 'grin' | 'calm').
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, clamp, lerp, ease } from '/engine/core.js';
import { pictoHead } from './picto.js';
const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', PAPER = '#f4efe4', GREY = '#6f695e', WOOD = '#a0703f', WOOD2 = '#6d4424',
  HULL = '#7d858a', HULL2 = '#5c6469', CREAMW = '#ece3cc', CREAMW2 = '#ddd1b3', STEEL = '#c9ccc8', STEEL2 = '#9aa0a0', ROBE = '#7a4b26', ROBE2 = '#5e3a1d',
  STONE = '#d9c9a6', STONE2 = '#bfae88', NAVYB = '#2f3d5c', GOWN = '#fbfbf6', BLOOD = '#a8231d';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; path(g, P); g.stroke(); } };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK, font = FONTS.ui) => text(g, s, x, y, { size, color: col, font, weight: 900 });
export const serif = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.serif || FONTS.ui, weight: 700 });
const sky = (g, cols) => { const gr = g.createLinearGradient(0, -200, 0, 900); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const glow = (g, x, y, r, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, alpha(c, a)); gr.addColorStop(1, alpha(c, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
const ground = (g, gy, c) => { g.fillStyle = c; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); };
const screen = (g, c) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = c; g.fillRect(0, 0, 4000, 4000); g.restore(); };
const rivets = (g, x0, x1, y, step = 60) => { for (let x = x0; x < x1; x += step) circle(g, x, y, 5, alpha('#8a7f68', 0.8)); };
const porthole = (g, x, y, r = 60, night = false) => { circle(g, x, y, r + 16, STEEL2); ring(g, x, y, r + 16, 6, INK); circle(g, x, y, r, night ? '#1f2a3a' : '#a9d3dc'); if (!night) seg(g, [[x - r * 0.9, y + r * 0.25], [x + r * 0.9, y + r * 0.25]], 6, alpha('#ffffff', 0.7)); else circle(g, x + r * 0.3, y - r * 0.3, 8, '#fff6d8'); ring(g, x, y, r, 6, INK); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; circle(g, x + Math.cos(a) * (r + 8), y + Math.sin(a) * (r + 8), 4, INK); } };
export function hangLamp(g, x, y, len, t = 0, swing = 0.12) { const a = Math.sin(t * 1.6) * swing; const ex = x + Math.sin(a) * len, ey = y + Math.cos(a) * len; seg(g, [[x, y], [ex, ey]], 4, INK); glow(g, ex, ey + 30, 340, '#ffe0a0', 0.5); shape(g, [[ex - 50, ey + 36], [ex + 50, ey + 36], [ex + 26, ey], [ex - 26, ey]], '#3e4a44', 5); circle(g, ex, ey + 42, 14, '#fff2c4'); }

// ---------------------------------------------------------------- big readable face over a picto head: 'bulge' | 'scream' | 'grin' | 'calm' | 'sweat'
export function faceBig(g, x, y, s, pose, mode = 'bulge', f = 1, o = {}) { const [hx, hy] = pictoHead({ x, y, s, pose, facing: f }); const r = 25 * s; g.save(); g.translate(hx + 2 * s * f, hy);
  circle(g, 0, 0, r * 1.02, INK);
  const ey = o.mask ? -0.22 * r : -0.12 * r;
  for (const ex of [-0.36, 0.36]) { const er = r * (mode === 'calm' ? 0.24 : 0.31); circle(g, ex * r, ey, er, '#fdfdfd');
    if (mode !== 'calm') { g.strokeStyle = '#d8262a'; g.lineWidth = 2.2 * s / 2; for (const a of [0.3, 1.2, 2.4, 3.4, 4.6, 5.6]) { g.beginPath(); g.moveTo(ex * r + Math.cos(a) * er * 0.95, ey + Math.sin(a) * er * 0.95); g.lineTo(ex * r + Math.cos(a + 0.2) * er * 0.5, ey + Math.sin(a + 0.2) * er * 0.5); g.stroke(); } }
    circle(g, ex * r + (o.look || 0) * er * 0.4, ey + 0.04 * r, r * 0.08, INK); }
  if (o.mask) { shape(g, [[-r * 0.78, r * 0.05], [r * 0.78, r * 0.05], [r * 0.7, r * 0.62], [0, r * 0.82], [-r * 0.7, r * 0.62]], GOWN, 3 * s / 2); seg(g, [[-r * 0.78, r * 0.12], [-r * 1.0, -r * 0.1]], 2 * s / 2, INK); seg(g, [[r * 0.78, r * 0.12], [r * 1.0, -r * 0.1]], 2 * s / 2, INK); for (const dy of [0.28, 0.44]) seg(g, [[-r * 0.5, r * dy], [r * 0.5, r * dy]], 1.5 * s / 2, alpha(GREY, 0.7)); }
  else { g.fillStyle = '#fdfdfd'; g.strokeStyle = '#fdfdfd'; g.lineCap = 'round';
    if (mode === 'scream') { g.beginPath(); g.ellipse(0, r * 0.48, r * 0.22, r * 0.3, 0, 0, Math.PI * 2); g.fill(); circle(g, 0, r * 0.55, r * 0.12, '#8a1a1a'); }
    else if (mode === 'grin') { g.beginPath(); g.moveTo(-r * 0.5, r * 0.28); g.quadraticCurveTo(0, r * 0.95, r * 0.5, r * 0.28); g.closePath(); g.fill(); }
    else if (mode === 'calm') { g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(-r * 0.28, r * 0.38); g.quadraticCurveTo(0, r * 0.6, r * 0.28, r * 0.38); g.stroke(); }
    else { g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(-r * 0.18, r * 0.5); g.quadraticCurveTo(0, r * 0.4, r * 0.18, r * 0.5); g.stroke(); } }
  if (o.sweat) { const k = ((o.t || 0) * 0.7) % 1; g.fillStyle = '#9fd4ec'; g.beginPath(); g.ellipse(r * 0.9, -r * 0.3 + k * r * 0.8, r * 0.09, r * 0.14, 0, 0, Math.PI * 2); g.fill(); }
  g.restore(); }

// ---------------------------------------------------------------- the monk's robe over a standing figure; rip 0..1 flings it off to the left (x, gy = figure feet)
export function robe(g, x, gy, s = 1, rip = 0, o = {}) { const k = ease.out(clamp(rip)); if (k >= 1) return; g.save(); g.translate(x, gy); g.scale(s, s);
  g.globalAlpha = 1 - clamp((k - 0.6) / 0.4); g.translate(-k * 260, -k * 160); g.rotate(-k * 0.9);
  const sw = Math.sin((o.t || 0) * 3) * 3;
  shape(g, [[-30, -176], [30, -176], [52 + sw, -4], [-52 + sw, -4]], ROBE, 4); seg(g, [[0, -170], [sw * 0.5, -6]], 2.5, alpha(ROBE2, 0.9));
  seg(g, [[-28, -84], [28, -84]], 6, '#d8c28a'); seg(g, [[16, -84], [22, -40]], 4, '#d8c28a');
  // sleeves
  shape(g, [[-30, -170], [-48, -110], [-34, -100], [-22, -150]], ROBE2, 3); shape(g, [[30, -170], [48, -110], [34, -100], [22, -150]], ROBE2, 3);
  // hood (behind/around head) unless o.hood false
  if (o.hood !== false) { g.beginPath(); g.ellipse(0, -198, 34, 36, 0, Math.PI * 0.85, Math.PI * 2.15); g.lineWidth = 12; g.strokeStyle = ROBE; g.stroke(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
  if (k > 0.05) { g.globalAlpha *= 0.8; for (let i = 0; i < 5; i++) seg(g, [[40 + i * 8, -150 + i * 30], [70 + i * 12, -160 + i * 30]], 4, alpha('#ffffff', 0.8)); }
  g.restore(); }

// ---------------------------------------------------------------- props
export function scalpel(g, x, y, s = 1, rot = -0.6, glint = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -70, -7, 90, 14, STEEL2, 4, 4); shape(g, [[20, -7], [70, -10], [86, -2], [20, 7]], '#e8ecee', 4); if (glint) { glow(g, 74, -6, 40, '#ffffff', 0.9 * glint); } g.restore(); }
export function textbook(g, x, y, s = 1, k = 0, title = 'SURGERY', o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  box(g, -190, -16, 380, 30, '#7a2f2a', 5, 6); shape(g, [[-180, -10], [0, 0], [0, -150], [-180, -160]], PAPER, 5); shape(g, [[180, -10], [0, 0], [0, -150], [180, -160]], PAPER, 5);
  for (let i = 0; i < 6; i++) { seg(g, [[-160, -130 + i * 20], [-24, -124 + i * 20]], 3, alpha(GREY, 0.6)); seg(g, [[24, -124 + i * 20], [160 - (i % 2) * 30, -130 + i * 20]], 3, alpha(GREY, 0.6)); }
  if (o.diagram) { ring(g, -90, -60, 30, 4, RED); seg(g, [[-120, -60], [-60, -60]], 3, RED); }
  const f = (k * 6) % 1; if (k > 0) { const a = f * Math.PI; g.save(); g.scale(Math.cos(a), 1); shape(g, [[0, 0], [170, -10], [170, -160], [0, -150]], '#fbf7ec', 4); g.restore(); }
  if (title) lbl(g, title, 0, 34, 24, '#f6e7c8'); g.restore(); }
export function bookCover(g, x, y, s = 1, title = ['SURGERY', 'FOR BEGINNERS'], col = '#7a2f2a') { g.save(); g.translate(x, y); g.scale(s, s); box(g, -140, -190, 280, 380, col, 6, 8); box(g, -120, -170, 240, 340, alpha('#000000', 0), 3, 6); [].concat(title).forEach((t, i) => lbl(g, t, 0, -60 + i * 46, i ? 30 : 44, '#f6e7c8')); seg(g, [[-80, 90], [80, 90]], 4, '#e0b043'); g.restore(); }
export function stretcher(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); seg(g, [[-260, 0], [260, 0]], 10, WOOD2); box(g, -220, -26, 440, 26, '#cfc7a8', 5, 6);
  if (o.man !== false) { oval(g, -170, -40, 30, 28, INK, 0); shape(g, [[-140, -26], [200, -26], [210, -60], [-130, -64]], o.blanket || '#8a8f6a', 5); if (o.blood !== false) oval(g, -40, -54, 30, 12, BLOOD, 0); } g.restore(); }
export function opTable(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); for (const dx of [-240, 240]) seg(g, [[dx, 0], [dx, -230]], 12, STEEL2); box(g, -300, -250, 600, 30, STEEL, 6, 6);
  if (o.patient !== false) { oval(g, -230, -290, 38, 36, INK, 0); shape(g, [[-200, -262], [280, -262], [290, -320], [60, -332], [-190, -312]], o.blanket || '#8a8f6a', 5);
    if (o.chest) { oval(g, -110, -318, 50, 22, '#e6dcc6', 4); circle(g, -110, -318, 9 * (o.wound ?? 1), BLOOD); } if (o.blood) oval(g, -20, -300, 36, 10, BLOOD, 0); }
  g.restore(); }
export function tray(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x + (o.rattle ? Math.sin(t * 30) * 2 : 0), y); g.scale(s, s); box(g, -130, -12, 260, 24, STEEL, 5, 6);
  scalpel(g, -70, -20, 0.5, -0.1); seg(g, [[-10, -30], [40, -20]], 6, STEEL2); seg(g, [[-10, -18], [40, -26]], 6, STEEL2); circle(g, 80, -22, 12, STEEL2); ring(g, 80, -22, 12, 3, INK); g.restore(); }
export function idCard(g, x, y, s = 1, name = 'DR. JOSEPH CYR', o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || -0.04); g.scale(s, s); box(g, -220, -130, 440, 260, '#efe6cf', 6, 12); box(g, -220, -130, 440, 50, NAVYB, 0, 0); lbl(g, o.head || 'ROYAL CANADIAN NAVY', 0, -104, 24, '#f6e7c8');
  box(g, -190, -60, 120, 150, '#cdbf9e', 4, 6); circle(g, -130, -20, 28, INK); shape(g, [[-170, 80], [-90, 80], [-100, 20], [-160, 20]], INK, 0);
  lbl(g, name, 70, -20, name.length > 14 ? 30 : 36); lbl(g, o.sub || 'SURGEON-LIEUTENANT', 70, 30, 22, GREY); if (o.strike) { seg(g, [[-50, -14], [200, -30]], 10, RED); } g.restore(); }
export function dogTag(g, x, y, s = 1, name = 'IGNOLIA, A.', t = 0) { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 2) * 0.08); g.scale(s, s); seg(g, [[0, -200], [0, -90]], 3, STEEL2); box(g, -130, -80, 260, 150, STEEL, 6, 40); circle(g, 0, -60, 10, '#888'); lbl(g, name, 0, -6, 30); lbl(g, 'U.S. ARMY', 0, 36, 22, GREY); g.restore(); }
export function diploma(g, x, y, s = 1, name = 'ROBERT LINTON FRENCH', deg = 'Ph.D.', o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); box(g, -300, -200, 600, 400, WOOD2, 8, 6); box(g, -270, -170, 540, 340, '#f6efdc', 4, 2);
  serif(g, 'Doctor of Philosophy', 0, -110, 34); lbl(g, name, 0, -30, name.length > 16 ? 34 : 42); serif(g, deg, 0, 30, 40, RED); circle(g, 180, 110, 36, RED); ring(g, 180, 110, 36, 4, INK); seg(g, [[-200, 110], [40, 110]], 3, INK); g.restore(); }
export function folder(g, x, y, s = 1, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -160, -110, 320, 220, '#6b4a2b', 6, 8); box(g, -140, -128, 120, 30, '#6b4a2b', 5, 6); if (o.open) { box(g, -130, -150, 260, 170, '#f6efdc', 4, 2); lbl(g, 'M.D.', 0, -80, 40, RED); lbl(g, 'JOSEPH C. CYR', 0, -30, 26); } g.restore(); }
export function signal(g, x, y, s = 1, lines = ['CAPTAIN\'S EYES ONLY'], k = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.02); box(g, -330, -170, 660, 340, '#f3efe0', 6, 4); lbl(g, 'NAVAL MESSAGE', 0, -130, 26, GREY); seg(g, [[-300, -106], [300, -106]], 3, INK);
  lines.forEach((l, i) => { const vis = Math.floor(clamp(k * lines.length - i) * l.length); if (vis > 0) lbl(g, l.slice(0, vis), 0, -50 + i * 56, 34, i === lines.length - 1 ? RED : INK); }); g.restore(); }
export function pliers(g, x, y, s = 1, rot = 0, open = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); for (const sgn of [-1, 1]) { g.save(); g.rotate(sgn * open * 0.15); seg(g, [[-140, sgn * 18], [0, 0], [70, sgn * 8]], 14, STEEL2); seg(g, [[-140, sgn * 18], [-60, sgn * 10]], 18, RED); g.restore(); } circle(g, 0, 0, 10, INK); g.restore(); }
export function tooth(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-30, -40], [30, -40], [36, 0], [20, 50], [6, 10], [-6, 10], [-20, 50], [-36, 0]], '#fbf6e8', 5); g.restore(); }
export function dish(g, x, y, s = 1, bullet = 1) { g.save(); g.translate(x, y); g.scale(s, s); oval(g, 0, 0, 90, 26, STEEL, 5); oval(g, 0, -4, 66, 16, '#dfe3e0', 0); if (bullet > 0) { const k = ease.outBack(clamp(bullet)); g.save(); g.translate(0, -10 - (1 - k) * 80); shape(g, [[-22, -8], [12, -8], [24, 0], [12, 8], [-22, 8]], '#b9853a', 4); g.restore(); } g.restore(); }
export function pills(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -34, -90, 68, 90, alpha('#c9883a', 0.85), 5, 8); box(g, -38, -112, 76, 26, '#f3efe0', 5, 4); box(g, -26, -60, 52, 30, '#f3efe0', 0, 2); for (const [dx, dy] of [[60, -6], [80, -14], [50, -18]]) oval(g, dx, dy, 10, 6, '#fbfbf6', 3); g.restore(); }
export function envelope(g, x, y, s = 1, label = '$') { g.save(); g.translate(x, y); g.scale(s, s); box(g, -120, -70, 240, 140, '#efe2c0', 5, 4); seg(g, [[-120, -70], [0, 10], [120, -70]], 4, INK); lbl(g, label, 0, 40, 34, '#2f6b3a'); g.restore(); }
export function keys(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 3) * 0.2); g.scale(s, s); ring(g, 0, 0, 30, 7, STEEL2); for (const a of [0.6, 1.4, 2.2]) { g.save(); g.rotate(a); box(g, 26, -8, 80, 16, STEEL, 4, 4); box(g, 90, -2, 14, 24, STEEL, 3, 2); g.restore(); } g.restore(); }
export function lifeMag(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0.03); g.scale(s, s); box(g, -180, -240, 360, 480, '#f3efe0', 6, 4); box(g, -170, -230, 120, 64, RED, 0, 0); lbl(g, 'LIFE', -110, -196, 44, '#ffffff');
  lbl(g, 'THE GREAT IMPOSTOR', 20, -130, 26); box(g, -130, -100, 260, 260, '#cdbf9e', 4, 4); circle(g, 0, 0, 54, INK); shape(g, [[-80, 160], [80, 160], [60, 70], [-60, 70]], INK, 0); if (o.cap) { box(g, -60, -68, 120, 26, NAVYB, 3, 6); } g.restore(); }
export function beerGlass(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-40, -140], [40, -140], [32, 0], [-32, 0]], alpha('#f0b84a', 0.75), 5); box(g, -44, -160, 88, 26, '#fbfbf6', 0, 12); if (o.print) for (const [dx, dy] of [[-12, -80], [14, -60]]) { ring(g, dx, dy, 12, 2, alpha(INK, 0.6)); ring(g, dx, dy, 7, 2, alpha(INK, 0.6)); } g.restore(); }
export function collar(g, hx, hy, r) { box(g, hx - r * 0.5, hy + r * 1.05, r, r * 0.3, '#fbfbf6', 2, 3); }
export function stethoscope(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-60, -80); g.quadraticCurveTo(-70, 40, 0, 40); g.quadraticCurveTo(70, 40, 60, -80); g.stroke(); seg(g, [[0, 40], [0, 120]], 8, INK); circle(g, 0, 140, 26, STEEL); ring(g, 0, 140, 26, 5, INK); g.restore(); }
export function report(g, x, y, s = 1, k = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0.02); g.scale(s, s); box(g, -260, -330, 520, 660, '#f6f1e2', 6, 4); lbl(g, 'MEDICAL OFFICER\'S REPORT', 0, -280, 26); lbl(g, 'SURG.-LT. J. C. CYR', 0, -230, 24, GREY);
  for (let i = 0; i < 4; i++) seg(g, [[-220, -170 + i * 30], [220 - (i % 2) * 40, -170 + i * 30]], 4, alpha(GREY, 0.6));
  lbl(g, '"LACKS TRAINING IN', 0, -20, 34); lbl(g, 'MEDICINE AND SURGERY,', 0, 26, 34); lbl(g, 'ESPECIALLY IN DIAGNOSIS"', 0, 72, 34);
  if (k > 0) { seg(g, [[-230, 100], [lerp(-230, 230, clamp(k)), 100]], 8, RED); } for (let i = 0; i < 4; i++) seg(g, [[-220, 160 + i * 30], [200, 160 + i * 30]], 4, alpha(GREY, 0.5)); g.restore(); }
export function cabinet(g, x, gy, s = 1, open = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -120, -460, 240, 460, '#8a8f84', 6, 4); for (let i = 0; i < 4; i++) { const o = i === 1 ? open * 120 : 0; box(g, -104 + o * 0, -444 + i * 110, 208, 96, '#a3a89c', 5, 4); box(g, -30, -404 + i * 110, 60, 14, STEEL2, 3, 4); if (i === 1 && open > 0) { box(g, -100, -470 + i * 110 - open * 30, 200, 40, '#f6f1e2', 3, 2); } } g.restore(); }
export function stampForm(g, x, y, s = 1, k = 0, n = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -200, -140, 400, 280, '#f6f1e2', 5, 4); for (let i = 0; i < 5; i++) seg(g, [[-170, -100 + i * 34], [170 - (i % 2) * 50, -100 + i * 34]], 4, alpha(GREY, 0.5));
  for (let i = 0; i < n; i++) { const kk = clamp(k * n - i); if (kk > 0.5) { g.save(); g.translate(-60 + i * 70, 60 + (i % 2) * 20); g.rotate(-0.2 + i * 0.1); ring(g, 0, 0, 44, 6, RED); lbl(g, 'OK', 0, 2, 30, RED); g.restore(); } } g.restore(); }
export function basin(g, x, gy, s = 1, t = 0, run = 1) { g.save(); g.translate(x, gy); g.scale(s, s); seg(g, [[0, 0], [0, -200]], 12, STEEL2); oval(g, 0, -220, 120, 30, STEEL, 6); seg(g, [[0, -330], [0, -290], [30, -290]], 10, STEEL2); if (run) for (let i = 0; i < 6; i++) { const k = ((t * 2 + i / 6) % 1); circle(g, 30, -280 + k * 60, 5, alpha('#8fc4e0', 1 - k)); } g.restore(); }
export function marquee(g, x, y, s = 1, t = 0, title = 'THE GREAT IMPOSTOR') { g.save(); g.translate(x, y); g.scale(s, s); box(g, -380, -110, 760, 220, '#2f1501', 8, 12); for (let i = 0; i < 22; i++) { circle(g, -360 + i * 34, -96, 9, (i + Math.floor(t * 6)) % 2 ? '#fff2c4' : '#ffb84a'); circle(g, -360 + i * 34, 96, 9, (i + Math.floor(t * 6)) % 2 ? '#ffb84a' : '#fff2c4'); } lbl(g, 'NOW SHOWING', 0, -46, 28, '#f6e7c8'); lbl(g, title, 0, 20, 54, '#ffd27a'); g.restore(); }

// ---------------------------------------------------------------- sets
export function sickbay(g, t, cam, o = {}) { const gy = E.H * 0.8, night = !!o.night, roll = o.roll ? Math.sin(t * 1.2) * 0.02 * o.roll : 0;
  g.save(); if (roll) { g.translate(960, 540); g.rotate(roll); g.translate(-960, -540); }
  layer(g, cam, 0.45, (g) => { all(g, CREAMW); for (let x = -400; x < 2600; x += 320) { seg(g, [[x, -200], [x, gy]], 8, CREAMW2); rivets(g, x + 20, x + 300, 40); rivets(g, x + 20, x + 300, gy - 30); }
    // pipes along the ceiling
    seg(g, [[-400, 30], [2600, 30]], 22, '#b9b29a'); seg(g, [[-400, 70], [2600, 70]], 12, '#a49c84');
    porthole(g, o.portX ?? 1500, 300, 64, night);
    // shelves with bottles
    box(g, 160, 240, 420, 18, WOOD2, 4, 2); for (let i = 0; i < 7; i++) box(g, 180 + i * 56, 170, 36, 70, i % 3 ? '#cbe0e3' : '#c9883a', 3, 6);
    box(g, 160, 380, 420, 18, WOOD2, 4, 2); for (let i = 0; i < 4; i++) box(g, 190 + i * 100, 300, 80, 80, '#efe6cf', 3, 4);
    lbl(g, '+', 1760, 200, 120, RED);
    if (o.ladder) { for (const dx of [0, 140]) seg(g, [[o.ladder + dx, -100], [o.ladder + dx - 60, gy]], 12, STEEL2); for (let i = 0; i < 8; i++) seg(g, [[o.ladder - i * 7.5, -40 + i * 110], [o.ladder + 140 - i * 7.5, -40 + i * 110]], 10, STEEL2); }
    hangLamp(g, o.lampX ?? 960, -60, 220, t, 0.14 + (o.roll || 0) * 0.08); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#8f8a78'); for (let x = -600; x < 2800; x += 120) seg(g, [[x, gy + 4], [x - 40, gy + 300]], 3, alpha(INK, 0.25)); if (o.table !== false) opTable(g, o.tx ?? 1080, gy + 20, 1, { patient: o.patient ?? true, chest: o.chest, blood: o.blood, wound: o.wound }); });
  g.restore(); if (night) screen(g, alpha('#101828', 0.25)); return { GY: gy }; }
export function destroyer(g, t, cam, o = {}) { const gy = E.H * 0.8, night = !!o.night;
  layer(g, cam, 0.1, (g) => { sky(g, night ? ['#1c2236', '#2c3350', '#3d4462'] : ['#f6d6a0', '#fbe8c4', '#fff6e2']); if (!night) circle(g, 1580, 220, 80, alpha('#fff6dc', 0.95)); else { const r = rng(4); for (let i = 0; i < 60; i++) circle(g, r() * 2000, r() * 500, 2, alpha('#ffffff', 0.7)); }
    if (o.port) { for (let i = 0; i < 14; i++) box(g, -100 + i * 160, gy - 260 - (i * 37 % 90), 120, 300, night ? '#2d2a3a' : '#cdb48a', 4, 2); }
    if (o.coast) { shape(g, [[-200, gy - 200], [300, gy - 320], [700, gy - 220], [900, gy - 200]], night ? '#262a30' : '#b5a27a', 5); } });
  layer(g, cam, 0.5, (g) => { g.fillStyle = night ? '#24304a' : '#7fb3c2'; g.fillRect(-E.W * 2, gy - 200, E.W * 5, E.H * 2); for (let i = 0; i < 18; i++) seg(g, [[-300 + i * 160 + Math.sin(t + i) * 20, gy - 120 + (i % 4) * 50], [-220 + i * 160 + Math.sin(t + i) * 20, gy - 120 + (i % 4) * 50]], 5, alpha('#ffffff', night ? 0.3 : 0.6));
    const sx = (o.x ?? 960) + (o.move ? t * o.move : 0), bob = Math.sin(t * 1.5) * 6; g.save(); g.translate(sx, gy - 150 + bob); g.scale(o.s ?? 1, o.s ?? 1);
    shape(g, [[-560, -60], [520, -60], [600, -110], [560, 40], [-520, 40]], night ? '#4a535a' : HULL, 7); box(g, -300, -150, 300, 90, night ? '#555e66' : '#a3abb0', 6, 4); box(g, -220, -230, 140, 80, night ? '#555e66' : '#a3abb0', 6, 4); box(g, 40, -130, 120, 70, night ? '#555e66' : '#a3abb0', 6, 4);
    seg(g, [[-150, -230], [-150, -380]], 8, INK); seg(g, [[-200, -340], [-100, -340]], 6, INK); box(g, -60, -210, 50, 90, HULL2, 5, 4);
    for (const gx of [340, -420]) { box(g, gx - 40, -110, 80, 50, HULL2, 5, 8); seg(g, [[gx + (gx > 0 ? 30 : -30), -94], [gx + (gx > 0 ? 160 : -160), -110]], 12, INK); }
    lbl(g, o.num ?? '218', 420, -16, 40, '#f4efe4');
    if (o.guns) { for (const [gx, ph] of [[340, 0], [-420, 0.5]]) { const k = ((t + ph) % 1.4); if (k < 0.18) { glow(g, gx + (gx > 0 ? 190 : -190), -110, 180, '#ffd27a', 0.9); circle(g, gx + (gx > 0 ? 180 : -180), -110, 34, '#fff2a0'); } } }
    if (!night) { box(g, -120, -320, 6, 6, INK, 0, 0); } g.restore(); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = night ? '#1c2640' : '#6aa2b3'; g.fillRect(-E.W * 2, gy + 30, E.W * 5, E.H * 2); for (let i = 0; i < 14; i++) seg(g, [[-200 + i * 180 + Math.sin(t * 1.3 + i) * 30, gy + 80 + (i % 3) * 40], [-100 + i * 180 + Math.sin(t * 1.3 + i) * 30, gy + 80 + (i % 3) * 40]], 6, alpha('#ffffff', night ? 0.25 : 0.55)); });
  return { GY: gy }; }
export function cabin(g, t, cam, o = {}) { const gy = E.H * 0.8, night = !!o.night;
  layer(g, cam, 0.45, (g) => { all(g, CREAMW); for (let x = -400; x < 2600; x += 320) { seg(g, [[x, -200], [x, gy]], 8, CREAMW2); rivets(g, x + 20, x + 300, 40); }
    seg(g, [[-400, 30], [2600, 30]], 22, '#b9b29a'); porthole(g, 1500, 280, 56, night);
    box(g, 200, 420, 520, 110, '#7d6a4e', 6, 4); box(g, 220, 380, 480, 50, '#f3efe0', 5, 10); seg(g, [[200, 530], [720, 530]], 6, INK);
    box(g, 900, 260, 360, 18, WOOD2, 4, 2); for (let i = 0; i < 8; i++) box(g, 910 + i * 42, 160 + (i % 3) * 10, 34, 100 - (i % 3) * 10, ['#7a2f2a', '#2f3d5c', '#5e6b3a', '#8a5a32'][i % 4], 3, 3);
    if (o.door !== false) { box(g, 1700, 140, 230, gy - 140, '#9aa0a0', 7, 6); circle(g, 1730, 470, 12, INK); }
    hangLamp(g, 1100, -40, 200, t, 0.08); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#8f8a78'); box(g, 860, gy - 250, 440, 26, WOOD, 6, 4); for (const dx of [880, 1260]) seg(g, [[dx, gy - 226], [dx, gy]], 12, WOOD2); if (o.chair !== false) { box(g, 600, gy - 160, 120, 16, WOOD, 5, 3); seg(g, [[610, gy - 150], [610, gy]], 8, WOOD2); seg(g, [[710, gy - 150], [710, gy]], 8, WOOD2); seg(g, [[710, gy - 150], [720, gy - 320]], 8, WOOD2); } });
  if (night) screen(g, alpha('#101828', 0.25)); return { GY: gy }; }
export function messdeck(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, CREAMW); for (let x = -400; x < 2600; x += 320) { seg(g, [[x, -200], [x, gy]], 8, CREAMW2); rivets(g, x + 20, x + 300, 40); } seg(g, [[-400, 30], [2600, 30]], 22, '#b9b29a'); seg(g, [[-400, 90], [2600, 90]], 14, '#a49c84');
    for (const hx of [200, 700, 1300, 1800]) { g.strokeStyle = '#c9bfa0'; g.lineWidth = 30; g.beginPath(); g.moveTo(hx - 160, 130); g.quadraticCurveTo(hx, 260, hx + 160, 130); g.stroke(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
    porthole(g, 420, 400, 50); porthole(g, 1540, 400, 50); hangLamp(g, 960, -40, 200, t, 0.1); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#8f8a78'); if (o.table !== false) { box(g, 360, gy - 200, 1200, 26, WOOD, 6, 4); for (const dx of [400, 1520]) seg(g, [[dx, gy - 176], [dx, gy]], 14, WOOD2); for (let i = 0; i < 5; i++) { oval(g, 500 + i * 230, gy - 214, 40, 10, '#e6e1d0', 4); } } });
  return { GY: gy }; }
export function cloister(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.15, (g) => { sky(g, o.dawn ? ['#f3c58f', '#fbe2bb', '#fff3dd'] : ['#cfe3ea', '#e8f0ea', '#fbf4e2']); });
  layer(g, cam, 0.45, (g) => { all(g, STONE); g.fillStyle = alpha('#fbf4e2', 1);
    for (let i = 0; i < 7; i++) { const x = -60 + i * 320; g.beginPath(); g.moveTo(x + 50, gy - 80); g.lineTo(x + 50, 300); g.arc(x + 160, 300, 110, Math.PI, 0); g.lineTo(x + 270, gy - 80); g.closePath(); g.fillStyle = o.dawn ? '#f8dcae' : '#e8eee4'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); box(g, x + 20, 200, 30, gy - 260, STONE2, 5, 2); }
    if (o.sign) { box(g, 660, 40, 600, 90, WOOD2, 6, 8); lbl(g, o.sign, 960, 86, 36, '#f6e7c8'); }
    if (o.bell !== false) { circle(g, 1820, 90, 0, INK); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy - 80, '#c9b892'); for (let x = -600; x < 2800; x += 140) seg(g, [[x, gy - 76], [x - 60, gy + 300]], 3, alpha(INK, 0.25)); if (o.snow) { const r = rng(3); for (let i = 0; i < 80; i++) { const yy = (r() * 1200 + t * 60) % 1100; circle(g, r() * 1920, yy - 60, 4, alpha('#ffffff', 0.9)); } } });
  return { GY: gy }; }
export function lecture(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#e9dcc0'); g.fillStyle = '#b88d5c'; g.fillRect(-E.W, gy - 260, E.W * 3, 260); for (let x = -400; x < 2600; x += 120) seg(g, [[x, gy - 260], [x, gy]], 3, alpha(WOOD2, 0.6));
    box(g, 380, 140, 900, 400, '#2f4a3c', 10, 6); const tx = o.board ?? 'PSYCHOLOGY 101'; g.save(); lbl(g, tx, 830, 220, 54, '#eef0e6'); for (let i = 0; i < 3; i++) seg(g, [[480, 300 + i * 60], [1180 - i * 120, 300 + i * 60]], 5, alpha('#eef0e6', 0.6)); g.restore();
    if (o.sign !== false) { box(g, 1420, 120, 380, 80, WOOD2, 6, 8); lbl(g, o.sign || 'GANNON COLLEGE', 1610, 160, o.sign && o.sign.length > 16 ? 24 : 30, '#f6e7c8'); }
    for (const x of [1460, 1700]) { box(g, x, 260, 160, 260, '#cfe0e6', 6, 4); seg(g, [[x + 80, 260], [x + 80, 520]], 4, INK); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#8a6038'); if (o.podium !== false) { shape(g, [[o.px ?? 560, gy], [(o.px ?? 560) + 160, gy], [(o.px ?? 560) + 140, gy - 250], [(o.px ?? 560) + 20, gy - 250]], WOOD, 6); box(g, (o.px ?? 560) - 10, gy - 270, 180, 30, WOOD2, 5, 4); } });
  if (o.rows !== false) layer(g, cam, 1.1, (g) => { for (let i = 0; i < 8; i++) { const x = 760 + i * 150; circle(g, x, E.H * 0.8 + 140, 46, INK); shape(g, [[x - 60, E.H * 0.8 + 300], [x + 60, E.H * 0.8 + 300], [x + 40, E.H * 0.8 + 180], [x - 40, E.H * 0.8 + 180]], INK, 0); } box(g, 600, E.H * 0.8 + 230, 1400, 30, WOOD, 6, 4); });
  return { GY: gy }; }
export function recruit(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#e8dcc0'); g.fillStyle = '#9fb0b4'; g.fillRect(-E.W, gy - 300, E.W * 3, 300); seg(g, [[-E.W, gy - 300], [E.W * 3, gy - 300]], 6, INK);
    box(g, 260, 120, 320, 440, '#f3efe0', 6, 4); box(g, 280, 140, 280, 70, NAVYB, 0, 0); lbl(g, 'JOIN THE', 420, 176, 34, '#f6e7c8'); lbl(g, 'NAVY', 420, 270, 70, RED); shape(g, [[340, 460], [500, 460], [470, 340], [370, 340]], NAVYB, 4); circle(g, 420, 320, 30, INK);
    box(g, 1360, 120, 420, 90, WOOD2, 6, 8); lbl(g, o.sign || 'RCN RECRUITING', 1570, 165, 32, '#f6e7c8'); box(g, 1420, 240, 300, 300, '#cfe0e6', 6, 4); seg(g, [[1570, 240], [1570, 540]], 4, INK);
    if (o.flag !== false) { seg(g, [[700, 560], [700, 150]], 6, INK); box(g, 700, 150, 160, 100, '#f3efe0', 4, 2); box(g, 700, 150, 40, 100, RED, 0, 0); box(g, 820, 150, 40, 100, RED, 0, 0); lbl(g, '✦', 780, 200, 40, RED); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#7a5a3a'); if (o.desk !== false) { box(g, o.dx ?? 1100, gy - 230, 500, 34, WOOD, 6, 4); box(g, (o.dx ?? 1100) + 20, gy - 196, 460, 196, '#8a5a32', 6, 4); box(g, (o.dx ?? 1100) + 60, gy - 280, 160, 46, '#f3efe0', 4, 2); } });
  return { GY: gy }; }
export function ward(g, t, cam, o = {}) { const gy = E.H * 0.8, night = !!o.night;
  layer(g, cam, 0.45, (g) => { all(g, night ? '#cbbf9e' : '#efe6cf'); g.fillStyle = night ? '#a89c7c' : '#d9cfb3'; g.fillRect(-E.W, gy - 220, E.W * 3, 220);
    for (const x of [300, 1000, 1700]) { box(g, x - 140, 140, 280, 320, night ? '#2c3350' : '#cfe0e6', 6, 4); seg(g, [[x, 140], [x, 460]], 4, INK); if (night) circle(g, x + 60, 220, 16, '#fff6d8'); }
    lbl(g, '+', 660, 220, 90, RED); if (o.sign) { box(g, 1200, 60, 520, 80, WOOD2, 6, 8); lbl(g, o.sign, 1460, 100, 28, '#f6e7c8'); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, night ? '#8a8270' : '#bfb497'); for (const bx of o.beds ?? [420, 1500]) { box(g, bx - 220, gy - 200, 440, 40, '#f6f3ea', 5, 8); box(g, bx - 230, gy - 160, 460, 20, STEEL2, 4, 4); for (const dx of [-220, 220]) seg(g, [[bx + dx, gy - 160], [bx + dx, gy]], 8, STEEL2); seg(g, [[bx - 230, gy - 300], [bx - 230, gy - 160]], 10, STEEL2); box(g, bx - 210, gy - 230, 100, 40, '#ffffff', 4, 14); } });
  if (night) screen(g, alpha('#101828', 0.2)); return { GY: gy }; }
export function kitchen(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#f1e1bd'); for (let x = -400; x < 2600; x += 60) seg(g, [[x, -200], [x, gy]], 2, alpha('#d8c28a', 0.7));
    box(g, 1300, 160, 420, 360, '#dfeef2', 8, 4); seg(g, [[1510, 160], [1510, 520]], 6, INK); seg(g, [[1300, 340], [1720, 340]], 6, INK); const r = rng(5); for (let i = 0; i < 40; i++) { const yy = 170 + ((r() * 340 + t * 40) % 340); circle(g, 1310 + r() * 400, yy, 4, '#ffffff'); } shape(g, [[1300, 520], [1720, 520], [1720, 470], [1300, 490]], '#ffffff', 4);
    box(g, 260, 200, 300, 18, WOOD2, 4, 2); for (let i = 0; i < 4; i++) oval(g, 300 + i * 70, 180, 26, 20, ['#d9483b', '#f3efe0', '#2f6b3a', '#e0b043'][i], 3); circle(g, 900, 160, 50, '#f3efe0'); ring(g, 900, 160, 50, 5, INK); seg(g, [[900, 160], [900, 128]], 4, INK); seg(g, [[900, 160], [924, 160]], 4, INK); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#a0703f'); if (o.table !== false) { box(g, 500, gy - 220, 700, 30, '#c9a06a', 6, 4); for (const dx of [530, 1170]) seg(g, [[dx, gy - 190], [dx, gy]], 12, WOOD2); oval(g, 700, gy - 228, 50, 12, '#f3efe0', 4); box(g, 860, gy - 270, 40, 50, '#f3efe0', 4, 6); } });
  return { GY: gy }; }
export function blaine(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.15, (g) => { sky(g, ['#cfe3ea', '#eaf0e2', '#fbf1da']); });
  layer(g, cam, 0.4, (g) => { for (let i = 0; i < 16; i++) { const x = -200 + i * 150, h = 300 + (i * 53 % 160); shape(g, [[x, gy - 40], [x + 120, gy - 40], [x + 60, gy - 40 - h]], i % 2 ? '#3d5a3a' : '#4f6e47', 5); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#b9a57e'); g.fillStyle = '#8a8478'; g.fillRect(-E.W, gy + 20, E.W * 3, 140); for (let x = -600; x < 2800; x += 160) box(g, x, gy + 84, 80, 10, '#f3efe0', 0, 2);
    box(g, 1300, gy - 300, 220, 300, '#e8dcc0', 6, 4); shape(g, [[1280, gy - 300], [1540, gy - 300], [1410, gy - 380]], RED, 6); box(g, 1340, gy - 240, 140, 90, '#cfe0e6', 5, 4);
    seg(g, [[1100, gy], [1100, gy - 160]], 12, INK); box(g, 1100, gy - 170, 420, 24, '#f3efe0', 5, 4); for (let i = 0; i < 5; i++) box(g, 1120 + i * 80, gy - 170, 40, 24, RED, 0, 0);
    seg(g, [[700, gy], [700, gy - 280]], 10, WOOD2); box(g, 540, gy - 400, 320, 130, '#2f5a3a', 6, 8); lbl(g, o.sign || 'BLAINE', 700, gy - 350, 44, '#f6e7c8'); lbl(g, 'U.S. BORDER', 700, gy - 302, 24, '#f6e7c8'); });
  return { GY: gy }; }
export function cellblock(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#d9cfb3'); g.fillStyle = '#b7ab8d'; g.fillRect(-E.W, gy - 200, E.W * 3, 200); for (let x = -400; x < 2600; x += 360) { box(g, x, 120, 300, gy - 120, '#6e6656', 6, 4); for (let i = 1; i < 6; i++) seg(g, [[x + i * 50, 120], [x + i * 50, gy]], 9, INK); seg(g, [[x, 300], [x + 300, 300]], 8, INK); }
    if (o.sign) { box(g, 700, 30, 520, 76, WOOD2, 6, 8); lbl(g, o.sign, 960, 68, 28, '#f6e7c8'); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#8f877a'); });
  return { GY: gy }; }
export function islandschool(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#efdcb5'); for (let x = -400; x < 2600; x += 70) seg(g, [[x, -200], [x, gy]], 3, alpha('#c9a06a', 0.7)); box(g, 320, 150, 760, 360, '#2f4a3c', 10, 6); lbl(g, o.board || 'ENGLISH', 700, 230, 54, '#eef0e6');
    box(g, 1340, 160, 380, 300, '#a9d3dc', 8, 4); g.fillStyle = '#7fb3c2'; g.fillRect(1346, 340, 368, 114); for (let i = 0; i < 4; i++) seg(g, [[1370 + i * 80, 380], [1420 + i * 80, 380]], 4, '#ffffff'); seg(g, [[1530, 160], [1530, 460]], 6, INK); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#a0703f'); for (let i = 0; i < 3; i++) { box(g, 1000 + i * 260, gy - 150, 200, 20, WOOD, 5, 3); seg(g, [[1010 + i * 260, gy - 130], [1010 + i * 260, gy]], 8, WOOD2); seg(g, [[1190 + i * 260, gy - 130], [1190 + i * 260, gy]], 8, WOOD2); } });
  return { GY: gy }; }
export function radio(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#bfb497'); for (let x = -400; x < 2600; x += 320) { seg(g, [[x, -200], [x, gy]], 8, '#a89c7c'); rivets(g, x + 20, x + 300, 40); }
    box(g, 300, 160, 900, 360, '#5c6469', 7, 6); for (let i = 0; i < 6; i++) { circle(g, 400 + i * 140, 260, 40, '#2a2f33'); ring(g, 400 + i * 140, 260, 40, 5, INK); seg(g, [[400 + i * 140, 260], [400 + i * 140 + Math.cos(i + t) * 30, 260 + Math.sin(i + t) * 30]], 4, '#e0b043'); }
    for (let i = 0; i < 10; i++) circle(g, 380 + i * 80, 420, 10, (Math.floor(t * 4) + i) % 3 ? '#4a5a3a' : '#9fe07a');
    const fl = ((t % 1.6) < 0.15); porthole(g, 1550, 300, 60, true); if (fl) glow(g, 1550, 300, 200, '#ffd27a', 0.9); hangLamp(g, 960, -40, 200, t, 0.06); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#6e6858'); box(g, 300, gy - 250, 900, 30, WOOD, 6, 4); });
  screen(g, alpha('#101828', 0.2)); return { GY: gy }; }
export function lawrence(g, t, cam, o = {}) { const gy = E.H * 0.8, small = !!o.small;
  layer(g, cam, 0.15, (g) => { sky(g, ['#f6d6a0', '#fbe8c4', '#fff6e2']); for (const x of [200, 1700]) { box(g, x - 30, 200, 60, 400, '#9b5a3a', 5, 2); } });
  layer(g, cam, 0.45, (g) => { for (let i = 0; i < 8; i++) box(g, -200 + i * 300, gy - 360 - (i % 3) * 40, 260, 400, '#b5684a', 5, 2);
    if (!small) { box(g, 640, gy - 520, 640, 520, '#efe2c6', 7, 4); shape(g, [[600, gy - 520], [1320, gy - 520], [960, gy - 700]], '#7a4a2a', 7); for (const [x, y] of [[720, gy - 440], [1120, gy - 440], [720, gy - 260], [1120, gy - 260]]) box(g, x, y, 100, 120, '#cfe0e6', 5, 4); box(g, 910, gy - 200, 100, 200, WOOD2, 5, 4); box(g, 860, gy - 30, 200, 30, '#d8c9a8', 5, 2); }
    else { box(g, 760, gy - 300, 400, 300, '#cdbf9e', 7, 4); shape(g, [[730, gy - 300], [1190, gy - 300], [960, gy - 420]], '#6d4424', 7); box(g, 800, gy - 240, 90, 100, '#cfe0e6', 5, 4); box(g, 920, gy - 160, 80, 160, WOOD2, 5, 4); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#a89a80'); });
  return { GY: gy }; }
