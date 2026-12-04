// frankenstein.js — "How a Volcano Created Frankenstein": sets & props (drawn in the classic palette; the lamplit grade warms them).
// Sets: tambora (island volcano at sea; opts blast 0..1, flat 0..1 (top blown off), huts, ash 0..1, dark 0..1),
// geneva (Lake Geneva: mountains, lake, Villa Diodati on the slope, Shelleys' cottage below; opts storm 0..1, flash, hotel (tourists'
// balcony with telescopes in the foreground), carriage 0..1), ocean (open sea; opts pumice 0..1, dark 0..1), village1816 (rainy European
// street with a bakery; opts crowd), bedroom16 (lamp-lit bedroom at night with a bed; opts lit 0..1).
// Props: globe, stitchHand, handShadow, sheetBody, labTable, bookCover, magCover, draisine, wagon, rainFx, snowFx, ashFx, lightning, frogLeg,
// ship, bundle, oilLamp, easel, heightBar, fireplace, crumpled, thoughtBubble, calendarCard, timelineRibbon.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, ease, clamp, lerp } from '/engine/core.js';
const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', PAPER = '#f4efe4', CREAM = '#f3e4c4', STONE = '#d9d1c1', GREY = '#6f695e', WOOD = '#a0703f', WOOD2 = '#6d4424',
  SEA = '#9fc7c9', SEA2 = '#86b4b8', GRASS = '#cdd79c', GRASS2 = '#b9c785', ASH = '#9a948c', LAVA = '#e2552c', SKIN = '#e9e2cf';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const outline = (g, P, w = 6, c = INK, close = true) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; path(g, P, close); g.stroke(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); if (w) outline(g, P, w); };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK, font = FONTS.ui) => text(g, s, x, y, { size, color: col, font, weight: 900 });
const sky = (g, top, bot) => { const gr = g.createLinearGradient(0, -200, 0, 900); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const cloud = (g, x, y, s = 1, c = '#ffffff') => { for (const [dx, dy, r] of [[-60, 0, 46], [0, -24, 60], [64, 0, 46]]) circle(g, x + dx * s, y + dy * s, r * s, c); };
const screen = (g, c) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = c; g.fillRect(0, 0, 4000, 4000); g.restore(); };
const mix = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };

// ---------------------------------------------------------------- particles (screen space)
export function rainFx(g, t, a = 1, o = {}) { if (a <= 0) return; const r = rng(o.seed || 5); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = alpha(o.col || '#5b6f86', 0.55 * a); g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < (o.n || 140); i++) { const x = r() * 2100 - 90, sp = 900 + r() * 500, y = ((r() * 1200 + t * sp) % 1200) - 60; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 10, y + 38); g.stroke(); } g.restore(); }
export function snowFx(g, t, a = 1, o = {}) { if (a <= 0) return; const r = rng(o.seed || 9); g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < (o.n || 120); i++) { const x = (r() * 2000 + Math.sin(t + i) * 30) % 1960, y = ((r() * 1150 + t * (60 + r() * 60)) % 1150) - 40; circle(g, x, y, 3 + r() * 5, alpha(o.col || '#ffffff', 0.9 * a)); } g.restore(); }
export const ashFx = (g, t, a = 1) => snowFx(g, t, a, { col: '#8f8a84', n: 160, seed: 3 });
export function lightning(g, x, y, h = 500, a = 1, seed = 2) { if (a <= 0) return; const r = rng(seed); const P = [[x, y]]; let cx = x, cy = y; while (cy < y + h) { cx += (r() - 0.5) * 90; cy += 50 + r() * 40; P.push([cx, cy]); }
  g.save(); g.globalAlpha = a; outline(g, P, 18, alpha('#fff6c8', 0.5), false); outline(g, P, 7, '#fffbe6', false); g.restore(); }

// ---------------------------------------------------------------- tambora
export function tambora(g, t, cam, o = {}) { const gy = E.H * 0.8, bl = clamp(o.blast || 0), fl = clamp(o.flat || 0), dk = clamp(o.dark || 0), ash = clamp(o.ash || 0);
  layer(g, cam, 0.2, (g) => { sky(g, mix('#cfe6ea', '#e8742a', bl * 0.8), mix('#f8e6bf', '#f2b24a', bl)); if (!bl) { cloud(g, 300, 200, 0.8); cloud(g, 1500, 160, 0.6); } });
  layer(g, cam, 0.4, (g) => { g.fillStyle = mix(SEA, ASH, ash * 0.5); g.fillRect(-E.W * 2, 640, E.W * 6, E.H * 2); for (let i = 0; i < 10; i++) { const x = ((i * 271 + t * 25) % 2300) - 200; seg(g, [[x, 680 + i * 26], [x + 110, 680 + i * 26]], 4, alpha('#fff', 0.45)); }
    const top = lerp(170, 330, fl), hw = lerp(70, 210, fl);
    shape(g, [[260, 700], [960 - hw, top], [960 + hw, top], [1660, 700]], mix('#a88a64', '#8d8478', ash), 7);
    if (!fl) shape(g, [[900, top + 60], [960 - hw, top], [960 + hw, top], [1020, top + 60]], '#7d6a52', 0);
    if (fl > 0.5) oval(g, 960, top + 4, hw * 0.92, 22, '#5a4a3a', 5);
    shape(g, [[180, 720], [400, 690], [1520, 690], [1760, 720]], mix(GRASS2, ASH, ash), 6);
    if (o.huts !== false) for (const x of [470, 620, 1300, 1450]) { box(g, x - 40, 640, 80, 54, mix('#c9a06a', ASH, ash), 5, 3); shape(g, [[x - 56, 644], [x, 600], [x + 56, 644]], mix('#8a5a32', ASH, ash), 5); }
    if (bl > 0) { const r = rng(4); for (let i = 0; i < 14; i++) { const k = clamp(bl * 1.3 - i * 0.04), py = top - k * (200 + r() * 450), px = 960 + (r() - 0.5) * 300 * k; circle(g, px, py, (50 + r() * 80) * k, alpha(i % 3 ? '#6e6660' : '#4d4640', 0.85)); }
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.22, L = 260 * bl; seg(g, [[960, top], [960 + Math.cos(a) * L, top + Math.sin(a) * L]], 14, alpha(i % 2 ? LAVA : '#ffb347', 0.9)); }
      seg(g, [[960 - hw * 0.6, top + 10], [700, 600]], 26 * bl, alpha(LAVA, 0.8)); seg(g, [[960 + hw * 0.6, top + 10], [1240, 600]], 26 * bl, alpha(LAVA, 0.8)); } });
  if (dk > 0) screen(g, alpha('#1d1a1f', dk * 0.7));
  return { GY: gy }; }
export function heightBar(g, x, y, k, o = {}) { box(g, x - 20, y - 420, 40, 420, '#fff', 5, 8); const h = lerp(420, 278, clamp(k)); box(g, x - 20, y - h, 40, h, o.col || ACC, 5, 8); lbl(g, k > 0.5 ? '−1.4 KM' : '4.3 KM', x, y - h - 40, 36); }

// ---------------------------------------------------------------- globe
const LAND = [[[-0.35, -0.55], [-0.05, -0.62], [0.05, -0.3], [-0.15, -0.1], [-0.4, -0.25]], [[0.05, -0.05], [0.3, -0.2], [0.42, 0.1], [0.2, 0.25], [0.08, 0.15]], [[0.45, 0.3], [0.65, 0.25], [0.6, 0.42], [0.4, 0.4]], [[-0.6, 0.1], [-0.4, 0.05], [-0.35, 0.4], [-0.55, 0.55]]];
export function globe(g, x, y, r, t, o = {}) { g.save(); g.translate(x, y); circle(g, 0, 0, r, '#8fc4e0'); g.save(); g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip(); const sh = ((t * (o.spin ?? 0.06)) % 2) * r;
  for (const d of [-2 * r, 0, 2 * r]) for (const L of LAND) poly(g, L.map(([a, b]) => [a * r + sh + d, b * r]), '#b9c785');
  const hz = clamp(o.haze || 0); if (hz > 0) { g.fillStyle = alpha('#f1ece2', 0.75 * hz); g.fillRect(-r, -r * 0.55, r * 2, r * 0.85 * hz + r * 0.2); }
  g.restore(); ring(g, 0, 0, r, 8, INK); g.restore(); }

// ---------------------------------------------------------------- geneva
export function villa(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -170, -230, 340, 230, '#f3ead8', 6, 2); shape(g, [[-190, -230], [0, -300], [190, -230]], '#b8443a', 6);
  for (let i = 0; i < 4; i++) box(g, -150 + i * 90, -200, 50, 70, '#34507e', 4, 2); for (let i = 0; i < 5; i++) seg(g, [[-160 + i * 80, -110], [-160 + i * 80, 0]], 10, '#e6dccb');
  box(g, -180, -116, 360, 14, '#e6dccb', 4, 2); g.restore(); }
export function cottage(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -80, -110, 160, 110, '#efe2c6', 5, 2); shape(g, [[-96, -110], [0, -170], [96, -110]], '#8a5a32', 5); box(g, -18, -60, 36, 60, WOOD2, 4, 2); box(g, -60, -90, 30, 30, '#34507e', 3, 2); g.restore(); }
export function geneva(g, t, cam, o = {}) { const gy = E.H * 0.8, st = clamp(o.storm || 0);
  layer(g, cam, 0.15, (g) => { sky(g, mix('#cfe6ea', '#4b5366', st), mix('#f8e6bf', '#8d93a0', st)); if (st < 0.5) cloud(g, 400, 180, 0.7);
    if (st > 0) for (let i = 0; i < 7; i++) cloud(g, -100 + i * 330 + Math.sin(t * 0.3 + i) * 30, 120 + (i % 2) * 50, 1.3, alpha('#3e4352', st * 0.9));
    for (const [x, h] of [[200, 380], [620, 460], [1050, 420], [1500, 500], [1900, 390]]) { shape(g, [[x - 360, 560], [x, 560 - h], [x + 360, 560]], mix('#b9c3cf', '#7e8593', st), 5); shape(g, [[x - 70, 560 - h + 70], [x, 560 - h], [x + 70, 560 - h + 70], [x + 20, 560 - h + 90], [x - 20, 560 - h + 80]], '#ffffff', 4); } });
  layer(g, cam, 0.4, (g) => { g.fillStyle = mix(SEA, '#5f7584', st); g.fillRect(-E.W * 2, 560, E.W * 6, 200); for (let i = 0; i < 9; i++) { const x = ((i * 301 + t * 20) % 2300) - 200; seg(g, [[x, 590 + i * 18], [x + 90, 590 + i * 18]], 4, alpha('#fff', 0.4)); } });
  layer(g, cam, 0.7, (g) => { shape(g, [[880, 760], [1300, 520], [1700, 470], [2300, 470], [2300, 900], [880, 900]], mix(GRASS, '#8f9a76', st), 6);
    villa(g, 1560, 520, 0.9); cottage(g, 1160, 700, 0.75); for (const x of [1360, 1820, 1980]) { seg(g, [[x, 560], [x, 480]], 12, WOOD2); circle(g, x, 450, 50, mix('#7c9a5c', '#5a6b4a', st)); }
    if ((o.light ?? 0) > 0) for (let i = 0; i < 4; i++) box(g, 1560 * 1 - 135 + i * 81, 520 - 180, 45, 63, alpha('#ffd98a', o.light), 0, 2); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = mix('#c9b48a', '#8d7c62', st); g.fillRect(-E.W * 2, gy + 40, E.W * 6, E.H); seg(g, [[-E.W, gy + 40], [E.W * 3, gy + 40]], 6, INK);
    if (o.carriage != null) carriage(g, lerp(-300, 900, clamp(o.carriage)), gy + 40, 1, t);
    if (o.hotel) { box(g, -60, gy - 210, 700, 30, '#e6dccb', 6, 4); for (let i = 0; i < 8; i++) seg(g, [[-40 + i * 90, gy - 180], [-40 + i * 90, gy + 40]], 10, '#e6dccb'); } });
  if (st > 0.3) rainFx(g, t, st); if (o.flash) { lightning(g, 1300, 0, 420, o.flash, 7); screen(g, alpha('#fffbe6', 0.25 * o.flash)); }
  return { GY: gy }; }
export function carriage(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -110, -190, 220, 120, '#34507e', 6, 14); box(g, -70, -170, 60, 50, '#cfe6ea', 4, 4); for (const wx of [-80, 80]) { circle(g, wx, -50, 48, '#efe2c6'); ring(g, wx, -50, 48, 7, INK); for (let k = 0; k < 4; k++) { const a = t * 6 + k * Math.PI / 4; seg(g, [[wx - Math.cos(a) * 44, -50 - Math.sin(a) * 44], [wx + Math.cos(a) * 44, -50 + Math.sin(a) * 44]], 4, INK); } }
  oval(g, 250, -150, 90, 46, '#8a5a32', 6); seg(g, [[200, -110], [190, 0]], 12, INK); seg(g, [[300, -110], [310, 0]], 12, INK); circle(g, 330, -200, 36, '#8a5a32'); ring(g, 330, -200, 36, 6, INK); seg(g, [[110, -120], [180, -140]], 6, INK); g.restore(); }

// ---------------------------------------------------------------- ocean, village, bedroom
export function ocean(g, t, cam, o = {}) { const gy = E.H * 0.8, pm = clamp(o.pumice || 0), dk = clamp(o.dark || 0);
  layer(g, cam, 0.2, (g) => sky(g, mix('#cfe6ea', '#5b5552', dk), mix('#f8e6bf', '#8a8076', dk)));
  layer(g, cam, 0.5, (g) => { g.fillStyle = SEA2; g.fillRect(-E.W * 2, 520, E.W * 6, E.H * 2); const r = rng(11); if (pm > 0) for (let i = 0; i < 420 * pm; i++) oval(g, r() * 2400 - 240, 540 + r() * 560, 14 + r() * 26, 8 + r() * 12, r() > 0.5 ? '#bdb6aa' : '#a39c90', 3);
    else for (let i = 0; i < 12; i++) { const x = ((i * 233 + t * 30) % 2400) - 200; seg(g, [[x, 560 + i * 34], [x + 120, 560 + i * 34]], 4, alpha('#fff', 0.5)); } });
  return { GY: gy }; }
export function village1816(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.2, (g) => sky(g, '#9aa2ad', '#c9c6bd'));
  layer(g, cam, 0.6, (g) => { const cols = ['#e9d8b4', '#d9c9a4', '#efe2c6', '#cdbb94']; for (let i = 0; i < 6; i++) { const x = -100 + i * 360, h = 380 + (i % 3) * 60; box(g, x, gy - h, 320, h, cols[i % 4], 6, 2); shape(g, [[x - 20, gy - h], [x + 160, gy - h - 140], [x + 340, gy - h]], '#8a5a32', 6); for (let w = 0; w < 2; w++) box(g, x + 50 + w * 150, gy - h + 60, 70, 80, '#7e8aa0', 4, 2); }
    box(g, 760, gy - 280, 400, 280, '#f3e4c4', 6, 2); box(g, 800, gy - 230, 320, 140, '#cfe6ea', 5, 2); seg(g, [[810, gy - 140], [1110, gy - 140]], 8, WOOD); lbl(g, 'BAKER', 960, gy - 310, 44); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#9b8a6e'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); for (let i = 0; i < 8; i++) oval(g, 100 + i * 260, gy + 90 + (i % 2) * 40, 90, 16, alpha('#6e5f4a', 0.6), 0); });
  rainFx(g, t, o.rain ?? 0.8); return { GY: gy }; }
export function bed(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -300, -150, 40, 150, WOOD2, 6, 4); box(g, 260, -110, 40, 110, WOOD2, 6, 4); box(g, -280, -110, 560, 60, '#f6efe0', 6, 10); box(g, -260, -150, 120, 44, '#ffffff', 5, 16); box(g, -120, -120, 400, 40, '#c9d6e6', 5, 12); g.restore(); }
export function bedroom16(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#efe2c6'); for (let x = -240; x < 2400; x += 120) seg(g, [[x, -400], [x, gy]], 4, alpha('#d8c7a0', 0.9)); box(g, 200, 150, 320, 400, '#2e3550', 9, 4); for (const [sx, sy] of [[260, 220], [430, 300], [330, 460]]) circle(g, sx, sy, 4, '#fff6d8'); seg(g, [[360, 150], [360, 550]], 8, INK); seg(g, [[200, 350], [520, 350]], 8, INK); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#cfae84'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); box(g, 1400, gy - 180, 160, 180, WOOD, 6, 4); candle(g, 1480, gy - 180, t, 1.2, o.low ?? 0); });
  screen(g, alpha('#141220', 0.35 * (1 - clamp(o.lit ?? 0)))); return { GY: gy, fg: o.bed === false ? null : (g) => bed(g, 820, gy, 1.5) }; }
export function candle(g, x, y, t, s = 1, low = 0) { const h = 60 * (1 - 0.6 * low); box(g, x - 9 * s, y - h * s, 18 * s, h * s, '#f6efe0', 3, 2); circle(g, x, y - (h + 14) * s, 46 * s, alpha('#ffd98a', 0.35)); g.fillStyle = '#ffb347'; g.beginPath(); g.ellipse(x + Math.sin(t * 9) * 1.5, y - (h + 12) * s, 7 * s, 15 * s, 0, 0, Math.PI * 2); g.fill(); }

// ---------------------------------------------------------------- the creature
// open hand pointing up-right, fingers spread; stitches across the wrist and two knuckles. col = fill (use '#000' + alpha for shadows)
export function stitchHand(g, x, y, s = 1, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const col = o.col || SKIN, sh = !!o.shadow;
  const F = [[-70, -150, 34, -0.25], [-20, -190, 32, -0.08], [32, -180, 30, 0.1], [80, -140, 28, 0.3], [110, -20, 30, 1.0]];
  g.globalAlpha = o.a ?? 1; for (const [fx, fy, w, a] of F) { g.save(); g.translate(fx * 0.6, fy * 0.2); seg(g, [[0, 0], [fx * 0.4 + Math.sin(a) * 40, fy * 0.8]], w, sh ? col : INK); if (!sh) seg(g, [[0, 0], [fx * 0.4 + Math.sin(a) * 40, fy * 0.8]], w - 12, col); g.restore(); }
  oval(g, 0, 0, 110, 95, col, sh ? 0 : 7); box(g, -70, 60, 140, 220, col, sh ? 0 : 7, 30);
  if (!sh) { for (let i = -3; i <= 3; i++) seg(g, [[i * 18, 60], [i * 18 + 6, 84]], 4, INK); seg(g, [[-64, 72], [64, 72]], 4, INK); for (let i = -2; i <= 2; i++) seg(g, [[-50 + i * 6, -40 + i * 16], [-30 + i * 6, -40 + i * 16]], 3, INK); }
  g.restore(); }
export const handShadow = (g, x, y, s, k = 1, rot = -0.3) => stitchHand(g, x, y, s * (0.7 + 0.3 * k), rot, { col: '#1d150c', shadow: true, a: 0.55 * clamp(k) });
export function labTable(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -330, -170, 660, 34, WOOD, 6, 4); for (const lx of [-300, 280]) box(g, lx, -136, 26, 136, WOOD2, 5, 2); g.restore(); }
export function sheetBody(g, x, y, s = 1, tw = 0, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); const j = Math.sin(t * 30) * 4 * tw;
  g.beginPath(); g.moveTo(-320, -170); g.quadraticCurveTo(-300, -250 + j, -200, -240); g.quadraticCurveTo(-60, -220, 40, -235 + j); g.quadraticCurveTo(200, -250, 300, -200); g.lineTo(320, -170); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  for (let i = 0; i < 4; i++) seg(g, [[-200 + i * 120, -230], [-180 + i * 120, -180]], 3, alpha(GREY, 0.5)); g.restore(); }
export function frogLeg(g, x, y, s = 1, t = 0, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); const a = Math.sin(t * 16) * 0.5 * k; seg(g, [[-140, -60], [140, -60]], 6, '#b8443a'); seg(g, [[-140, -60], [-140, 20]], 6, INK); seg(g, [[140, -60], [140, 20]], 6, INK);
  g.save(); g.translate(-20, 20); g.rotate(a); seg(g, [[0, 0], [70, 40], [20, 110]], 22, '#7c9a5c'); seg(g, [[20, 110], [70, 130]], 14, '#7c9a5c'); g.restore(); if (k > 0 && Math.sin(t * 16) > 0.6) { for (let i = 0; i < 5; i++) seg(g, [[0, 0], [Math.cos(i * 1.3) * 40, Math.sin(i * 1.3) * 40]], 4, '#f5d76e'); } g.restore(); }

// ---------------------------------------------------------------- paper things
export function bookCover(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -190, -270, 380, 540, o.col || '#5a3a2a', 7, 10); box(g, -160, -240, 320, 480, 'transparent', 4, 6);
  lbl(g, o.title || 'FRANKENSTEIN', 0, -120, o.size || 44, '#f3e4c4', FONTS.serif); if (o.sub) { lbl(g, o.sub[0], 0, -50, 24, '#e0c48a', FONTS.serif); if (o.sub[1]) lbl(g, o.sub[1], 0, -16, 24, '#e0c48a', FONTS.serif); } lbl(g, o.year || '1818', 0, 190, 30, '#e0c48a', FONTS.serif);
  if (o.anon !== false) { lbl(g, o.author || 'BY  ?', 0, 90, 34, '#f3e4c4'); } g.restore(); }
export function magCover(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -200, -270, 400, 540, '#f3ead6', 7, 6); lbl(g, 'NEW MONTHLY', 0, -220, 26, INK, FONTS.serif); lbl(g, 'MAGAZINE · 1819', 0, -186, 20, GREY);
  seg(g, [[-170, -160], [170, -160]], 4, INK); lbl(g, 'THE VAMPYRE', 0, -90, 46, '#8a1f1f', FONTS.serif); lbl(g, 'A TALE BY', 0, -20, 26, GREY); lbl(g, 'LORD BYRON', 0, 30, 50, INK); for (let i = 0; i < 5; i++) seg(g, [[-150, 110 + i * 26], [150, 110 + i * 26]], 8, '#cfc4ae'); g.restore(); }
export function crumpled(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); if (k > 0.5) { const P = [[-50, -40], [-10, -55], [40, -38], [55, 5], [30, 48], [-20, 52], [-55, 15]]; shape(g, P, '#f6efe0', 5); seg(g, [[-30, -20], [10, 10], [30, -10]], 3, GREY); seg(g, [[-20, 30], [20, 20]], 3, GREY); } else { box(g, -80, -100, 160, 200, '#f6efe0', 5, 4); for (let i = 0; i < 6; i++) seg(g, [[-60, -70 + i * 26], [50, -70 + i * 26]], 4, '#bdb3a0'); } g.restore(); }
export function calendarCard(g, x, y, s, top, big) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -230, -200, 460, 400, '#fffaf0', 8, 22); box(g, -230, -200, 460, 110, '#b8443a', 8, 22); lbl(g, top, 0, -145, 54, '#fffaf0'); lbl(g, big, 0, 60, 150, INK, FONTS.serif); g.restore(); }
export function thoughtBubble(g, x, y, w, h, draw, k = 1) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); oval(g, 0, 0, w / 2, h / 2, '#ffffff', 6); for (const [dx, dy, r] of [[-w * 0.3, h * 0.6, 22], [-w * 0.4, h * 0.85, 13]]) oval(g, dx, dy, r, r, '#ffffff', 5); g.save(); g.beginPath(); g.ellipse(0, 0, w / 2 - 6, h / 2 - 6, 0, 0, Math.PI * 2); g.clip(); draw(g); g.restore(); g.restore(); }
export function timelineRibbon(g, items, k, y = 560) { seg(g, [[160, y], [lerp(160, 1760, clamp(k)), y]], 10, INK); items.forEach(([x, top, bot, draw], i) => { const kk = clamp(k * items.length - i); if (kk <= 0) return; g.save(); g.translate(x, y); g.scale(ease.outBack(kk), ease.outBack(kk)); circle(g, 0, 0, 18, ACC); ring(g, 0, 0, 18, 5, INK); if (draw) draw(g); lbl(g, top, 0, -230, 34); lbl(g, bot, 0, 70, 30, GREY); g.restore(); }); }

// ---------------------------------------------------------------- objects
export function draisine(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); for (const wx of [-120, 120]) { circle(g, wx, -60, 60, alpha('#efe2c6', 0.6)); ring(g, wx, -60, 60, 7, INK); for (let k = 0; k < 4; k++) { const a = t * 5 + k * Math.PI / 4; seg(g, [[wx - Math.cos(a) * 56, -60 - Math.sin(a) * 56], [wx + Math.cos(a) * 56, -60 + Math.sin(a) * 56]], 3, INK); } }
  seg(g, [[-130, -130], [130, -130]], 14, WOOD); seg(g, [[-120, -60], [-120, -130]], 8, INK); seg(g, [[120, -60], [120, -150]], 8, INK); seg(g, [[100, -160], [150, -160]], 8, INK); box(g, -40, -150, 80, 20, WOOD2, 4, 6); g.restore(); }
export function wagon(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -170, -170, 340, 90, WOOD, 6, 4); g.beginPath(); g.moveTo(-160, -170); g.bezierCurveTo(-160, -330, 160, -330, 160, -170); g.fillStyle = '#f6efe0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  for (const wx of [-110, 110]) { circle(g, wx, -60, 56, '#efe2c6'); ring(g, wx, -60, 56, 7, INK); seg(g, [[wx, -116], [wx, -4]], 4, INK); seg(g, [[wx - 56, -60], [wx + 56, -60]], 4, INK); } g.restore(); }
export function ship(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y + Math.sin(t * 2) * 6); g.scale(s, s); shape(g, [[-200, -40], [200, -40], [150, 40], [-160, 40]], '#8a5a32', 6); seg(g, [[0, -40], [0, -330]], 10, INK); shape(g, [[10, -320], [150, -200], [10, -90]], '#f6efe0', 5); shape(g, [[-10, -300], [-130, -110], [-10, -110]], '#f6efe0', 5); g.restore(); }
export function oilLamp(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); circle(g, 0, -70, 90, alpha('#ffd98a', 0.35)); oval(g, 0, 0, 50, 22, '#d4a24a', 5); seg(g, [[40, -6], [76, -18]], 8, '#d4a24a'); g.fillStyle = '#ffb347'; g.beginPath(); g.ellipse(78 + Math.sin(t * 9), -36, 8, 16, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
export function easel(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); seg(g, [[-90, 0], [0, -420]], 10, WOOD2); seg(g, [[90, 0], [0, -420]], 10, WOOD2); box(g, -150, -400, 300, 220, '#fff7e6', 6, 2);
  g.save(); g.beginPath(); g.rect(-144, -394, 288 * clamp(k), 208); g.clip(); const gr = g.createLinearGradient(0, -394, 0, -186); gr.addColorStop(0, '#f2b24a'); gr.addColorStop(0.6, '#e2552c'); gr.addColorStop(1, '#8a4a6a'); g.fillStyle = gr; g.fillRect(-144, -394, 288, 208); circle(g, 40, -250, 30, '#fff3c8'); g.restore(); g.restore(); }
export function fireplace(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -220, -330, 440, 330, '#d9c9a4', 7, 4); box(g, -150, -230, 300, 230, '#2a1a14', 6, 4); box(g, -250, -350, 500, 30, WOOD2, 6, 3);
  for (let i = 0; i < 5; i++) { const fx = -80 + i * 40, h = 70 + Math.sin(t * 8 + i * 2) * 20; g.fillStyle = i % 2 ? '#ffb347' : '#e2552c'; g.beginPath(); g.ellipse(fx, -40 - h / 2, 22, h / 2, 0, 0, Math.PI * 2); g.fill(); } g.restore(); }
export function bundle(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -70, -40, 140, 80, '#f3ead6', 5, 10); seg(g, [[-70, 0], [70, 0]], 6, '#b8443a'); seg(g, [[0, -40], [0, 40]], 6, '#b8443a'); for (let i = 0; i < 3; i++) seg(g, [[-56, -24 + i * 10], [-16, -24 + i * 10]], 2, GREY); g.restore(); }
export function breadShelf(g, x, y, s = 1, n = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -160, -20, 320, 20, WOOD, 5, 2); for (let i = 0; i < n; i++) oval(g, -110 + i * 75, -46, 32, 22, '#c98a46', 5); g.restore(); }
export function priceTag(g, x, y, s, str, col = RED) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-90, -40], [60, -40], [100, 0], [60, 40], [-90, 40]], '#fffaf0', 5); circle(g, 60, 0, 8, INK); lbl(g, str, -14, 2, 40, col); g.restore(); }
