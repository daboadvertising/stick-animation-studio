// toft.js — "The Woman Who 'Gave Birth' to Rabbits" (Mary Toft, 1726): sets & props (classic palette; the lamplit grade warms them).
// Sets: cottage (Godalming cottage bedroom; opts bed (default true), curtain 0..1 closed, window, night, candle),
// godalming (Surrey market town street with timber cottages and a church spire), bagnio (London street at dusk with Lacy's Bagnio;
// opts crowd 0..1), bagcorr (panelled bathhouse corridor at night with doors), coffee (London coffee house: panelled wall, tables, pictures).
// Props: rabbit, swaddled, bedCurtain, coveredDish, waterGlass, magnifier, wombCard, press, pamphletCover, register, obits, hogarthPrint,
// tools, coins, englandMap, hutch, letter, newspaper, gavel.
// Births are never shown: everything happens behind bedCurtain or under coveredDish.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, clamp, lerp, ease } from '/engine/core.js';
const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', PAPER = '#f4efe4', GREY = '#6f695e', WOOD = '#a0703f', WOOD2 = '#6d4424',
  FUR = '#9b6b45', FUR2 = '#c99a6e', PLASTER = '#efe2c6', BEAM = '#6d4424', SEPIA = '#e9d6ad';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; path(g, P); g.stroke(); } };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK, font = FONTS.ui) => text(g, s, x, y, { size, color: col, font, weight: 900 });
const serif = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.serif || FONTS.ui, weight: 700 });
const sky = (g, top, bot) => { const gr = g.createLinearGradient(0, -200, 0, 900); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const cloud = (g, x, y, s = 1) => { for (const [dx, dy, r] of [[-60, 0, 46], [0, -24, 60], [64, 0, 46]]) circle(g, x + dx * s, y + dy * s, r * s, '#ffffff'); };
const screen = (g, c) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = c; g.fillRect(0, 0, 4000, 4000); g.restore(); };

// ---------------------------------------------------------------- the rabbit (cute, cartoon; o.f facing, o.hop 0..1, o.sleep closes eyes, o.col)
export function rabbit(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y - Math.abs(Math.sin((o.hop || 0) * Math.PI)) * 60 * s); g.scale(s * (o.f || 1), s);
  const c = o.col || FUR, c2 = o.col2 || FUR2, tw = Math.sin(t * 7) * 0.06;
  oval(g, -34, -50, 62, 50, c); circle(g, -92, -60, 20, '#ffffff'); ring(g, -92, -60, 20, 5, INK);
  oval(g, -6, -18, 30, 14, c, 5); // back foot
  g.save(); g.translate(30, -96); oval(g, 0, 0, 40, 36, c);
  for (const [dx, r] of [[-12, -0.25 + tw], [12, 0.12 - tw]]) { g.save(); g.translate(dx, -26); g.rotate(r); oval(g, 0, -46, 13, 48, c, 5); oval(g, 0, -46, 6, 34, '#e7b3a3', 0); g.restore(); }
  if (o.sleep) { seg(g, [[6, -6], [20, -6]], 4, INK); } else { circle(g, 14, -6, 9, '#ffffff'); circle(g, 16, -5, 5, INK); }
  circle(g, 38, 6, 5, '#d98a8a'); seg(g, [[38, 10], [38, 16]], 3, INK);
  g.restore(); oval(g, 14, -12, 18, 10, c2, 4); g.restore(); }
// a rabbit swaddled like a newborn: blanket bundle with the rabbit's head and ears poking out
export function swaddled(g, x, y, s = 1, t = 0, o = {}) { if (o.front) return swaddledFront(g, x, y, s, t, o); g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  const tw = Math.sin(t * 6) * 0.08;
  g.save(); g.translate(64, -34); for (const [dx, r] of [[-12, -0.35 + tw], [14, 0.2 - tw]]) { g.save(); g.translate(dx, -24); g.rotate(r); oval(g, 0, -40, 12, 42, FUR, 5); oval(g, 0, -40, 6, 30, '#e7b3a3', 0); g.restore(); }
  oval(g, 0, 0, 38, 34, FUR); circle(g, 12, -4, 8, '#ffffff'); circle(g, 14, -3, 4, INK); circle(g, 34, 8, 5, '#d98a8a'); g.restore();
  oval(g, 0, 0, 104, 56, o.blanket || '#f6efe0'); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-60, -40); g.quadraticCurveTo(10, 10, 40, 46); g.stroke(); g.beginPath(); g.moveTo(-90, 10); g.quadraticCurveTo(-20, 0, 30, -40); g.stroke();
  g.restore(); }
// thumbnail version: blanket first, the rabbit's face and ears clearly on top, one soft fold
export function swaddledFront(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  oval(g, -10, 10, 100, 54, o.blanket || '#f6efe0'); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-80, 30); g.quadraticCurveTo(-10, -10, 60, 44); g.stroke();
  g.save(); g.translate(62, -30); for (const [dx, r] of [[-14, -0.3], [14, 0.18]]) { g.save(); g.translate(dx, -26); g.rotate(r); oval(g, 0, -44, 14, 46, FUR, 5); oval(g, 0, -44, 7, 32, '#e7b3a3', 0); g.restore(); }
  oval(g, 0, 0, 44, 38, FUR); circle(g, 14, -6, 10, '#ffffff'); circle(g, 16, -5, 5, INK); circle(g, 40, 8, 6, '#d98a8a'); seg(g, [[40, 13], [40, 20]], 3, INK); g.restore();
  g.restore(); }
// bed curtain hung from a rail; k = 1 closed (covers the bed), 0 open
export function bedCurtain(g, x, gy, s = 1, k = 1, t = 0) { g.save(); g.translate(x, gy); g.scale(s, s); seg(g, [[-360, -560], [360, -560]], 12, WOOD2);
  const w = lerp(120, 360, clamp(k)); for (const side of [-1, 1]) { const x0 = side * 360, x1 = side * (360 - w);
    const P = [[x0, -556], [x1, -556]]; for (let i = 0; i <= 8; i++) { const yy = -556 + i * 70; P.push([x1 + Math.sin(i * 1.3 + t * 1.5) * 10, yy]); } P.push([x0, 4]);
    shape(g, P, '#e9dcc0', 6); for (let i = 1; i < 4; i++) { const xx = lerp(x0, x1, i / 4); seg(g, [[xx, -550], [xx + Math.sin(i) * 8, 0]], 3, alpha('#b59a6a', 0.7)); } }
  g.restore(); }
export function coveredDish(g, x, y, s = 1, lift = 0) { g.save(); g.translate(x, y); g.scale(s, s); oval(g, 0, 0, 120, 22, '#dcdcdc'); g.save(); g.translate(0, -lift * 60); g.rotate(-lift * 0.3);
  g.beginPath(); g.ellipse(0, -4, 104, 80, 0, Math.PI, Math.PI * 2); g.closePath(); g.fillStyle = '#e8e8e8'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); circle(g, 0, -88, 12, '#bdbdbd'); ring(g, 0, -88, 12, 4, INK); seg(g, [[-60, -50], [-40, -66]], 6, '#ffffff'); g.restore(); g.restore(); }
// a glass of water with a small piece floating (k = 0 sinking start, 1 floating at top)
export function waterGlass(g, x, y, s = 1, k = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-80, -220], [80, -220], [64, 0], [-64, 0]], alpha('#e6f3f6', 0.9), 6);
  poly(g, [[-74, -170], [74, -170], [64, -4], [-64, -4]], alpha('#9fd0dc', 0.6)); seg(g, [[-74, -170], [74, -170]], 4, '#5fa3b5');
  const yy = lerp(-120, -176, ease.out(clamp(k))) + Math.sin(t * 3) * 3; oval(g, 0, yy, 30, 13, '#e7a3a3', 4); seg(g, [[-50, -200], [-44, -30]], 6, alpha('#ffffff', 0.8)); g.restore(); }
// magnifying glass; draw(g) is called clipped inside the lens (lens radius 110 at s = 1)
export function magnifier(g, x, y, s = 1, rot = 0.6, draw) { g.save(); g.translate(x, y); g.scale(s, s); g.save(); g.rotate(rot); box(g, 100, -18, 200, 36, WOOD2, 6, 14); g.restore();
  g.save(); g.beginPath(); g.arc(0, 0, 110, 0, Math.PI * 2); g.clip(); g.fillStyle = alpha('#eef7f8', 0.92); g.fillRect(-120, -120, 240, 240); if (draw) draw(g); g.restore();
  ring(g, 0, 0, 110, 14, '#c9a06a'); ring(g, 0, 0, 118, 5, INK); ring(g, 0, 0, 102, 4, INK); g.restore(); }
export function straw(g, x, y, s = 1, seed = 4) { const r = rng(seed); for (let i = 0; i < 14; i++) { const a = r() * 3.1, l = 30 + r() * 40, cx = x + (r() - 0.5) * 150 * s, cy = y + (r() - 0.5) * 120 * s; seg(g, [[cx, cy], [cx + Math.cos(a) * l * s, cy + Math.sin(a) * l * s]], 6 * s, '#e2bf5e'); } for (let i = 0; i < 10; i++) oval(g, x + (r() - 0.5) * 150 * s, y + (r() - 0.5) * 120 * s, 9 * s, 6 * s, '#c79a52', 2, r() * 3); }
// St. André's theory card: a parchment with a cartoon "rabbit nursery" of little tubes and tiny rabbits (k builds it)
export function wombCard(g, x, y, s = 1, t = 0, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.02); box(g, -330, -250, 660, 500, '#f3e4c4', 7, 10);
  g.strokeStyle = '#8a6a3a'; g.lineWidth = 10; g.lineCap = 'round'; const kk = clamp(k);
  g.beginPath(); g.moveTo(0, 150); g.lineTo(0, 60); g.stroke(); g.beginPath(); g.moveTo(0, 60); g.bezierCurveTo(-60, -40, -180, -60, lerp(-60, -260, kk), -120); g.stroke(); g.beginPath(); g.moveTo(0, 60); g.bezierCurveTo(60, -40, 180, -60, lerp(60, 260, kk), -120); g.stroke();
  oval(g, 0, 70, 90, 70, alpha('#e7b3a3', 0.5), 6);
  const n = Math.floor(kk * 6); for (let i = 0; i < n; i++) { const side = i % 2 ? 1 : -1, p = ((t * 0.25 + i * 0.17) % 1); rabbit(g, side * lerp(240, 40, p), lerp(-110, 70, p) + 20, 0.32, t, { f: -side, hop: (t * 2 + i) % 1 }); }
  serif(g, 'Fig. 1', -250, -205, 30, '#6d4424'); g.restore(); }
// wooden printing press; t drives the platen; o.k = pamphlet slides out
export function press(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); for (const dx of [-170, 150]) box(g, dx, -560, 30, 560, WOOD2, 6, 4); box(g, -190, -600, 380, 50, WOOD, 6, 4);
  const d = Math.max(0, Math.sin(t * 3)) * 40; seg(g, [[0, -550], [0, -400 + d]], 14, '#8a8a8a'); box(g, -120, -400 + d, 240, 40, '#bdbdbd', 6, 4); seg(g, [[0, -500], [150, -540 - d]], 10, WOOD2);
  box(g, -150, -280, 300, 30, WOOD, 6, 4); box(g, -130, -310, 260, 30, '#2a2a2a', 4, 2); if (o.k) { const kk = clamp(o.k); g.save(); g.translate(lerp(0, 330, kk), -320); g.rotate(-0.08 * kk); pamphletCover(g, 0, 0, 0.42); g.restore(); } g.restore(); }
export function pamphletCover(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -200, -280, 400, 560, '#f8f1e0', 7, 4);
  const L = ['A SHORT', 'NARRATIVE', 'of an', 'EXTRAORDINARY', 'DELIVERY', 'of', 'RABBETS'], Z = [40, 50, 28, 40, 50, 28, 66];
  let yy = -200; L.forEach((s_, i) => { serif(g, s_, 0, yy, Z[i], i === 6 ? RED : INK); yy += Z[i] + 18; }); seg(g, [[-140, 190], [140, 190]], 4, INK); serif(g, 'LONDON · 1726', 0, 228, 26); g.restore(); }
// parish register (k reveals the entry line)
export function register(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -430, -270, 860, 540, '#7a4a2a', 8, 14); box(g, -410, -250, 400, 500, '#f6eedb', 4, 4); box(g, 10, -250, 400, 500, '#f6eedb', 4, 4);
  for (let i = 0; i < 9; i++) { seg(g, [[-380, -200 + i * 52], [-40, -200 + i * 52]], 3, alpha('#8a7a5a', 0.6)); seg(g, [[40, -200 + i * 52], [380, -200 + i * 52]], 3, alpha('#8a7a5a', 0.6)); }
  for (let i = 0; i < 7; i++) seg(g, [[-370, -214 + i * 52], [-370 + 120 + ((i * 53) % 150), -214 + i * 52]], 5, alpha('#3a2a1a', 0.55));
  const kk = clamp(k); g.save(); g.beginPath(); g.rect(30, -260, 380 * kk, 520); g.clip(); serif(g, 'Elizabeth, daughter of', 210, -110, 30, '#2a1a0a'); serif(g, 'Joshua & Mary Toft,', 210, -66, 30, '#2a1a0a'); serif(g, 'her first child after', 210, 0, 30, '#2a1a0a'); serif(g, 'her pretended', 210, 44, 34, RED); serif(g, 'Rabett-breeding', 210, 92, 38, RED); g.restore();
  g.restore(); }
// newspaper obituary page: big entries for the grand, a small one for Mary (k pops the small one)
export function obits(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -420, -300, 840, 600, '#f3eedf', 7, 4); serif(g, 'DEATHS · JANUARY 1763', 0, -250, 40); seg(g, [[-380, -220], [380, -220]], 4, INK);
  const B = [[-200, -130, 'The RIGHT HON. the EARL of —'], [200, -130, 'Her Grace the DUCHESS of —'], [-200, 40, 'SIR — , BARONET'], [200, 40, 'The LADY — '], [-200, 200, 'The Hon. — , ESQ.']];
  for (const [bx, by, s_] of B) { box(g, bx - 180, by - 70, 360, 140, '#fbf7ec', 3, 2); serif(g, s_, bx, by - 30, 22); for (let i = 0; i < 3; i++) seg(g, [[bx - 150, by + 4 + i * 20], [bx + 150 - i * 30, by + 4 + i * 20]], 3, alpha(GREY, 0.6)); }
  const kk = ease.outBack(clamp(k)); if (kk > 0) { g.save(); g.translate(200, 200); g.scale(kk, kk); box(g, -180, -70, 360, 140, '#fff6c8', 5, 4); serif(g, 'MARY TOFT, of Godalming,', 0, -26, 24); serif(g, 'the noted Rabbit-Breeder', 0, 12, 26, RED); g.restore(); } g.restore(); }
// a sepia print in a frame in the spirit of Hogarth's "Cunicularii" (doctors round a bed, rabbits on the floor)
export function hogarthPrint(g, x, y, s = 1, t = 0, P) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -380, -260, 760, 520, '#6d4424', 10, 4); box(g, -350, -230, 700, 460, SEPIA, 4, 2);
  const ink = '#5a3a1a'; box(g, 60, 20, 260, 110, alpha(ink, 0.15), 4, 6); seg(g, [[60, 20], [60, -120]], 8, ink); seg(g, [[320, 20], [320, -120]], 8, ink); seg(g, [[50, -120], [330, -120]], 8, ink);
  if (P) { for (const [px, pose] of [[-260, 'point'], [-150, 'think'], [-50, 'handsOnHead']]) P(g, px, 160, 0.75, pose, { items: ['periwig', 'darkcoat'], e: 'scared', t }); P(g, 190, 20, 0.7, 'lie', { items: ['coif'], rot: -Math.PI / 2 }); }
  for (let i = 0; i < 3; i++) rabbit(g, -200 + i * 170 + ((t * 60) % 80), 205, 0.38, t, { f: i % 2 ? -1 : 1, hop: (t * 2 + i * 0.3) % 1 });
  serif(g, 'CUNICULARII', 0, 205 + 0, 26, ink); g.restore(); }
export function tools(g, x, y, s = 1, glint = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -220, -30, 440, 60, '#6d4424', 6, 8);
  const T = [[-150, 'saw'], [-60, 'hook'], [30, 'knife'], [120, 'forceps']]; for (const [tx, k] of T) { g.save(); g.translate(tx, -40); seg(g, [[0, 0], [0, -150]], 12, '#9aa1a8'); if (k === 'saw') { for (let i = 0; i < 6; i++) poly(g, [[6, -40 - i * 18], [20, -48 - i * 18], [6, -56 - i * 18]], '#9aa1a8'); } if (k === 'hook') { g.strokeStyle = '#9aa1a8'; g.lineWidth = 10; g.beginPath(); g.arc(14, -150, 14, Math.PI, 0); g.stroke(); } if (k === 'knife') poly(g, [[-10, -150], [10, -150], [0, -210]], '#c8cdd2'); if (k === 'forceps') { seg(g, [[0, -150], [-16, -200]], 8, '#9aa1a8'); seg(g, [[0, -150], [16, -200]], 8, '#9aa1a8'); } box(g, -12, -14, 24, 30, '#2a2a2a', 3, 4); if (glint > 0) { g.globalAlpha = glint * (0.5 + 0.5 * Math.sin(tx)); lbl(g, '✦', 16, -170, 40, '#ffffff'); g.globalAlpha = 1; } g.restore(); } g.restore(); }
export function coins(g, x, y, s = 1, n = 4) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < n; i++) { oval(g, (i % 2) * 14, -i * 14, 40, 13, '#e0b043', 4); } g.restore(); }
// Surrey -> London map card; k draws the route; pins appear with 'show' list
export function englandMap(g, x, y, s = 1, k = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -520, -330, 1040, 660, '#efe6cf', 7, 14);
  shape(g, [[-460, 280], [-420, 60], [-300, -40], [-200, -200], [-40, -280], [160, -260], [380, -180], [470, 20], [440, 280]], '#d8e2b8', 5);
  g.strokeStyle = '#7fa8c4'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(-420, -120); g.bezierCurveTo(-200, -160, 0, -60, 160, -150); g.bezierCurveTo(280, -200, 380, -140, 470, -150); g.stroke(); lbl(g, 'THAMES', -240, -170, 26, '#3f6f8e');
  const pins = [['LONDON', 160, -170], ['GUILDFORD', -120, 110], ['GODALMING', -170, 210]]; const kk = clamp(k);
  g.setLineDash([18, 14]); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(-170, 210); g.lineTo(lerp(-170, -120, Math.min(1, kk * 3)), lerp(210, 110, Math.min(1, kk * 3))); if (kk > 0.33) g.lineTo(lerp(-120, 160, (kk - 0.33) / 0.67), lerp(110, -170, (kk - 0.33) / 0.67)); g.stroke(); g.setLineDash([]);
  for (const [n, px, py] of pins) { if (o.show && !o.show.includes(n)) continue; circle(g, px, py, 18, n === 'LONDON' ? RED : ACC); ring(g, px, py, 18, 5, INK); lbl(g, n, px + (n === 'GODALMING' ? 0 : 0), py - 40, 34); }
  if (o.dot != null) { const p = clamp(o.dot); const px = p < 0.33 ? lerp(-170, -120, p * 3) : lerp(-120, 160, (p - 0.33) / 0.67), py = p < 0.33 ? lerp(210, 110, p * 3) : lerp(110, -170, (p - 0.33) / 0.67); g.save(); g.translate(px, py); g.rotate(-0.2); box(g, -36, -24, 72, 48, '#fffaf0', 4, 4); seg(g, [[-36, -24], [0, 4], [36, -24]], 4, INK); circle(g, 0, 6, 8, RED); g.restore(); }
  g.restore(); }
export function hutch(g, x, gy, s = 1, n = 3, t = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -170, -190, 340, 150, '#c7a06a', 6, 4); for (let i = 0; i < n; i++) rabbit(g, -110 + i * 100, -60, 0.4, t + i, { f: i % 2 ? -1 : 1 }); for (let i = 0; i < 7; i++) seg(g, [[-150 + i * 50, -180], [-150 + i * 50, -50]], 4, alpha(INK, 0.7)); box(g, -160, -40, 20, 40, WOOD2, 4, 2); box(g, 140, -40, 20, 40, WOOD2, 4, 2); g.restore(); }
export function letter(g, x, y, s = 1, rot = 0, seal = true) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -110, -70, 220, 140, '#fbf6e8', 5, 4); seg(g, [[-110, -70], [0, 10], [110, -70]], 4, INK); if (seal) circle(g, 0, 10, 16, RED); g.restore(); }
export function newspaper(g, x, y, s = 1, rot = 0, head = 'RABBITS!') { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -150, -200, 300, 400, '#f3eedf', 6, 3); serif(g, "MIST'S", 0, -160, 30); serif(g, 'WEEKLY JOURNAL', 0, -126, 22); seg(g, [[-130, -104], [130, -104]], 3, INK); lbl(g, head, 0, -60, 40, RED); for (let i = 0; i < 9; i++) seg(g, [[-120, -10 + i * 22], [120 - (i % 3) * 20, -10 + i * 22]], 4, alpha(GREY, 0.6)); g.restore(); }
export function gavel(g, x, y, s = 1, k = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.6 + k * 0.6); box(g, -10, -10, 20, 160, WOOD, 5, 6); box(g, -60, -50, 120, 50, WOOD2, 5, 8); g.restore(); }

// ---------------------------------------------------------------- sets
export function cottage(g, t, cam, o = {}) { const gy = E.H * 0.8, night = !!o.night;
  layer(g, cam, 0.45, (g) => { all(g, PLASTER); for (const bx of [-200, 420, 1040, 1660]) box(g, bx, -400, 46, gy + 400, BEAM, 5, 2); box(g, -400, 70, E.W * 2, 40, BEAM, 5, 2); seg(g, [[-200, 110], [420, 520]], 26, alpha(BEAM, 0.9));
    if (o.window !== false) { box(g, 1220, 180, 300, 300, night ? '#2e3550' : '#cfe6ea', 9, 4); if (!night) cloud(g, 1330, 280, 0.6); else for (const [x, y] of [[1280, 230], [1440, 300]]) circle(g, x, y, 4, '#fff6d8'); seg(g, [[1370, 180], [1370, 480]], 8, INK); seg(g, [[1220, 330], [1520, 330]], 8, INK); box(g, 1200, 480, 340, 20, WOOD, 6, 3); } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#cfae84'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); for (let x = -600; x < 2600; x += 170) seg(g, [[x, gy], [x - 150, E.H + 60]], 4, alpha('#8d6a45', 0.55));
    if (o.candle !== false) { box(g, 1560, gy - 170, 150, 170, WOOD, 6, 4); const h = 60; box(g, 1626, gy - 170 - h, 18, h, '#f6efe0', 3, 2); circle(g, 1635, gy - 170 - h - 14, 40, alpha('#ffd98a', 0.4)); g.fillStyle = '#ffb347'; g.beginPath(); g.ellipse(1635 + Math.sin(t * 9) * 1.5, gy - 170 - h - 12, 7, 15, 0, 0, Math.PI * 2); g.fill(); } });
  if (night) screen(g, alpha('#141220', 0.25));
  const bedX = o.bedX ?? 760;
  return { GY: gy, fg: o.bed === false ? null : (g) => { bedFrame(g, bedX, gy, 1.4, o.sheet); if (o.curtain != null) bedCurtain(g, bedX, gy, 1.4, o.curtain, t); } }; }
export function bedFrame(g, x, gy, s = 1, sheet = true) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -300, -180, 40, 180, WOOD2, 6, 4); box(g, 260, -120, 40, 120, WOOD2, 6, 4); box(g, -280, -110, 560, 60, '#f6efe0', 6, 10); if (sheet !== false) box(g, -120, -130, 400, 50, '#e8dcc4', 5, 14); g.restore(); }
export function godalming(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.15, (g) => { sky(g, '#cfe6ea', '#f8eed8'); cloud(g, 300, 160, 0.9); cloud(g, 1500, 120, 0.7); });
  layer(g, cam, 0.35, (g) => { g.fillStyle = '#b9c785'; g.beginPath(); g.moveTo(-400, gy - 120); g.bezierCurveTo(300, gy - 300, 900, gy - 160, 1400, gy - 280); g.lineTo(2400, gy - 200); g.lineTo(2400, gy); g.lineTo(-400, gy); g.fill();
    box(g, 1350, gy - 420, 120, 300, '#d9d1c1', 6, 2); shape(g, [[1340, gy - 420], [1410, gy - 640], [1480, gy - 420]], '#8a7a6a', 6); box(g, 1388, gy - 360, 44, 60, '#5a4a3a', 4, 20); });
  layer(g, cam, 0.65, (g) => { for (let i = 0; i < 5; i++) { const x = -60 + i * 400, h = 300 + (i % 2) * 70; box(g, x, gy - h, 330, h, '#f3e4c4', 6, 2); for (const bx of [0, 110, 220, 326]) seg(g, [[x + bx, gy - h], [x + bx, gy]], 10, BEAM); seg(g, [[x, gy - h / 2], [x + 330, gy - h / 2]], 10, BEAM); seg(g, [[x, gy - h / 2], [x + 110, gy - h]], 8, BEAM);
    shape(g, [[x - 26, gy - h], [x + 165, gy - h - 150], [x + 356, gy - h]], '#8a5a32', 6); box(g, x + 140, gy - 140, 60, 140, WOOD2, 5, 3); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#c9b48e'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); });
  return { GY: gy }; }
export function bagnio(g, t, cam, o = {}) { const gy = E.H * 0.8, cr = clamp(o.crowd ?? 0);
  layer(g, cam, 0.15, (g) => { sky(g, '#e8b27a', '#f6dcb0'); });
  layer(g, cam, 0.55, (g) => { for (const [x, h, c] of [[-300, 520, '#d9c9a4'], [1500, 560, '#cdbb94']]) { box(g, x, gy - h, 520, h, c, 6, 2); for (let r = 0; r < 3; r++) for (let w = 0; w < 3; w++) box(g, x + 60 + w * 150, gy - h + 60 + r * 150, 70, 90, '#7e8aa0', 4, 2); }
    box(g, 300, gy - 640, 1120, 640, '#e7d3ae', 6, 2); shape(g, [[280, gy - 640], [860, gy - 760], [1440, gy - 640]], '#8a5a32', 6);
    for (let r = 0; r < 2; r++) for (let w = 0; w < 5; w++) { box(g, 380 + w * 210, gy - 580 + r * 170, 90, 120, '#ffe7a8', 4, 2); seg(g, [[425 + w * 210, gy - 580 + r * 170], [425 + w * 210, gy - 460 + r * 170]], 4, INK); }
    box(g, 520, gy - 270, 680, 80, '#2f1501', 6, 6); lbl(g, "LACY'S BAGNIO", 860, gy - 228, 50, '#f8ecd2'); box(g, 790, gy - 180, 140, 180, WOOD2, 6, 4); circle(g, 900, gy - 90, 6, '#e0b043'); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#9b8a6e'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); });
  return { GY: gy, crowd: cr }; }
export function bagcorr(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.5, (g) => { all(g, '#d9c098'); for (let x = -200; x < 2400; x += 140) box(g, x, gy - 300, 120, 260, '#c9a878', 4, 4); box(g, -400, gy - 330, E.W * 2, 20, WOOD2, 5, 2);
    for (const dx of [300, 1000, 1700]) { box(g, dx, gy - 520, 200, 520, '#8a5a32', 6, 4); box(g, dx + 20, gy - 500, 160, 200, '#7a4a2a', 4, 4); circle(g, dx + 170, gy - 260, 9, '#e0b043'); }
    for (const lx of [650, 1350]) { seg(g, [[lx, 140], [lx, 220]], 6, INK); circle(g, lx, 250, 70, alpha('#ffd98a', 0.45)); box(g, lx - 22, 220, 44, 60, '#ffcf6e', 4, 6); } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#8b5a2b'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); box(g, -200, gy + 40, 2400, 70, '#7a2f2a', 0, 0); });
  screen(g, alpha('#141220', 0.18)); return { GY: gy }; }
export function coffee(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#e2cfa6'); for (let x = -200; x < 2400; x += 180) box(g, x, gy - 360, 160, 320, '#c9a878', 4, 4); box(g, -400, gy - 390, E.W * 2, 24, WOOD2, 5, 2);
    for (const [px, c] of [[340, '#7fa8c4'], [1500, '#b9c785']]) { box(g, px - 110, 120, 220, 170, '#6d4424', 8, 4); box(g, px - 90, 140, 180, 130, c, 3, 2); }
    box(g, 820, 110, 280, 120, '#fbf6e8', 5, 6); lbl(g, 'COFFEE', 960, 150, 40); lbl(g, '& NEWS', 960, 196, 34); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#a77b4f'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK);
    for (const tx of [520, 1400]) { box(g, tx - 170, gy - 190, 340, 26, WOOD, 6, 4); box(g, tx - 20, gy - 164, 40, 164, WOOD2, 5, 2); box(g, tx - 30, gy - 236, 40, 46, '#f6efe0', 4, 6); } });
  return { GY: gy }; }
