// poisonsquad.js — "The Government Fed Young Men Poison at Dinner" (the Poison Squad, Washington DC, 1902-1907): sets & props.
// Drawn light and warm; the lamplit grade warms them further.
// Sets:
//   basement — the Agriculture Department basement dining room: cream brick, hanging lamps, cook's hatch. opts sign (wall motto, default true),
//              stairs (stair rail on the right), scale (x of a brass platform scale standing on the floor), hatch (cook's serving hatch, default true).
//              Tables are props (table) drawn in front of seated figures with w: entries.
//   wlab     — Wiley's Bureau of Chemistry lab: benches, flasks, shelves of labelled bottles, tall windows. opts bright (Good Housekeeping lab, white tiles),
//              sign (text on the door glass).
//   office   — a bright 1900s government office upstairs: desks, tall window, wall clock, filing cabinets. opts clock (hour hand angle).
//   vstage   — vaudeville theatre: red curtains, footlights, rows of audience heads in front. opts lights 0..1.
//   prez     — the President's office: desk, flags, tall windows with drapes, portrait. opts night.
//   dcdome   — Washington street with the Capitol dome; opts crowd (count of walkers drawn by the shot), papers (newsboy stand).
// Props: table (white-cloth dining table front, o.places plates, o.skull jar, o.butter, o.milk), plate, capsule, skullJar, brassScale (needle angle),
//   thermometer, ledger (open book with lines, o.text), butter, milkGlass, boraxBox, bottle (label), wallSign, paper (newspaper with headline),
//   barrel, tin (label), calendar (page text), cereal (modern box with label), book (the playbook), mailSack, lawPaper (o.cross 0..1 red lines),
//   fakeJar (honey / jam / milk churn), turkey, wreathGrave, napkin (tucked-in napkin over a figure's chest).
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, clamp, lerp, ease } from '/engine/core.js';
import { picto } from './picto.js';
import { POSES } from '/engine/rig2d.js';
export const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', GOLD = '#e0b043';
const BRICK = '#eadcc0', BRICK2 = '#d9c6a2', MORTAR = '#f6eedb', WOOD = '#a0703f', WOOD2 = '#6d4424', CLOTH = '#fbfaf4', CLOTH2 = '#e8e3d4',
  BRASS = '#d1a24a', BRASS2 = '#a8792c', GLASS = '#d9eef0', GREY = '#6f695e', CREAM = '#fbf4e2', STEEL = '#c9ccc8', STEEL2 = '#9aa0a0',
  CURT = '#b8433a', CURT2 = '#8e2f2a', GREEN = '#5b8a4a', SKY = '#cfe6ea', NAVY = '#3a4a6a';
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
function lamp(g, x, y, t = 0) { seg(g, [[x, -400], [x, y - 40]], 4, INK); shape(g, [[x - 70, y], [x - 40, y - 46], [x + 40, y - 46], [x + 70, y]], '#3d5a45', 5); circle(g, x, y + 6, 14, '#fff3c0'); glow(g, x, y + 60, 320, '#ffe7a8', 0.45); }

// ---------------------------------------------------------------- sets
export function basement(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, BRICK);
    for (let r = 0; r < 26; r++) { const y = -500 + r * 52; seg(g, [[-1400, y], [3400, y]], 4, MORTAR); for (let c = 0; c < 40; c++) { const x = -1400 + c * 120 + (r % 2) * 60; seg(g, [[x, y], [x, y + 52]], 4, MORTAR); } }
    for (let i = 0; i < 26; i++) { const x = -1300 + ((i * 397) % 4600), y = -400 + ((i * 211) % 1100); box(g, x, y, 112, 44, alpha(BRICK2, 0.8), 0, 2); }
    // low ceiling beam
    box(g, -1400, -60, 4800, 70, WOOD2, 6, 2);
    if (o.hatch !== false) { box(g, 1380, 250, 360, 230, '#3e2a1a', 7, 4); glow(g, 1560, 360, 220, '#ffd890', 0.5); box(g, 1360, 470, 400, 26, WOOD, 6, 3); lbl(g, 'KITCHEN', 1560, 225, 26, GREY); }
    if (o.sign !== false) { const sx = o.signX ?? 620; box(g, sx - 330, 150, 660, 150, '#fbf3dd', 7, 6); serif(g, 'NONE BUT THE BRAVE', sx, 205, 42, INK); serif(g, 'CAN EAT THE FARE', sx, 258, 42, RED); }
    if (o.stairs) { const x0 = 1500; for (let i = 0; i < 8; i++) box(g, x0 + i * 50, gy - 60 - i * 70, 420 - i * 50, 70, WOOD, 5, 2); seg(g, [[x0 - 10, gy - 200], [x0 + 400, gy - 740]], 10, WOOD2); }
    for (const x of o.lamps ?? [300, 960, 1620]) lamp(g, x, 60, t); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#b9a37e'); for (let x = -1400; x < 3400; x += 160) seg(g, [[x, gy], [x - 120, E.H + 80]], 4, alpha('#8d6a45', 0.5));
    if (o.scale != null) brassScale(g, o.scale, gy, 1.2, { a: o.needle ?? 0, t }); });
  return { GY: gy }; }

export function wlab(g, t, cam, o = {}) { const gy = E.H * 0.8, bright = !!o.bright;
  layer(g, cam, 0.45, (g) => { all(g, bright ? '#f4f6f2' : '#efe3c8');
    if (bright) { for (let x = -1400; x < 3400; x += 80) seg(g, [[x, -500], [x, gy]], 3, '#d8ddd8'); for (let y = -500; y < gy; y += 80) seg(g, [[-1400, y], [3400, y]], 3, '#d8ddd8'); }
    for (const wx of [140, 620]) { box(g, wx, 60, 320, 470, SKY, 8, 4); seg(g, [[wx + 160, 60], [wx + 160, 530]], 7, INK); seg(g, [[wx, 290], [wx + 320, 290]], 7, INK); }
    for (let s = 0; s < 3; s++) { const y = 140 + s * 150; box(g, 1100, y, 760, 16, WOOD2, 5, 2); const r = rng(s + 3); for (let i = 0; i < 11; i++) { const x = 1130 + i * 66, h = 60 + r() * 40, c = ['#c9e3d6', '#e7d39a', '#d6c4e6', '#f0c8a8', '#cfe2ee'][i % 5]; box(g, x, y - h, 40, h, c, 4, 6); box(g, x + 4, y - h * 0.62, 32, 20, CREAM, 2, 2); } }
    if (o.sign) { lbl(g, o.sign, 1480, 40, 30, GREY); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, bright ? '#dcdcd6' : '#b9a37e');
    box(g, 280, gy - 230, 1400, 40, bright ? '#ffffff' : WOOD, 6, 4); for (const x of [320, 900, 1600]) box(g, x, gy - 190, 30, 190, WOOD2, 5, 2);
    // flasks and burner
    flask(g, 520, gy - 230, 1.0, '#9fd6c4', t); flask(g, 700, gy - 230, 0.8, '#f0d27a', t + 1); flask(g, 1380, gy - 230, 1.1, '#e6a8a0', t + 2);
    seg(g, [[1100, gy - 230], [1100, gy - 400]], 6, STEEL2); oval(g, 1100, gy - 410, 50, 12, STEEL, 4); circle(g, 1100, gy - 250, 18, '#f5b04a'); glow(g, 1100, gy - 260, 80, '#ffcf7a', 0.5); });
  return { GY: gy }; }
function flask(g, x, y, s, c, t) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-16, -150], [16, -150], [16, -100], [60, 0], [-60, 0], [-16, -100]], alpha(GLASS, 0.9), 5);
  shape(g, [[-34, -50], [34, -50], [56, -4], [-56, -4]], c, 0); for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; circle(g, -10 + i * 10, -40 - k * 100, 6, alpha('#ffffff', 0.8 * (1 - k))); } g.restore(); }

export function office(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#f2e8d2'); for (let x = -1400; x < 3400; x += 140) seg(g, [[x, 520], [x, gy]], 4, alpha('#c9b48a', 0.8)); seg(g, [[-1400, 520], [3400, 520]], 6, WOOD2);
    box(g, 160, 40, 420, 470, SKY, 8, 4); seg(g, [[370, 40], [370, 510]], 7, INK); seg(g, [[160, 270], [580, 270]], 7, INK); glow(g, 370, 300, 500, '#fff6d8', 0.5);
    circle(g, 1000, 180, 70, CREAM); ring(g, 1000, 180, 70, 7, INK); const a = o.clock ?? -0.5; seg(g, [[1000, 180], [1000 + Math.cos(a) * 40, 180 + Math.sin(a) * 40]], 7, INK); seg(g, [[1000, 180], [1000, 125]], 5, INK);
    for (const x of [1400, 1560]) { box(g, x, 200, 140, 320, '#9a8a6a', 6, 4); for (let i = 0; i < 4; i++) { box(g, x + 14, 216 + i * 76, 112, 60, '#b8a888', 4, 3); circle(g, x + 70, 246 + i * 76, 6, BRASS); } } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#b9a37e'); for (const x of [380, 1080]) { box(g, x, gy - 220, 420, 34, WOOD, 6, 4); box(g, x + 20, gy - 186, 34, 186, WOOD2, 5, 2); box(g, x + 366, gy - 186, 34, 186, WOOD2, 5, 2);
      for (let i = 0; i < 4; i++) box(g, x + 40 + i * 14, gy - 236 - i * 8, 160, 12, '#fffaf0', 3, 2); } });
  return { GY: gy }; }

export function stage(g, t, cam, o = {}) { const gy = E.H * 0.72, k = o.lights ?? 1;
  layer(g, cam, 0.45, (g) => { all(g, '#6a2a26'); box(g, -400, -200, 2720, 260, CURT, 6, 2); for (let x = -400; x < 2400; x += 120) { g.save(); g.fillStyle = CURT2; g.beginPath(); g.ellipse(x + 60, 60, 60, 26, 0, 0, Math.PI); g.fill(); g.restore(); }
    for (const side of [0, 1]) { const x0 = side ? 1560 : -400; box(g, x0, -200, 760, gy + 260, CURT, 6, 2); for (let i = 0; i < 6; i++) seg(g, [[x0 + 60 + i * 120, -200], [x0 + 60 + i * 120, gy]], 6, CURT2); }
    box(g, 360, 60, 1200, gy - 60, '#f3dfb4', 6, 2); glow(g, 960, gy - 200, 700, '#fff3c0', 0.6 * k); });
  layer(g, cam, 0.85, (g) => { box(g, -400, gy, 2720, 70, WOOD, 6, 2); for (let i = 0; i < 12; i++) { const x = 220 + i * 140; circle(g, x, gy + 20, 14, '#fff3c0'); glow(g, x, gy, 120, '#ffe7a8', 0.5 * k); }
    g.fillStyle = '#3a2420'; g.fillRect(-1400, gy + 70, 4800, 1000); for (let r = 0; r < 2; r++) for (let i = 0; i < 18; i++) { const x = -60 + i * 120 + r * 60, y = gy + 210 + r * 110; circle(g, x, y, 46, '#1e1412'); ring(g, x, y, 46, 4, '#5a4038'); } });
  return { GY: gy }; }

export function prez(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#efe4c6'); for (let x = -1400; x < 3400; x += 200) seg(g, [[x, -500], [x, gy]], 3, alpha('#dccb9e', 0.9));
    for (const wx of [200, 1440]) { box(g, wx, 60, 300, 520, o.night ? '#2e3550' : SKY, 8, 4); seg(g, [[wx + 150, 60], [wx + 150, 580]], 7, INK); box(g, wx - 70, 30, 90, 580, CURT, 5, 20); box(g, wx + 280, 30, 90, 580, CURT, 5, 20); }
    box(g, 820, 120, 280, 340, '#d9c49a', 8, 4); box(g, 850, 150, 220, 280, '#8a6a4a', 4, 2); circle(g, 960, 250, 50, '#e8d4b4'); box(g, 900, 300, 120, 110, '#2e2e3a', 3, 10);
    flag(g, 660, gy - 10, 1); flag(g, 1290, gy - 10, 1); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#8a3a32'); for (let x = -1400; x < 3400; x += 200) seg(g, [[x, gy], [x - 80, E.H + 60]], 3, alpha('#5a2420', 0.4));
    if (o.desk !== false) { box(g, 640, gy - 250, 640, 60, WOOD2, 7, 6); box(g, 670, gy - 190, 580, 190, WOOD, 6, 4); box(g, 700, gy - 170, 220, 150, '#8a5a32', 4, 3); box(g, 1000, gy - 170, 220, 150, '#8a5a32', 4, 3); } });
  return { GY: gy }; }
function flag(g, x, gy, s) { seg(g, [[x, gy], [x, gy - 520 * s]], 8, BRASS2); circle(g, x, gy - 530 * s, 12, BRASS); const y0 = gy - 510 * s;
  for (let i = 0; i < 7; i++) box(g, x + 4, y0 + i * 22 * s, 150 * s, 22 * s, i % 2 ? '#fbf6ea' : '#c8463a', 0, 2); box(g, x + 4, y0, 64 * s, 88 * s, NAVY, 0, 2); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(x + 4, y0, 150 * s, 154 * s); }

export function capitol(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.15, (g) => { sky(g, ['#cfe3e6', '#f1ecd8', '#fbf1da']); for (const [x, y, s] of [[300, 160, 1], [1500, 120, 0.8]]) for (const [dx, dy, r] of [[0, 0, 50], [50, -20, 60], [110, 0, 48]]) circle(g, x + dx * s, y + dy * s, r * s, alpha('#fff', 0.85)); });
  layer(g, cam, 0.3, (g) => { const cx = 960; box(g, cx - 420, 380, 840, 160, '#f3eee0', 6, 2); for (let i = 0; i < 13; i++) box(g, cx - 400 + i * 64, 400, 22, 130, '#e3dccb', 3, 2);
    box(g, cx - 160, 300, 320, 90, '#f3eee0', 6, 2); g.beginPath(); g.ellipse(cx, 300, 170, 150, 0, Math.PI, 0); g.fillStyle = '#f6f2e6'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); box(g, cx - 20, 120, 40, 50, '#f3eee0', 5, 2); });
  layer(g, cam, 0.6, (g) => { for (const [x, w, h, c] of [[-200, 360, 380, '#d9a27a'], [160, 300, 320, '#c98d6a'], [1460, 320, 360, '#d9a27a'], [1780, 380, 300, '#c98d6a']]) { box(g, x, gy - h, w, h, c, 6, 2); for (let r = 0; r < 3; r++) for (let c2 = 0; c2 < 3; c2++) box(g, x + 30 + c2 * (w - 60) / 3, gy - h + 40 + r * 100, 50, 60, SKY, 4, 2); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#cbb796'); seg(g, [[-1400, gy + 60], [3400, gy + 60]], 4, alpha('#a08a66', 0.7));
    if (o.papers) { box(g, 1300, gy - 160, 240, 160, WOOD, 6, 3); for (let i = 0; i < 4; i++) box(g, 1320 + i * 52, gy - 200, 46, 50, '#f4efe2', 3, 2); lbl(g, 'POST', 1420, gy - 80, 34, INK); } });
  return { GY: gy }; }

// ---------------------------------------------------------------- props
export function plate(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); oval(g, 0, 0, 70, 20, '#ffffff', 5); oval(g, 0, -2, 44, 11, o.food || '#d8b070', 3); g.restore(); }
export function milkGlass(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-22, -70], [22, -70], [18, 0], [-18, 0]], alpha(GLASS, 0.9), 4); box(g, -18, -56, 36, 54, '#fbfbf6', 0, 2); g.restore(); }
export function butter(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); oval(g, 0, 0, 56, 14, STEEL, 4); box(g, -30, -34, 60, 30, '#f4d77a', 4, 4); g.restore(); }
export function skullJar(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -50, -150, 100, 150, alpha(GLASS, 0.95), 6, 14); box(g, -56, -176, 112, 30, '#7a5a3a', 6, 6); box(g, -40, -120, 80, 84, '#fbf6e6', 5, 6);
  circle(g, 0, -88, 22, INK); circle(g, -8, -90, 6, '#fbf6e6'); circle(g, 8, -90, 6, '#fbf6e6'); box(g, -12, -72, 24, 12, INK, 0, 2); seg(g, [[-30, -54], [30, -42]], 6, INK); seg(g, [[-30, -42], [30, -54]], 6, INK);
  for (let i = 0; i < 6; i++) circle(g, -30 + i * 12, -20, 6, '#ffffff'); g.restore(); }
export function capsule(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.4); g.scale(s, s); box(g, -40, -16, 40, 32, '#f4f1e4', 4, 16); box(g, 0, -16, 40, 32, o.col || RED, 4, 16); g.restore(); }
export function table(g, x, gy, w = 900, o = {}) { const top = gy - (o.h ?? 230); box(g, x - w / 2, top, w, 30, CLOTH, 6, 4); shape(g, [[x - w / 2, top + 26], [x + w / 2, top + 26], [x + w / 2 + 14, top + 150], [x - w / 2 - 14, top + 150]], CLOTH2, 6);
  for (let i = 0; i < Math.floor(w / 120); i++) seg(g, [[x - w / 2 + 60 + i * 120, top + 40], [x - w / 2 + 50 + i * 120, top + 145]], 3, alpha('#c9c2ae', 0.9));
  box(g, x - w / 2 + 20, top + 150, 22, gy - top - 150, WOOD2, 5, 2); box(g, x + w / 2 - 42, top + 150, 22, gy - top - 150, WOOD2, 5, 2);
  const n = o.places ?? Math.max(1, Math.floor(w / 300)); for (let i = 0; i < n; i++) { const px = x - w / 2 + (i + 0.5) * (w / n); plate(g, px, top + 4, 0.9, { food: o.food }); seg(g, [[px - 90, top + 4], [px - 90, top - 6]], 4, STEEL2); seg(g, [[px + 90, top + 4], [px + 90, top - 6]], 4, STEEL2); }
  if (o.milk) milkGlass(g, x + w / 2 - 120, top + 6, 0.9); if (o.butter) butter(g, x - w / 2 + 160, top + 6, 0.9); if (o.skull) skullJar(g, o.skullX ?? x + w * 0.3, top + 8, o.skullS ?? 0.8); if (o.capsules) for (let i = 0; i < n; i++) capsule(g, x - w / 2 + (i + 0.5) * (w / n) + 40, top - 4, 0.5, { rot: 0.2 }); }
export function brassScale(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -110, -40, 220, 40, BRASS2, 6, 6); box(g, -16, -320, 32, 280, BRASS, 6, 4); circle(g, 0, -360, 70, '#fbf6e6'); ring(g, 0, -360, 70, 8, BRASS2); ring(g, 0, -360, 70, 3, INK);
  for (let i = 0; i < 9; i++) { const a = -2.4 + i * 0.6; seg(g, [[Math.cos(a) * 52, -360 + Math.sin(a) * 52], [Math.cos(a) * 62, -360 + Math.sin(a) * 62]], 3, INK); }
  const a = -Math.PI / 2 + (o.a ?? 0) + Math.sin((o.t ?? 0) * 6) * 0.03; seg(g, [[0, -360], [Math.cos(a) * 55, -360 + Math.sin(a) * 55]], 5, RED); circle(g, 0, -360, 7, INK); g.restore(); }
export function thermometer(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); box(g, -10, -120, 20, 120, '#f6f6f0', 4, 10); circle(g, 0, 4, 14, RED); ring(g, 0, 4, 14, 4, INK); box(g, -4, -80, 8, 80, RED, 0, 3); g.restore(); }
export function ledger(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); box(g, -200, -130, 400, 260, '#5a3a24', 6, 10); box(g, -186, -118, 184, 236, '#fbf6e6', 4, 4); box(g, 2, -118, 184, 236, '#fbf6e6', 4, 4);
  for (let i = 0; i < 9; i++) { seg(g, [[-170, -90 + i * 24], [-20, -90 + i * 24]], 3, alpha('#8a8070', 0.6)); seg(g, [[20, -90 + i * 24], [170, -90 + i * 24]], 3, alpha('#8a8070', 0.6)); }
  if (o.text) { lbl(g, o.text, 94, 0, o.size || 30, o.col || RED); } if (o.blank) { lbl(g, '?', 94, 0, 90, RED); } g.restore(); }
export function boraxBox(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -70, -180, 140, 180, '#f0e2b0', 6, 6); box(g, -70, -180, 140, 50, '#3a6a9a', 6, 6); lbl(g, o.label || 'BORAX', 0, -90, 30, INK); g.restore(); }
export function bottle(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-40, 0], [-40, -130], [-16, -160], [-16, -200], [16, -200], [16, -160], [40, -130], [40, 0]], o.col || '#a9cfb8', 6); box(g, -20, -214, 40, 18, '#7a5a3a', 4, 4);
  box(g, -34, -110, 68, 70, '#fbf6e6', 4, 4); if (o.skull !== false) { circle(g, 0, -86, 13, INK); circle(g, -5, -88, 4, '#fbf6e6'); circle(g, 5, -88, 4, '#fbf6e6'); } if (o.label) lbl(g, o.label, 0, -55, o.size || 13, INK); g.restore(); }
export function wallSign(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -330, -75, 660, 150, '#fbf3dd', 7, 6); serif(g, 'NONE BUT THE BRAVE', 0, -20, 42, INK); serif(g, 'CAN EAT THE FARE', 0, 34, 42, RED); g.restore(); }
export function paper(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.04); g.scale(s, s); box(g, -230, -300, 460, 600, '#f4efe2', 6, 4); serif(g, o.mast || 'THE WASHINGTON POST', 0, -255, 30, INK); seg(g, [[-210, -230], [210, -230]], 4, INK);
  (o.lines || ['POISON', 'SQUAD']).forEach((l, i) => lbl(g, l, 0, -170 + i * 70, o.hs || 64, i === 0 && o.red !== false ? RED : INK)); for (let i = 0; i < 9; i++) seg(g, [[-200, 0 + i * 28], [i % 3 === 2 ? 60 : 200, 0 + i * 28]], 4, alpha('#8a8070', 0.6));
  if (o.date) lbl(g, o.date, 0, -212, 18, GREY); g.restore(); }
export function barrel(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-70, 0], [-84, -90], [-70, -180], [70, -180], [84, -90], [70, 0]], WOOD, 6); for (const y of [-30, -150]) seg(g, [[-76, y], [76, y]], 8, '#4a4a4a'); if (o.label) lbl(g, o.label, 0, -90, 22, INK); g.restore(); }
export function tin(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -50, -110, 100, 110, o.col || '#e0e4e6', 6, 8); oval(g, 0, -110, 50, 12, STEEL, 5); box(g, -44, -80, 88, 46, '#fbf6e6', 3, 3); lbl(g, o.label || 'SACCHARIN', 0, -57, 14, INK); g.restore(); }
export function calendar(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -150, -190, 300, 380, '#fbf6e6', 6, 6); box(g, -150, -190, 300, 80, RED, 6, 6); lbl(g, o.month || 'JUNE', 0, -150, 44, '#ffffff'); lbl(g, o.day || '30', 0, 10, 150, INK); if (o.year) lbl(g, o.year, 0, 140, 40, GREY); g.restore(); }
export function cereal(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(s, s); box(g, -110, -300, 220, 300, '#f0b23a', 6, 6); circle(g, 0, -200, 60, '#ffffff'); lbl(g, 'OATS', 0, -200, 36, RED);
  if (o.back) { box(g, -96, -280, 192, 260, '#ffffff', 4, 4); lbl(g, 'INGREDIENTS', 0, -250, 20, INK); for (let i = 0; i < 8; i++) seg(g, [[-80, -220 + i * 24], [70 - (i % 3) * 30, -220 + i * 24]], 4, alpha('#6f695e', 0.7)); } g.restore(); }
export function book(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.06); g.scale(s, s); box(g, -130, -180, 260, 360, '#f4ead2', 7, 8); box(g, -130, -180, 30, 360, ACC, 6, 4); lbl(g, 'THE STICK', 15, -90, 32, INK); lbl(g, 'VIDEO', 15, -50, 32, INK); lbl(g, 'PLAYBOOK', 15, -10, 32, RED);
  circle(g, 15, 90, 40, '#ffffff'); ring(g, 15, 90, 40, 6, INK); seg(g, [[15, 130], [15, 170]], 6, INK); g.restore(); }
export function mailSack(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-80, 0], [-100, -120], [-60, -200], [60, -200], [100, -120], [80, 0]], '#c9b080', 6); seg(g, [[-50, -200], [50, -200]], 10, WOOD2); lbl(g, 'U.S. MAIL', 0, -100, 22, INK);
  const r = rng(o.seed || 1); for (let i = 0; i < 6; i++) { g.save(); g.translate(-60 + r() * 120, -210 - r() * 50); g.rotate(r() - 0.5); box(g, -30, -18, 60, 36, '#fbf6e6', 3, 2); seg(g, [[-30, -18], [0, 4], [30, -18]], 2, INK); g.restore(); } g.restore(); }
export function lawPaper(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? 0.02); g.scale(s, s); box(g, -220, -290, 440, 580, '#fbf6e6', 6, 4); serif(g, 'AN ACT', 0, -240, 34, INK); serif(g, 'FOR PREVENTING THE MANUFACTURE', 0, -200, 15, GREY); serif(g, 'OF ADULTERATED FOODS', 0, -178, 15, GREY);
  for (let i = 0; i < 14; i++) seg(g, [[-190, -130 + i * 28], [180 - (i % 4) * 30, -130 + i * 28]], 4, alpha('#8a8070', 0.6)); const k = clamp(o.cross ?? 0); for (let i = 0; i < 5; i++) { const kk = clamp(k * 5 - i); if (kk > 0) seg(g, [[-190, -74 + i * 56], [-190 + 370 * kk, -74 + i * 56]], 8, RED); }
  if (o.sign) { serif(g, 'June 30, 1906', 0, 250, 22, INK); } g.restore(); }
export function fakeJar(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const kind = o.kind || 'honey';
  if (kind === 'churn') { shape(g, [[-60, 0], [-50, -200], [50, -200], [60, 0]], STEEL, 6); oval(g, 0, -200, 50, 12, STEEL2, 5); lbl(g, 'MILK', 0, -100, 26, INK); g.restore(); return; }
  box(g, -60, -160, 120, 160, kind === 'jam' ? '#d0473e' : '#f0c35a', 6, 14); box(g, -66, -180, 132, 26, '#7a5a3a', 5, 6); box(g, -48, -120, 96, 60, '#fbf6e6', 4, 4); lbl(g, kind === 'jam' ? 'JAM' : 'HONEY', 0, -90, 22, INK);
  if (kind === 'jam') for (let i = 0; i < 10; i++) circle(g, -40 + (i * 37) % 80, -40 + (i * 13) % 30, 4, '#f4e0a0'); g.restore(); }
export function turkey(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); oval(g, 0, 0, 120, 26, '#ffffff', 5); oval(g, 0, -50, 100, 60, '#c98a3a', 6); oval(g, -80, -70, 26, 14, '#e0b070', 4, -0.6); oval(g, 80, -70, 26, 14, '#e0b070', 4, 0.6); g.restore(); }
export function wreathGrave(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-80, 0], [-80, -170], [-50, -210], [50, -210], [80, -170], [80, 0]], '#d8d4c8', 6); ring(g, 0, -90, 46, 16, GREEN); circle(g, 0, -44, 10, RED); g.restore(); }
export function napkin(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-34, 0], [34, 0], [44, 90], [0, 110], [-44, 90]], '#ffffff', 5); seg(g, [[-20, 30], [20, 30]], 3, alpha('#c9c2ae', 1)); g.restore(); }
