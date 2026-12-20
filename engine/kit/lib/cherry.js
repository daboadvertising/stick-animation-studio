// cherry.js — "America's Worst Stage Act Sued Its Critics" (the Cherry Sisters of Iowa, 1893-1944): sets & props.
// Drawn in the classic palette; the lamplit grade warms them. Thrown food is slapstick: it bounces or splats, nobody is hurt.
// Sets:
//   opera    — 1890s opera-house stage seen from the stalls: gilt proscenium, cream curtains, painted backdrop, footlights.
//              opts kind 'plain' (small Iowa hall) | 'opera' (default) | 'grand' (Broadway: red velvet, boxes, more gold),
//              house 0..1 (row of audience heads in the foreground), net (fishnet across the footlights), curtain 0..1 (front curtain closed amount),
//              trial (mock-trial furniture: judge's desk centre-left, jury chairs right), backdrop false (plain back wall).
//   stalls   — the auditorium seen from the stage: rows of red seats, balcony rail, gas sconces (for hecklers, police, the reporter).
//              opts balcony (default true), full 0..1 (heads in the seats).
//   stagedoor— brick alley behind the theatre: stage door with a lamp, posters, cobbles, a waiting carriage (opts carriage, default true).
//   iowafarm — farmhouse near Cedar Rapids in snow: porch, bare trees, rail fence, road. opts snow (default true), road (default true).
//   supreme  — Iowa Supreme Court: marble columns, high bench, seal, tall windows. opts judges (draw seated judges on the bench, default false).
//   bway     — Broadway at night, 1896: theatre front with marquee lights "OLYMPIA", gas lamps, carriages. opts sign.
// Props: produce(kind 'cabbage'|'turnip'|'tomato'|'egg'), throwArc (produce flying along an arc), splat, washBoiler, extinguisher, spray,
//   poster (lines), net, telegram (k open), gavel, notebook (t scribble), lawBook (title), banner (text), bills (n), confetti, witches (a),
//   flagSmall, grave, carriage, footGlow, stamp (text), seatRow, juryChairs, judgeDesk, ticketStub.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, clamp, lerp, ease } from '/engine/core.js';
export const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', GOLD = '#e0b043';
const WOOD = '#a0703f', WOOD2 = '#6d4424', FLOOR = '#b98a5e', FLOOR2 = '#8d6a45', CREAM = '#fbf4e2', CURT = '#efe0bf', CURT2 = '#d9c49a',
  VEL = '#b8423a', VEL2 = '#8e2f2a', GILT = '#d9ad4a', GILT2 = '#b98d33', BRICK = '#c2714f', BRICK2 = '#a35a3e', SNOW = '#f6f3ee', SNOW2 = '#dde3e8',
  MARBLE = '#efe9df', MARBLE2 = '#d8cfc0', SKYW = '#dfe6ea', GREEN = '#7d9a5a', PAPER = '#f6eedb';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; path(g, P); g.stroke(); } };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK, font = FONTS.ui) => text(g, s, x, y, { size, color: col, font, weight: 900 });
const serif = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.serif || FONTS.ui, weight: 700 });
export const glow = (g, x, y, r, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, alpha(c, a)); gr.addColorStop(1, alpha(c, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
const ground = (g, gy, c) => { g.fillStyle = c; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); };
const sconce = (g, x, y, s = 1) => { glow(g, x, y, 200 * s, '#ffd98a', 0.45); seg(g, [[x, y + 40 * s], [x, y + 10 * s]], 6 * s, GILT2); oval(g, x, y - 6 * s, 18 * s, 26 * s, 'rgba(255,236,180,0.9)', 4 * s); };
const head = (g, x, y, r, hat) => { circle(g, x, y, r, '#fdfdfd'); ring(g, x, y, r, r * 0.11, INK); if (hat === 1) { oval(g, x, y - r * 0.75, r * 1.05, r * 0.32, INK, 0); g.fillStyle = INK; g.fillRect(x - r * 0.6, y - r * 1.35, r * 1.2, r * 0.65); } if (hat === 2) { g.fillStyle = INK; g.beginPath(); g.ellipse(x, y - r * 0.55, r * 0.95, r * 0.55, 0, Math.PI, Math.PI * 2); g.fill(); } };

// ---------------------------------------------------------------- curtain helper (swagged drape)
function drape(g, x0, x1, y0, y1, c1, c2, folds = 6) { const w = (x1 - x0) / folds; for (let i = 0; i < folds; i++) { const gr = g.createLinearGradient(x0 + i * w, 0, x0 + (i + 1) * w, 0); gr.addColorStop(0, c2); gr.addColorStop(0.5, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(x0 + i * w, y0, w + 1, y1 - y0); } g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(x0, y0, x1 - x0, y1 - y0); }
export function footGlow(g, gy, x0 = 200, x1 = 1720, t = 0) { for (let x = x0; x <= x1; x += 120) { glow(g, x, gy + 6, 150, '#ffd27a', 0.42 + Math.sin(t * 7 + x) * 0.03); box(g, x - 22, gy + 4, 44, 16, '#7a5a2c', 3, 4); oval(g, x, gy + 2, 14, 9, '#fff2c4', 3); } }
export function seatRow(g, y, s = 1, col = VEL, x0 = -600, x1 = 2600, step = 120) { for (let x = x0; x < x1; x += step * s) { box(g, x, y - 70 * s, 100 * s, 90 * s, col, 5 * s, 22 * s); seg(g, [[x + 10 * s, y - 50 * s], [x + 90 * s, y - 50 * s]], 4 * s, alpha('#000000', 0.15)); } }
export function judgeDesk(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -190, -230, 380, 230, WOOD, 6, 6); box(g, -210, -250, 420, 30, WOOD2, 6, 4); for (const dx of [-120, 0, 120]) box(g, dx - 44, -200, 88, 160, alpha('#000', 0.08), 3, 4); g.restore(); }
export function juryChairs(g, x, gy, n = 6, s = 1) { for (let i = 0; i < n; i++) { const cx = x + i * 90 * s; box(g, cx - 34 * s, gy - 170 * s, 68 * s, 90 * s, WOOD, 5 * s, 6 * s); box(g, cx - 38 * s, gy - 86 * s, 76 * s, 18 * s, WOOD2, 5 * s, 4 * s); seg(g, [[cx - 30 * s, gy - 70 * s], [cx - 30 * s, gy]], 6 * s, WOOD2); seg(g, [[cx + 30 * s, gy - 70 * s], [cx + 30 * s, gy]], 6 * s, WOOD2); } }

export function opera(g, t, cam, o = {}) { const gy = E.H * 0.8, kind = o.kind || 'opera', grand = kind === 'grand', plain = kind === 'plain';
  layer(g, cam, 0.5, (g) => { all(g, grand ? '#6e2a26' : plain ? '#d9c3a0' : '#7a3a2e');
    // back wall / painted backdrop
    if (o.backdrop === false || plain) { g.fillStyle = plain ? '#e8d6b4' : '#d8c29c'; g.fillRect(140, 60, 1640, gy - 60); for (let x = 180; x < 1780; x += 120) seg(g, [[x, 60], [x, gy]], 3, alpha('#a88a5e', 0.5)); }
    else { const gr = g.createLinearGradient(0, 60, 0, gy); gr.addColorStop(0, '#cfe0e0'); gr.addColorStop(1, '#f6e9cc'); g.fillStyle = gr; g.fillRect(140, 60, 1640, gy - 60);
      g.fillStyle = '#a9c08a'; g.beginPath(); g.moveTo(140, gy - 120); g.quadraticCurveTo(500, gy - 300, 900, gy - 160); g.quadraticCurveTo(1300, gy - 340, 1780, gy - 150); g.lineTo(1780, gy); g.lineTo(140, gy); g.fill();
      for (const [x, y] of [[420, gy - 230], [1450, gy - 260]]) { seg(g, [[x, y + 80], [x, y + 200]], 14, WOOD2); circle(g, x, y + 40, 70, '#8fae74'); } }
    // side curtains (legs) and top valance
    drape(g, 60, 360, 40, gy, grand ? VEL : CURT, grand ? VEL2 : CURT2, 4); drape(g, 1560, 1860, 40, gy, grand ? VEL : CURT, grand ? VEL2 : CURT2, 4);
    g.fillStyle = grand ? VEL : CURT; g.beginPath(); g.moveTo(40, 40); for (let i = 0; i <= 8; i++) { const x = 40 + i * 230; g.quadraticCurveTo(x - 115, 200, x, 120); } g.lineTo(1880, 40); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
    // proscenium
    if (!plain) { g.strokeStyle = GILT; g.lineWidth = 46; g.strokeRect(20, 20, 1880, gy + 30); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(-3, -3, 1926, gy + 76); g.strokeRect(43, 43, 1834, gy - 16);
      circle(g, 960, 26, 44, GILT); ring(g, 960, 26, 44, 6, INK); lbl(g, '★', 960, 28, 40, GILT2); }
    if (grand) for (const x of [-170, 2090]) { for (const y of [200, 470]) { box(g, x - 120, y, 240, 120, VEL2, 6, 10); g.strokeStyle = GILT; g.lineWidth = 10; g.beginPath(); g.moveTo(x - 120, y + 30); g.lineTo(x + 120, y + 30); g.stroke(); head(g, x - 40, y - 4, 32, 0); head(g, x + 40, y + 2, 30, 1); } }
    if (o.trial) { judgeDesk(g, 640, gy, 0.9); juryChairs(g, 1130, gy, 6, 0.95); box(g, 560, 120, 160, 70, PAPER, 5, 6); lbl(g, 'COURT', 640, 156, 30, INK); }
    if (o.curtain) { const k = clamp(o.curtain); drape(g, 60, 60 + 900 * k, 40, gy, VEL, VEL2, 5); drape(g, 1860 - 900 * k, 1860, 40, gy, VEL, VEL2, 5); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, FLOOR); for (let x = -1400; x < 3400; x += 140) seg(g, [[x, gy], [x - 60, E.H + 80]], 4, alpha(FLOOR2, 0.45));
    g.fillStyle = '#5a3a22'; g.fillRect(-E.W, gy + 60, E.W * 4, 400); seg(g, [[-E.W, gy + 60], [E.W * 3, gy + 60]], 6, INK); footGlow(g, gy, 200, 1720, t);
    if (o.net) net(g, 120, 140, 1800, gy + 40, t); });
  if (o.house) layer(g, cam, 1.08, (g) => { const r = rng(9); for (let i = 0; i < 10; i++) { const x = -120 + i * 230 + r() * 50, y = E.H + 50 - r() * 30; head(g, x, y, 72, i % 3 === 0 ? 1 : i % 4 === 1 ? 2 : 0); } });
  return { GY: gy }; }

export function stalls(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.4, (g) => { all(g, '#9c4a3a'); for (let x = -600; x < 2800; x += 260) { seg(g, [[x, -400], [x, 700]], 10, alpha('#7a3328', 0.6)); }
    for (const x of [140, 760, 1380, 2000]) sconce(g, x, 170, 1);
    if (o.balcony !== false) { box(g, -400, 300, 2800, 70, GILT, 6, 6); for (let x = -380; x < 2400; x += 70) seg(g, [[x, 370], [x, 450]], 8, GILT2); box(g, -400, 440, 2800, 30, GILT2, 5, 4);
      const r = rng(3); for (let i = 0; i < 14; i++) head(g, -200 + i * 170 + r() * 40, 270, 40, i % 3 === 0 ? 1 : 0); } });
  layer(g, cam, 0.7, (g) => { for (let k = 0; k < 2; k++) { const y = 620 + k * 90, r = rng(11 + k); seatRow(g, y, 1 - k * 0.1, k ? VEL2 : VEL, -600 + k * 60, 2600, 130); if (o.full) for (let i = 0; i < 18; i++) if (r() < o.full) head(g, -540 + k * 60 + i * 130 + 50, y - 96, 34, i % 4 === 0 ? 1 : i % 5 === 2 ? 2 : 0); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#7a3a2e'); g.fillStyle = alpha('#000', 0.08); g.fillRect(-E.W, gy, E.W * 4, 40); });
  return { GY: gy }; }

export function carriage(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); const bob = o.move ? Math.sin(t * 9) * 3 : 0;
  for (const wx of [-120, 120]) { circle(g, wx, -70, 70, '#e8d6a8'); ring(g, wx, -70, 70, 8, INK); for (let a = 0; a < 6; a++) { const an = a / 6 * Math.PI * 2 + (o.move ? t * 4 : 0); seg(g, [[wx, -70], [wx + Math.cos(an) * 62, -70 + Math.sin(an) * 62]], 5, INK); } }
  g.translate(0, bob); box(g, -170, -330, 340, 210, '#3a3d4a', 7, 26); box(g, -90, -300, 120, 100, '#f6e4b4', 5, 10); box(g, 50, -300, 90, 170, '#4c5062', 5, 8); seg(g, [[-190, -120], [190, -120]], 8, INK);
  if (o.door) { box(g, 50, -300, 90 * (1 - o.door), 170, '#4c5062', 5, 8); }
  g.restore(); }
export function stagedoor(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, BRICK); for (let y = -400; y < gy; y += 46) { const off = (Math.round(y / 46) % 2) * 60; for (let x = -800 + off; x < 2800; x += 120) { g.strokeStyle = alpha(BRICK2, 0.8); g.lineWidth = 3; g.strokeRect(x, y, 120, 46); } }
    box(g, 820, gy - 420, 260, 420, '#5c3f2a', 7, 6); box(g, 850, gy - 390, 200, 160, '#6d4c34', 4, 4); circle(g, 1050, gy - 210, 12, GILT); serif(g, 'STAGE DOOR', 950, gy - 450, 34, INK);
    glow(g, 1180, gy - 480, 260, '#ffd98a', 0.5); seg(g, [[1150, gy - 520], [1180, gy - 520]], 6, INK); oval(g, 1180, gy - 480, 22, 30, 'rgba(255,236,180,0.95)', 4);
    poster(g, 420, gy - 330, 0.7, ['CHERRY', 'SISTERS', 'TONIGHT'], { rot: -0.04 }); poster(g, 1500, gy - 340, 0.6, ['GRAND', 'CONCERT'], { rot: 0.05 }); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#9a8f84'); for (let x = -1400; x < 3400; x += 90) for (let y = gy + 20; y < E.H + 120; y += 50) oval(g, x + (Math.round(y / 50) % 2) * 45, y, 36, 14, alpha('#7d736a', 0.6), 0);
    if (o.carriage !== false) carriage(g, 1560, gy + 10, 1.1, t, { move: o.move, door: o.door }); });
  return { GY: gy }; }

export function iowafarm(g, t, cam, o = {}) { const gy = E.H * 0.8, snow = o.snow !== false;
  layer(g, cam, 0.12, (g) => { const gr = g.createLinearGradient(0, -200, 0, 900); gr.addColorStop(0, '#c9d8e0'); gr.addColorStop(1, '#f6ecdc'); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9);
    g.fillStyle = snow ? '#e9edf0' : '#c9b98a'; g.beginPath(); g.moveTo(-800, gy - 140); g.quadraticCurveTo(400, gy - 260, 1100, gy - 160); g.quadraticCurveTo(1800, gy - 80, 2800, gy - 200); g.lineTo(2800, gy); g.lineTo(-800, gy); g.fill(); });
  layer(g, cam, 0.45, (g) => { // farmhouse
    shape(g, [[520, gy - 380], [880, gy - 600], [1240, gy - 380]], '#8a3f34', 7); if (snow) shape(g, [[520, gy - 380], [880, gy - 600], [1240, gy - 380], [1210, gy - 370], [880, gy - 570], [550, gy - 370]], SNOW, 4);
    box(g, 560, gy - 390, 640, 390, '#efe2c6', 7, 4); for (const wx of [640, 1040]) { box(g, wx, gy - 320, 100, 110, '#f6dfa0', 5, 4); seg(g, [[wx + 50, gy - 320], [wx + 50, gy - 210]], 4, INK); seg(g, [[wx, gy - 265], [wx + 100, gy - 265]], 4, INK); }
    box(g, 830, gy - 260, 100, 260, WOOD2, 6, 4); box(g, 520, gy - 150, 720, 24, WOOD, 5, 3); for (const px of [540, 720, 1040, 1220]) seg(g, [[px, gy - 126], [px, gy]], 10, WOOD2);
    box(g, 1100, gy - 640, 50, 120, BRICK, 5, 2); for (let i = 0; i < 3; i++) { const u = (t * 0.25 + i / 3) % 1; circle(g, 1125 + u * 60, gy - 660 - u * 200, 18 + u * 20, alpha('#ffffff', 0.7 * (1 - u))); }
    for (const [x, h] of [[200, 420], [1500, 480], [1760, 380]]) { seg(g, [[x, gy], [x, gy - h]], 18, WOOD2); for (let k = 0; k < 4; k++) seg(g, [[x, gy - h * (0.5 + k * 0.12)], [x + (k % 2 ? 90 : -90), gy - h * (0.62 + k * 0.12)]], 8, WOOD2); }
    for (let x = -400; x < 2600; x += 160) { seg(g, [[x, gy - 90], [x, gy]], 10, WOOD2); } seg(g, [[-400, gy - 70], [2600, gy - 70]], 8, WOOD); seg(g, [[-400, gy - 35], [2600, gy - 35]], 8, WOOD); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, snow ? SNOW : '#b8a170'); if (o.road !== false) { g.fillStyle = snow ? SNOW2 : '#a08a5c'; g.beginPath(); g.moveTo(700, gy); g.lineTo(1060, gy); g.lineTo(1500, E.H + 100); g.lineTo(300, E.H + 100); g.fill(); }
    if (snow) { const r = rng(4); for (let i = 0; i < 40; i++) { const x = (r() * 2400 - 200 + t * 20) % 2400, y = ((r() * 1000 + t * 60) % 1000) - 100; circle(g, x, y, 4 + r() * 3, alpha('#ffffff', 0.85)); } } });
  return { GY: gy }; }

export function supreme(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, MARBLE); for (const x of [-300, 1980]) box(g, x, 40, 240, 640, '#dfe9ee', 6, 4);
    for (let x = -100; x < 2200; x += 300) { box(g, x - 40, 60, 80, gy - 60, MARBLE2, 6, 4); for (let k = -24; k <= 24; k += 16) seg(g, [[x + k, 80], [x + k, gy - 20]], 3, alpha('#b9ae9c', 0.8)); box(g, x - 60, 40, 120, 30, MARBLE2, 5, 3); box(g, x - 60, gy - 30, 120, 30, MARBLE2, 5, 3); }
    box(g, 360, gy - 330, 1200, 330, WOOD, 7, 6); box(g, 330, gy - 360, 1260, 36, WOOD2, 6, 4); circle(g, 960, 170, 90, GILT); ring(g, 960, 170, 90, 7, INK); lbl(g, 'IOWA', 960, 160, 34, INK); lbl(g, 'SUPREME COURT', 960, 200, 18, INK);
    if (o.judges) for (const x of [620, 960, 1300]) { circle(g, x, gy - 420, 40, '#fdfdfd'); ring(g, x, gy - 420, 40, 6, INK); shape(g, [[x - 60, gy - 360], [x + 60, gy - 360], [x + 50, gy - 380], [x - 50, gy - 380]], INK, 0); circle(g, x - 12, gy - 425, 5, INK); circle(g, x + 12, gy - 425, 5, INK); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#cbbfa9'); for (let x = -1400; x < 3400; x += 160) seg(g, [[x, gy], [x - 50, E.H + 80]], 3, alpha('#a99d86', 0.6)); });
  return { GY: gy }; }

export function bway(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.12, (g) => { const gr = g.createLinearGradient(0, -200, 0, 900); gr.addColorStop(0, '#3e4a6a'); gr.addColorStop(1, '#a3708a'); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); });
  layer(g, cam, 0.45, (g) => { for (const [x, w, h, c] of [[-400, 420, 620, '#7a5a4a'], [1700, 500, 580, '#6a5a64'], [2200, 400, 700, '#7a5a4a']]) { box(g, x, gy - h, w, h, c, 6, 2); for (let yy = gy - h + 50; yy < gy - 60; yy += 90) for (let xx = x + 40; xx < x + w - 60; xx += 90) box(g, xx, yy, 46, 56, '#f6d98a', 3, 2); }
    box(g, 200, gy - 700, 1400, 700, '#c9b38a', 7, 4); for (let x = 260; x < 1560; x += 160) { box(g, x, gy - 640, 90, 120, '#f6d98a', 4, 4); }
    box(g, 300, gy - 470, 1200, 150, '#3a2a24', 7, 8); const sign = o.sign || 'OLYMPIA'; lbl(g, sign, 900, gy - 395, 96, '#fff1c2');
    for (let x = 320; x < 1490; x += 40) { const on = Math.sin(t * 6 + x * 0.3) > -0.3; circle(g, x, gy - 460, 7, on ? '#fff3b0' : '#b0904a'); circle(g, x, gy - 330, 7, on ? '#fff3b0' : '#b0904a'); }
    glow(g, 900, gy - 395, 700, '#ffd98a', 0.25); box(g, 720, gy - 300, 360, 300, '#5c3f2a', 6, 4); glow(g, 900, gy - 150, 300, '#ffe2a0', 0.5);
    for (const x of [120, 1680]) { seg(g, [[x, gy], [x, gy - 320]], 10, INK); glow(g, x, gy - 340, 160, '#ffd98a', 0.55); oval(g, x, gy - 340, 20, 28, 'rgba(255,236,180,0.95)', 4); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#8e8478'); });
  return { GY: gy }; }

// ---------------------------------------------------------------- props
export function produce(g, x, y, s = 1, kind = 'cabbage', rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  if (kind === 'cabbage') { circle(g, 0, 0, 46, '#8fc46a'); ring(g, 0, 0, 46, 6, INK); for (const a of [-0.9, 0, 0.9]) { g.strokeStyle = '#5f9a44'; g.lineWidth = 5; g.beginPath(); g.arc(Math.sin(a) * 30, -6, 34, Math.PI * 0.15 + a, Math.PI * 0.85 + a); g.stroke(); } seg(g, [[0, -40], [0, 34]], 4, '#e8f4cf'); }
  else if (kind === 'turnip') { g.fillStyle = '#f2ecf2'; g.beginPath(); g.moveTo(0, 46); g.quadraticCurveTo(-46, 10, -30, -18); g.quadraticCurveTo(0, -38, 30, -18); g.quadraticCurveTo(46, 10, 0, 46); g.fill(); g.save(); g.clip(); g.fillStyle = '#b05aa0'; g.fillRect(-60, -60, 120, 42); g.restore(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 46); g.quadraticCurveTo(-46, 10, -30, -18); g.quadraticCurveTo(0, -38, 30, -18); g.quadraticCurveTo(46, 10, 0, 46); g.stroke(); for (const dx of [-12, 0, 12]) seg(g, [[dx * 0.4, -30], [dx, -66]], 8, '#6aa84f'); }
  else if (kind === 'tomato') { circle(g, 0, 0, 30, '#e0483a'); ring(g, 0, 0, 30, 5, INK); for (let a = 0; a < 5; a++) seg(g, [[0, -26], [Math.cos(a * 1.25) * 16, -26 + Math.sin(a * 1.25) * 8]], 5, '#4f8a3a'); circle(g, -10, -8, 6, alpha('#ffffff', 0.7)); }
  else if (kind === 'egg') { oval(g, 0, 0, 22, 28, '#fbf6ea', 5); }
  g.restore(); }
// produce flying from (x0,y0) to (x1,y1) over [t0,t1]; returns true while in flight
export function throwArc(g, t, x0, y0, x1, y1, t0, t1, kind = 'cabbage', s = 1, hop = 220) { const k = (t - t0) / (t1 - t0); if (k < 0) return; if (k > 1) return;
  const x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(k * Math.PI) * hop; for (let i = 1; i <= 3; i++) { const kk = Math.max(0, k - i * 0.05); seg(g, [[lerp(x0, x1, kk) - 30, lerp(y0, y1, kk) - Math.sin(kk * Math.PI) * hop], [lerp(x0, x1, kk) - 70, lerp(y0, y1, kk) - Math.sin(kk * Math.PI) * hop]], 5, alpha(INK, 0.5 - i * 0.12)); }
  produce(g, x, y, s, kind, k * 8); return true; }
export function splat(g, x, y, s = 1, col = '#e0483a') { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = i % 2 ? 22 : 40; g.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.8); } g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.restore(); }
export function washBoiler(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); oval(g, 0, -90, 120, 26, '#c9cfd4', 6); shape(g, [[-120, -90], [120, -90], [104, 0], [-104, 0]], '#aab3ba', 6); oval(g, 0, -90, 120, 26, '#d8dde1', 6); for (const dx of [-140, 140]) { g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(dx * 0.92, -60, 22, Math.PI * 0.5, Math.PI * 1.5, dx > 0); g.stroke(); } seg(g, [[-90, -40], [90, -40]], 4, alpha('#ffffff', 0.6)); g.restore(); }
export function extinguisher(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -26, -110, 52, 130, '#d9483b', 6, 18); box(g, -18, -130, 36, 24, '#8e8e8e', 5, 4); seg(g, [[14, -122], [60, -140], [80, -126]], 8, INK); g.restore(); }
export function spray(g, x0, y0, x1, y1, t, k = 1) { for (let i = 0; i < 16; i++) { const u = ((t * 1.6 + i / 16) % 1) * k; const x = lerp(x0, x1, u), y = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 120; circle(g, x + Math.sin(i * 7) * 30 * u, y + Math.cos(i * 5) * 20 * u, 10 + u * 34, alpha('#ffffff', 0.85 * (1 - u * 0.6))); } }
export function poster(g, x, y, s = 1, lines = ['CHERRY', 'SISTERS'], o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); const h = 100 + lines.length * 70; box(g, -170, -h / 2, 340, h, o.col || '#f6e6bd', 6, 4); g.strokeStyle = RED; g.lineWidth = 6; g.strokeRect(-150, -h / 2 + 20, 300, h - 40);
  lines.forEach((l, i) => serif(g, l, 0, -h / 2 + 80 + i * 70, Math.min(52, Math.floor(270 / (0.74 * Math.max(4, l.length)))), i === 0 ? RED : INK)); g.restore(); }
export function net(g, x0, y0, x1, y1, t = 0) { g.save(); g.strokeStyle = alpha('#3a3a3a', 0.75); g.lineWidth = 4; const st = 70; for (let x = x0; x <= x1 + (y1 - y0); x += st) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x - (y1 - y0), y1); g.stroke(); g.beginPath(); g.moveTo(x - (y1 - y0), y0); g.lineTo(x, y1); g.stroke(); } g.restore(); g.save(); g.beginPath(); g.rect(-E.W, y0, E.W * 4, y1 - y0); g.restore(); seg(g, [[x0 - 40, y0], [x1 + 40, y0]], 10, WOOD2); }
export function telegram(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -150, -100 * k - 10, 300, 200 * k + 20, '#f3e3b6', 6, 4); if (k > 0.5) { lbl(g, 'WESTERN UNION', 0, -100 * k + 30, 24, RED); for (let i = 0; i < 4; i++) seg(g, [[-110, -30 + i * 30], [110 - (i === 3 ? 90 : 0), -30 + i * 30]], 6, alpha(INK, 0.6)); lbl(g, 'NEW YORK', 0, 90 * k - 20, 26, INK); } g.restore(); }
export function gavel(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); seg(g, [[0, 0], [0, 110]], 12, WOOD); box(g, -50, -30, 100, 44, WOOD2, 6, 10); g.restore(); }
export function notebook(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -80, -110, 160, 220, '#fbf6ea', 6, 6); for (let i = 0; i < 6; i++) { const w = clamp(t * 1.5 - i * 0.4) * 120; if (w > 0) seg(g, [[-60, -70 + i * 32], [-60 + w, -70 + i * 32 + Math.sin(i) * 3]], 5, INK); } const px = -60 + ((t * 1.5) % 1) * 120, py = -70 + Math.min(5, Math.floor(t * 1.5 / 1)) * 32; seg(g, [[px, py], [px + 40, py - 70]], 10, '#e0b043'); g.restore(); }
export function lawBook(g, x, y, s = 1, title = 'LAW', o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); box(g, -200, -140, 400, 280, '#7a2e28', 7, 8); box(g, -200, -140, 30, 280, '#5c1f1b', 5, 4); seg(g, [[-160, -90], [180, -90]], 4, GILT); seg(g, [[-160, 90], [180, 90]], 4, GILT); lbl(g, title, 15, 0, title.length > 12 ? 30 : 44, GILT); if (o.ribbon) seg(g, [[100, 140], [110, 220]], 12, RED); g.restore(); }
export function banner(g, x, y, s = 1, s1 = 'EFFIE CHERRY', s2 = 'FOR MAYOR') { g.save(); g.translate(x, y); g.scale(s, s); seg(g, [[-260, -100], [-260, 220]], 10, WOOD2); seg(g, [[260, -100], [260, 220]], 10, WOOD2); box(g, -260, -100, 520, 170, '#f6eedb', 6, 4); g.fillStyle = RED; g.fillRect(-256, -96, 512, 26); g.fillStyle = '#3a5a9a'; g.fillRect(-256, 40, 512, 26); lbl(g, s1, 0, -30, 44, INK); lbl(g, s2, 0, 18, 32, RED); g.restore(); }
export function bills(g, x, y, s = 1, n = 6) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < n; i++) { g.save(); g.translate(Math.sin(i * 3) * 14, -i * 16); g.rotate(Math.sin(i * 2) * 0.1); box(g, -110, -70, 220, 140, '#f6eedb', 5, 4); lbl(g, 'UNPAID', 0, -20, 28, RED); seg(g, [[-80, 30], [80, 30]], 5, alpha(INK, 0.5)); g.restore(); } g.restore(); }
export function confetti(g, t, x, y, n = 18) { const r = rng(7); for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, v = 200 + r() * 400, k = clamp(t / 1.6); const px = x + Math.cos(a) * v * k, py = y + Math.sin(a) * v * k * 0.6 + k * k * 500; g.save(); g.translate(px, py); g.rotate(t * 6 + i); g.fillStyle = '#f6eedb'; g.fillRect(-26, -18, 52, 36); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-26, -18, 52, 36); g.restore(); } }
export function witches(g, x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; for (const dx of [-170, 0, 170]) { g.save(); g.translate(x + dx * s, y); g.scale(s, s); shape(g, [[-60, 0], [60, 0], [0, -150]], '#5a3a6a', 5); oval(g, 0, 0, 90, 16, '#5a3a6a', 5); circle(g, 0, 50, 40, '#b8d48c'); ring(g, 0, 50, 40, 5, INK); oval(g, 14, 58, 10, 14, '#b8d48c', 4); g.restore(); } g.restore(); }
export function flagSmall(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); seg(g, [[0, 0], [0, -160]], 6, WOOD2); for (let i = 0; i < 5; i++) { const w = Math.sin(t * 6 + i) * 6; g.fillStyle = i % 2 ? '#ffffff' : RED; g.fillRect(4, -160 + i * 14 + w * 0.3, 110, 14); } g.fillStyle = '#3a5a9a'; g.fillRect(4, -160, 46, 42); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(4, -160, 110, 70); g.restore(); }
export function grave(g, x, gy, s = 1, name = '') { g.save(); g.translate(x, gy); g.scale(s, s); g.fillStyle = '#b4ab9c'; g.beginPath(); g.moveTo(-70, 0); g.lineTo(-70, -130); g.quadraticCurveTo(0, -200, 70, -130); g.lineTo(70, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); if (name) lbl(g, name, 0, -100, 22, INK); oval(g, 0, 6, 120, 16, '#7d9a5a', 0); g.restore(); }
export function stamp(g, x, y, s = 1, s1 = 'IOWA SUPREME COURT', rot = -0.12) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.strokeStyle = RED; g.lineWidth = 8; rr(g, -260, -60, 520, 120, 12); g.stroke(); lbl(g, s1, 0, 4, 42, RED); g.restore(); }
export function ticketStub(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -60, -30, 120, 60, '#f3c46a', 4, 6); lbl(g, 'ADMIT', 0, 2, 20, INK); g.restore(); }
