// hunley.js — "The Submarine That Killed Its Own Crew Three Times" (the H.L. Hunley, Charleston, 1863-2004): sets & props.
// Drawn light and warm; the lamplit grade warms them further.
// Sets:
//   subcut  — the iron tube as a cutaway. opts: mode 'surface' (sunny harbour, towers above the waterline) | 'under' (teal water all round) |
//            'bottom' (on the sand, tilted) | 'night' (moonlit surface); flood 0..1 (water inside, or a function(t)); spray (water bursts through
//            the forward hatch); hatch 0..1 (forward lid open); crew (0..7 crankers), cap (captain at the bow), crank (turn speed), candle (true/false/0..1 flame),
//            remains (crew shown as calm grey outlines), mud 0..1 (sediment inside), spar (torpedo pole at the bow), tilt (radians), sand 0..1 (buried),
//            hx (x shift of the whole hull), scale.
//   harbor  — Charleston harbour above water. opts: view 'dock' (wooden dock, crane, the tube moored) | 'blockade' (Union warships across the harbour mouth) |
//            'beach' (Breach Inlet / Battery Marshall at night) | 'barge' (2000: crane barge lifting the sub in a sling; lift 0..1) | 'dive' (1995 dive boat);
//            night, tube (draw the moored tube on the water), bubbles 0..1, sunk (flat water where it sank), ships (count on the horizon).
//   sloop   — USS Housatonic at night: deck, masts, rail, lanterns. opts: list 0..1 (sinking tilt), rigging (crew clinging high), blast 0..1.
//   conlab  — conservation lab (North Charleston): steel tank of water with the sub on a cradle. opts: open (hull opened from the top, crew outlines), water 0..1.
//   shiloh  — light warm battlefield with smoke puffs and trees (1862).
//   magnolia — Magnolia Cemetery: live oaks with Spanish moss, graves; opts procession 0..1 (reenactors with coffins), graves (rows).
// Props: crewman (seated cranking figure), candle, coin (bent $20 gold piece, inscription side), watch (stopped at 8:23), valve, wrench, diver (1860s helmet diver),
//   scuba (1995 diver with torch), pump, blueLight, telescope, coffin, skullClay, femur (with lead traces), volunteers sign, tube (the sub seen from outside, any scale).
import { E, S, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, clamp, lerp, ease } from '/engine/core.js';
import { picto, pictoHead } from './picto.js';
import { POSES } from '/engine/rig2d.js';
export const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', GOLD = '#e0b043', GOLD2 = '#b8862a';
const IRON = '#7d6a58', IRON2 = '#5e4f42', RUST = '#a8643a', AMBER = '#f3d9a6', AMBER2 = '#e7c286', SEA = '#6fb3c4', SEA2 = '#4f97ab', SEAD = '#3f7f93',
  SKY1 = '#bfe0ea', SKY2 = '#f6ecd2', SAND = '#d9c08a', SAND2 = '#c4a66c', WOOD = '#a0703f', WOOD2 = '#6d4424', STEEL = '#c9ccc8', STEEL2 = '#9aa0a0',
  GREEN1 = '#3d6a3a', GREEN2 = '#5b8a4a', GREEN3 = '#8fb06a', MOSS = '#9aa58a', GREY = '#6f695e', CREAM = '#fbf4e2', WATER_IN = '#4f9fb0';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; path(g, P); g.stroke(); } };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK, font = FONTS.ui) => text(g, s, x, y, { size, color: col, font, weight: 900 });
const serif = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.serif || FONTS.ui, weight: 700 });
const sky = (g, cols, y0 = -200, y1 = 900) => { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
export const glow = (g, x, y, r, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, alpha(c, a)); gr.addColorStop(1, alpha(c, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
const ground = (g, gy, c) => { g.fillStyle = c; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); };
const val = (v, t, d = 0) => (typeof v === 'function' ? v(t) : v ?? d);
const waves = (g, y, t, col = '#ffffff', a = 0.8, sp = 60) => { for (let i = 0; i < 16; i++) { const x = -800 + i * 260 + ((t * sp) % 260); seg(g, [[x, y + (i % 3) * 30], [x + 50, y + (i % 3) * 30]], 4, alpha(col, a)); } };
function waterBand(g, y, t, fill, h = 2400) { g.fillStyle = fill; g.beginPath(); g.moveTo(-1400, y); for (let x = -1400; x <= 3400; x += 80) g.lineTo(x, y + Math.sin(x * 0.01 + t * 2) * 7); g.lineTo(3400, y + h); g.lineTo(-1400, y + h); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); for (let x = -1400; x <= 3400; x += 80) { const yy = y + Math.sin(x * 0.01 + t * 2) * 7; x === -1400 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); }
function cloud(g, x, y, s = 1) { for (const [dx, dy, r] of [[0, 0, 50], [50, -20, 60], [110, 0, 48], [60, 18, 46]]) circle(g, x + dx * s, y + dy * s, r * s, alpha('#ffffff', 0.85)); }

// ---------------------------------------------------------------- the hull (world coords; bow on the LEFT)
export const HULL = { x0: 150, x1: 1770, cy: 640, hh: 235, floor: 832, crankY: 706, fwd: 560, aft: 1380, towerTop: 322 };
function hullPath(g, o = {}) { const { x0, x1, cy, hh } = HULL; g.beginPath(); g.moveTo(x0, cy); g.bezierCurveTo(x0 + 60, cy - hh * 0.95, x0 + 260, cy - hh, x0 + 380, cy - hh); g.lineTo(x1 - 380, cy - hh);
  g.bezierCurveTo(x1 - 260, cy - hh, x1 - 60, cy - hh * 0.9, x1, cy - 20); g.lineTo(x1 + 60, cy); g.lineTo(x1, cy + 20); g.bezierCurveTo(x1 - 60, cy + hh * 0.9, x1 - 260, cy + hh, x1 - 380, cy + hh); g.lineTo(x0 + 380, cy + hh);
  g.bezierCurveTo(x0 + 260, cy + hh, x0 + 60, cy + hh * 0.95, x0, cy); g.closePath(); }
// seated cranking crewman (faces the bow = left). a = crank angle.
const CRANK_R = 26;
export function crewman(g, x, y, s, a, o = {}) { const P = JSON.parse(JSON.stringify(POSES.sit)); const ax = 70, ay = -(y - HULL.crankY) / s; const hx = ax + Math.cos(a) * CRANK_R, hy = ay + Math.sin(a) * CRANK_R;
  P.hF = [hx, hy]; P.eF = [(P.sh[0] + hx) / 2 + 6, (P.sh[1] + hy) / 2 + 14]; P.hB = [hx - 4, hy + 4]; P.eB = [(P.sh[0] + hx) / 2, (P.sh[1] + hy) / 2 + 18];
  const lean = Math.sin(a) * 4; P.head = [P.head[0] + 8 + lean, P.head[1] + 6]; P.sh = [P.sh[0] + 6 + lean, P.sh[1] + 4];
  if (o.remains) { g.save(); g.globalAlpha *= 0.55; picto(g, { x, y, s, pose: P, facing: -1, expr: null, shadow: false, items: [] }); g.restore(); return; }
  picto(g, { x, y, s, pose: P, facing: -1, expr: o.expr || 'determined', shadow: false, t: o.t || 0, items: o.items || ['flatcap'], sweat: o.sweat }); }
export function candle(g, x, y, s = 1, t = 0, lit = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -12, -60, 24, 60, '#f3efe0', 4, 4); oval(g, 0, 0, 26, 8, STEEL2, 4);
  const k = typeof lit === 'number' ? lit : lit ? 1 : 0; if (k > 0.02) { glow(g, 0, -90, 200 * k, '#ffd890', 0.5 * k); g.fillStyle = '#ffb347'; g.beginPath(); g.ellipse(Math.sin(t * 9) * 2, -82, 7 * k + 2, (18 + Math.sin(t * 13) * 3) * k + 2, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#fff3c0'; g.beginPath(); g.ellipse(0, -78, 3 * k + 1, 8 * k + 1, 0, 0, Math.PI * 2); g.fill(); }
  else { for (let i = 0; i < 3; i++) { const k2 = ((t * 0.6 + i / 3) % 1); circle(g, Math.sin(k2 * 6) * 8, -70 - k2 * 80, 6 + k2 * 8, alpha('#cfc8bc', 0.6 * (1 - k2))); } }
  seg(g, [[0, -60], [0, -70]], 3, INK); g.restore(); }
function tower(g, x, top, open = 0, o = {}) { box(g, x - 62, top, 124, HULL.cy - HULL.hh - top + 12, IRON, 7, 10); for (const dx of [-34, 34]) { circle(g, x + dx, top + 46, 13, '#cfe6ea'); ring(g, x + dx, top + 46, 13, 4, INK); }
  g.save(); g.translate(x - 62, top); g.rotate(-open * 1.6); box(g, 0, -14, 124, 16, IRON2, 6, 4); g.restore(); }
export function hull(g, t, o = {}) { const { x0, x1, cy, hh, floor, crankY, fwd, aft, towerTop } = HULL; const flood = clamp(val(o.flood, t, 0)), mud = clamp(val(o.mud, t, 0));
  if (o.spar) { const sx = x0 + 20, sy = cy + 70; seg(g, [[sx, sy], [sx - 520, sy + 90]], 12, WOOD2); box(g, sx - 600, sy + 60, 120, 70, '#3a3a3a', 6, 20); }
  tower(g, fwd, towerTop, clamp(val(o.hatch, t, 0))); tower(g, aft, towerTop, clamp(val(o.hatchB, t, 0)));
  // outer shell (thick iron), then cut-away interior
  hullPath(g); g.fillStyle = IRON; g.fill(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke();
  g.save(); g.translate((x0 + x1) / 2, cy); g.scale(0.955, 0.9); g.translate(-(x0 + x1) / 2, -cy); hullPath(g); g.restore();
  g.save(); g.clip(); const night = !!o.dark; g.fillStyle = night ? '#a88a62' : AMBER; g.fillRect(x0 - 100, cy - hh - 50, x1 - x0 + 300, hh * 2 + 100);
  for (let x = x0 + 120; x < x1 - 60; x += 130) { seg(g, [[x, cy - hh], [x, cy + hh]], 5, alpha(IRON2, 0.45)); for (let y = cy - hh + 30; y < cy + hh; y += 60) circle(g, x + 8, y, 4, alpha(IRON2, 0.7)); }
  box(g, x0 - 40, floor, x1 - x0 + 120, 40, '#8a6a48', 5, 0);
  // hatch openings in the roof
  for (const x of [fwd, aft]) box(g, x - 50, cy - hh - 40, 100, 70, alpha('#cfe6ea', 0.8), 0, 0);
  // crank shaft along the tube
  const a0 = t * (o.crank ?? 5); seg(g, [[fwd + 140, crankY], [x1 - 190, crankY]], 9, IRON2);
  const n = o.crew ?? 0, xs = [700, 815, 930, 1045, 1160, 1275, 1390];
  if (o.prop !== false) { const px = x1 + 10; g.save(); g.translate(px, cy); g.rotate(a0); for (let k = 0; k < 3; k++) { g.rotate(Math.PI * 2 / 3); oval(g, 0, -26, 10, 26, IRON2, 4); } g.restore(); }
  for (let i = 0; i < Math.min(7, n); i++) { const x = xs[i] + 101, a = a0 + i * 0.9; crewman(g, x, floor, 1.45, a, { remains: o.remains, expr: o.expr, t, sweat: o.sweat, items: o.remains ? [] : ['flatcap'] }); const hx = x - 70 * 1.45 + Math.cos(a) * CRANK_R * 1.45, hy = crankY + Math.sin(a) * CRANK_R * 1.45; seg(g, [[x - 70 * 1.45, crankY], [hx, hy]], 7, IRON2); circle(g, hx, hy, 7, '#2a2a2a'); }
  if (o.cap) { const P = JSON.parse(JSON.stringify(POSES.kneel || POSES.sit)); g.save(); if (o.remains) g.globalAlpha *= 0.55; picto(g, { x: fwd - 20, y: floor, s: 1.45, pose: POSES.reach, facing: -1, expr: o.remains ? null : (o.capExpr || 'determined'), shadow: false, items: o.remains ? [] : ['greykepi'], t }); g.restore(); }
  if (o.candle !== false && o.candle != null) candle(g, fwd + 70, crankY - 30, 1.1, t, val(o.candle, t, 1));
  if (o.valve) { valve(g, x0 + 330, floor - 60, 1, 1); }
  if (flood > 0) { const wy = floor + 20 - flood * (hh * 2 - 10); g.fillStyle = alpha(WATER_IN, 0.72); g.beginPath(); g.moveTo(x0 - 100, wy); for (let x = x0 - 100; x <= x1 + 200; x += 40) g.lineTo(x, wy + Math.sin(x * 0.03 + t * 7) * 6); g.lineTo(x1 + 200, cy + hh + 60); g.lineTo(x0 - 100, cy + hh + 60); g.closePath(); g.fill(); seg(g, [[x0, wy], [x1, wy]], 4, alpha('#ffffff', 0.6)); }
  if (mud > 0) { const my = floor + 30 - mud * (hh * 2 - 30); g.fillStyle = '#8a7556'; g.beginPath(); g.moveTo(x0 - 100, my); for (let x = x0 - 100; x <= x1 + 200; x += 60) g.lineTo(x, my + Math.sin(x * 0.02) * 14); g.lineTo(x1 + 200, cy + hh + 60); g.lineTo(x0 - 100, cy + hh + 60); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  if (o.spray) { const k = clamp(val(o.spray, t, 1)); for (let i = 0; i < 26; i++) { const u = ((t * 2.2 + i / 26) % 1); const x = fwd + Math.sin(i * 2.1) * 40 * u, y = cy - hh - 30 + u * (floor - (cy - hh)); circle(g, x, y, (10 + u * 16) * k, alpha('#e8f6fa', 0.9 * k)); } box(g, fwd - 30, cy - hh - 40, 60, 160 * k, alpha('#d6eef4', 0.85), 0, 20); }
  g.restore();
  hullPath(g); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); g.save(); g.translate((x0 + x1) / 2, cy); g.scale(0.955, 0.9); g.translate(-(x0 + x1) / 2, -cy); hullPath(g); g.restore(); g.strokeStyle = alpha(INK, 0.6); g.lineWidth = 4; g.stroke();
  return { GY: floor }; }

// ---------------------------------------------------------------- sets
export function subcut(g, t, cam, o = {}) { const mode = o.mode || 'surface', night = mode === 'night' || !!o.night; const wl = mode === 'surface' || mode === 'night' ? (o.wl ?? 430) : -400;
  layer(g, cam, 0.2, (g) => { if (mode === 'under' || mode === 'bottom') { sky(g, ['#8fd0dc', '#5fa9bb', '#3f8a9c'], -300, 1200); for (let i = 0; i < 6; i++) { g.save(); g.globalAlpha = 0.18; g.fillStyle = '#ffffff'; g.beginPath(); const x = -200 + i * 420 + Math.sin(t * 0.5 + i) * 30; g.moveTo(x, -300); g.lineTo(x + 120, -300); g.lineTo(x + 380, 1200); g.lineTo(x + 220, 1200); g.closePath(); g.fill(); g.restore(); } }
    else { sky(g, night ? ['#3a4a6e', '#6f7fa0', '#c8b89a'] : [SKY1, '#e6f1e8', SKY2]); if (night) { circle(g, 1560, 150, 46, '#fff6d8'); glow(g, 1560, 150, 200, '#fff6d8', 0.3); } else { cloud(g, 260, 160, 0.9); cloud(g, 1300, 110, 0.7); }
      shape(g, [[-800, wl - 30], [-200, wl - 70], [300, wl - 40], [700, wl - 60], [1200, wl - 35], [1800, wl - 70], [2800, wl - 30], [2800, wl], [-800, wl]], night ? '#4d5a6a' : '#9db58a', 5); } });
  layer(g, cam, 0.6, (g) => { if (wl > -300) { waterBand(g, wl, t, night ? '#3f6f86' : SEA); waves(g, wl + 60, t, '#ffffff', 0.7); } else { const r = rng(4); for (let i = 0; i < 26; i++) { const y = ((r() * 1300 - t * 40 * (0.5 + r())) % 1300 + 1300) % 1300 - 150; circle(g, r() * 2200 - 140, y, 4 + r() * 8, alpha('#e8f6fa', 0.5)); } }
    if (mode === 'bottom') { g.fillStyle = SAND; g.beginPath(); g.moveTo(-1200, 900); for (let x = -1200; x <= 3200; x += 120) g.lineTo(x, 880 + Math.sin(x * 0.004) * 30); g.lineTo(3200, 2400); g.lineTo(-1200, 2400); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); for (let i = 0; i < 6; i++) { const x = 100 + i * 330; seg(g, [[x, 900], [x + Math.sin(t + i) * 30, 760]], 7, '#5b8a4a'); } } });
  layer(g, cam, 1, (g) => { g.save(); const sc = o.scale ?? 1, hx = o.hx ?? 0, tilt = o.tilt ?? (mode === 'bottom' ? -0.08 : 0); g.translate(960 + hx, HULL.cy); g.rotate(tilt + (mode === 'surface' && !o.still ? Math.sin(t * 1.3) * 0.006 : 0)); g.scale(sc, sc); g.translate(-960, -HULL.cy);
    hull(g, t, { ...o, dark: night });
    if (wl > -300) { g.save(); g.globalAlpha = 0.22; g.fillStyle = SEA2; g.fillRect(-1400, wl + 8, 4800, 2400); g.restore(); }
    if (o.sand) { const k = clamp(val(o.sand, t, 0)); const sy = HULL.cy + HULL.hh - k * HULL.hh * 1.7; g.fillStyle = SAND; g.beginPath(); g.moveTo(-1400, sy); for (let x = -1400; x <= 3400; x += 100) g.lineTo(x, sy + Math.sin(x * 0.006) * 24); g.lineTo(3400, 2400); g.lineTo(-1400, 2400); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); }
    g.restore(); });
  return { GY: HULL.floor }; }

function ship(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.f || 1), s); shape(g, [[-260, -40], [260, -40], [220, 30], [-230, 30]], o.hull || '#3e4a5a', 6); box(g, -230, -54, 470, 16, '#f3efe0', 4, 2);
  for (const mx of [-140, 0, 130]) { seg(g, [[mx, -40], [mx, -300]], 8, WOOD2); seg(g, [[mx - 70, -230], [mx + 70, -230]], 5, WOOD2); seg(g, [[mx - 50, -170], [mx + 50, -170]], 5, WOOD2); }
  if (o.smoke) { box(g, 50, -110, 34, 70, '#2a2a2a', 4, 2); for (let i = 0; i < 4; i++) circle(g, 70 - i * 30, -140 - i * 30, 18 + i * 8, alpha('#d8d4cc', 0.7)); }
  if (o.lights) for (const lx of [-180, -60, 60, 180]) { circle(g, lx, -10, 6, '#ffd36a'); glow(g, lx, -10, 40, '#ffd36a', 0.4); }
  g.restore(); }
export { ship };
export function tube(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.f || 1), s); g.rotate(o.rot || 0); shape(g, [[-220, 0], [-160, -48], [160, -48], [230, -8], [250, 0], [230, 8], [160, 48], [-160, 48]], o.col || IRON, 6);
  for (const tx of [-90, 100]) box(g, tx - 24, -86, 48, 44, o.col || IRON, 5, 6); if (o.spar) { seg(g, [[-220, 10], [-420, 40]], 7, WOOD2); oval(g, -440, 44, 26, 16, '#3a3a3a', 4); }
  if (o.rust) for (let i = 0; i < 8; i++) circle(g, -150 + i * 40, -10 + Math.sin(i) * 20, 8, alpha(RUST, 0.7)); g.restore(); }
export function harbor(g, t, cam, o = {}) { const view = o.view || 'dock', night = !!o.night || view === 'beach', gy = E.H * 0.8, wl = o.wl ?? (view === 'dock' ? 640 : 560);
  layer(g, cam, 0.15, (g) => { sky(g, night ? ['#34446a', '#6a7aa0', '#c9b896'] : [SKY1, '#e9f2e6', SKY2]); if (night) { circle(g, 1500, 160, 44, '#fff6d8'); glow(g, 1500, 160, 220, '#fff6d8', 0.3); const r = rng(5); for (let i = 0; i < 30; i++) circle(g, r() * 2000, r() * 400, 2.5, '#fff6d8'); } else { cloud(g, 300, 170, 0.9); cloud(g, 1200, 120, 0.8); }
    shape(g, [[-800, wl - 20], [-300, wl - 60], [200, wl - 30], [800, wl - 70], [1400, wl - 30], [2000, wl - 60], [2800, wl - 20], [2800, wl], [-800, wl]], night ? '#4d5a6a' : '#9db58a', 5);
    if (view === 'dock' || view === 'blockade') { box(g, 1180, wl - 120, 260, 100, '#b8a27a', 5, 4); for (let i = 0; i < 6; i++) box(g, 1190 + i * 42, wl - 140, 26, 22, '#b8a27a', 3, 2); lbl(g, 'FORT', 1310, wl - 66, 22, INK); } });
  layer(g, cam, 0.4, (g) => { waterBand(g, wl, t, night ? '#3f6f86' : SEA); waves(g, wl + 50, t, '#ffffff', night ? 0.4 : 0.7);
    if (view === 'blockade') for (let i = 0; i < (o.ships ?? 4); i++) ship(g, 200 + i * 470, wl + 20, 0.55, { smoke: i % 2 === 0, lights: night });
    if (view === 'beach' && o.ships !== 0) ship(g, 1500, wl + 10, 0.32, { lights: true });
    if (o.bubbles) { const k = clamp(o.bubbles); for (let i = 0; i < 18; i++) { const u = ((t * 0.9 + i / 18) % 1); circle(g, o.bx ?? 960 + Math.sin(i * 3.1) * 120, wl + 120 - u * 110, (6 + i % 4 * 3) * k, alpha('#ffffff', 0.85 * (1 - u) * k)); } }
    if (o.tube) tube(g, o.tx ?? 1020, wl + 30, o.ts ?? 0.9, { spar: o.spar, rot: o.trot || 0 });
    if (o.blueLight) blueLight(g, o.blx ?? 1300, wl + 30, t, 1); });
  layer(g, cam, 0.85, (g) => {
    if (view === 'dock') { box(g, -800, gy - 70, 1800, 70, '#c99a62', 6, 2); for (let x = -760; x < 1000; x += 120) { seg(g, [[x, gy], [x, gy + 260]], 18, '#a77a48'); seg(g, [[x - 40, gy - 70], [x - 40, gy]], 3, alpha(INK, 0.3)); } ground(g, gy, '#d6bb8e');
      if (o.crane !== false) { seg(g, [[820, gy - 70], [820, 120]], 16, WOOD2); seg(g, [[820, 140], [1260, 300]], 12, WOOD2); seg(g, [[1250, 300], [1250, 300 + (o.hook ?? 300)]], 4, INK); circle(g, 1250, 300 + (o.hook ?? 300), 12, STEEL2); } }
    if (view === 'beach') { g.fillStyle = '#b8a47a'; g.beginPath(); g.moveTo(-800, gy - 40); g.quadraticCurveTo(600, gy - 120, 1400, gy - 20); g.lineTo(2800, gy + 10); g.lineTo(2800, 2000); g.lineTo(-800, 2000); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
      box(g, 120, gy - 260, 480, 180, '#9a8a6a', 6, 6); for (let i = 0; i < 5; i++) box(g, 140 + i * 92, gy - 290, 60, 34, '#9a8a6a', 4, 2); lbl(g, 'BATTERY MARSHALL', 360, gy - 160, 26, CREAM); }
    if (view === 'barge') { const lift = clamp(o.lift ?? 0); box(g, 300, wl + 30, 1100, 120, '#6a6f74', 7, 6); seg(g, [[500, wl + 30], [700, 80]], 22, '#d9a03a'); seg(g, [[700, 80], [1180, 140]], 18, '#d9a03a'); seg(g, [[1180, 140], [1180, 420 - lift * 200]], 5, INK);
      const sy = 520 - lift * 240; seg(g, [[1180, 420 - lift * 200], [1000, sy - 40]], 5, INK); seg(g, [[1180, 420 - lift * 200], [1360, sy - 40]], 5, INK); tube(g, 1180, sy, 0.95, { rust: true, col: RUST }); box(g, 980, sy - 52, 400, 26, alpha('#f0c23a', 0.95), 5, 8);
      for (let i = 0; i < 10; i++) { const u = ((t * 1.3 + i / 10) % 1); circle(g, 1000 + i * 40, sy + 50 + u * 80, 6, alpha('#d6eef4', 0.9 * (1 - u))); } for (let i = 0; i < 3; i++) boat(g, 200 + i * 700, wl + 60 + (i % 2) * 20, 0.55, t + i); }
    if (view === 'dive') { boat(g, 900, wl + 20, 1.1, t, true); } });
  return { GY: gy }; }
function boat(g, x, y, s = 1, t = 0, modern = true) { g.save(); g.translate(x, y + Math.sin(t * 1.5) * 4); g.scale(s, s); shape(g, [[-220, -30], [220, -30], [170, 40], [-190, 40]], '#f3efe0', 6); box(g, -60, -110, 160, 80, '#d9e6ea', 5, 6); if (modern) { seg(g, [[60, -110], [60, -190]], 5, INK); box(g, 60, -190, 70, 36, '#e05040', 4, 2); seg(g, [[86, -190], [104, -154]], 6, '#ffffff'); } g.restore(); }

export function sloop(g, t, cam, o = {}) { const gy = E.H * 0.8, ls = clamp(o.list ?? 0), blast = clamp(o.blast ?? 0);
  layer(g, cam, 0.15, (g) => { sky(g, ['#34446a', '#6a7aa0', '#b7aa8e']); circle(g, 300, 150, 40, '#fff6d8'); glow(g, 300, 150, 200, '#fff6d8', 0.3); const r = rng(8); for (let i = 0; i < 30; i++) circle(g, r() * 2000, r() * 420, 2.5, '#fff6d8'); });
  layer(g, cam, 0.35, (g) => { waterBand(g, 560, t, '#3f6f86'); waves(g, 620, t, '#ffffff', 0.35); });
  layer(g, cam, 0.85, (g) => { g.save(); g.translate(960, gy); g.rotate(-ls * 0.22); g.translate(-960, -gy + ls * 260);
    for (const mx of [400, 1100, 1700]) { seg(g, [[mx, gy], [mx, -300]], 18, WOOD2); for (const [w, y] of [[300, 0], [240, 140], [180, 260]]) seg(g, [[mx - w, y], [mx + w, y]], 9, WOOD2); for (let k = -1; k <= 1; k += 2) seg(g, [[mx, -280], [mx + k * 300, gy - 130]], 3, alpha(INK, 0.6)); }
    box(g, -800, gy - 130, 3600, 26, WOOD2, 6, 4); for (let x = -760; x < 2700; x += 90) seg(g, [[x, gy - 104], [x, gy]], 6, WOOD2); ground(g, gy, '#a88860'); for (let x = -800; x < 2800; x += 140) seg(g, [[x, gy + 6], [x + 40, gy + 300]], 3, alpha(INK, 0.3));
    for (const lx of [250, 1450]) { seg(g, [[lx, gy - 130], [lx, gy - 300]], 5, INK); box(g, lx - 22, gy - 340, 44, 48, alpha('#fff2c4', 0.8), 4, 8); glow(g, lx, gy - 316, 240, '#ffd890', 0.5); }
    box(g, 700, gy - 70, 260, 70, '#3a3a3a', 5, 30); circle(g, 950, gy - 40, 34, '#2a2a2a');
    if (o.name !== false) lbl(g, 'USS HOUSATONIC', 1200, gy + 120, 40, alpha(CREAM, 0.9));
    if (o.rigging) for (let i = 0; i < 9; i++) { const mx = [400, 1100, 1700][i % 3], y = [0, 140, 260][Math.floor(i / 3)]; picto(g, { x: mx + (i % 2 ? 60 : -60), y: y + 30, s: 0.7, pose: POSES.reach, facing: i % 2 ? -1 : 1, expr: 'shocked', shadow: false, items: ['flatcap'], t }); }
    g.restore();
    if (ls > 0) { g.save(); g.globalAlpha = 0.85; waterBand(g, gy + 260 - ls * 420, t, '#3f6f86'); g.restore(); }
    if (blast > 0 && blast < 1) { const k = ease.out(blast); for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (i - 8) * 0.14; circle(g, 960 + Math.cos(a) * 500 * k, gy + 120 + Math.sin(a) * 700 * k, 70 * (1 - k * 0.5), alpha('#f4fbfd', 0.95 * (1 - blast * 0.6))); } } });
  return { GY: gy }; }

export function conlab(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#e6e2d6'); for (let x = -600; x < 2600; x += 160) seg(g, [[x, -300], [x, gy]], 4, alpha('#c9c2ae', 0.9)); for (let i = 0; i < 4; i++) { box(g, 120 + i * 460, -40, 300, 60, '#fbf6e2', 5, 6); glow(g, 270 + i * 460, 40, 260, '#fff6d8', 0.35); }
    box(g, 1500, 150, 360, 220, '#f6f1e2', 5, 4); lbl(g, 'CONSERVATION LAB', 1680, 250, 24, GREY); lbl(g, 'NORTH CHARLESTON', 1680, 300, 20, GREY); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#bdb7a6');
    if (o.tank !== false) { box(g, 80, 360, 1760, gy - 360, alpha('#bfe0e8', 0.35), 8, 10); g.save(); g.globalAlpha = 0.5 * clamp(o.water ?? 1); g.fillStyle = '#7ec3d6'; g.fillRect(84, 420, 1752, gy - 424); g.restore(); seg(g, [[80, 420], [1840, 420]], 4, alpha('#ffffff', 0.7)); }
    if (o.sub !== false) { g.save(); g.translate(960, 640); g.scale(0.62, 0.62); g.translate(-960, -HULL.cy); if (o.open) hull(g, t, { crew: 7, cap: true, remains: true, crank: 0, candle: false, mud: o.mud ?? 0, prop: false }); else { hullPath(g); g.fillStyle = RUST; g.fill(); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); for (const x of [HULL.fwd, HULL.aft]) box(g, x - 62, HULL.towerTop, 124, 100, RUST, 7, 10); for (let i = 0; i < 20; i++) circle(g, 300 + i * 70, 560 + Math.sin(i * 1.7) * 90, 12, alpha('#7a4a2a', 0.7)); } g.restore();
      for (const x of [520, 960, 1400]) { box(g, x - 60, gy - 150, 120, 150, STEEL2, 6, 4); } } });
  return { GY: gy }; }

export function shiloh(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.15, (g) => { sky(g, ['#cfe3e6', '#f1ecd8', '#fbf1da']); cloud(g, 400, 180, 1); cloud(g, 1400, 140, 0.8); });
  layer(g, cam, 0.4, (g) => { shape(g, [[-800, gy - 80], [-200, 470], [500, 540], [1200, 450], [1900, 520], [2800, 460], [2800, gy], [-800, gy]], GREEN3, 6); for (let i = 0; i < 9; i++) { const x = -300 + i * 330; seg(g, [[x, 560], [x, 470]], 12, WOOD2); oval(g, x, 420, 90, 80, i % 2 ? GREEN1 : GREEN2, 5); } });
  layer(g, cam, 0.7, (g) => { const r = rng(6); for (let i = 0; i < 10; i++) { const x = r() * 2200 - 100, y = 520 + r() * 220, k = (t * 0.15 + r()) % 1; circle(g, x + k * 80, y - k * 40, 50 + k * 60, alpha('#f6f2e8', 0.75 * (1 - k * 0.6))); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#a9b878'); for (let x = -800; x < 2800; x += 60) seg(g, [[x, gy + 10], [x + 10, gy - 20]], 4, '#7a9a4a'); });
  return { GY: gy }; }

function oak(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-40, 0], [-30, -320], [-160, -420], [-120, -440], [-10, -360], [20, -460], [50, -450], [40, -330], [170, -410], [190, -390], [50, -300], [40, 0]], WOOD2, 6);
  for (const [dx, dy, r] of [[-200, -470, 120], [0, -540, 150], [200, -470, 120], [-90, -420, 110], [110, -420, 110]]) oval(g, dx, dy, r, r * 0.7, GREEN1, 5);
  for (let i = 0; i < 11; i++) { const mx = -260 + i * 52, my = -430 + Math.sin(i) * 30; seg(g, [[mx, my], [mx + 8, my + 90 + (i % 3) * 30]], 9, alpha(MOSS, 0.95)); } g.restore(); }
export function grave(g, x, gy, s = 1, lines = [], o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-70, 0], [-70, -150], [-40, -190], [40, -190], [70, -150], [70, 0]], o.col || '#d8d4c8', 5); lines.forEach((l, i) => lbl(g, l, 0, -130 + i * 32, 22, GREY)); g.restore(); }
export function coffin(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-150, -60], [-110, -90], [130, -90], [160, -60], [130, -30], [-110, -30]], WOOD2, 6); if (o.flag !== false) box(g, -100, -86, 220, 18, alpha('#f3efe0', 0.9), 3, 3); g.restore(); }
export function magnolia(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.15, (g) => { sky(g, ['#cfe3e6', '#f1ecd8', '#fbf1da']); });
  layer(g, cam, 0.4, (g) => { for (let i = 0; i < 5; i++) oak(g, -200 + i * 520, gy - 60, 1.0); ground(g, gy - 60, GREEN3); });
  layer(g, cam, 0.7, (g) => { const n = o.graves ?? 8; for (let i = 0; i < n; i++) grave(g, 200 + i * 200, gy - 10, 0.8, o.names ? [] : []); });
  layer(g, cam, 0.85, (g) => { ground(g, gy + 40, '#9fb27a');
    if (o.procession) { const k = clamp(o.procession), off = -600 + k * 900; for (let i = 0; i < 8; i++) { const x = off + i * 260; picto(g, { x: x - 70, y: gy + 40, s: 1.1, pose: POSES.holdFront, facing: 1, expr: 'sad', shadow: false, items: ['greycoat', 'greykepi'], t }); coffin(g, x + 30, gy - 80, 0.7); picto(g, { x: x + 130, y: gy + 40, s: 1.1, pose: POSES.holdFront, facing: 1, expr: 'sad', shadow: false, items: ['greycoat', 'greykepi'], t }); } } });
  return { GY: gy + 40 }; }

// ---------------------------------------------------------------- props
export function coin(g, x, y, s = 1, o = {}) { const bend = o.bend ?? 1; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); glow(g, 0, 0, 200, '#ffe9a0', o.glow ?? 0.35);
  g.save(); g.scale(1, 1 - bend * 0.12); g.beginPath(); g.moveTo(-100, 0); g.quadraticCurveTo(0, -18 * bend, 100, 0); g.arc(0, 0, 100, 0, Math.PI); g.closePath(); circle(g, 0, 0, 100, GOLD); ring(g, 0, 0, 100, 8, INK); ring(g, 0, 0, 84, 4, GOLD2);
  if (bend > 0.2) { g.save(); g.fillStyle = alpha(GOLD2, 0.8); g.beginPath(); g.ellipse(18, 6, 26, 16, 0.4, 0, Math.PI * 2); g.fill(); g.restore(); seg(g, [[-60, -40], [50, 50]], 4, alpha(GOLD2, 0.7)); }
  if (o.engr) { const L = ['SHILOH', 'APRIL 6TH 1862', 'MY LIFE', 'PRESERVER', 'G.E.D.']; L.forEach((l, i) => serif(g, l, 0, -50 + i * 26, i === 1 ? 15 : 19, '#6b4a12')); }
  else { circle(g, 0, 0, 46, alpha(GOLD2, 0.35)); lbl(g, '20', 0, 6, 34, '#6b4a12'); }
  g.restore(); g.restore(); }
export function watch(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); seg(g, [[0, -110], [0, -150]], 8, GOLD2); ring(g, 0, -162, 16, 6, GOLD2); circle(g, 0, 0, 110, o.corrode ? '#9a8a5a' : GOLD); ring(g, 0, 0, 110, 8, INK); circle(g, 0, 0, 88, '#f3ecd8'); ring(g, 0, 0, 88, 4, INK);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; seg(g, [[Math.sin(a) * 74, -Math.cos(a) * 74], [Math.sin(a) * 84, -Math.cos(a) * 84]], 4, INK); }
  const h = o.h ?? 8, m = o.m ?? 23; const ma = m / 60 * Math.PI * 2, ha = (h % 12 + m / 60) / 12 * Math.PI * 2; seg(g, [[0, 0], [Math.sin(ha) * 46, -Math.cos(ha) * 46]], 9, INK); seg(g, [[0, 0], [Math.sin(ma) * 68, -Math.cos(ma) * 68]], 6, INK); circle(g, 0, 0, 8, INK);
  if (o.corrode) for (let i = 0; i < 7; i++) circle(g, Math.cos(i * 2) * 90, Math.sin(i * 2) * 90, 10, alpha('#5a7a5a', 0.7)); g.restore(); }
export function valve(g, x, y, s = 1, open = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -20, -10, 40, 70, IRON2, 5, 6); g.save(); g.rotate(open ? 0 : Math.PI / 2); box(g, -60, -24, 120, 18, RED, 5, 8); g.restore(); circle(g, 0, -16, 10, INK); if (open) lbl(g, 'OPEN', 0, -60, 26, RED); g.restore(); }
export function wrench(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -110, -10, 200, 20, STEEL2, 5, 8); g.beginPath(); g.arc(110, 0, 30, 0.6, Math.PI * 2 - 0.6); g.lineWidth = 18; g.strokeStyle = STEEL2; g.stroke(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.restore(); }
export function diverHelmet(g, hx, hy, r) { circle(g, hx, hy, r * 1.35, '#c99a3a'); ring(g, hx, hy, r * 1.35, Math.max(4, r * 0.12), INK); circle(g, hx - r * 0.2, hy, r * 0.62, '#cfe6ea'); ring(g, hx - r * 0.2, hy, r * 0.62, Math.max(3, r * 0.1), INK); for (const a of [0, 1.57, 3.14, 4.71]) circle(g, hx - r * 0.2 + Math.cos(a) * r * 0.62, hy + Math.sin(a) * r * 0.62, r * 0.09, INK); }
export function diver(g, x, gy, s = 1, t = 0, o = {}) { const pose = o.pose ? (typeof o.pose === 'string' ? POSES[o.pose] : o.pose) : POSES.reach; picto(g, { x, y: gy, s, pose, facing: o.f ?? 1, expr: 'neutral', shadow: false, items: ['greycoat'], t }); const [hx, hy] = pictoHead({ x, y: gy, s, pose, facing: o.f ?? 1 }); diverHelmet(g, hx, hy, 25 * s); seg(g, [[hx, hy - 30 * s], [hx - 40 * s, hy - 600]], 5, '#3a3a3a'); }
export function scuba(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? -1.3); picto(g, { x: 0, y: 0, s, pose: POSES[o.pose || 'reach'], facing: o.f ?? 1, expr: o.expr || 'surprised', shadow: false, items: ['glasses'], t }); g.restore();
  if (o.torch !== false) { const tx = x + (o.f ?? 1) * 160 * s, ty = y - 40 * s; g.save(); g.globalAlpha = 0.35; g.fillStyle = '#fff6d8'; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + (o.f ?? 1) * 700 * s, ty - 160 * s); g.lineTo(tx + (o.f ?? 1) * 700 * s, ty + 220 * s); g.closePath(); g.fill(); g.restore(); }
  for (let i = 0; i < 6; i++) { const u = ((t * 0.8 + i / 6) % 1); circle(g, x + 20 * s, y - 220 * s - u * 260, 6 + u * 6, alpha('#e8f6fa', 0.8 * (1 - u))); } }
export function pump(g, x, gy, s = 1, t = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -40, -200, 80, 200, '#5a6a72', 6, 8); const k = Math.sin(t * 6) * 40; seg(g, [[0, -200], [60, -240 + k]], 10, WOOD2); seg(g, [[60, -240 + k], [180, -240 - k]], 10, WOOD2); seg(g, [[40, -60], [140, -40]], 12, '#5a6a72'); for (let i = 0; i < 6; i++) { const u = ((t * 2 + i / 6) % 1); circle(g, 150 + u * 40, -40 + u * 60, 9, alpha('#bfe8f2', 0.9 * (1 - u))); } g.restore(); }
export function blueLight(g, x, y, t = 0, k = 1) { const fl = 0.8 + Math.sin(t * 9) * 0.2; glow(g, x, y, 160 * k, '#6aa8ff', 0.7 * k * fl); circle(g, x, y, 14 * k, '#cfe2ff'); }
export function telescope(g, x, y, s = 1, rot = -0.15) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, 0, -14, 160, 28, '#8a5a32', 5, 6); box(g, 150, -20, 70, 40, GOLD2, 5, 6); g.restore(); }
export function skullClay(g, x, y, s = 1, k = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -40, 120, 80, 60, WOOD2, 5, 4); oval(g, 0, 0, 100, 120, '#efe9dc', 6); circle(g, -36, -10, 22, INK); circle(g, 36, -10, 22, INK); shape(g, [[-10, 30], [10, 30], [0, 50]], INK, 0);
  if (k > 0) { g.save(); g.beginPath(); g.rect(-130, 140 - k * 280, 260, k * 280); g.clip(); oval(g, 0, 0, 108, 128, '#c98a5a', 6); circle(g, -36, -14, 14, '#fdfdfd'); circle(g, 36, -14, 14, '#fdfdfd'); circle(g, -36, -12, 6, INK); circle(g, 36, -12, 6, INK); seg(g, [[-30, 60], [30, 60]], 6, INK); oval(g, 0, -100, 110, 40, '#5a3a22', 5); g.restore(); } g.restore(); }
export function femur(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.3); g.scale(s, s); box(g, -260, -26, 520, 52, '#f3eee0', 6, 26); for (const dx of [-260, 260]) { circle(g, dx, -26, 40, '#f3eee0'); circle(g, dx, 26, 40, '#f3eee0'); ring(g, dx, -26, 40, 5, INK); ring(g, dx, 26, 40, 5, INK); } box(g, -250, -24, 500, 48, '#f3eee0', 0, 24);
  oval(g, 60, -6, 46, 22, '#d9cfb8', 4); for (let i = 0; i < 6; i++) circle(g, 50 + Math.cos(i) * 22, -6 + Math.sin(i * 2) * 10, 5, '#6f7a86'); if (o.ring) { ring(g, 60, -6, 90, 7, RED); } g.restore(); }
export function volunteers(g, x, y, s = 1, rot = -0.04) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -230, -70, 460, 140, '#efe2c0', 6, 4); serif(g, 'VOLUNTEERS', 0, 16, 56, RED); for (const dx of [-200, 200]) circle(g, dx, -50, 6, INK); g.restore(); }
export function chainHook(g, x, y1, y2, s = 1) { for (let y = y1; y < y2; y += 26 * s) { oval(g, x, y, 9 * s, 14 * s, 'rgba(0,0,0,0)', 5 * s); } }
