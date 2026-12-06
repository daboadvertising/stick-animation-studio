// diamonds.js — "How Two Drifters Conned America's Richest Men" (the Great Diamond Hoax, 1870-72): sets & props.
// Drawn in the classic palette; the lamplit grade warms them.
// Sets: mesa (high desert mesa; opts dusk, snow, peak (default true), anthills [x...], holes, notice (x), trench (x), bushes),
//   bankhall (grand 1870s banking hall; opts sign, small), gemshop (London gem dealer), tradepost (desert trading post),
//   drillworks (drill-company office), carriage (railway carriage interior; opts snow, night), sfstreet (1870s San Francisco
//   street; opts jeweller, crowd 0..1, papers).
// Props: gem, gemPile, sack, moneySack, anthill, billiard, desk, loupe, blindfold, notice, tripod, westMap, worldMap, shareCert,
//   paper (newspaper), scales, mule, rider helpers live in the shot file.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, clamp, lerp, ease } from '/engine/core.js';
const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', PAPER = '#f4efe4', GREY = '#6f695e', WOOD = '#a0703f', WOOD2 = '#6d4424',
  SAND = '#e3bd84', SAND2 = '#d2a465', ROCK = '#c98a52', ROCK2 = '#a86a3a', SAGE = '#9aa86a', LEATHER = '#8a5a32';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; path(g, P); g.stroke(); } };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK, font = FONTS.ui) => text(g, s, x, y, { size, color: col, font, weight: 900 });
export const serif = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.serif || FONTS.ui, weight: 700 });
const sky = (g, cols) => { const gr = g.createLinearGradient(0, -200, 0, 900); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const cloud = (g, x, y, s = 1, c = '#ffffff') => { for (const [dx, dy, r] of [[-60, 0, 46], [0, -24, 60], [64, 0, 46]]) circle(g, x + dx * s, y + dy * s, r * s, c); };

// ---------------------------------------------------------------- gems
const GEMC = { diamond: ['#eaf6fb', '#b9dcea'], ruby: ['#e0303a', '#9c1622'], sapphire: ['#3d6fd6', '#1f3f8e'], garnet: ['#9c2a3a', '#5e1220'], emerald: ['#2fa36b', '#17663f'], dull: ['#c9c3b6', '#8d867a'] };
export function gem(g, x, y, s = 1, kind = 'diamond', t = 0, o = {}) { const [c1, c2] = GEMC[kind] || GEMC.diamond; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  if (o.glow) { circle(g, 0, 0, 70, alpha(kind === 'ruby' ? '#ff6a5a' : '#ffffff', 0.35 * o.glow)); circle(g, 0, 0, 48, alpha(kind === 'ruby' ? '#ff8a6a' : '#ffffff', 0.35 * o.glow)); }
  if (o.rough) { shape(g, [[-30, -10], [-14, -30], [16, -28], [32, -6], [22, 22], [-10, 28], [-30, 12]], c1, 5); poly(g, [[-14, -30], [16, -28], [4, -4]], alpha('#ffffff', 0.45)); poly(g, [[22, 22], [-10, 28], [4, -4]], alpha(c2, 0.7)); }
  else { shape(g, [[-34, -12], [-18, -30], [18, -30], [34, -12], [0, 34]], c1, 5); poly(g, [[-34, -12], [34, -12], [0, 34]], alpha(c2, 0.55)); seg(g, [[-34, -12], [34, -12]], 4, INK); seg(g, [[-18, -30], [-8, -12], [0, 34]], 3, alpha(INK, 0.6)); seg(g, [[18, -30], [8, -12], [0, 34]], 3, alpha(INK, 0.6)); poly(g, [[-16, -26], [-4, -26], [-10, -16]], alpha('#ffffff', 0.8)); }
  const tw = Math.sin(t * 3 + x * 0.013 + y * 0.007); if (tw > 0.55 || o.sparkle) { const k = o.sparkle ? 1 : (tw - 0.55) / 0.45; g.save(); g.translate(22, -26); g.scale(k, k); poly(g, [[0, -22], [5, -5], [22, 0], [5, 5], [0, 22], [-5, 5], [-22, 0], [-5, -5]], '#ffffff'); g.restore(); }
  g.restore(); }
export function gemPile(g, x, y, s = 1, n = 14, seed = 3, t = 0, o = {}) { const r = rng(seed), K = o.kinds || ['diamond', 'ruby', 'diamond', 'sapphire', 'ruby', 'garnet']; const P = [];
  for (let i = 0; i < n; i++) { const row = Math.floor(Math.sqrt(i)); P.push([(r() - 0.5) * 2 * (60 + row * 22) * s, -row * 0 - r() * 40 * s * (1 - row / 8), K[i % K.length], r() * 0.8 - 0.4]); }
  P.sort((a, b) => a[1] - b[1]); for (const [dx, dy, k, rot] of P) gem(g, x + dx, y + dy, 0.8 * s, k, t, { rot, rough: o.rough }); }
export function sack(g, x, y, s = 1, open = 0, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0); const c = o.col || LEATHER;
  shape(g, [[-70, -40], [-90, 30], [-60, 80], [60, 80], [90, 30], [70, -40]], c, 6); shape(g, [[-40, -40], [-56, -70 - open * 20], [-10, -60], [10, -60], [56, -70 - open * 20], [40, -40]], c, 5);
  seg(g, [[-60, -40], [60, -40]], 7, '#3a2414'); seg(g, [[30, -40], [70, -10]], 4, '#3a2414'); if (o.label) lbl(g, o.label, 0, 26, o.size || 52, '#f8ecd2');
  if (open > 0) { g.save(); g.translate(0, -60); for (let i = 0; i < 4; i++) gem(g, -36 + i * 24, -10 - (i % 2) * 14, 0.5, ['diamond', 'ruby', 'sapphire', 'diamond'][i], 0, {}); g.restore(); } g.restore(); }
export function moneySack(g, x, y, s = 1, label = '$') { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-30, -110], [30, -110], [20, -80], [80, -40], [90, 40], [60, 80], [-60, 80], [-90, 40], [-80, -40], [-20, -80]], '#d9c49a', 6);
  seg(g, [[-26, -84], [26, -84]], 8, '#6d4424'); lbl(g, label, 0, 14, label.length > 2 ? 34 : 80, '#2f6b3a'); g.restore(); }
export function priceTag(g, x, y, s, str, col = RED) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-150, -50], [130, -50], [170, 0], [130, 50], [-150, 50]], '#fffaf0', 6); circle(g, 130, 0, 10, '#e9dcc0'); ring(g, 130, 0, 10, 4, INK); lbl(g, str, -12, 4, str.length > 8 ? 46 : 58, col); g.restore(); }
// anthill: o.hole (0..1 shows the poked hole), o.gem (kind at the bottom of the hole, revealed by o.dig 0..1), o.prints (boot prints beside it), o.ants
export function anthill(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s);
  if (o.prints) for (const [px, py, r] of [[-190, 18, 0.2], [-150, 36, -0.1], [170, 22, 0.1], [210, 40, -0.2]]) { g.save(); g.translate(px, py); g.rotate(r); oval(g, 0, 0, 20, 9, alpha('#7a5530', 0.55), 0); oval(g, 26, 0, 9, 8, alpha('#7a5530', 0.55), 0); g.restore(); }
  shape(g, [[-170, 0], [-120, -60], [-60, -110], [0, -128], [60, -110], [120, -60], [170, 0]], '#c58c55', 6);
  const r = rng(11); for (let i = 0; i < 26; i++) circle(g, (r() - 0.5) * 260, -r() * 100, 3, alpha('#7a5530', 0.6));
  circle(g, 0, -122, 10, '#3a2414');
  if (o.hole) { const k = clamp(o.hole); g.save(); g.globalAlpha *= k; oval(g, 60, -78, 16, 12, '#2a1a0c', 4); g.restore(); }
  if (o.dig) { const k = clamp(o.dig); g.save(); g.beginPath(); g.moveTo(-170, 0); g.lineTo(170, 0); g.lineTo(170, 120); g.lineTo(-170, 120); g.clip(); box(g, -150, 0, 300, 110, '#b07a46', 0, 0); seg(g, [[60, -70], [50, 70]], 18 * k, '#2a1a0c'); if (o.gem) gem(g, 50, 70, 0.9, o.gem, t, { glow: k, sparkle: k > 0.8 }); g.restore(); seg(g, [[-170, 0], [170, 0]], 6, INK); }
  if (o.ants) for (let i = 0; i < 5; i++) { const p = ((t * 0.2 + i * 0.2) % 1); const ax = lerp(-150, 150, p), ay = -Math.sin(p * Math.PI) * 110 * (1 - Math.abs(p - 0.5)); circle(g, ax, ay - 6, 5, INK); circle(g, ax + 8, ay - 6, 4, INK); }
  if (o.stick != null) { const k = clamp(o.stick); seg(g, [[60 + lerp(160, 40, k), -78 - lerp(140, 30, k)], [60 + lerp(40, 4, k), -78 - lerp(30, 0, k)]], 12, WOOD2); }
  g.restore(); }
export function billiard(g, x, gy, s = 1, k = 1, t = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -440, -260, 880, 90, '#5a3a1e', 7, 10); box(g, -410, -250, 820, 60, '#2f7a4a', 4, 6);
  for (const lx of [-400, -40, 360]) box(g, lx, -170, 40, 170, WOOD2, 6, 4); for (const [px, py] of [[-410, -250], [0, -252], [410, -250]]) circle(g, px, py, 12, '#1a1a1a');
  const r = rng(7), n = Math.floor(clamp(k) * 40); for (let i = 0; i < n; i++) gem(g, (r() - 0.5) * 760, -228 - r() * 26, 0.55, ['diamond', 'ruby', 'sapphire', 'garnet', 'diamond', 'emerald'][i % 6], t, { rot: r() - 0.5, rough: true });
  g.restore(); }
export function desk(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -300, -230, 600, 40, WOOD, 6, 4); box(g, -280, -190, 180, 190, WOOD2, 6, 4); box(g, 100, -190, 180, 190, WOOD2, 6, 4);
  for (const dy of [-150, -90]) { circle(g, -190, dy, 7, '#e0b043'); circle(g, 190, dy, 7, '#e0b043'); }
  if (o.lamp !== false) { box(g, 190, -300, 20, 70, '#c9a06a', 4, 4); shape(g, [[150, -300], [250, -300], [226, -360], [174, -360]], '#2f6b3a', 5); circle(g, 200, -290, 46, alpha('#ffd98a', 0.35)); }
  if (o.ledger) { box(g, -200, -250, 160, 22, '#7a2f2a', 4, 3); box(g, -190, -262, 140, 14, '#f6efe0', 3, 2); } g.restore(); }
export function loupe(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -14, -18, 28, 36, '#222', 3, 6); circle(g, 0, 0, 10, alpha('#cfe6ea', 0.9)); g.restore(); }
export function blindfold(g, hx, hy, r, f = 1) { g.save(); g.translate(hx, hy); g.scale(f, 1); box(g, -r * 1.06, -r * 0.42, r * 2.12, r * 0.48, '#f4efe4', 5, r * 0.2);
  shape(g, [[-r * 1.0, -r * 0.2], [-r * 1.5, r * 0.1], [-r * 1.4, r * 0.35], [-r * 0.95, 0]], '#f4efe4', 4); g.restore(); }
export function notice(g, x, gy, s = 1, k = 1) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -10, -260, 20, 260, WOOD2, 5, 3); g.save(); g.globalAlpha *= clamp(k); g.rotate(0.03); box(g, -110, -330, 220, 150, '#f8f1e0', 5, 3);
  serif(g, 'NOTICE', 0, -295, 30); for (let i = 0; i < 4; i++) seg(g, [[-80, -260 + i * 18], [80 - (i % 2) * 30, -260 + i * 18]], 3, alpha(GREY, 0.7)); serif(g, 'H. Janin', 30, -192, 18, '#6d4424'); g.restore(); circle(g, 0, -318, 6, '#8a8a8a'); g.restore(); }
export function tripod(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); for (const dx of [-60, 0, 60]) seg(g, [[0, -200], [dx, 0]], 8, WOOD2); box(g, -50, -236, 100, 36, '#c9a06a', 5, 8); box(g, 30, -230, 40, 22, '#555', 3, 4); g.restore(); }
export function shareCert(g, x, y, s = 1, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -180, -110, 360, 220, '#f3ead2', 6, 4); box(g, -160, -90, 320, 180, alpha('#2f6b3a', 0.08), 4, 4);
  serif(g, o.title || 'SHARE', 0, -50, 34, '#2f6b3a'); serif(g, o.sub || 'Diamond Field Co.', 0, -12, 20); for (let i = 0; i < 2; i++) seg(g, [[-120, 22 + i * 20], [120, 22 + i * 20]], 3, alpha(GREY, 0.6)); circle(g, 120, 66, 22, RED); serif(g, o.val || '$10', -100, 72, 24, '#2f6b3a'); g.restore(); }
export function paper(g, x, y, s = 1, rot = 0, head = 'DIAMONDS!', o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -170, -220, 340, 440, '#f3eedf', 6, 3);
  serif(g, o.mast || 'THE DAILY NEWS', 0, -180, 26); seg(g, [[-150, -158], [150, -158]], 3, INK); seg(g, [[-150, -152], [150, -152]], 2, INK);
  const L = [].concat(head); L.forEach((h, i) => lbl(g, h, 0, -110 + i * 52, o.hs || (h.length > 10 ? 36 : 46), i === 0 ? (o.col || RED) : INK));
  for (let i = 0; i < 9; i++) seg(g, [[-140, -10 + L.length * 30 + i * 22], [140 - (i % 3) * 20, -10 + L.length * 30 + i * 22]], 4, alpha(GREY, 0.6)); g.restore(); }
// balance scales: tip -1..1 (positive = right pan down)
export function scales(g, x, y, s = 1, tip = 0, left, right) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -14, -10, 28, 300, WOOD2, 5, 4); box(g, -110, 280, 220, 30, WOOD, 5, 6);
  const a = tip * 0.35; g.save(); g.rotate(a); seg(g, [[-320, 0], [320, 0]], 12, '#c9a06a'); g.restore(); circle(g, 0, 0, 18, '#c9a06a'); ring(g, 0, 0, 18, 5, INK);
  for (const side of [-1, 1]) { const px = side * 320 * Math.cos(a), py = side * 320 * Math.sin(a); seg(g, [[px, py], [px - 90, py + 160]], 3, INK); seg(g, [[px, py], [px + 90, py + 160]], 3, INK);
    g.beginPath(); g.ellipse(px, py + 165, 110, 26, 0, 0, Math.PI); g.fillStyle = '#c9a06a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); const d = side < 0 ? left : right; if (d) { g.save(); g.translate(px, py + 160); d(g); g.restore(); } }
  g.restore(); }
// mule (or horse when o.horse): o.walk animates legs; rider drawn separately
export function mule(g, x, gy, s = 1, t = 0, o = {}) { const c = o.col || (o.horse ? '#6d4424' : '#7a6656'); g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); const b = o.walk ? Math.sin(t * 8) * 4 : 0;
  for (const [lx, ph] of [[-80, 0], [-50, 1.6], [60, 3.1], [90, 4.7]]) { const sw = o.walk ? Math.sin(t * 8 + ph) * 18 : 0; seg(g, [[lx, -120 + b], [lx + sw, -60], [lx + sw * 0.6, 0]], 15, c); seg(g, [[lx + sw * 0.6 - 6, 0], [lx + sw * 0.6 + 10, 0]], 10, INK); }
  oval(g, 0, -150 + b, 120, 50, c, 6); shape(g, [[80, -180 + b], [130, -260 + b], [170, -250 + b], [120, -160 + b]], c, 6); oval(g, 170, -246 + b, 40, 22, c, 6, 0.4);
  if (!o.horse) { for (const dx of [0, 20]) { g.save(); g.translate(130 + dx, -280 + b); g.rotate(-0.3 + dx * 0.02); oval(g, 0, -20, 10, 34, c, 5); g.restore(); } } else shape(g, [[120, -262 + b], [100, -200 + b], [84, -190 + b], [110, -270 + b]], '#2a1a10', 3);
  circle(g, 176, -256 + b, 5, INK); seg(g, [[-120, -160 + b], [-160, -90 + b]], 12, o.horse ? '#2a1a10' : c);
  if (o.pack) { box(g, -70, -220 + b, 120, 60, '#c9a878', 5, 8); seg(g, [[-60, -190 + b], [40, -190 + b]], 4, WOOD2); }
  g.restore(); }

// ---------------------------------------------------------------- maps
// western USA card. o.pins: names to show; o.route: [[name...], k]; o.circle: name with a ring; o.k draws route
const PINS = { 'SAN FRANCISCO': [-430, -10], 'RAWLINS': [150, -160], 'FORT BRIDGER': [-90, -150], 'DIAMOND FIELD': [40, -40], 'ARIZONA': [-120, 210], 'NEVADA': [-250, -40], 'KENTUCKY': [560, 40] };
export function westMap(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -620, -340, 1240, 680, '#efe6cf', 7, 14);
  shape(g, [[-560, -300], [-470, -300], [-450, -150], [-430, -10], [-380, 120], [-300, 240], [-250, 300], [580, 300], [580, -300]], '#ecd6a8', 5);
  poly(g, [[-620, -340], [-560, -300], [-470, -300], [-450, -150], [-430, -10], [-380, 120], [-300, 240], [-250, 300], [-250, 340], [-620, 340]], '#9fd0dc');
  lbl(g, 'PACIFIC', -540, 200, 26, '#3f6f8e'); for (const [mx, my] of [[-330, -180], [-280, -100], [-60, -220], [0, -180], [60, 60], [-20, 120], [260, -220]]) shape(g, [[mx - 40, my + 30], [mx, my - 30], [mx + 40, my + 30]], '#c9a06a', 4);
  for (const [n, sz] of [['CALIFORNIA', 24], ['UTAH', 22], ['WYOMING', 22], ['COLORADO', 22]]) { const P = { CALIFORNIA: [-380, 60], UTAH: [-80, -40], WYOMING: [140, -230], COLORADO: [220, 40] }[n]; lbl(g, n, P[0], P[1], sz, alpha('#6d4424', 0.7)); }
  if (o.route) { const [names, k] = o.route; const pts = names.map((n) => PINS[n]); const kk = clamp(k); g.setLineDash([18, 14]); g.strokeStyle = o.routeCol || INK; g.lineWidth = 7; g.beginPath(); g.moveTo(...pts[0]);
    const segs = pts.length - 1; for (let i = 1; i < pts.length; i++) { const f = clamp(kk * segs - (i - 1)); if (f <= 0) break; g.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); } g.stroke(); g.setLineDash([]); }
  if (o.loops) { const k = clamp(o.loops); g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); const [ax, ay] = PINS.RAWLINS; for (let i = 0; i <= 120 * k; i++) { const a = i / 120; const px = lerp(ax, PINS['DIAMOND FIELD'][0], a) + Math.sin(a * 22) * 50 * (1 - a), py = lerp(ay, PINS['DIAMOND FIELD'][1], a) + Math.cos(a * 17) * 40 * (1 - a); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); }
  for (const n of o.pins || []) { const [px, py] = PINS[n]; if (n === 'DIAMOND FIELD') { gem(g, px, py, 0.7, 'diamond', 0, { sparkle: true }); } else { circle(g, px, py, 16, n === (o.hi || '') ? RED : ACC); ring(g, px, py, 16, 5, INK); } lbl(g, n, px, py + (n === 'DIAMOND FIELD' ? 60 : -38), 30); }
  if (o.circle) { const [px, py] = PINS[o.circle]; const k = clamp(o.circleK ?? 1); g.strokeStyle = RED; g.lineWidth = 9; g.beginPath(); g.arc(px, py, 80, -1.6, -1.6 + Math.PI * 2 * k); g.stroke(); }
  if (o.q) lbl(g, '?', PINS['DIAMOND FIELD'][0], PINS['DIAMOND FIELD'][1], 120, RED);
  g.restore(); }
// SF -> London route card (k 0..1, o.back returns)
export function worldMap(g, x, y, s = 1, k = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -620, -320, 1240, 640, '#9fd0dc', 7, 14);
  shape(g, [[-560, -200], [-300, -260], [-120, -200], [-60, -60], [-160, 40], [-260, 160], [-300, 280], [-380, 160], [-520, 0]], '#ecd6a8', 5);
  shape(g, [[160, -240], [420, -270], [560, -180], [560, 60], [420, 120], [300, 40], [200, 0], [150, -120]], '#ecd6a8', 5); shape(g, [[110, -170], [150, -200], [160, -140], [120, -120]], '#ecd6a8', 4);
  lbl(g, 'ATLANTIC', 20, 20, 30, '#3f6f8e'); const A = [-470, -110], B = [-110, -150], C = [140, -160]; const pts = [A, B, C]; const kk = clamp(k);
  g.setLineDash([18, 14]); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(...A); for (let i = 1; i < 3; i++) { const f = clamp(kk * 2 - (i - 1)); if (f <= 0) break; g.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f) - Math.sin(f * Math.PI) * 40); } g.stroke(); g.setLineDash([]);
  for (const [n, [px, py]] of [['SAN FRANCISCO', A], ['NEW YORK', B], ['LONDON', C]]) { circle(g, px, py, 16, n === 'LONDON' ? RED : ACC); ring(g, px, py, 16, 5, INK); lbl(g, n, px + (n === 'LONDON' ? 40 : 0), py - 40, 30); }
  g.restore(); }

// ---------------------------------------------------------------- sets
export function mesa(g, t, cam, o = {}) { const gy = E.H * 0.8, snow = !!o.snow, dusk = !!o.dusk;
  layer(g, cam, 0.1, (g) => { sky(g, snow ? ['#b9c4cf', '#e6ebee'] : dusk ? ['#f4b878', '#fcd9a4', '#fff2d8'] : ['#f6d49a', '#fce8c2', '#fff6e2']); if (!dusk && !snow) { cloud(g, 360, 170, 0.8, '#fff6e6'); cloud(g, 1500, 120, 0.6, '#fff6e6'); } if (dusk) circle(g, 1620, 520, 100, alpha('#fff6dc', 0.95)); });
  layer(g, cam, 0.25, (g) => { if (o.peak !== false) { shape(g, [[1180, gy - 230], [1460, gy - 520], [1520, gy - 520], [1800, gy - 230]], snow ? '#d9dde2' : '#c79268', 6); if (snow) poly(g, [[1430, gy - 470], [1460, gy - 520], [1520, gy - 520], [1550, gy - 470], [1500, gy - 450], [1480, gy - 470]], '#ffffff'); }
    shape(g, [[-600, gy - 200], [-200, gy - 280], [200, gy - 270], [520, gy - 240], [700, gy - 210], [2600, gy - 210], [2600, gy], [-600, gy]], snow ? '#cfd5d9' : '#d59b62', 6); });
  layer(g, cam, 0.5, (g) => { shape(g, [[-600, gy - 110], [300, gy - 140], [1100, gy - 120], [2600, gy - 130], [2600, gy], [-600, gy]], snow ? '#e4e8ea' : SAND2, 5); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = snow ? '#eef1f2' : SAND; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); const r = rng(21);
    for (let i = 0; i < 30; i++) circle(g, r() * 3000 - 600, gy + 20 + r() * 200, 3 + r() * 4, alpha(snow ? '#9aa4ac' : '#a8743e', 0.5));
    if (o.bushes !== false) for (const bx of [-260, 120, 1880, 2300]) { for (const [dx, dy, rr_] of [[-30, -18, 30], [0, -34, 38], [34, -18, 28]]) circle(g, bx + dx, gy + dy, rr_, snow ? '#c8d0c2' : SAGE); }
    for (const [rx, rs] of [[-80, 1], [1750, 1.3]]) shape(g, [[rx - 80 * rs, gy], [rx - 50 * rs, gy - 60 * rs], [rx + 30 * rs, gy - 70 * rs], [rx + 80 * rs, gy]], ROCK, 5);
    if (o.trench != null) { box(g, o.trench - 260, gy + 30, 520, 120, '#8a5a2a', 6, 10); box(g, o.trench - 240, gy + 50, 480, 80, '#5e3c1c', 0, 8); }
    for (const ax of o.anthills || []) anthill(g, ax, gy + 10, o.antS || 0.7, t, { hole: o.holes ? 1 : 0 });
    if (o.notice != null) notice(g, o.notice, gy, 1); });
  if (snow && o.fall !== false) { const r = rng(9); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#ffffff', 0.85); for (let i = 0; i < 90; i++) { const x = (r() * 2200 + t * 40 * (0.5 + r())) % 2000, y = (r() * 1200 + t * 120 * (0.6 + r())) % 1100; g.beginPath(); g.arc(x, y, 3 + r() * 3, 0, 7); g.fill(); } g.restore(); }
  return { GY: gy }; }
export function bankhall(g, t, cam, o = {}) { const gy = E.H * 0.8, small = !!o.small;
  layer(g, cam, 0.45, (g) => { all(g, small ? '#e8d6b0' : '#efe3c8'); if (!small) for (const cx of [140, 760, 1380, 2000]) { box(g, cx - 50, 0, 100, gy, '#f6efe0', 6, 2); box(g, cx - 70, 0, 140, 40, '#e2d3b4', 6, 2); box(g, cx - 70, gy - 50, 140, 50, '#e2d3b4', 6, 2); }
    box(g, 320, 140, 1280, 90, '#2f1501', 6, 8); lbl(g, o.sign || 'BANK OF CALIFORNIA', 960, 188, 56, '#f8ecd2');
    box(g, 260, gy - 330, 1400, 30, WOOD2, 6, 3); for (let x = 300; x < 1640; x += 50) seg(g, [[x, gy - 300], [x, gy - 520]], 5, '#c9a06a'); seg(g, [[280, gy - 520], [1640, gy - 520]], 8, '#c9a06a');
    box(g, 260, gy - 300, 1400, 300, WOOD, 6, 3); for (let x = 320; x < 1640; x += 240) box(g, x, gy - 260, 180, 220, WOOD2, 4, 4); });
  layer(g, cam, 0.85, (g) => { for (let x = -1000; x < 3000; x += 120) for (let r = 0; r < 3; r++) { g.fillStyle = (x / 120 + r) % 2 ? '#d9cbb0' : '#8a7a62'; g.fillRect(x, gy + r * 100, 120, 100); } seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); });
  return { GY: gy }; }
export function gemshop(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#d8c39a'); box(g, 120, 110, 520, 420, '#c9d2d6', 9, 4); cloud(g, 300, 260, 0.8, '#e6ebee'); cloud(g, 480, 360, 0.7, '#e6ebee'); seg(g, [[380, 110], [380, 530]], 8, INK); seg(g, [[120, 320], [640, 320]], 8, INK);
    for (let r = 0; r < 4; r++) { box(g, 860, 150 + r * 130, 900, 18, WOOD2, 5, 2); for (let i = 0; i < 9; i++) box(g, 890 + i * 96, 96 + r * 130, 64, 54, ['#7a2f2a', '#2f4a6a', '#3a2a1a'][(i + r) % 3], 4, 4); }
    box(g, 1080, 40, 460, 60, '#2f1501', 5, 6); lbl(g, 'GEMS · LONDON', 1310, 72, 36, '#f8ecd2'); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#7a5530'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK);
    if (o.counter !== false) { box(g, 700, gy - 260, 900, 40, WOOD, 6, 4); box(g, 720, gy - 220, 860, 220, WOOD2, 6, 4); box(g, 760, gy - 300, 300, 40, alpha('#cfe6ea', 0.8), 4, 4); } });
  return { GY: gy }; }
export function tradepost(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.15, (g) => sky(g, ['#f3c27e', '#fbe2b0', '#fff3d8']));
  layer(g, cam, 0.35, (g) => { shape(g, [[-400, gy - 160], [600, gy - 260], [1400, gy - 200], [2400, gy - 240], [2400, gy], [-400, gy]], '#d59b62', 5); });
  layer(g, cam, 0.7, (g) => { box(g, 200, gy - 380, 900, 380, '#d8a774', 6, 6); for (let i = 0; i < 7; i++) circle(g, 260 + i * 130, gy - 350, 16, WOOD2); box(g, 560, gy - 240, 180, 240, WOOD2, 6, 4); box(g, 300, gy - 300, 160, 110, '#5e3c1c', 5, 4); box(g, 860, gy - 300, 160, 110, '#5e3c1c', 5, 4);
    box(g, 420, gy - 440, 460, 60, '#f8ecd2', 5, 6); lbl(g, 'TRADING POST', 650, gy - 408, 36);
    box(g, 1250, gy - 160, 420, 30, WOOD, 5, 4); for (const lx of [1270, 1630]) box(g, lx, gy - 130, 20, 130, WOOD2, 4, 2); box(g, 1270, gy - 200, 380, 40, '#b8443a', 4, 4); for (let i = 0; i < 6; i++) seg(g, [[1290 + i * 64, gy - 196], [1290 + i * 64, gy - 164]], 6, '#e0b043'); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = SAND; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); });
  return { GY: gy }; }
export function drillworks(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#b8644a'); for (let r = 0; r < 14; r++) for (let c = -2; c < 22; c++) { g.strokeStyle = alpha('#7a3a28', 0.6); g.lineWidth = 3; g.strokeRect(c * 120 + (r % 2) * 60, r * 60, 120, 60); }
    box(g, 300, 120, 640, 70, '#2f1501', 5, 6); lbl(g, 'DIAMOND DRILL CO.', 620, 156, 40, '#f8ecd2');
    for (let r = 0; r < 3; r++) { box(g, 1150, 200 + r * 150, 600, 16, WOOD2, 5, 2); for (let i = 0; i < 8; i++) { seg(g, [[1180 + i * 72, 196 + r * 150], [1180 + i * 72, 120 + r * 150]], 10, '#9aa1a8'); circle(g, 1180 + i * 72, 120 + r * 150, 8, '#d6d6d6'); } } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#6d5a48'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); if (o.desk !== false) desk(g, 640, gy, 1, { ledger: true }); });
  return { GY: gy }; }
export function carriage(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#a0703f'); for (const wx of [160, 760, 1360]) { box(g, wx, 150, 420, 300, '#6d4424', 8, 18); g.save(); rr(g, wx + 20, 170, 380, 260, 12); g.clip();
      sky(g, o.snow ? ['#b9c4cf', '#e6ebee'] : ['#f3c27e', '#fff3d8']); const off = (t * 300 + wx) % 600; for (let i = -1; i < 3; i++) { const px = wx + 20 + i * 300 - off; shape(g, [[px, 430], [px + 140, 300], [px + 280, 430]], o.snow ? '#d9dde2' : '#d59b62', 4); }
      for (let i = 0; i < 3; i++) { const px = wx + 420 - ((t * 900 + i * 160) % 520); seg(g, [[px, 330], [px, 430]], 6, '#5e3c1c'); } g.restore(); }
    box(g, -200, 470, 2400, 20, WOOD2, 5, 2); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#5e3c1c'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); });
  return { GY: gy, fg: o.seats === false ? null : (g) => { for (const sx of [180, 1540]) { box(g, sx, gy - 260, 200, 260, '#7a2f2a', 6, 14); box(g, sx - 10, gy - 120, 220, 40, '#8a3a32', 5, 8); } } }; }
export function sfstreet(g, t, cam, o = {}) { const gy = E.H * 0.8, cr = clamp(o.crowd || 0);
  layer(g, cam, 0.12, (g) => { sky(g, ['#cfe6ea', '#f8eed8']); cloud(g, 300, 140, 0.8); cloud(g, 1600, 110, 0.6); });
  layer(g, cam, 0.3, (g) => { shape(g, [[-400, gy - 260], [300, gy - 420], [900, gy - 300], [1500, gy - 460], [2400, gy - 300], [2400, gy], [-400, gy]], '#c7cf9a', 5);
    const r = rng(4); for (let i = 0; i < 26; i++) { const hx = r() * 2600 - 400, hy = gy - 220 - r() * 160; box(g, hx, hy, 40, 30, ['#f3e4c4', '#e8d0a8', '#d9c09a'][i % 3], 3, 2); } });
  layer(g, cam, 0.65, (g) => { const F = [['#e8d0a8', 'SALOON'], ['#d9c09a', 'ASSAY OFFICE'], ['#f3e4c4', o.jeweller ? 'W. WILLIS · JEWELLER' : 'DRY GOODS'], ['#e2c79a', 'BANK'], ['#d9c09a', 'HOTEL']];
    F.forEach(([c, s], i) => { const x = -280 + i * 520, h = 520 + (i % 2) * 60; box(g, x, gy - h, 480, h, c, 6, 2); box(g, x - 10, gy - h - 40, 500, 50, c, 6, 2); box(g, x + 40, gy - h + 30, 400, 60, '#2f1501', 4, 4); lbl(g, s, x + 240, gy - h + 62, s.length > 14 ? 26 : 34, '#f8ecd2');
      for (let w = 0; w < 3; w++) box(g, x + 50 + w * 140, gy - h + 130, 80, 110, '#7e8aa0', 4, 2);
      if (o.jeweller && i === 2) { box(g, x + 40, gy - 300, 400, 220, '#cfe6ea', 6, 4); for (let k = 0; k < 3; k++) { box(g, x + 70 + k * 120, gy - 150, 100, 30, '#3a1a20', 3, 3); for (let j = 0; j < 3; j++) gem(g, x + 92 + k * 120 + j * 28, gy - 160, 0.35, ['diamond', 'ruby', 'sapphire'][(j + k) % 3], t); } }
      else box(g, x + 180, gy - 220, 120, 220, WOOD2, 5, 3); });
    box(g, -400, gy - 30, 2900, 30, '#b9935e', 4, 0); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#c9b48e'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); for (let x = -600; x < 2600; x += 220) seg(g, [[x, gy + 40], [x + 120, gy + 40]], 4, alpha('#8a7a5a', 0.5)); });
  return { GY: gy, crowd: cr }; }
