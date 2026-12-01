// disasters.js — "The Beer Flood and Other Disasters That Sound Fake": sets & props (locked classic palette).
// Sets: boston (North End 1919: harbour, elevated railway, wooden houses, molasses tank; opts tank, burst, wave, flood, brown, bent, dusk, drips),
// strasbourg (1518 cobbled square, timbered houses, spire; opts stage, dusk), shrine (mountain chapel of St Vitus with altar),
// erfurt (cutaway hall over a cesspit; opts collapse 0..1, alcove), classroom (1962 mission school room), kashasha (school outside, hills, road),
// thames (1858 river, Parliament on the far bank, sewer outfall; opt stink), commons (chamber with curtains; opt soak), sewers (Bazalgette tunnel cutaway),
// brewery (Horse Shoe Brewery vat hall; opts slip, burst), stgiles (slum street with cellars; opts wave, flood, wall), courtroom (wood panels, bench).
// Props: tank, molassesWave, beerWave, vat, barrel, tankard, fireboat, rivets, redShoes, ryeLoaf, laughRipple, stinkLines, pipe, bucket, pump,
// smallCoffin, teaTable, coinSack, iconRow, tzMap, timberHouse.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, ease, clamp, lerp } from '/engine/core.js';
const ACC = '#f07a1a', INK = '#141414', RED = '#d9483b', PAPER = '#f4efe4', BG = '#f7f0e2', SKY = '#f8e6bf', SKY2 = '#fbf1da', OCHRE = '#e9c98c', CREAM = '#f3e4c4',
  STONE = '#d9d1c1', MID = '#9a9488', GRASS = '#cdd79c', GRASS2 = '#b9c785', SOIL = '#b98f62', SOIL2 = '#8d6a45', WOOD = '#a0703f', MARBLE = '#ece6da', TILE = '#f2e3a6', GLASS = 'rgba(200,225,235,0.35)';
export const MOL = '#5a3418', MOL2 = '#86552c', BEER = '#d9962e', BEER2 = '#efb84e', FOAM = '#fffaf0', SEWAGE = '#8a8a4e', BRICK = '#c98a68', BRICK2 = '#b2765a';
export const C = { ACC, INK, RED, PAPER, BG, SKY, OCHRE, CREAM, STONE, MID, SOIL, SOIL2, WOOD, MOL, MOL2, BEER, BEER2, FOAM, BRICK };
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const outline = (g, P, w = 6, c = INK, close = true) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; path(g, P, close); g.stroke(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); outline(g, P, w); };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.ui, weight: 900 });
const sky = (g, top = SKY2, bot = SKY) => { const gr = g.createLinearGradient(0, -200, 0, 900); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const sun = (g, x, y, r = 70, hot = 0) => { circle(g, x, y, r * (1.6 + hot * 0.8), alpha('#ffd98a', 0.35 + hot * 0.2)); circle(g, x, y, r, hot ? '#ffc04a' : '#ffd06a'); };
const tint = (g, c, a) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha(c, a); g.fillRect(0, 0, E.W, E.H); g.restore(); };

// ---------------------------------------------------------------- waves
// a curling wave whose front is at x (moving in direction dir), body extends back 2600px. h = crest height.
function wave(g, x, gy, h, dir, t, body, hi, foam) { if (h <= 2) return; const L = 2600, wob = (u) => Math.sin(u * 0.012 + t * 3) * h * 0.05;
  g.save(); g.translate(x, gy); g.scale(dir, 1); // local: front at 0, body to the left (negative), moving right (+)
  const P = [[40, 0], [10, -h * 0.35]]; // front face
  g.beginPath(); g.moveTo(40, 0); g.bezierCurveTo(70, -h * 0.4, 40, -h * 0.95, -h * 0.2, -h); g.bezierCurveTo(-h * 0.05, -h * 1.12, h * 0.25, -h * 1.0, h * 0.32, -h * 0.82); // curl tip
  g.bezierCurveTo(h * 0.18, -h * 1.15, -h * 0.4, -h * 1.15, -h * 0.7, -h * 0.98);
  for (let u = h * 0.7; u <= L; u += 60) g.lineTo(-u, -h * 0.92 + wob(u) + Math.min(1, u / L) * h * 0.08);
  g.lineTo(-L, 0); g.closePath(); g.fillStyle = body; g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.lineJoin = 'round'; g.stroke();
  // inner highlight bands
  g.save(); g.clip(); g.strokeStyle = hi; g.lineWidth = h * 0.06; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { g.beginPath(); const yy = -h * (0.25 + k * 0.2); g.moveTo(-L, yy + wob(k * 300)); for (let u = L; u > 0; u -= 80) g.lineTo(-u, yy + Math.sin(u * 0.01 + t * 2 + k) * h * 0.03); g.stroke(); } g.restore();
  if (foam) { const r = rng(9); for (let u = -h * 0.3; u <= L; u += 34) { const yy = (u < h * 0.7 ? -h * 1.0 : -h * 0.92 + wob(u)); circle(g, -u + (r() - 0.5) * 16, yy + (r() - 0.5) * 10, 16 + r() * 18 + Math.sin(t * 6 + u) * 3, foam); }
    for (let k = 0; k < 14; k++) { const a = k / 13; circle(g, lerp(-h * 0.2, h * 0.3, a) + Math.sin(t * 8 + k) * 4, -h * (1.0 + Math.sin(a * Math.PI) * 0.12) + (r() - 0.5) * 12, 18 + r() * 14, foam); }
    for (let k = 0; k < 10; k++) { const p = ((t * 0.9 + k / 10) % 1); circle(g, 30 + p * 140, -h * 0.85 + p * p * h * 0.8, 10 * (1 - p) + 4, alpha(foam, 1 - p)); } }
  else { for (let k = 0; k < 6; k++) { const p = ((t * 0.7 + k / 6) % 1); circle(g, 50 + p * 100, -h * 0.7 + p * p * h * 0.7, 12 * (1 - p) + 4, alpha(body, 1 - p)); } }
  g.restore(); }
export const molassesWave = (g, x, gy, h, t, dir = -1) => wave(g, x, gy, h, dir, t, MOL, MOL2, null);
export const beerWave = (g, x, gy, h, t, dir = -1) => wave(g, x, gy, h, dir, t, BEER, BEER2, FOAM);
export function flood(g, gy, level, col, t, foam) { if (level <= 0) return; g.fillStyle = col; g.fillRect(-E.W, gy - level, E.W * 4, level + 400); seg(g, [[-E.W, gy - level], [E.W * 3, gy - level]], 6, INK); if (foam) for (let x = -200; x < 2200; x += 46) circle(g, x + Math.sin(t * 2 + x) * 6, gy - level, 12, foam); }

// ---------------------------------------------------------------- props
export function tank(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); const b = clamp(o.burst || 0), pk = clamp(o.paint || 0);
  const R = 250, H = 480, ry = 46, body = pk > 0 ? mixC('#b8b2a6', '#7a4f2c', pk) : '#b8b2a6', band = pk > 0 ? mixC('#9a9488', '#5e3a1f', pk) : '#9a9488';
  const jag = [[0, -H - 70], [-14, -400], [16, -300], [-12, -190], [12, -90], [0, 40]];
  const cyl = () => { g.beginPath(); g.moveTo(-R, -H); g.lineTo(-R, 0); g.ellipse(0, 0, R, ry, 0, Math.PI, 0, true); g.lineTo(R, -H); g.closePath(); g.fillStyle = body; g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
    g.save(); g.globalAlpha = 0.18; g.fillStyle = '#fff'; g.fillRect(-R + 40, -H, 50, H); g.restore();
    for (let i = 1; i < 5; i++) { const yy = -i * 96; g.strokeStyle = band; g.lineWidth = 8; g.beginPath(); g.ellipse(0, yy, R, ry, 0, 0, Math.PI); g.stroke(); for (let k = -4; k <= 4; k++) circle(g, k * 52, yy + ry * Math.sqrt(Math.max(0, 1 - (k * 52 / R) ** 2)), 5, '#6f695e'); }
    g.beginPath(); g.ellipse(0, -H, R, ry, 0, 0, Math.PI * 2); g.fillStyle = pk > 0 ? mixC('#cfc9bd', '#8a5a30', pk) : '#cfc9bd'; g.fill(); g.stroke(); };
  if (b <= 0) cyl();
  else { if (b > 0) { g.fillStyle = MOL; g.beginPath(); g.ellipse(0, -10, R * (0.8 + b), 40 + 30 * b, 0, 0, Math.PI * 2); g.fill(); g.fillRect(-R + 30, -H * (1 - b), 2 * R - 60, H * (1 - b)); }
    for (const side of [-1, 1]) { g.save(); g.translate(side * b * 170, 0); g.rotate(side * b * 0.2);
      g.beginPath(); g.moveTo(side * (R + 30), 60); g.lineTo(side * (R + 30), -H - 80); jag.forEach(([jx, jy]) => g.lineTo(jx, jy)); g.closePath(); g.save(); g.clip(); cyl(); g.restore();
      g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); jag.forEach(([jx, jy], i) => (i ? g.lineTo(jx, jy) : g.moveTo(jx, jy))); g.stroke(); g.restore(); } }
  if (o.label !== false && b < 0.3) { box(g, -150, -320, 300, 70, PAPER, 5, 6); lbl(g, o.label || 'MOLASSES', 0, -272, 38); }
  if (o.drips) for (let k = 0; k < 4; k++) { const dx = -200 + k * 120, p = ((t * 0.5 + k * 0.27) % 1); seg(g, [[dx, -200 + k * 30], [dx, -180 + k * 30 + p * 40]], 8, MOL); circle(g, dx, -170 + k * 30 + p * 140, 7, MOL); }
  g.restore(); }
const mixC = (a, b, k) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
export function rivets(g, x, y, s, k, t) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -400, -260, 800, 520, '#b8b2a6', 8, 0); for (let i = 0; i < 3; i++) seg(g, [[-400, -170 + i * 170], [400, -170 + i * 170]], 8, '#9a9488');
  for (let i = 0; i < 12; i++) { const rx = -330 + i * 60, ry = -170, pop = clamp(k * 12 - i); if (pop > 0) { const fly = pop; circle(g, rx + fly * 120 * (i % 2 ? 1 : -1), ry - fly * 200 + fly * fly * 120, 12, '#6f695e'); for (let j = 0; j < 5; j++) seg(g, [[rx, ry], [rx + Math.cos(j * 1.25) * 40 * pop, ry + Math.sin(j * 1.25) * 40 * pop]], 4, ACC); circle(g, rx, ry, 10, MOL); } else circle(g, rx, ry, 12, '#6f695e'); }
  if (k > 1.1) { const c = clamp((k - 1.1) / 0.5); seg(g, [[-60, -260], [-20, -120], [-70, 0], [-10, 120], [-50, 260 * c]], 10, INK); }
  g.restore(); }
export function vat(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); const b = clamp(o.burst || 0), slip = clamp(o.slip || 0);
  const W = 420, H = 820; // a tall tapered tun
  if (b <= 0) { shape(g, [[-W / 2, 0], [-W / 2 + 30, -H], [W / 2 - 30, -H], [W / 2, 0]], WOOD, 8); for (let i = 0; i < 9; i++) seg(g, [[-W / 2 + 20 + i * 47, -10], [-W / 2 + 36 + i * 43, -H + 10]], 3, '#7a5530');
    for (let i = 0; i < 6; i++) { const yy = -60 - i * 140, w = W / 2 - (30 * (-yy / H)) + 6; if (i === 3 && slip > 0) { const dy = slip * 140; g.save(); g.translate(0, dy); g.rotate(slip * 0.08); seg(g, [[-w, yy], [w, yy]], 16, '#4a4a4a'); g.restore(); } else seg(g, [[-w, yy], [w, yy]], 16, '#4a4a4a'); }
    if (o.label) { box(g, -110, -H - 70, 220, 56, PAPER, 5, 6); lbl(g, o.label, 0, -H - 30, 32); } }
  else { // burst: staves fly outward, hoops spin away
    const r = rng(3); for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.22, d = ease.out(b) * (300 + r() * 300); g.save(); g.translate(Math.cos(a) * d * 1.4 + (i - 4) * 40, -H / 2 + Math.sin(a) * d * 0.6 + b * b * 200); g.rotate((i - 4) * 0.5 * b + r() * b); box(g, -22, -H / 2, 44, H * 0.9, WOOD, 5, 4); g.restore(); }
    for (let i = 0; i < 4; i++) { const d = ease.out(b) * (400 + i * 120); g.save(); g.translate((i % 2 ? 1 : -1) * d, -H * 0.6 - d * 0.5 + b * b * 300); g.rotate(b * 6 + i); g.strokeStyle = '#4a4a4a'; g.lineWidth = 16; g.beginPath(); g.ellipse(0, 0, 150, 40, 0, 0, Math.PI * 2); g.stroke(); g.restore(); } }
  g.restore(); }
export function barrel(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.beginPath(); g.ellipse(0, 0, 70, 90, 0, 0, Math.PI * 2); g.fillStyle = WOOD; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); for (const yy of [-50, 50]) seg(g, [[-62, yy], [62, yy]], 10, '#4a4a4a'); g.restore(); }
export function tankard(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -26, -40, 52, 70, '#a7aeb3', 5, 6); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(30, -6, 18, -1.3, 1.3); g.stroke(); circle(g, -14, -44, 14, FOAM); circle(g, 4, -48, 16, FOAM); circle(g, 18, -42, 12, FOAM); g.restore(); }
export function fireboat(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.f || 1), s); shape(g, [[-260, -60], [260, -60], [220, 20], [-230, 20]], '#b03a3a', 7); box(g, -120, -170, 200, 110, PAPER, 6, 6); seg(g, [[60, -170], [60, -260]], 14, INK);
  if (o.spray) { for (let k = 0; k < 14; k++) { const p = ((t * 1.2 + k / 14) % 1); circle(g, -40 - p * 700, -200 - Math.sin(p * Math.PI) * 220 + p * 200, 10 + p * 8, alpha('#a9c8d6', 1 - p * 0.6)); } } g.restore(); }
export function redShoes(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); for (const dx of [-40, 40]) { g.beginPath(); g.ellipse(dx, 0, 34, 18, 0, 0, Math.PI * 2); g.fillStyle = RED; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); rr(g, dx - 30, -26, 30, 26, 8); g.fill(); g.stroke(); } g.restore(); }
export function ryeLoaf(g, x, y, s = 1, mould = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.ellipse(0, 0, 150, 80, 0, 0, Math.PI * 2); g.fillStyle = '#b07a42'; g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); for (let i = 0; i < 4; i++) seg(g, [[-80 + i * 50, -40], [-60 + i * 50, 20]], 6, '#7a4f25');
  if (mould > 0) { const r = rng(2); for (let i = 0; i < 12; i++) circle(g, (r() - 0.5) * 220, (r() - 0.5) * 100, (8 + r() * 14) * mould, '#6f8a4c'); } g.restore(); }
export function laughRipple(g, x, y, t, k = 1, col = ACC) { for (let i = 0; i < 4; i++) { const p = ((t * 0.6 + i / 4) % 1); g.save(); g.globalAlpha = (1 - p) * k; g.strokeStyle = col; g.lineWidth = 10; g.beginPath(); g.arc(x, y, 40 + p * 260 * k, -2.6, -0.5); g.stroke(); g.beginPath(); g.arc(x, y, 40 + p * 260 * k, 0.5, 2.6); g.stroke(); g.restore(); }
  for (let i = 0; i < 3; i++) { const p = ((t * 0.8 + i / 3) % 1); g.save(); g.globalAlpha = (1 - p) * k; text(g, 'HA', x - 120 + i * 120, y - 120 - p * 120, { size: 44, color: col, font: FONTS.ui, weight: 900 }); g.restore(); } }
export function stinkLines(g, x, y, t, k = 1, w = 600, col = '#8aa04a') { for (let i = 0; i < 7; i++) { const xx = x - w / 2 + i * (w / 6), p = ((t * 0.35 + i * 0.37) % 1); g.save(); g.globalAlpha = k * Math.sin(p * Math.PI); g.strokeStyle = col; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); for (let u = 0; u <= 1; u += 0.05) { const yy = y - p * 120 - u * 200, xo = Math.sin(u * 9 + t * 2 + i) * 18; u ? g.lineTo(xx + xo, yy) : g.moveTo(xx + xo, yy); } g.stroke(); g.restore(); } }
export function pipe(g, x, y, s = 1, t = 0, flow = 1, col = SEWAGE) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -140, -50, 160, 100, '#9a9488', 7, 4); ring(g, 20, 0, 50, 10, INK);
  if (flow > 0) { g.fillStyle = col; g.beginPath(); g.moveTo(20, -40); g.quadraticCurveTo(120, -40, 150, 260); g.lineTo(90, 260); g.quadraticCurveTo(80, 40, 20, 40); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); for (let k = 0; k < 5; k++) { const p = ((t + k / 5) % 1); circle(g, 60 + p * 70, -10 + p * 250, 9, alpha('#5f5f30', 1 - p)); } } g.restore(); }
export function bucket(g, x, gy, s = 1, col = '#e6ecd6') { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-60, -110], [60, -110], [46, 0], [-46, 0]], '#9aa3a8', 6); g.fillStyle = col; g.fillRect(-56, -104, 112, 16); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(0, -110, 60, Math.PI, 0); g.stroke(); g.restore(); }
export function pump(g, x, gy, s = 1, germ = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -50, -320, 100, 320, '#4a4a4a', 6, 8); seg(g, [[0, -300], [120, -380]], 14, '#4a4a4a'); seg(g, [[-50, -220], [-130, -200], [-130, -170]], 18, '#4a4a4a');
  if (germ > 0) { const k = ease.outBack(clamp(germ)); g.save(); g.translate(-130, -90); g.scale(k, k); circle(g, 0, 0, 46, '#9fc26a'); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; seg(g, [[Math.cos(a) * 46, Math.sin(a) * 46], [Math.cos(a) * 66, Math.sin(a) * 66]], 6, '#7a9a48'); } ring(g, 0, 0, 46, 5, INK); circle(g, -14, -6, 7, INK); circle(g, 14, -6, 7, INK); seg(g, [[-14, 18], [14, 14]], 5, INK); g.restore(); } g.restore(); }
export function smallCoffin(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-110, -20], [-80, -40], [110, -32], [116, 0], [110, 18], [-80, 24], [-110, 10]], WOOD, 6); g.restore(); }
export function teaTable(g, x, gy, s = 1, tip = 0) { g.save(); g.translate(x, gy); g.scale(s, s); g.save(); g.rotate(tip * 0.5); box(g, -140, -180, 280, 24, WOOD, 6, 4); seg(g, [[-110, -156], [-110, 0]], 10, WOOD); seg(g, [[110, -156], [110, 0]], 10, WOOD);
  box(g, -60, -232, 60, 52, PAPER, 5, 10); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(6, -206, 16, -1.2, 1.2); g.stroke(); box(g, 40, -214, 70, 34, PAPER, 5, 14); g.restore(); g.restore(); }
export function coinSack(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-90, 80); g.quadraticCurveTo(-120, -40, -40, -70); g.lineTo(40, -70); g.quadraticCurveTo(120, -40, 90, 80); g.closePath(); g.fillStyle = '#d8c39a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); seg(g, [[-50, -70], [50, -70]], 12, SOIL2); lbl(g, '£', 0, 30, 90, SOIL2); g.restore(); }
// row of story icons; ks = keys, k = array of reveal values, cross = indexes struck through
export function storyIcon(g, k, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  switch (k) {
    case 'flame': g.fillStyle = ACC; g.beginPath(); g.moveTo(0, 70); g.bezierCurveTo(-80, 40, -50, -30, 0, -80); g.bezierCurveTo(10, -30, 70, -10, 50, 40); g.quadraticCurveTo(40, 70, 0, 70); g.fill(); g.fillStyle = '#ffd06a'; g.beginPath(); g.ellipse(0, 36, 22, 30, 0, 0, Math.PI * 2); g.fill(); break;
    case 'storm': for (const [dx, r] of [[-40, 40], [10, 52], [55, 36]]) circle(g, dx, -10, r, MID); g.fillStyle = MID; g.fillRect(-80, -10, 170, 40); poly(g, [[0, 30], [-20, 80], [6, 70], [-6, 110], [30, 50], [8, 58], [20, 30]], '#ffd06a'); break;
    case 'sword': seg(g, [[-60, 70], [60, -70]], 14, '#9aa3a8'); seg(g, [[-50, 30], [-20, 60]], 12, WOOD); seg(g, [[-70, 80], [-50, 60]], 14, WOOD); break;
    case 'tank': tank(g, 0, 80, 0.26, t, { label: false }); break;
    case 'dance': redShoes(g, 0, 40, 0.9); seg(g, [[-60, -40], [-30, -70]], 6, INK); seg(g, [[40, -50], [70, -20]], 6, INK); break;
    case 'floor': for (let i = 0; i < 4; i++) { g.save(); g.translate(-75 + i * 50, (i % 2 ? 10 : -10)); g.rotate((i - 1.5) * 0.25); box(g, -22, -70, 44, 140, WOOD, 5, 3); g.restore(); } break;
    case 'laugh': circle(g, 0, 0, 70, '#ffd06a'); ring(g, 0, 0, 70, 6, INK); g.strokeStyle = INK; g.lineWidth = 6; for (const dx of [-24, 24]) { g.beginPath(); g.arc(dx, -14, 12, Math.PI, 0); g.stroke(); } g.beginPath(); g.moveTo(-36, 12); g.quadraticCurveTo(0, 60, 36, 12); g.closePath(); g.fillStyle = INK; g.fill(); break;
    case 'stink': stinkLines(g, 0, 70, t, 1, 140); break;
    case 'vat': vat(g, 0, 80, 0.18, t, {}); break;
  } g.restore(); }
export function iconRow(g, t, keys, ks, o = {}) { const n = keys.length, gap = o.gap || 280, x0 = 960 - (n - 1) * gap / 2, y = o.y ?? 540;
  keys.forEach((k, i) => { const v = clamp(ks[i] ?? 1); if (v <= 0) return; g.save(); g.translate(x0 + i * gap, y); g.scale(ease.outBack(v), ease.outBack(v)); rr(g, -110, -110, 220, 220, 28); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); storyIcon(g, k, 0, 0, 1, t);
    const xk = o.cross && o.cross[i] != null ? clamp(o.cross[i]) : 0; if (xk > 0) { seg(g, [[-90, -90], [-90 + 180 * clamp(xk * 2), -90 + 180 * clamp(xk * 2)]], 16, RED); if (xk > 0.5) seg(g, [[90, -90], [90 - 180 * clamp(xk * 2 - 1), -90 + 180 * clamp(xk * 2 - 1)]], 16, RED); }
    if (o.labels && o.labels[i]) lbl(g, o.labels[i], 0, 150, 28); g.restore(); }); }
// Tanganyika / Lake Victoria map card with spreading dots: spots [[x,y,k,label]]
export function tzMap(g, t, spots = [], o = {}) { all(g, '#eef1e4'); g.fillStyle = '#cfe0e6'; g.beginPath(); g.ellipse(980, 330, 330, 240, 0.1, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); lbl(g, 'LAKE VICTORIA', 980, 330, 40, '#5f7f8c');
  shape(g, [[1180, 560], [1250, 600], [1240, 720], [1150, 820], [1060, 800], [1100, 680]], GRASS, 0); g.fillStyle = alpha(GRASS2, 0.5); g.fillRect(0, 600, 1920, 480); seg(g, [[0, 600], [700, 590], [1050, 600], [1920, 620]], 4, MID);
  lbl(g, 'UGANDA', 600, 120, 34, MID); lbl(g, 'TANGANYIKA', 960, 900, 46, MID); lbl(g, o.region || 'BUKOBA DISTRICT', 520, 680, 30, MID);
  spots.forEach(([x, y, k, l]) => { const v = clamp(k); if (v <= 0) return; ring(g, x, y, 20 + ((t * 40) % 50), 5, alpha(ACC, 1 - ((t * 40) % 50) / 50)); circle(g, x, y, 22 * ease.outBack(v), ACC); ring(g, x, y, 22 * ease.outBack(v), 5, INK); if (l) { const w = l.length * 20 + 40; rr(g, x - w / 2, y + 34, w, 50, 10); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); lbl(g, l, x, y + 70, 28); } }); }
export function timberHouse(g, x, gy, w = 300, h = 420, s = 1, col = CREAM, seed = 1) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -w / 2, -h, w, h, col, 7, 0); shape(g, [[-w / 2 - 20, -h], [0, -h - w * 0.55], [w / 2 + 20, -h]], '#b9654a', 7);
  for (let i = 1; i < 3; i++) seg(g, [[-w / 2, -h * i / 3], [w / 2, -h * i / 3]], 10, '#6d4a2e'); seg(g, [[-w / 2, -h], [-w / 2 + w * 0.3, -h * 2 / 3]], 8, '#6d4a2e'); seg(g, [[w / 2, -h], [w / 2 - w * 0.3, -h * 2 / 3]], 8, '#6d4a2e');
  for (const dx of [-w / 4, w / 4]) box(g, dx - 26, -h * 0.58, 52, 62, '#cfe0e6', 5, 4); box(g, -34, -110, 68, 110, '#6d4a2e', 5, 30); g.restore(); }

// ---------------------------------------------------------------- sets (each returns { GY })
const ground = (g, gy, c1 = '#d8ccb2', line = true) => { g.fillStyle = c1; g.fillRect(-E.W, gy, E.W * 3, E.H); if (line) seg(g, [[-E.W, gy], [E.W * 2, gy]], 7, INK); };
const cobbles = (g, gy) => { ground(g, gy, '#d9cdb4'); g.strokeStyle = alpha('#9a8f78', 0.6); g.lineWidth = 3; for (let row = 0; row < 6; row++) for (let i = -2; i < 30; i++) { g.beginPath(); g.ellipse(i * 90 + (row % 2) * 45, gy + 24 + row * 38, 38, 14, 0, 0, Math.PI * 2); g.stroke(); } };
const woodHouse = (g, x, gy, w, h, col) => { box(g, x - w / 2, gy - h, w, h, col, 7, 0); for (let y = gy - h + 30; y < gy; y += 30) seg(g, [[x - w / 2, y], [x + w / 2, y]], 2, alpha(INK, 0.25)); for (const dx of [-w / 4, w / 4]) for (const dy of [0.3, 0.62]) box(g, x + dx - 24, gy - h * (1 - dy) - 30, 48, 60, '#cfe0e6', 5, 3); shape(g, [[x - w / 2 - 14, gy - h], [x + w / 2 + 14, gy - h], [x + w / 2, gy - h - 30], [x - w / 2, gy - h - 30]], '#6f695e', 6); };
export function boston(g, t, cam, o = {}) { const gy = E.H * 0.8, dusk = o.dusk;
  layer(g, cam, 0.2, (g) => { dusk ? sky(g, '#f1d9c4', '#e9b98f') : sky(g); sun(g, 300, 190, 60); g.fillStyle = o.brown ? '#7a5a3a' : '#a9c8d6'; g.fillRect(-E.W, 470, E.W * 4, 140); seg(g, [[-E.W, 470], [E.W * 3, 470]], 5, INK); for (let x = -200; x < 2200; x += 260) seg(g, [[x, 520], [x + 80, 520]], 4, o.brown ? '#5a3418' : '#e8f1f4'); });
  layer(g, cam, 0.55, (g) => { // elevated railway
    const bent = clamp(o.bent || 0); for (let x = -100; x < 2200; x += 260) { const kink = bent * Math.max(0, 1 - Math.abs(x - 1100) / 400); seg(g, [[x, gy - 40], [x + kink * 120, gy - 380 + kink * 140]], 18, '#5f5a52'); }
    g.strokeStyle = '#5f5a52'; g.lineWidth = 34; g.beginPath(); for (let x = -200; x <= 2300; x += 50) { const kink = bent * Math.max(0, 1 - Math.abs(x - 1100) / 400); const yy = gy - 400 + kink * 160; x === -200 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    for (const [x, w, h, c] of [[150, 260, 330, '#e3c9a0'], [470, 220, 280, CREAM], [760, 240, 360, '#d9b48a']]) woodHouse(g, x, gy, w, h, c);
    if (o.tank !== false) tank(g, o.tankX ?? 1480, gy, o.tankS ?? 0.95, t, { burst: o.burst, drips: o.drips, label: o.label, paint: o.paint }); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#d3c4a6'); for (let x = -100; x < 2200; x += 200) seg(g, [[x, gy + 60], [x + 120, gy + 60]], 4, '#b9a886');
    if (o.wave != null && o.wave > 0) { const fx = lerp(o.w0 ?? 1300, o.w1 ?? -300, clamp(o.wave)); molassesWave(g, fx, gy + 6, o.wh ?? 420, t, -1); }
    if (o.flood) flood(g, gy + 20, o.flood, MOL, t); if (o.boat) fireboat(g, o.boat, 520, 0.6, t, { spray: 1, f: 1 }); });
  if (dusk) tint(g, '#b06a3a', 0.1);
  return { GY: gy }; }
export function strasbourg(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.2, (g) => { o.dusk ? sky(g, '#f3d9bf', '#efbd8c') : sky(g, '#fbf1da', '#f8e0b0'); sun(g, 1650, 170, 64, 1); shape(g, [[1180, 560], [1180, 220], [1230, 60], [1280, 220], [1280, 560]], '#e3c1a6', 6); seg(g, [[1230, 60], [1230, 10]], 6, INK); });
  layer(g, cam, 0.55, (g) => { const r = [[120, 300, 440, CREAM], [440, 280, 400, '#f1d6b4'], [760, 300, 460, CREAM], [1500, 300, 420, '#f1d6b4'], [1820, 280, 450, CREAM]]; r.forEach(([x, w, h, c], i) => timberHouse(g, x, gy - 30, w, h, 1, c, i)); });
  layer(g, cam, 0.85, (g) => { cobbles(g, gy); if (o.stage) { box(g, 1150, gy - 120, 620, 120, WOOD, 7, 4); for (let i = 0; i < 6; i++) seg(g, [[1170 + i * 110, gy - 120], [1170 + i * 110, gy]], 4, '#7a5530'); } });
  if (o.dusk) tint(g, '#7a4a8a', 0.12);
  return { GY: gy }; }
export function shrine(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.2, (g) => { sky(g, '#f8f1df', '#f3dcb0'); for (const [x, h] of [[200, 420], [800, 520], [1500, 460]]) shape(g, [[x - 420, 700], [x, 700 - h], [x + 420, 700]], '#c5c9b0', 6); });
  layer(g, cam, 0.6, (g) => { box(g, 1180, gy - 380, 480, 380, PAPER, 7, 0); shape(g, [[1150, gy - 380], [1420, gy - 560], [1690, gy - 380]], '#b9654a', 7); seg(g, [[1420, gy - 560], [1420, gy - 640]], 7, INK); seg(g, [[1390, gy - 610], [1450, gy - 610]], 7, INK);
    box(g, 1330, gy - 240, 180, 240, '#6d4a2e', 6, 90); box(g, 1250, gy - 140, 340, 30, STONE, 5, 4); lbl(g, 'ST VITUS', 1420, gy - 420, 30); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, GRASS); });
  return { GY: gy }; }
// Erfurt cutaway: room floor at fy; pit below. collapse 0..1 drops the floor planks.
export function erfurt(g, t, cam, o = {}) { const fy = 600, k = clamp(o.collapse || 0);
  layer(g, cam, 0.9, (g) => { all(g, '#efe3c8');
    box(g, 120, 120, 1680, fy - 120, '#e9d9b6', 0, 0); for (let i = 0; i < 4; i++) { const x = 300 + i * 360; g.fillStyle = alpha('#000', 0.1); g.beginPath(); g.moveTo(x, fy - 60); g.lineTo(x, 300); g.arc(x + 60, 300, 60, Math.PI, 0); g.lineTo(x + 120, fy - 60); g.fill(); }
    // window alcove (right wall)
    box(g, 1560, 250, 220, 300, '#d8c8a2', 7, 0); g.fillStyle = '#cfe0e6'; g.beginPath(); g.moveTo(1600, 470); g.lineTo(1600, 330); g.arc(1670, 330, 70, Math.PI, 0); g.lineTo(1740, 470); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); box(g, 1560, 470, 220, 40, STONE, 6, 2);
    // pit
    g.fillStyle = '#d7c49c'; g.fillRect(120, fy, 1680, 480); g.fillStyle = '#7a5a30'; g.fillRect(160, fy + 170, 1600, 400); g.fillStyle = '#6a4d26'; for (let i = 0; i < 12; i++) circle(g, 200 + i * 140 + Math.sin(t + i) * 10, fy + 175, 30, '#6a4d26'); seg(g, [[160, fy + 170], [1760, fy + 170]], 5, INK);
    stinkLines(g, 960, fy + 160, t, 0.5 + k * 0.5, 1300, '#9a9a52');
    // walls
    box(g, 60, 80, 70, 1100, STONE, 7, 0); box(g, 1790, 80, 70, 1100, STONE, 7, 0); box(g, 60, 60, 1800, 60, STONE, 7, 0); lbl(g, 'LATRINE PIT', 1500, fy + 300, 34, '#f4e6c8');
    // floor planks
    for (let i = 0; i < 11; i++) { const x0 = 130 + i * 152, d = clamp(k * 1.6 - (Math.abs(i - 5) * 0.08)); g.save(); g.translate(x0 + 76, fy + d * d * 420); g.rotate((i - 5) * 0.14 * d); box(g, -76, -12, 152, 26, WOOD, 5, 2); g.restore(); }
    for (let i = 0; i < 6; i++) { const d = clamp(k * 1.4 - 0.1); g.save(); g.translate(240 + i * 290, fy + 40 + d * 300); g.rotate(d * (i % 2 ? 0.6 : -0.5)); box(g, -14, -14, 28, 28, '#7a5530', 4, 2); g.restore(); }
  });
  return { GY: fy }; }
export function classroom(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.5, (g) => { all(g, '#f2e7cf'); g.fillStyle = '#e4d3ad'; g.fillRect(-E.W, gy - 220, E.W * 3, 220); box(g, 420, 170, 760, 380, '#3f5a4a', 10, 6); lbl(g, '1962', 520, 230, 40, '#e8efe4'); for (let i = 0; i < 3; i++) seg(g, [[480, 300 + i * 70], [1000 - i * 120, 300 + i * 70]], 6, '#dfe8df');
    for (const x of [1350, 1650]) { box(g, x, 180, 220, 260, '#cfe0e6', 7, 4); sun(g, x + 110, 260, 30); seg(g, [[x + 110, 180], [x + 110, 440]], 5, INK); } });
  layer(g, cam, 0.9, (g) => { ground(g, gy, '#cdb48a'); });
  return { GY: gy, fg: o.desks === false ? null : (g) => { for (const x of o.desks || [520, 960, 1400]) { box(g, x - 150, gy - 60, 300, 30, WOOD, 6, 4); seg(g, [[x - 120, gy - 30], [x - 120, gy + 120]], 10, WOOD); seg(g, [[x + 120, gy - 30], [x + 120, gy + 120]], 10, WOOD); } } }; }
export function kashasha(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.2, (g) => { sky(g, '#fbf1da', '#f6d9a0'); sun(g, 1550, 200, 70, 1); for (const [x, h] of [[200, 200], [700, 260], [1300, 220], [1900, 240]]) { g.fillStyle = '#b9c785'; g.beginPath(); g.ellipse(x, 640, 420, h, 0, Math.PI, Math.PI * 2); g.fill(); } });
  layer(g, cam, 0.55, (g) => { if (o.school !== false) { box(g, 300, gy - 300, 700, 300, '#f3e4c4', 7, 0); shape(g, [[270, gy - 300], [650, gy - 450], [1030, gy - 300]], '#b9654a', 7); for (let i = 0; i < 4; i++) box(g, 350 + i * 160, gy - 230, 90, 90, '#cfe0e6', 5, 4); box(g, 610, gy - 140, 80, 140, '#6d4a2e', 5, 4); lbl(g, o.sign || 'GIRLS’ SCHOOL', 650, gy - 330, 28); }
    for (const x of [1300, 1700]) { seg(g, [[x, gy], [x, gy - 260]], 16, WOOD); circle(g, x, gy - 320, 100, '#8fa65a'); ring(g, x, gy - 320, 100, 6, INK); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#d9a878'); g.fillStyle = '#c99268'; g.beginPath(); g.moveTo(-200, E.H); g.lineTo(900, gy); g.lineTo(1100, gy); g.lineTo(2200, E.H); g.fill(); if (o.gate) { const c = clamp(o.gate); for (const s2 of [-1, 1]) { g.save(); g.translate(1000 + s2 * 180, gy); g.scale(s2, 1); box(g, 0, -200, -180 * c, 200, alpha(WOOD, 0.9), 6, 2); g.restore(); } } });
  return { GY: gy }; }
export function thames(g, t, cam, o = {}) { const gy = E.H * 0.8, st = o.stink ?? 1;
  layer(g, cam, 0.2, (g) => { sky(g, '#fbe9c4', '#f6c88a'); sun(g, 1650, 170, 80, 1);
    // Parliament on the far bank
    g.save(); g.translate(0, 70); box(g, 200, 300, 1100, 170, CREAM, 6, 0); for (let i = 0; i < 18; i++) { seg(g, [[230 + i * 60, 300], [230 + i * 60, 260]], 8, INK); } box(g, 1220, 70, 120, 400, CREAM, 6, 0); shape(g, [[1210, 70], [1280, -40], [1350, 70]], '#6f695e', 6); circle(g, 1280, 140, 40, '#fff'); ring(g, 1280, 140, 40, 5, INK); seg(g, [[1280, 140], [1280, 112]], 4, INK); seg(g, [[1280, 140], [1300, 140]], 4, INK);
    box(g, 120, 180, 150, 290, CREAM, 6, 0); for (let i = 0; i < 4; i++) box(g, 120 + i * 40, 160, 30, 26, CREAM, 4, 0); g.restore();
    g.fillStyle = '#9a9a5e'; g.fillRect(-E.W, 540, E.W * 4, 200); seg(g, [[-E.W, 540], [E.W * 3, 540]], 5, INK); for (let x = -200; x < 2200; x += 160) circle(g, x + Math.sin(t + x) * 10, 600 + (x % 3) * 30, 10, '#7a7a44');
    stinkLines(g, 960, 560, t, st, 1700); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#cbb995'); box(g, -100, gy - 140, 2200, 140, STONE, 7, 0); for (let x = -80; x < 2200; x += 120) seg(g, [[x, gy - 140], [x, gy]], 3, MID); if (o.pipe !== false) pipe(g, o.pipeX ?? 520, gy - 200, 1.3, t, 1); });
  return { GY: gy }; }
export function commons(g, t, cam, o = {}) { const gy = E.H * 0.8, sk = clamp(o.soak || 0);
  layer(g, cam, 0.5, (g) => { all(g, '#ead9b6'); for (let i = 0; i < 4; i++) { const x = 160 + i * 460; box(g, x, 140, 240, 420, '#f8edd2', 7, 0); g.fillStyle = '#cfe0e6'; g.fillRect(x + 20, 160, 200, 380);
      for (const s2 of [0, 1]) { const cx = x + (s2 ? 170 : 0); g.save(); shape(g, [[cx, 130], [cx + 70, 130], [cx + 60, 570], [cx + 6, 570]], sk > 0 ? lerp(0, 1, sk) > 0.5 ? '#b9c99a' : '#a03a3a' : '#a03a3a', 5); if (sk > 0) { for (let d = 0; d < 3; d++) { const p = ((t * 0.8 + d / 3 + s2 * 0.2) % 1); circle(g, cx + 35, 570 + p * 140, 8, alpha('#cfe0b0', 1 - p)); } } g.restore(); } }
    stinkLines(g, 960, 520, t, o.stink ?? 0.8, 1600); });
  layer(g, cam, 0.9, (g) => { ground(g, gy, '#8a6a4a'); });
  return { GY: gy, fg: o.benches === false ? null : (g) => { for (const y of [gy - 20, gy + 70]) { box(g, -100, y, 2200, 60, '#4f7a52', 6, 6); } } }; }
export function sewers(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.9, (g) => { all(g, '#e9dcc0'); g.fillStyle = '#cbb995'; g.fillRect(-E.W, 0, E.W * 3, 280); seg(g, [[-E.W, 280], [E.W * 3, 280]], 7, INK); for (let i = 0; i < 8; i++) box(g, 100 + i * 230, 180, 140, 100, '#f3e4c4', 5, 0); lbl(g, 'LONDON', 960, 130, 40, MID);
    const k = clamp(o.build ?? 1); for (const [cx, cy, r] of [[620, 640, 240], [1380, 700, 170]]) { if (k <= 0) continue; g.save(); g.beginPath(); g.rect(0, 0, lerp(-200, 2200, k), 1200); g.clip(); circle(g, cx, cy, r + 40, BRICK); ring(g, cx, cy, r + 40, 7, INK); for (let a = 0; a < 24; a++) seg(g, [[cx + Math.cos(a * 0.26) * r, cy + Math.sin(a * 0.26) * r], [cx + Math.cos(a * 0.26) * (r + 40), cy + Math.sin(a * 0.26) * (r + 40)]], 3, BRICK2); circle(g, cx, cy, r, '#6f5a3c'); g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip(); g.fillStyle = '#8a7a4a'; g.fillRect(cx - r, cy + r * 0.3, r * 2, r); for (let j = 0; j < 6; j++) { const p = ((t * 0.5 + j / 6) % 1); circle(g, cx - r + p * 2 * r, cy + r * 0.38, 8, '#5f5030'); } g.restore(); ring(g, cx, cy, r, 6, INK); g.restore(); }
    if (k > 0.5) { g.save(); g.setLineDash([24, 18]); seg(g, [[200, 640], [1800, 700]], 8, ACC); g.restore(); poly(g, [[1800, 670], [1860, 700], [1800, 730]], ACC); lbl(g, 'AWAY FROM THE CITY', 1500, 980, 36); } });
  return { GY: gy }; }
export function brewery(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, BRICK); g.strokeStyle = alpha(BRICK2, 0.8); g.lineWidth = 3; for (let y = 0; y < gy; y += 40) { seg(g, [[-E.W, y], [E.W * 3, y]], 3, BRICK2); for (let x = (y / 40) % 2 ? -40 : 0; x < 2200; x += 80) seg(g, [[x, y], [x, y + 40]], 3, BRICK2); }
    for (const x of [200, 1600]) { box(g, x, 120, 180, 260, '#f8e6bf', 7, 90); }
    lbl(g, o.sign || 'HORSE SHOE BREWERY', 960, 70, 44, PAPER); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#9a8a6a'); for (const x of o.barrels || [260, 380, 1560, 1680]) barrel(g, x, gy - 88, 0.95); if (o.vat !== false) vat(g, o.vatX ?? 960, gy, o.vatS ?? 0.95, t, { slip: o.slip, burst: o.burst, label: o.label });
    if (o.flood) flood(g, gy, o.flood, BEER, t, FOAM); });
  return { GY: gy }; }
export function stgiles(g, t, cam, o = {}) { const gy = E.H * 0.62; // street raised so cellars show below
  layer(g, cam, 0.25, (g) => { sky(g, '#f4ecdc', '#ecd9b6'); if (o.vatwall !== false) { box(g, 1500, gy - 560, 520, 560, BRICK, 7, 0); lbl(g, 'MEUX & CO', 1760, gy - 470, 38, PAPER); } });
  layer(g, cam, 0.6, (g) => { for (const [x, w, h, c] of [[160, 300, 420, '#e0cfb0'], [480, 280, 470, '#d6c1a0'], [800, 300, 400, '#e6d6b8'], [1140, 320, 450, '#d9c6a4']]) { box(g, x - w / 2, gy - h, w, h, c, 7, 0); for (const dx of [-w / 4, w / 4]) for (const dy of [0.25, 0.6]) box(g, x + dx - 26, gy - h * (1 - dy) - 30, 52, 64, '#cfe0e6', 5, 3); box(g, x - 34, gy - 120, 68, 120, '#6d4a2e', 5, 4); shape(g, [[x - w / 2 - 10, gy - h], [x + w / 2 + 10, gy - h], [x + w / 2 - 20, gy - h - 40], [x - w / 2 + 20, gy - h - 40]], '#7a6a5a', 6); }
    if (o.wallfall) { const k = clamp(o.wallfall); for (let i = 0; i < 10; i++) { const r = rng(i + 3); g.save(); g.translate(1500 + r() * 500 - k * r() * 500, gy - 500 + r() * 400 + k * k * 500); g.rotate(k * (r() - 0.5) * 4); box(g, -40, -24, 80, 48, BRICK, 5, 2); g.restore(); } } });
  layer(g, cam, 0.85, (g) => { // street + cellar cutaway
    g.fillStyle = '#cbb995'; g.fillRect(-E.W, gy, E.W * 3, 40); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); g.fillStyle = '#b39f78'; g.fillRect(-E.W, gy + 40, E.W * 3, 600);
    for (const x of [200, 760, 1260]) { box(g, x - 180, gy + 90, 360, 250, '#e9dcc0', 7, 0); seg(g, [[x + 120, gy + 40], [x + 60, gy + 90]], 0); for (let i = 0; i < 5; i++) seg(g, [[x + 150 - i * 24, gy + 40 + i * 12], [x + 180 - i * 24, gy + 40 + i * 12]], 6, '#7a6a5a'); }
    if (o.flood) { g.save(); g.beginPath(); for (const x of [200, 760, 1260]) g.rect(x - 180, gy + 90, 360, 250); g.clip(); g.fillStyle = BEER; g.fillRect(-200, gy + 340 - o.flood, 2400, o.flood + 10); for (let x = -200; x < 2200; x += 40) circle(g, x, gy + 340 - o.flood, 10, FOAM); g.restore(); }
    if (o.wave != null && o.wave > 0) beerWave(g, lerp(o.w0 ?? 1700, o.w1 ?? -400, clamp(o.wave)), gy, o.wh ?? 360, t, -1);
    if (o.street) flood(g, gy, o.street, BEER, t, FOAM); });
  return { GY: gy }; }
export function courtroom(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.5, (g) => { all(g, '#dcc29a'); for (let x = -200; x < 2200; x += 180) box(g, x, 80, 160, 560, '#c9a878', 5, 0); box(g, 760, 260, 400, 380, '#8a5a32', 8, 6); box(g, 720, 220, 480, 60, '#6d4424', 7, 4); if (o.sign) lbl(g, o.sign, 960, 170, 40); });
  layer(g, cam, 0.9, (g) => { ground(g, gy, '#a07a52'); });
  return { GY: gy }; }
// helper for a figure's hand position (pose from POSES): returns [x, y] in world coordinates
export const handAt = (pose, x, y, s, f = 1, back = false) => { const h = back ? pose.hB : pose.hF; return [x + h[0] * f * s, y + h[1] * s]; };
