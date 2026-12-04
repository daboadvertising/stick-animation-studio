// geniuses.js — "History's Greatest Geniuses Were Deeply Weird": sets & props (locked classic palette).
// Sets: nstudy (Newton's Cambridge study; opts dark 0..1 (shutters closed), beam 0..1 (light through a crack + prism rainbow), night),
// nyhotel (1920s New York hotel room; opts pigeons n, night, sill (white pigeon on the sill), glow 0..1),
// nypark (Manhattan park with skyline; opts pigeons n), franklin (London room 1768, open sash window, house opposite; opts open, neighbour),
// vienna (Beethoven's room: piano, table, window), flat (cutaway: Beethoven's room upstairs, family dinner below; opts drip 0..1),
// trinity (Trinity College Great Court: gate, lawn, fountain; opts sign (no-dogs sign)), hightable (college hall, panelling, long table),
// observatory (Tycho's Uraniborg: brass quadrant, open dome, stars), castle (banquet hall + stone staircase; opts feast),
// hugostudy (Paris 1830 study: desk, wardrobe, window with Notre-Dame; opts locked, season 0..3), restaurant (1960s New York restaurant;
// opts diners), glutton (candlelit Cambridge dining room; opts sign), beagle (ship deck at sea, coast), pampas (Patagonian grassland;
// opts fire (camp fire), night), gould (London museum workroom), skyline (night city lights; opt lights 0..1).
// Props: pigeon, seedBag, soupBowl, ruler, prism, rainbow, bodkin, notebook, eyeSketch, needleHead (big Newton close-up), beans, coffeePot,
// jug, drips, bear, moose, partyHat, goldNose, quadrant, wardrobe, padlock, key, inkBottle, ocelot, dome (dinner cover), plateBird, rhea,
// crate, bones, specimenLabel, telescope, mirror, sunDisc, eyeSection, opticks, gear, newsSheet, sealedLetter, icyTub, campMap, rings.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, ease, clamp, lerp } from '/engine/core.js';
const ACC = '#f07a1a', INK = '#141414', RED = '#d9483b', PAPER = '#f4efe4', BG = '#f7f0e2', SKY = '#f8e6bf', SKY2 = '#fbf1da', OCHRE = '#e9c98c', CREAM = '#f3e4c4',
  STONE = '#d9d1c1', MID = '#9a9488', GRASS = '#cdd79c', GRASS2 = '#b9c785', SOIL = '#b98f62', SOIL2 = '#8d6a45', WOOD = '#a0703f', GREY = '#6f695e', MARBLE = '#ece6da';
export const SEA = '#9fc7c9', SEA2 = '#86b4b8', GOLD = '#e0b043', BRASS = '#d4a24a', NAVY = '#34507e', WALL = '#efe2c6', PANEL = '#b98a58', NIGHT = '#2e3550', BEAN = '#6b3f22', WATER = '#8fc4e0';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const outline = (g, P, w = 6, c = INK, close = true) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; path(g, P, close); g.stroke(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); outline(g, P, w); };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.ui, weight: 900 });
const sky = (g, top = SKY2, bot = SKY) => { const gr = g.createLinearGradient(0, -200, 0, 900); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const sun = (g, x, y, r = 70) => { circle(g, x, y, r * 1.6, alpha('#ffd98a', 0.35)); circle(g, x, y, r, '#ffd06a'); };
const floor = (g, gy, c1 = '#cfae84', boards = true) => { g.fillStyle = c1; g.fillRect(-E.W, gy, E.W * 3, E.H); seg(g, [[-E.W, gy], [E.W * 2, gy]], 7, INK); if (boards) for (let x = -400; x < 2400; x += 150) seg(g, [[x, gy], [x - 120, E.H + 40]], 3, alpha('#8d6a45', 0.45)); };
const ground = (g, gy, c1 = GRASS) => { g.fillStyle = c1; g.fillRect(-E.W, gy, E.W * 3, E.H); seg(g, [[-E.W, gy], [E.W * 2, gy]], 7, INK); };
const hills = (g, y, c, amp = 60, ph = 0) => { g.fillStyle = c; g.beginPath(); g.moveTo(-E.W, E.H * 2); for (let x = -E.W; x <= E.W * 2.2; x += 40) g.lineTo(x, y - Math.sin(x * 0.004 + ph) * amp - Math.sin(x * 0.011 + ph * 2) * amp * 0.3); g.lineTo(E.W * 2.2, E.H * 2); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); };
const seaBand = (g, y, t) => { g.fillStyle = SEA; g.fillRect(-E.W, y, E.W * 4, E.H * 2); seg(g, [[-E.W, y], [E.W * 3, y]], 6, INK); for (let r = 0; r < 4; r++) for (let x = -200; x < 2300; x += 220) { const xx = x + ((t * 30 + r * 90) % 220); seg(g, [[xx, y + 40 + r * 70], [xx + 60, y + 40 + r * 70]], 5, SEA2); } };
const cloud = (g, x, y, s = 1) => { for (const [dx, dy, r] of [[-60, 0, 46], [0, -24, 60], [64, 0, 46]]) circle(g, x + dx * s, y + dy * s, r * s, '#fffaf0'); };
const windowFrame = (g, x, y, w, h, fill = '#cfe6ea', o = {}) => { box(g, x, y, w, h, fill, 8, 4); if (o.bars !== false) { seg(g, [[x + w / 2, y], [x + w / 2, y + h]], 6, INK); seg(g, [[x, y + h / 2], [x + w, y + h / 2]], 6, INK); } box(g, x - 16, y + h, w + 32, 18, WOOD, 5, 3); };
const shelf = (g, x, y, w) => { box(g, x, y, w, 14, WOOD, 5, 2); const cols = ['#b8443a', '#34507e', '#4f7a4a', '#c9a06a', '#6d4424']; for (let i = 0; i < Math.floor(w / 26); i++) box(g, x + 6 + i * 26, y - 70 + (i % 3) * 8, 22, 70 - (i % 3) * 8, cols[i % 5], 3, 2); };
const candleAt = (g, x, y, t, s = 1) => { box(g, x - 8 * s, y - 50 * s, 16 * s, 50 * s, '#f6efe0', 3, 2); circle(g, x, y - 64 * s, 34 * s, alpha('#ffd98a', 0.35)); g.fillStyle = '#ffb347'; g.beginPath(); g.ellipse(x + Math.sin(t * 9) * 1.5, y - 62 * s, 6 * s, 13 * s, 0, 0, Math.PI * 2); g.fill(); };
const desk = (g, x, gy, w = 520) => { box(g, x - w / 2, gy - 190, w, 34, '#8a5a32', 6, 4); box(g, x - w / 2 + 20, gy - 156, 30, 156, '#8a5a32', 5, 2); box(g, x + w / 2 - 50, gy - 156, 30, 156, '#8a5a32', 5, 2); };
const stars = (g, n = 40, seed = 4, x0 = 0, x1 = 1920, y0 = 0, y1 = 500) => { const r = rng(seed); for (let i = 0; i < n; i++) circle(g, x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 2 + r() * 3, '#fff6d8'); };

// ---------------------------------------------------------------- birds & animals
export function pigeon(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.f || 1), s); const body = o.col || '#fffaf0', bob = o.peck ? Math.max(0, Math.sin(t * 8)) * 12 : 0;
  if (o.fly) { const w = Math.sin(t * 18) * 0.8; for (const sd of [-1, 1]) { g.save(); g.rotate(sd * w * 0.4); shape(g, [[-10, -20], [-80, -60 - sd * 10], [-40, -10]], body, 4); g.restore(); } }
  oval(g, 0, -30, 46, 28, body, 5); shape(g, [[-40, -36], [-78, -20], [-74, -44]], body, 4);
  if (o.tips !== false) { seg(g, [[-30, -30], [-58, -28]], 6, '#c9c4ba'); }
  g.save(); g.translate(30, -50 + bob); circle(g, 0, 0, 22, body); ring(g, 0, 0, 22, 5, INK); circle(g, 8, -4, 5, INK); poly(g, [[18, 0], [34, 4], [18, 8]], '#e0a060'); g.restore();
  if (!o.fly) { seg(g, [[-6, -4], [-6, 8]], 4, '#d9746a'); seg(g, [[10, -4], [10, 8]], 4, '#d9746a'); }
  if (o.dead) { seg(g, [[22, -54], [38, -46]], 4, INK); seg(g, [[22, -46], [38, -54]], 4, INK); }
  g.restore(); }
export function bear(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); const col = '#7a5232', step = o.walk ? Math.sin(t * 6) * 14 : 0;
  for (const [lx, ph] of [[-80, 0], [70, Math.PI]]) { box(g, lx - 22 + (o.walk ? Math.sin(t * 6 + ph) * 10 : 0), -90, 44, 90, col, 6, 16); }
  oval(g, 0, -140, 150, 90, col); g.save(); g.translate(150, -180 - step * 0.2); circle(g, 0, 0, 62, col); ring(g, 0, 0, 62, 6, INK); circle(g, -30, -52, 18, col); ring(g, -30, -52, 18, 5, INK); circle(g, 34, -50, 18, col); ring(g, 34, -50, 18, 5, INK);
  oval(g, 40, 14, 30, 22, '#c9a06a', 5); circle(g, 60, 6, 8, INK); circle(g, 14, -14, 7, INK);
  if (o.gown) { poly(g, [[-50, 10], [-10, 50], [-70, 60]], INK); }
  if (o.cap) { shape(g, [[-48, -62], [40, -78], [62, -58], [-26, -42]], INK, 3); box(g, -18, -64, 34, 20, INK, 0, 2); seg(g, [[56, -62], [70, -20]], 4, GOLD); }
  g.restore(); if (o.gown) { g.save(); g.beginPath(); g.ellipse(0, -140, 150, 90, 0, 0, Math.PI * 2); g.clip(); g.fillStyle = INK; g.fillRect(-160, -240, 320, 200); g.restore(); oval(g, 0, -140, 150, 90, 'rgba(0,0,0,0)'); }
  if (o.chain) { g.save(); g.setLineDash([10, 8]); seg(g, [[180, -150], [o.chain, -300]], 5, '#8a8a8a'); g.restore(); }
  g.restore(); }
export function moose(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); if (o.rot) { g.translate(0, -150); g.rotate(o.rot); g.translate(0, 150); } const col = '#7a5a3a', sway = (o.drunk || 0) * Math.sin(t * 3) * 0.08;
  g.rotate(sway); for (const lx of [-110, -60, 70, 120]) box(g, lx - 14, -150, 28, 150, col, 6, 8); oval(g, 0, -190, 170, 80, col);
  g.save(); g.translate(170, -260); g.rotate(0.3); oval(g, 40, 30, 80, 46, col); circle(g, 100, 46, 8, INK); circle(g, 20, 6, 9, INK);
  for (const sd of [-1, 1]) { g.save(); g.scale(1, 1); shape(g, [[-10, -30], [-70 * sd + 10, -110], [-40 * sd, -130], [-20 * sd, -90], [0, -140], [20, -100], [30, -40]], '#c9a06a', 5); g.restore(); }
  if (o.hat) partyHat(g, 0, -40, 0.9, -0.3);
  if (o.drunk) { circle(g, 0, 20, 10, alpha('#d9746a', 0.6)); }
  g.restore(); g.restore(); }
export function ocelot(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); const col = '#e9c98c', step = o.walk ? Math.sin(t * 8) : 0;
  for (const [lx, ph] of [[-80, 0], [-40, 1], [50, 0], [90, 1]]) seg(g, [[lx, -70], [lx + (o.walk ? Math.sin(t * 8 + ph * 3) * 14 : 0), 0]], 16, col);
  for (const [lx, ph] of [[-80, 0], [-40, 1], [50, 0], [90, 1]]) { g.strokeStyle = INK; g.lineWidth = 4; }
  g.strokeStyle = col; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(-110, -80); g.quadraticCurveTo(-200, -60 + Math.sin(t * 3) * 20, -190, -150); g.stroke();
  oval(g, 0, -90, 120, 44, col, 5); const r = rng(9); for (let i = 0; i < 16; i++) { const px = -100 + r() * 200, py = -110 + r() * 40; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(px, py, 10, 7, 0, 0, Math.PI * 2); g.stroke(); }
  g.save(); g.translate(120, -120 - step * 2); circle(g, 0, 0, 42, col); ring(g, 0, 0, 42, 5, INK); shape(g, [[-30, -26], [-24, -64], [-4, -36]], col, 4); shape(g, [[10, -38], [28, -66], [34, -26]], col, 4);
  circle(g, 14, -8, 6, INK); circle(g, 32, -6, 6, INK); poly(g, [[34, 10], [44, 10], [39, 18]], '#d9746a'); for (const dy of [-4, 6]) seg(g, [[36, 14], [68, 14 + dy * 2]], 2, INK);
  if (o.yawn) { oval(g, 30, 24, 16, 14 * o.yawn, '#b8443a', 4); poly(g, [[22, 14], [26, 26], [30, 14]], '#fff'); poly(g, [[34, 14], [38, 26], [42, 14]], '#fff'); }
  g.restore(); seg(g, [[60, -110], [110, -96]], 10, ACC); circle(g, 86, -102, 6, '#7fd0e6');
  if (o.lead) seg(g, [[90, -100], [o.lead[0] - x, o.lead[1] - gy]], 4, '#6d4424');
  if (o.spots) { const r2 = rng(5); for (let i = 0; i < 10; i++) { g.strokeStyle = '#b8443a'; g.lineWidth = 5; g.beginPath(); g.ellipse(-90 + r2() * 180, -112 + r2() * 40, 8, 6, 0, 0, Math.PI * 2); g.stroke(); } }
  g.restore(); }
export function rhea(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); const col = o.col || '#a89a86', run = o.run ? t * 10 : 0;
  seg(g, [[-10, -130], [-20 + Math.sin(run) * 30, 0]], 8, INK); seg(g, [[10, -130], [20 - Math.sin(run) * 30, 0]], 8, INK);
  oval(g, 0, -170, 90, 60, col); if (o.spots) { const r = rng(3); for (let i = 0; i < 10; i++) circle(g, -60 + r() * 120, -190 + r() * 40, 6, '#fffaf0'); }
  seg(g, [[60, -200], [90, -300]], 14, col); seg(g, [[60, -200], [90, -300]], 3, INK); circle(g, 96, -310, 22, col); ring(g, 96, -310, 22, 5, INK); circle(g, 104, -314, 5, INK); poly(g, [[116, -310], [140, -304], [116, -298]], '#e0a060');
  g.restore(); }
export function plateBird(g, x, y, s = 1, kind = 'owl') { g.save(); g.translate(x, y); g.scale(s, s); oval(g, 0, 20, 140, 34, '#fffaf0', 6);
  const col = kind === 'owl' ? '#a07a52' : kind === 'hawk' ? '#8a6a4a' : '#b8a07a'; oval(g, 0, -10, 80, 46, col, 5);
  if (kind === 'owl') { circle(g, 50, -46, 30, col); ring(g, 50, -46, 30, 5, INK); ring(g, 40, -50, 9, 4, INK); ring(g, 62, -50, 9, 4, INK); poly(g, [[48, -40], [52, -30], [56, -40]], GOLD); seg(g, [[30, -74], [26, -88]], 5, INK); seg(g, [[70, -74], [74, -88]], 5, INK); }
  else if (kind === 'hawk') { circle(g, 60, -40, 24, col); ring(g, 60, -40, 24, 5, INK); poly(g, [[80, -42], [100, -34], [80, -30]], GOLD); circle(g, 66, -46, 5, INK); }
  else { seg(g, [[50, -20], [90, -110]], 10, col); circle(g, 94, -116, 18, col); ring(g, 94, -116, 18, 4, INK); seg(g, [[108, -116], [150, -100]], 6, GOLD); }
  for (const dx of [-50, -20]) seg(g, [[dx, 30], [dx - 10, 50]], 6, '#e0a060');
  g.restore(); }
export function legBone(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); seg(g, [[-60, 0], [60, -10]], 16, '#fffaf0'); seg(g, [[-60, 0], [60, -10]], 4, INK); for (const [cx, cy] of [[-64, -6], [-64, 8], [64, -16], [64, -2]]) { circle(g, cx, cy, 12, '#fffaf0'); ring(g, cx, cy, 12, 4, INK); } g.restore(); }
export function feather(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.beginPath(); g.ellipse(0, 0, 70, 16, 0, 0, Math.PI * 2); g.fillStyle = '#c9c0b0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); seg(g, [[-80, 0], [70, 0]], 3, INK); g.restore(); }

// ---------------------------------------------------------------- small props
export function seedBag(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-34, 0], [34, 0], [28, -70], [36, -86], [-36, -86], [-28, -70]], '#d8c39a', 5); lbl(g, 'SEED', 0, -36, 18, GREY); g.restore(); }
export function seeds(g, x, gy, n = 30, seed = 2) { const r = rng(seed); for (let i = 0; i < n; i++) circle(g, x - 200 + r() * 400, gy + 6 + r() * 40, 4, '#c9a06a'); }
export function soupBowl(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.ellipse(0, -16, 80, 18, 0, 0, Math.PI * 2); g.fillStyle = '#e9a85a'; g.fill(); g.beginPath(); g.moveTo(-84, -16); g.quadraticCurveTo(0, 70, 84, -16); g.fillStyle = '#fffaf0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.beginPath(); g.ellipse(0, -16, 84, 20, 0, 0, Math.PI * 2); g.stroke(); g.restore(); }
export function ruler(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -110, -14, 220, 28, '#f2d27a', 4, 3); for (let i = 0; i < 12; i++) seg(g, [[-100 + i * 18, -14], [-100 + i * 18, i % 2 ? -4 : 2]], 3, INK); g.restore(); }
export function napkinSums(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.05); box(g, -120, -90, 240, 180, '#fffaf0', 5, 6); const L = ['πr² × h', '= 3.14 × 9 × 4', '= 113 cu. in.']; L.forEach((l, i) => { if (k > i / 3) lbl(g, l, 0, -40 + i * 46, 26, i === 2 ? RED : INK); }); g.restore(); }
export function prism(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[0, -80], [70, 40], [-70, 40]], 'rgba(214,234,240,0.8)', 6); seg(g, [[-20, -30], [10, 20]], 4, '#fff'); g.restore(); }
export function rainbow(g, x0, y0, x1, y1, k = 1, spread = 120) { if (k <= 0) return; const cols = ['#d9483b', '#f07a1a', '#f5d76e', '#7fb36a', '#5a8fd0', '#7a5ab0']; const xe = lerp(x0, x1, k), ye = lerp(y0, y1, k);
  cols.forEach((c, i) => { const d = (i - 2.5) / 5 * spread * k; poly(g, [[x0, y0 - 4], [x0, y0 + 4], [xe, ye + d + spread / 12], [xe, ye + d - spread / 12]], alpha(c, 0.85)); }); }
export function beam(g, x0, y0, x1, y1, w = 18, a = 0.6) { poly(g, [[x0, y0 - w / 2], [x0, y0 + w / 2], [x1, y1 + w / 2], [x1, y1 - w / 2]], alpha('#fff2b8', a)); }
export function bodkin(g, x, y, len = 260, rot = 0, s = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); seg(g, [[0, 0], [len, 0]], 12, '#9aa3a8'); seg(g, [[0, 0], [len, 0]], 4, '#e6ecef'); circle(g, len, 0, 10, '#9aa3a8'); ring(g, len, 0, 10, 4, INK); ring(g, len + 4, 0, 4, 3, INK); g.restore(); }
export function notebook(g, x, y, s = 1, k = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot ?? -0.03); box(g, -260, -170, 520, 340, '#f1e2bf', 7, 6); seg(g, [[0, -170], [0, 170]], 5, '#c9a46a');
  const r = rng(11); for (let i = 0; i < 8; i++) { if (k < i / 10) break; let xx = -230; g.strokeStyle = '#6a5a44'; g.lineWidth = 3; g.beginPath(); g.moveTo(xx, -130 + i * 34); for (let j = 0; j < 14; j++) { xx += 14; g.lineTo(xx, -130 + i * 34 + (r() - 0.5) * 6); } g.stroke(); }
  if (o.sketch !== false && k > 0.5) eyeSketch(g, 130, 0, 0.9, clamp((k - 0.5) * 2)); if (o.label) lbl(g, o.label, 130, 140, 22, GREY); g.restore(); }
export function eyeSketch(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#6a5a44'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 70, 0, Math.PI * 2 * k); g.stroke(); if (k > 0.4) { g.beginPath(); g.arc(-50, 0, 30, -1.2, 1.2); g.stroke(); } if (k > 0.7) seg(g, [[120, -90], [10, -40]], 4, '#6a5a44'); if (k > 0.9) { for (const r_ of [24, 40]) { g.beginPath(); g.arc(30, -20, r_, 0, Math.PI * 2); g.stroke(); } } g.restore(); }
export function quill(g, x, y, s = 1, t = 0, write = 0) { g.save(); g.translate(x + Math.sin(t * 14) * 6 * write, y + Math.cos(t * 11) * 3 * write); g.scale(s, s); g.rotate(-0.7); g.beginPath(); g.ellipse(0, -60, 14, 60, 0, 0, Math.PI * 2); g.fillStyle = '#fffaf0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); seg(g, [[0, 0], [0, -110]], 3, INK); g.restore(); }
export function inkBottle(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -26, -50, 52, 50, '#2a2a3a', 5, 8); box(g, -12, -64, 24, 16, WOOD, 4, 2); g.restore(); }
export function beans(g, x, y, n, s = 1, seed = 4) { const r = rng(seed); for (let i = 0; i < n; i++) { const xx = x + (i % 10) * 26 * s + (r() - 0.5) * 6, yy = y - Math.floor(i / 10) * 18 * s; g.save(); g.translate(xx, yy); g.rotate(r() * 2); g.beginPath(); g.ellipse(0, 0, 11 * s, 7 * s, 0, 0, Math.PI * 2); g.fillStyle = BEAN; g.fill(); seg(g, [[-6 * s, 0], [6 * s, 0]], 2 * s, '#3a2212'); g.restore(); } }
export function coffeePot(g, x, y, s = 1, steam = 0, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-40, 0], [40, 0], [30, -100], [-30, -100]], '#b8a07a', 6); shape(g, [[30, -80], [70, -110], [74, -100], [36, -60]], '#b8a07a', 5); box(g, -20, -118, 40, 18, '#8a6a4a', 4, 4);
  if (steam) for (let i = 0; i < 3; i++) { const p = (t * 0.6 + i / 3) % 1; circle(g, 70 + Math.sin(p * 6) * 10, -120 - p * 80, 10 + p * 10, alpha('#fffaf0', (1 - p) * steam)); } g.restore(); }
export function jug(g, x, y, s = 1, tip = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(-tip * 1.6); g.scale(s, s); shape(g, [[-30, 0], [30, 0], [36, -70], [46, -84], [-40, -84], [-36, -70]], '#e6ecef', 5); seg(g, [[36, -60], [56, -40], [34, -20]], 6, INK); g.restore();
  if (tip > 0.4) { for (let i = 0; i < 8; i++) { const p = (t * 2 + i / 8) % 1; circle(g, x - 60 * s - p * 10, y - 70 * s + p * 140 * s, 7 * s, alpha(WATER, 1 - p * 0.5)); } } }
export function drips(g, x, y0, y1, t, n = 4, k = 1) { if (k <= 0) return; for (let i = 0; i < n; i++) { const p = (t * 1.2 + i / n) % 1; const xx = x + (i - n / 2) * 40; g.fillStyle = WATER; g.beginPath(); g.ellipse(xx, lerp(y0, y1, p), 7, 11, 0, 0, Math.PI * 2); g.fill(); } }
export function puddle(g, x, y, w = 200, k = 1) { if (k <= 0) return; g.beginPath(); g.ellipse(x, y, w * k, 18 * k, 0, 0, Math.PI * 2); g.fillStyle = alpha(WATER, 0.7); g.fill(); }
export function partyHat(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); shape(g, [[-30, 0], [30, 0], [0, -80]], ACC, 5); for (const k of [0.33, 0.66]) seg(g, [[-30 * (1 - k), -80 * k], [30 * (1 - k), -80 * k]], 5, RED); circle(g, 0, -84, 10, GOLD); g.restore(); }
export function goldNose(g, x, y, s = 1, glint = 0) { g.save(); g.translate(x, y); g.scale(s, s); poly(g, [[0, -24], [18, 10], [-6, 12]], GOLD); outline(g, [[0, -24], [18, 10], [-6, 12]], 3); if (glint) { circle(g, 6, -6, 16 * glint, alpha('#fff6c0', 0.9)); for (let i = 0; i < 4; i++) seg(g, [[6, -6], [6 + Math.cos(i * 1.57) * 40 * glint, -6 + Math.sin(i * 1.57) * 40 * glint]], 3, alpha('#fff6c0', 0.9)); } g.restore(); }
export function quadrant(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -30, -200, 60, 200, '#8a5a32', 6, 4); g.beginPath(); g.moveTo(-200, -200); g.arc(-200, -200, 400, -Math.PI / 2, 0); g.closePath(); g.fillStyle = alpha(BRASS, 0.25); g.fill(); g.strokeStyle = BRASS; g.lineWidth = 16; g.beginPath(); g.arc(-200, -200, 400, -Math.PI / 2, 0); g.stroke(); seg(g, [[-200, -200], [-200, -600]], 14, BRASS); seg(g, [[-200, -200], [200, -200]], 14, BRASS); seg(g, [[-200, -200], [80, -480]], 10, '#8a6a3a');
  for (let i = 0; i <= 9; i++) { const a = -Math.PI / 2 + i * Math.PI / 18; seg(g, [[-200 + Math.cos(a) * 390, -200 + Math.sin(a) * 390], [-200 + Math.cos(a) * 410, -200 + Math.sin(a) * 410]], 5, INK); } g.restore(); }
export function wardrobe(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -150, -440, 300, 440, '#8a5a32', 7, 6); seg(g, [[0, -430], [0, -10]], 5, INK); const open = o.open || 0;
  if (open > 0) { box(g, -150, -430, 150 * (1 - open), 420, '#6d4424', 5, 4); }
  circle(g, -16, -230, 8, GOLD); circle(g, 16, -230, 8, GOLD); if (o.lock) padlock(g, 0, -200, 1.1, o.lock); box(g, -170, -470, 340, 34, '#6d4424', 6, 4); g.restore(); }
export function padlock(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s * k, s * k); g.strokeStyle = '#8a8a8a'; g.lineWidth = 9; g.beginPath(); g.arc(0, -20, 20, Math.PI, 0); g.stroke(); box(g, -28, -22, 56, 46, GOLD, 5, 6); circle(g, 0, 0, 6, INK); g.restore(); }
export function keyProp(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ring(g, -30, 0, 16, 7, GOLD); seg(g, [[-14, 0], [40, 0]], 8, GOLD); seg(g, [[30, 0], [30, 14]], 7, GOLD); seg(g, [[40, 0], [40, 12]], 7, GOLD); g.restore(); }
export function dome(g, x, y, s = 1, lift = 0, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); oval(g, 0, 10, 160, 26, '#e6e2da', 5); g.save(); g.translate(0, -lift * 140); g.rotate(-lift * 0.3); g.beginPath(); g.ellipse(0, 0, 130, 110, 0, Math.PI, Math.PI * 2); g.closePath(); g.fillStyle = '#d9dde0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); circle(g, 0, -116, 14, '#d9dde0'); ring(g, 0, -116, 14, 5, INK); seg(g, [[-80, -60], [-50, -90]], 6, '#fff'); g.restore();
  if (lift > 0.2) for (let i = 0; i < 3; i++) { const p = (t * 0.5 + i / 3) % 1; circle(g, -40 + i * 40, -40 - p * 120, 16 + p * 16, alpha('#fffaf0', (1 - p) * 0.8)); } g.restore(); }
export function crate(g, x, gy, s = 1, label = 'LONDON') { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -130, -170, 260, 170, '#c9a06a', 7, 4); seg(g, [[-130, -170], [130, 0]], 6, '#8d6a45'); seg(g, [[130, -170], [-130, 0]], 6, '#8d6a45'); box(g, -100, -120, 200, 56, '#f4efe4', 4, 4); lbl(g, label, 0, -90, 34, RED); g.restore(); }
export function specimenLabel(g, x, y, s = 1, txt = 'Rhea darwinii') { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.04); box(g, -190, -46, 380, 92, '#fffaf0', 5, 8); text(g, txt, 0, 12, { size: 44, color: INK, font: FONTS.serif, weight: 700, italic: true }); ring(g, -170, 0, 8, 4, INK); g.restore(); }
export function telescope(g, x, y, s = 1, rot = -0.2) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, 0, -14, 120, 28, '#8a5a32', 5, 6); box(g, 110, -18, 80, 36, BRASS, 5, 6); box(g, 180, -22, 30, 44, '#8a5a32', 5, 4); g.restore(); }
export function mirror(g, x, y, s = 1, glare = 0) { g.save(); g.translate(x, y); g.scale(s, s); seg(g, [[0, 40], [0, 110]], 14, '#8a5a32'); oval(g, 0, 0, 46, 56, '#cfe6ea', 6); if (glare) { circle(g, 0, 0, 60 * glare, alpha('#fff6c0', 0.9)); } seg(g, [[-16, -20], [0, -36]], 5, '#fff'); g.restore(); }
export function sunDisc(g, x, y, r = 80, glare = 0) { circle(g, x, y, r * (1.6 + glare), alpha('#ffd98a', 0.35 + glare * 0.3)); circle(g, x, y, r, '#ffd06a'); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; seg(g, [[x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2], [x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 1.5]], 8, '#ffc04a'); } }
export function eyeSection(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); circle(g, 0, 0, 150, '#fffaf0'); ring(g, 0, 0, 150, 8, INK); if (k > 0.3) { g.beginPath(); g.arc(150, 0, 60, Math.PI * 0.6, Math.PI * 1.4); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); oval(g, 110, 0, 22, 56, '#cfe6ea', 5); }
  if (k > 0.6) { g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 130, Math.PI * 0.7, Math.PI * 1.3); g.stroke(); seg(g, [[-150, 0], [-260, 20]], 16, '#e0a060'); }
  if (k > 0.85) for (let i = 0; i < 3; i++) { g.strokeStyle = ['#d9483b', '#f5d76e', '#5a8fd0'][i]; g.lineWidth = 5; g.beginPath(); g.arc(-40, 0, 20 + i * 18, 0, Math.PI * 2); g.stroke(); } g.restore(); }
export function opticks(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -150, -200, 300, 400, '#6d4424', 8, 8); box(g, -120, -170, 240, 340, '#f1e2bf', 5, 4); text(g, 'OPTICKS', 0, -90, { size: 46, color: INK, font: FONTS.serif, weight: 700 }); seg(g, [[-80, -50], [80, -50]], 4, INK); lbl(g, 'I. NEWTON', 0, 0, 24, GREY); lbl(g, '1704', 0, 120, 26, GREY); prism(g, 0, 70, 0.4); g.restore(); }
export function gear(g, x, y, r = 120, rot = 0, col = '#7f9a7a') { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24, rr_ = i % 2 ? r : r * 1.14; g.lineTo(Math.cos(a) * rr_, Math.sin(a) * rr_); } g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); ring(g, 0, 0, r * 0.6, 6, INK); for (let i = 0; i < 4; i++) seg(g, [[0, 0], [Math.cos(i * 1.57) * r * 0.6, Math.sin(i * 1.57) * r * 0.6]], 10, INK); circle(g, 0, 0, r * 0.14, INK); g.restore(); }
export function newsSheet(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -90, -120, 180, 240, '#f6efe0', 5, 4); lbl(g, 'GAZETTE', 0, -90, 22); for (let i = 0; i < 7; i++) seg(g, [[-70, -50 + i * 26], [70, -50 + i * 26]], 4, '#b8ae98'); g.restore(); }
export function sealedLetter(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -120, -76, 240, 152, '#f6efe0', 5, 4); outline(g, [[-120, -76], [0, 10], [120, -76]], 4, INK, false); circle(g, 0, 10, 22, RED); ring(g, 0, 10, 22, 4, INK); g.restore(); }
export function icyTub(g, x, gy, s = 1, t = 0) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-160, -150], [160, -150], [130, 0], [-130, 0]], '#cfe0e6', 6); for (let i = 0; i < 5; i++) shape(g, [[-120 + i * 55, -150], [-100 + i * 55, -180], [-80 + i * 55, -150]], '#fff', 3); g.restore(); }
export function bones(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); if (k > 0) legBone(g, -120, 40, 1); if (k > 0.33) { circle(g, 120, -60, 34, '#fffaf0'); ring(g, 120, -60, 34, 5, INK); circle(g, 130, -66, 6, INK); poly(g, [[150, -60], [180, -54], [150, -48]], '#e0a060'); seg(g, [[100, -30], [40, 40]], 14, '#fffaf0'); seg(g, [[100, -30], [40, 40]], 4, INK); } if (k > 0.66) { feather(g, -100, -60, 0.9, -0.3); feather(g, 0, -100, 0.8, 0.2); } g.restore(); }
export function campMap(g, x, y, s = 1, k = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -520, -320, 1040, 640, '#efe6cf', 8, 10); const r = rng(6);
  for (let i = 0; i < 9; i++) box(g, -470 + (i % 3) * 330, -260 + Math.floor(i / 3) * 190, 260, 140, i === 1 || i === 6 ? '#e2d3b0' : '#f6efe0', 3, 6);
  g.strokeStyle = SEA2; g.lineWidth = 26; g.beginPath(); g.moveTo(-560, 260); g.bezierCurveTo(-200, 160, 100, 340, 560, 220); g.stroke();
  lbl(g, "CHRIST'S", -110, -160, 30, INK); lbl(g, 'TRINITY', -380, 220, 34, RED); circle(g, -110, -200, 14, ACC); circle(g, -380, 180, 14, RED);
  if (k > 0) { g.save(); g.setLineDash([18, 14]); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); const pts = [[-110, -200], [-160, -60], [-300, 60], [-380, 180]]; const n = Math.max(1, Math.round(k * 30)); for (let i = 0; i <= n; i++) { const u = i / 30 * 3, j = Math.min(2, Math.floor(u)), f = u - j; const px = lerp(pts[j][0], pts[j + 1][0], Math.min(1, f)), py = lerp(pts[j][1], pts[j + 1][1], Math.min(1, f)); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore(); }
  lbl(g, 'CAMBRIDGE', 330, -260, 34, GREY); g.restore(); }
// coloured rings Newton saw
export function rings(g, x, y, s = 1, t = 0, k = 1) { if (k <= 0) return; const cols = ['#fffaf0', '#2a2a3a', '#d9483b', '#f5d76e', '#5a8fd0']; for (let i = 0; i < 5; i++) { const r = (40 + i * 40 + Math.sin(t * 3 + i) * 8) * s * k; g.strokeStyle = alpha(cols[i], 0.85); g.lineWidth = 20 * s; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); } }
// big Newton close-up: wig, one bulging bloodshot eye, calm smile, needle sliding in
export function needleHead(g, cx, cy, r, o = {}) { const k = o.k ?? 1, bulge = o.bulge ?? k, t = o.t || 0; g.save(); g.translate(cx, cy);
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, r * 1.9, r * 1.35, r * 0.9, 0, Math.PI, Math.PI * 2); g.fill(); seg(g, [[-r * 0.3, r * 1.08], [r * 0.3, r * 1.08]], r * 0.16, '#fffaf0');
  // wig behind
  for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) { circle(g, sd * r * (0.95 + (i % 2) * 0.12), -r * 0.4 + i * r * 0.34, r * 0.26, '#f4efe4'); ring(g, sd * r * (0.95 + (i % 2) * 0.12), -r * 0.4 + i * r * 0.34, r * 0.26, r * 0.035, INK); }
  circle(g, 0, 0, r, INK); g.save(); g.beginPath(); g.arc(0, 0, r * 1.02, Math.PI * 1.05, Math.PI * 1.95); g.lineTo(0, -r * 0.2); g.closePath(); g.restore();
  for (let i = 0; i < 7; i++) { const a = Math.PI * (1.1 + i * 0.13); circle(g, Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, r * 0.24, '#f4efe4'); ring(g, Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, r * 0.24, r * 0.035, INK); }
  const ex = -r * 0.36, ey = -r * 0.1, er = r * (0.17 + 0.17 * bulge);
  circle(g, r * 0.36, ey, r * 0.13, '#fff'); // normal eye
  circle(g, ex, ey, er, '#fff'); if (bulge > 0.2) { g.strokeStyle = RED; g.lineWidth = r * 0.025; for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; g.beginPath(); g.moveTo(ex + Math.cos(a) * er, ey + Math.sin(a) * er); g.lineTo(ex + Math.cos(a + 0.2) * er * 0.6, ey + Math.sin(a + 0.2) * er * 0.6); g.lineTo(ex + Math.cos(a - 0.1) * er * 0.4, ey + Math.sin(a - 0.1) * er * 0.4); g.stroke(); } }
  circle(g, ex + r * 0.04, ey, er * 0.38, INK);
  // smile
  g.strokeStyle = '#fff'; g.lineWidth = r * 0.08; g.lineCap = 'round'; g.beginPath(); g.arc(0, r * 0.22, r * 0.3, 0.35, Math.PI - 0.35); g.stroke();
  // needle: enters from the left beside the eye
  const len = r * 1.8, tipX = ex - er * 0.2, tipY = ey + er * 0.6; g.save(); g.beginPath(); g.rect(-r * 3, -r * 3, r * 3 + tipX + 4, r * 6); g.clip(); const bs = r / 105, L = len * 1.25; bodkin(g, tipX - L * (1 - k * 0.35) + L * 0.35 * k, tipY, L / bs, 0, bs); g.restore();
  if (o.colours) rings(g, ex, ey, r / 260, t, o.colours);
  g.restore(); }
// a figure-sized shawl worn over a picto figure (drawn after the figure)
export function shawlOver(g, x, gy, s = 1, sit = false) { g.save(); g.translate(x, gy); g.scale(s, s); const top = sit ? -200 : -250; poly(g, [[-46, top], [46, top], [70, sit ? -60 : -20], [-70, sit ? -60 : -20]], '#a7a39b'); outline(g, [[-46, top], [46, top], [70, sit ? -60 : -20], [-70, sit ? -60 : -20]], 5); for (let i = 0; i < 6; i++) seg(g, [[-50 + i * 20, top + 20], [-56 + i * 22, sit ? -70 : -30]], 3, '#8f8b83'); g.restore(); }

// ---------------------------------------------------------------- sets
export function nstudy(g, t, cam, o = {}) { const gy = E.H * 0.8, dark = clamp(o.dark || 0);
  layer(g, cam, 0.45, (g) => { all(g, WALL); for (let x = -200; x < 2300; x += 90) seg(g, [[x, 0], [x, gy]], 3, alpha('#d8c7a0', 0.6)); shelf(g, 1200, 260, 520); shelf(g, 1200, 420, 440);
    windowFrame(g, 140, 150, 360, 420, o.night ? NIGHT : '#cfe6ea'); if (!o.night) { cloud(g, 260, 260, 0.6); sun(g, 420, 230, 34); } else stars(g, 8, 2, 150, 490, 160, 560);
    if (dark > 0) { box(g, 140, 150, 360 * dark * 0.5, 420, '#6d4424', 6, 2); box(g, 500 - 360 * dark * 0.5, 150, 360 * dark * 0.5, 420, '#6d4424', 6, 2); } });
  layer(g, cam, 0.85, (g) => { floor(g, gy); desk(g, 960, gy, 640); notebook(g, 900, gy - 214, 0.28, 1, { sketch: false }); candleAt(g, 1180, gy - 190, t, 1.2); if (o.prismOnDesk) prism(g, 720, gy - 230, 0.6); });
  if (dark > 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#141220', dark * 0.88); g.fillRect(0, 0, E.W * 2, E.H * 2); g.restore(); }
  if (o.beam) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const k = clamp(o.beam); beam(g, 320, 300, lerp(320, 900, k), lerp(300, 520, k), 22, 0.9); if (k > 0.6) { prism(g, 920, 540, 0.9); rainbow(g, 960, 540, 1800, 420, clamp((k - 0.6) / 0.4), 260); } g.restore(); }
  return { GY: gy }; }
export function skyline(g, x, y, s = 1, lit = 1, night = false, seed = 3) { const r = rng(seed); g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < 16; i++) { const w = 70 + r() * 60, h = 160 + r() * 360, bx = -900 + i * 115; box(g, bx, -h, w, h, night ? '#3d4466' : '#d8cdb8', 5, 2);
  if (i === 7) { shape(g, [[bx + w / 2 - 20, -h], [bx + w / 2, -h - 120], [bx + w / 2 + 20, -h]], night ? '#3d4466' : '#d8cdb8', 4); }
  for (let wy = -h + 20; wy < -20; wy += 34) for (let wx = bx + 12; wx < bx + w - 14; wx += 22) if (r() < lit) box(g, wx, wy, 12, 16, night ? '#ffd98a' : '#f6efe0', 0, 1); } g.restore(); }
export function nyhotel(g, t, cam, o = {}) { const gy = E.H * 0.8, night = !!o.night;
  layer(g, cam, 0.45, (g) => { all(g, night ? '#cdbfa6' : '#e9dcc0'); for (let x = -200; x < 2300; x += 60) for (let y = 20; y < gy; y += 80) circle(g, x + ((y / 80) % 2) * 30, y, 6, alpha('#c9b48c', 0.6));
    box(g, 260, 120, 560, 470, night ? '#2e3550' : '#cfe6ea', 8, 4); g.save(); rr(g, 264, 124, 552, 462, 4); g.clip(); skyline(g, 540, 600, 0.55, night ? 0.5 : 0.2, night); if (night) stars(g, 10, 5, 270, 810, 130, 300); g.restore(); seg(g, [[540, 120], [540, 590]], 6, INK); box(g, 240, 590, 600, 22, WOOD, 5, 3);
    for (let i = 0; i < (o.pigeons || 0); i++) pigeon(g, 1180 + (i % 4) * 160, 430 + Math.floor(i / 4) * 150, 0.55, t + i, { col: i % 3 ? '#b8bcc4' : '#fffaf0', f: i % 2 ? -1 : 1, peck: i % 2 });
    if (o.pigeons) { box(g, 1100, 440, 700, 14, WOOD, 4, 2); box(g, 1100, 590, 700, 14, WOOD, 4, 2); } });
  layer(g, cam, 0.85, (g) => { floor(g, gy, '#b89a78'); box(g, 1100, gy - 160, 520, 120, '#fffaf0', 6, 14); box(g, 1080, gy - 260, 40, 260, '#8a5a32', 6, 4); box(g, 1100, gy - 40, 520, 40, '#8a5a32', 5, 2); if (o.sill) pigeon(g, 620, 590, 0.7, t, { tips: true }); });
  if (o.glow) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#fff6d8', clamp(o.glow) * 0.8); g.fillRect(0, 0, E.W * 2, E.H * 2); g.restore(); }
  return { GY: gy }; }
export function nypark(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { sky(g); cloud(g, 400, 160); cloud(g, 1500, 120, 0.8); skyline(g, 960, 640, 0.9, 0.15, false, 7); });
  layer(g, cam, 0.6, (g) => { for (const x of [-100, 300, 1600, 2000]) { seg(g, [[x, 700], [x, 520]], 22, '#7a5a3a'); circle(g, x, 460, 120, '#a9c47a'); ring(g, x, 460, 120, 6, INK); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#d8cbb0'); for (let x = -300; x < 2400; x += 140) seg(g, [[x, gy], [x - 60, E.H]], 3, alpha('#b8a888', 0.6)); for (let i = 0; i < (o.pigeons ?? 8); i++) pigeon(g, 900 + (i % 6) * 150 - (i > 5 ? 600 : 0), gy + 40 + (i % 3) * 50, 0.5, t + i * 0.7, { col: i % 3 ? '#b8bcc4' : '#9aa0aa', f: i % 2 ? -1 : 1, peck: 1 }); if (o.seeds) seeds(g, 1200, gy, 40); });
  return { GY: gy }; }
export function franklin(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#efe0c4'); for (let y = 0; y < gy; y += 110) seg(g, [[-200, y], [2300, y]], 2, alpha('#d8c39a', 0.6));
    box(g, 820, 100, 560, 520, '#fbf1da', 8, 4); g.save(); rr(g, 824, 104, 552, 512, 4); g.clip(); sky(g); box(g, 860, 300, 480, 400, '#d9b48a', 6, 0); for (let i = 0; i < 3; i++) { box(g, 900 + i * 150, 360, 90, 120, i === 1 && o.neighbour ? '#fbf1da' : '#cfe6ea', 5, 2); }
    if (o.neighbour) { g.restore(); g.save(); rr(g, 824, 104, 552, 512, 4); g.clip(); } g.restore();
    const up = clamp(o.open ?? 1); box(g, 820, 100 - up * 0, 560, 260 - up * 200, '#cfe6ea', 7, 4); seg(g, [[1100, 100], [1100, 360 - up * 200]], 5, INK); box(g, 800, 620, 600, 24, WOOD, 5, 3);
    for (let i = 0; i < 3; i++) { const p = (t * 0.25 + i / 3) % 1; seg(g, [[860 + p * 400, 200 + i * 40], [920 + p * 400, 196 + i * 40]], 4, alpha('#ffffff', 0.8 * (1 - p))); } });
  layer(g, cam, 0.85, (g) => { floor(g, gy, '#c9a77a'); shelf(g, 160, 300, 400); box(g, 1520, gy - 260, 260, 260, '#8a5a32', 6, 6); });
  return { GY: gy }; }
export function vienna(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#efe2d0'); for (let x = -200; x < 2300; x += 120) { seg(g, [[x, 0], [x, gy]], 26, alpha('#e6d6bd', 0.7)); } windowFrame(g, 1340, 140, 320, 380, '#cfe6ea'); cloud(g, 1450, 260, 0.5);
    box(g, 300, 200, 260, 200, '#f8eedc', 6, 4); lbl(g, '♪ ♫', 430, 310, 60, GREY); });
  layer(g, cam, 0.85, (g) => { floor(g, gy, '#b89a78'); if (o.piano !== false) { box(g, 120, gy - 330, 560, 230, '#3a2a22', 7, 8); box(g, 140, gy - 130, 520, 36, '#fffaf0', 4, 2); for (let i = 0; i < 18; i++) seg(g, [[150 + i * 29, gy - 130], [150 + i * 29, gy - 96]], 3, INK); box(g, 160, gy - 96, 28, 96, '#3a2a22', 4, 2); box(g, 610, gy - 96, 28, 96, '#3a2a22', 4, 2); }
    if (o.table !== false) { box(g, 880, gy - 200, 520, 30, '#8a5a32', 6, 4); box(g, 900, gy - 170, 26, 170, '#8a5a32', 4, 2); box(g, 1354, gy - 170, 26, 170, '#8a5a32', 4, 2); coffeePot(g, 1300, gy - 200, 0.8, 1, t); }
    puddle(g, 700, gy + 60, 260, o.wet || 0); });
  return { GY: gy }; }
export function flat(g, t, cam, o = {}) { const mid = 520; const drip = clamp(o.drip || 0);
  layer(g, cam, 0.9, (g) => { all(g, '#efe2d0'); box(g, -200, -100, 2400, mid + 100, '#efe2d0', 0, 0); box(g, -200, mid + 40, 2400, 600, '#e6d6bd', 0, 0);
    box(g, -200, mid, 2400, 40, '#a0703f', 7, 0); for (let x = 0; x < 1920; x += 120) seg(g, [[x, mid], [x, mid + 40]], 3, '#6d4424'); windowFrame(g, 1500, 120, 240, 260, '#cfe6ea'); windowFrame(g, 1500, 640, 240, 220, '#cfe6ea');
    lbl(g, 'UPSTAIRS: BEETHOVEN', 340, 60, 30, GREY); lbl(g, 'DOWNSTAIRS: THE NEIGHBOURS', 420, mid + 90, 30, GREY);
    box(g, 600, 900, 620, 30, '#8a5a32', 6, 4); box(g, 620, 930, 26, 150, '#8a5a32', 4, 2); box(g, 1174, 930, 26, 150, '#8a5a32', 4, 2);
    for (const bx of [740, 900, 1060]) { soupBowl(g, bx, 896, 0.55); }
    puddle(g, 900, mid - 10, 300, drip); drips(g, 900, mid + 40, 880, t, 5, drip); });
  return { GY: mid - 4, GY2: 1040 }; }
export function trinity(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { sky(g); cloud(g, 300, 140, 0.8); cloud(g, 1600, 180); box(g, -200, 300, 2400, 400, '#e6d3a8', 7, 0); for (let x = -160; x < 2300; x += 180) { box(g, x, 380, 80, 130, '#cfe6ea', 5, 30); } for (let x = -200; x < 2300; x += 60) box(g, x, 280, 40, 30, '#e6d3a8', 5, 0); });
  layer(g, cam, 0.6, (g) => { if (o.gate !== false) { box(g, 760, 140, 400, 560, '#e2cfa2', 8, 0); for (const tx of [760, 1100]) { box(g, tx - 20, 80, 80, 620, '#e6d3a8', 7, 0); shape(g, [[tx - 20, 80], [tx + 20, 30], [tx + 60, 80]], '#d8c493', 6); } g.beginPath(); g.arc(960, 520, 120, Math.PI, 0); g.lineTo(1080, 700); g.lineTo(840, 700); g.closePath(); g.fillStyle = '#6d4424'; g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); seg(g, [[960, 400], [960, 700]], 5, INK); lbl(g, 'TRINITY COLLEGE', 960, 220, 34, INK); }
    if (o.sign) { box(g, 1220, 500, 26, 200, '#8a5a32', 5, 2); box(g, 1160, 380, 150, 150, '#fffaf0', 6, 10); g.save(); g.translate(1235, 470); g.scale(0.5, 0.5); dogIcon(g); g.restore(); ring(g, 1235, 455, 58, 9, RED); seg(g, [[1195, 415], [1275, 495]], 9, RED); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, GRASS); for (let x = -300; x < 2400; x += 200) { seg(g, [[x, gy + 30], [x + 100, gy + 30]], 6, GRASS2); } box(g, -200, gy - 20, 2400, 26, '#d9d1c1', 5, 0); });
  return { GY: gy }; }
function dogIcon(g) { oval(g, 0, 0, 70, 36, INK, 0); circle(g, 70, -30, 30, INK); seg(g, [[-60, 10], [-60, 70]], 14, INK); seg(g, [[50, 10], [50, 70]], 14, INK); seg(g, [[-66, -10], [-100, -40]], 10, INK); poly(g, [[60, -50], [70, -80], [86, -54]], INK); }
export function hightable(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, PANEL); for (let x = -200; x < 2300; x += 140) { box(g, x + 10, 380, 120, 300, '#c99a66', 5, 4); } for (let i = 0; i < 4; i++) { box(g, 180 + i * 440, 110, 220, 230, '#e9c98c', 8, 6); g.save(); g.translate(290 + i * 440, 240); circle(g, 0, -30, 40, '#5a4a3a'); g.fillStyle = '#3a2a22'; g.beginPath(); g.ellipse(0, 60, 70, 40, 0, Math.PI, Math.PI * 2); g.fill(); g.restore(); } });
  layer(g, cam, 0.85, (g) => { floor(g, gy, '#8a6a4a'); if (o.table !== false) { box(g, 200, gy - 210, 1520, 40, '#6d4424', 7, 4); box(g, 200, gy - 170, 1520, 120, '#fffaf0', 5, 2); for (let x = 340; x < 1700; x += 300) candleAt(g, x, gy - 210, t, 1); } });
  return { GY: gy }; }
export function observatory(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { all(g, '#efe2c6'); g.save(); g.beginPath(); g.arc(960, 760, 900, Math.PI, 0); g.closePath(); g.fillStyle = '#e6d3a8'; g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); g.restore(); box(g, 860, -20, 200, 500, o.day ? '#cfe6ea' : NIGHT, 7, 2); if (!o.day) stars(g, 16, 8, 870, 1050, 0, 470); });
  layer(g, cam, 0.85, (g) => { floor(g, gy, '#c9a77a'); quadrant(g, o.qx ?? 1400, gy, 0.9); box(g, 160, gy - 250, 300, 250, '#8a5a32', 6, 6); g.save(); g.translate(310, gy - 290); circle(g, 0, 0, 60, '#cfe6ea'); ring(g, 0, 0, 60, 6, INK); seg(g, [[-60, 0], [60, 0]], 4, BRASS); g.restore(); });
  return { GY: gy }; }
export function castle(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#ddd3c2'); for (let y = 20; y < gy; y += 70) for (let x = -200 + ((y / 70) % 2) * 60; x < 2300; x += 120) { rr(g, x, y, 114, 64, 4); g.strokeStyle = alpha('#a89e8c', 0.7); g.lineWidth = 3; g.stroke(); }
    for (const x of [300, 1000]) { box(g, x, 140, 200, 300, '#cfe6ea', 8, 100); } for (let i = 0; i < 2; i++) { box(g, 540 + i * 700, 120, 120, 180, i ? '#b8443a' : '#34507e', 6, 4); } });
  layer(g, cam, 0.85, (g) => { floor(g, gy, '#bfb29a', false); if (o.stairs !== false) { const sx = o.stairX ?? 1400; for (let i = 0; i < 7; i++) box(g, sx + i * 70, gy - 380 + i * 54, 560 - i * 70, 54, '#cfc6b4', 5, 2); box(g, sx - 40, gy - 400, 120, 20, '#cfc6b4', 5, 2); }
    if (o.feast !== false) { box(g, 120, gy - 200, 1100, 36, '#6d4424', 7, 4); box(g, 120, gy - 164, 1100, 110, '#fffaf0', 5, 2); for (let i = 0; i < 4; i++) { oval(g, 260 + i * 260, gy - 214, 70, 16, '#fffaf0', 4); } } });
  return { GY: gy }; }
export function hugostudy(g, t, cam, o = {}) { const gy = E.H * 0.8, season = o.season ?? 0; const skies = ['#cfe6ea', '#f5d9a8', '#e6e6ee', '#d8ecd0'];
  layer(g, cam, 0.45, (g) => { all(g, '#ece0cc'); for (let x = -200; x < 2300; x += 46) seg(g, [[x, 0], [x, gy]], 2, alpha('#d6c4a6', 0.7));
    box(g, 1260, 120, 420, 440, skies[Math.floor(season) % 4], 8, 4); g.save(); rr(g, 1264, 124, 412, 432, 4); g.clip(); for (const tx of [1390, 1530]) { box(g, tx - 40, 300, 80, 300, '#d9cdb4', 5, 0); } box(g, 1350, 400, 260, 200, '#d9cdb4', 5, 0); circle(g, 1470, 460, 34, '#cfe6ea'); ring(g, 1470, 460, 34, 5, INK);
    if (Math.floor(season) % 4 === 2) { const r = rng(2); for (let i = 0; i < 20; i++) circle(g, 1270 + r() * 400, 130 + ((r() * 400 + t * 60) % 420), 5, '#fff'); } g.restore(); seg(g, [[1470, 120], [1470, 560]], 6, INK); box(g, 1240, 560, 460, 22, WOOD, 5, 3); });
  layer(g, cam, 0.85, (g) => { floor(g, gy, '#b89a78'); if (o.wardrobe !== false) wardrobe(g, o.wx ?? 260, gy, 1, { lock: o.locked ? 1 : 0 }); desk(g, 960, gy, 560); inkBottle(g, 1150, gy - 190, 1); const st = o.stack || 0; for (let i = 0; i < Math.floor(st * 12); i++) box(g, 760, gy - 200 - i * 10, 170, 10, '#fffaf0', 2, 1); });
  return { GY: gy }; }
export function restaurant(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#efdcc0'); box(g, -200, 520, 2400, 360, '#b8443a', 0, 0); seg(g, [[-200, 520], [2300, 520]], 7, INK); for (let x = -100; x < 2300; x += 320) { box(g, x, 140, 220, 260, '#fbf1da', 7, 110); g.save(); g.translate(x + 110, 220); circle(g, 0, 0, 50, alpha('#ffd98a', 0.5)); g.restore(); }
    for (let x = 60; x < 2000; x += 460) { seg(g, [[x, 0], [x, 60]], 4, INK); circle(g, x, 80, 30, '#ffd98a'); ring(g, x, 80, 30, 5, INK); } });
  layer(g, cam, 0.85, (g) => { floor(g, gy, '#d9c6a4'); for (let x = -200; x < 2400; x += 120) for (let y = gy; y < E.H + 50; y += 60) box(g, x + ((y - gy) / 60 % 2) * 60, y, 60, 60, '#cbb48a', 0, 0); seg(g, [[-E.W, gy], [E.W * 2, gy]], 7, INK);
    for (const [tx, w] of o.tables || [[420, 300], [1500, 300]]) { box(g, tx - w / 2, gy - 190, w, 30, '#fffaf0', 6, 6); poly(g, [[tx - w / 2, gy - 160], [tx + w / 2, gy - 160], [tx + w / 2 + 10, gy - 80], [tx - w / 2 - 10, gy - 80]], '#fffaf0'); outline(g, [[tx - w / 2, gy - 160], [tx + w / 2, gy - 160], [tx + w / 2 + 10, gy - 80], [tx - w / 2 - 10, gy - 80]], 5); seg(g, [[tx, gy - 80], [tx, gy]], 12, INK); candleAt(g, tx, gy - 190, t, 0.8); } });
  return { GY: gy }; }
export function glutton(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#c9a06a'); for (let x = -200; x < 2300; x += 150) { box(g, x + 10, 140, 130, 520, '#b98a58', 5, 4); } if (o.sign) { box(g, 640, 90, 640, 120, '#fffaf0', 7, 10); lbl(g, 'GLUTTON CLUB', 960, 168, 64, RED); } box(g, -200, 660, 2400, 20, '#6d4424', 5, 0); });
  layer(g, cam, 0.85, (g) => { floor(g, gy, '#7a5a3a'); box(g, 240, gy - 220, 1440, 44, '#6d4424', 7, 4); box(g, 240, gy - 176, 1440, 110, '#fffaf0', 5, 2); for (let x = 360; x < 1700; x += 380) candleAt(g, x, gy - 220, t, 1.1); });
  return { GY: gy }; }
export function beagle(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { sky(g); cloud(g, 400, 160); cloud(g, 1400, 120, 0.8); seaBand(g, E.H * 0.55, t); hills(g, E.H * 0.55 - 10, '#c8bf8a', 30, 3); seaBand(g, E.H * 0.6, t); });
  layer(g, cam, 0.85, (g) => { box(g, -200, gy - 80, 2400, 500, '#b98f62', 7, 0); for (let x = -200; x < 2300; x += 70) seg(g, [[x, gy - 80], [x, gy + 400]], 3, '#8d6a45'); box(g, -200, gy - 160, 2400, 30, WOOD, 6, 4); for (let x = -100; x < 2200; x += 160) seg(g, [[x, gy - 160], [x, gy - 80]], 8, WOOD);
    seg(g, [[1500, gy - 80], [1500, -300]], 26, '#6d4a2a'); for (let k = 0; k < 2; k++) { const yy = 60 + k * 240, w = 360 - k * 60, bil = Math.sin(t * 2 + k) * 8; shape(g, [[1500 - w / 2, yy], [1500 + w / 2, yy], [1500 + w / 2 + bil, yy + 200], [1500 - w / 2 + bil, yy + 200]], '#fffaf0', 6); } lbl(g, 'HMS BEAGLE', 400, gy - 30, 34, PAPER); });
  return { GY: gy - 80 }; }
export function pampas(g, t, cam, o = {}) { const gy = E.H * 0.8, night = !!o.night;
  layer(g, cam, 0.3, (g) => { night ? all(g, NIGHT) : sky(g, '#fdf0d6', '#f5dfae'); if (night) stars(g, 40, 6, 0, 1920, 0, 500); else { sun(g, 1600, 200, 60); cloud(g, 500, 180); } hills(g, 600, night ? '#4a4a5e' : '#d6c68e', 50, 1); hills(g, 680, night ? '#5a5a6a' : '#cdbd84', 30, 3); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, night ? '#6a6a5a' : '#d8c890'); const r = rng(4); for (let i = 0; i < 80; i++) { const x = r() * 2600 - 300, y = gy + 10 + r() * 220; seg(g, [[x, y], [x - 8, y - 26]], 4, night ? '#55554a' : '#b8a86a'); seg(g, [[x, y], [x + 10, y - 22]], 4, night ? '#55554a' : '#b8a86a'); }
    if (o.fire) { const fx = o.fireX ?? 960; for (let i = 0; i < 5; i++) seg(g, [[fx - 60 + i * 30, gy + 10], [fx - 30 + i * 15, gy - 20]], 10, '#6d4424'); for (let i = 0; i < 3; i++) { g.fillStyle = ['#d9483b', '#f07a1a', '#f5d76e'][i]; g.beginPath(); g.ellipse(fx, gy - 40 - i * 10 + Math.sin(t * 10 + i) * 4, 50 - i * 14, 70 - i * 18, 0, 0, Math.PI * 2); g.fill(); } circle(g, fx, gy - 40, 220, alpha('#ffd98a', 0.18)); } });
  return { GY: gy }; }
export function gould(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#e9e0cc'); for (let x = -100; x < 2300; x += 420) { box(g, x, 120, 340, 420, '#c9a06a', 7, 4); for (let k = 0; k < 3; k++) { box(g, x + 20, 150 + k * 130, 300, 100, '#cfe6ea', 4, 2); } } lbl(g, 'LONDON, 1837', 1620, 80, 32, GREY); });
  layer(g, cam, 0.85, (g) => { floor(g, gy, '#a8885e'); desk(g, 960, gy, 900); });
  return { GY: gy }; }
export function nightcity(g, t, cam, o = {}) { const gy = E.H * 0.8, k = clamp(o.lights ?? 1);
  layer(g, cam, 0.3, (g) => { all(g, NIGHT); stars(g, 30, 9, 0, 1920, 0, 400); skyline(g, 960, 900, 1.3, k * 0.6, true, 4); });
  layer(g, cam, 0.85, (g) => { if (o.ledge) { box(g, 1100, 640, 820, 40, '#8a7a6a', 7, 4); pigeon(g, 1500, 640, 0.9, t); } });
  return { GY: gy }; }
export function boardWarm(g) { all(g, '#f7f0e2'); }
