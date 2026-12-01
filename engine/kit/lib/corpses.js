// corpses.js — "Famous Corpses That Went Missing": sets & props (light, warm palette).
// Sets: churchyard (sunny Viennese churchyard, ochre wall, graves; opts grave:x, open, night), church (Santa Croce marble nave, tomb niche),
// hall (Westminster Hall with the head on a pole; opts pole, fall, storm), lakeside (Swiss village cemetery above Lake Geneva; opts grave, open),
// cornfield, hospital (pale yellow tiled corridor), highway (desert road), farm (New Rochelle farm, walnut tree, grave), auction (sale room),
// recoleta (cutaway of the Duarte tomb: trapdoors + steel; opt reveal 0..1), milan (Italian cemetery with cypresses; opt stone label).
// Props: skull, grave, coffin, phrenoHead, fingerEgg, vase, headPole, gallows, phoneBox, buick, jar, brainCubes, ciderBox, cooler,
// gravestones (row of seven with silhouettes / question marks), crate, pamphlet, routeCard, wigHair.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, ease, clamp, lerp } from '/engine/core.js';
const ACC = '#f07a1a', INK = '#141414', PAPER = '#f4efe4', BG = '#f7f0e2', SKY = '#f8e6bf', SKY2 = '#fbf1da', OCHRE = '#e9c98c', CREAM = '#f3e4c4',
  STONE = '#d9d1c1', MID = '#9a9488', GRASS = '#cdd79c', GRASS2 = '#b9c785', SOIL = '#b98f62', SOIL2 = '#8d6a45', WOOD = '#a0703f', MARBLE = '#ece6da', TILE = '#f2e3a6', GLASS = 'rgba(200,225,235,0.35)';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const outline = (g, P, w = 6, c = INK, close = true) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; path(g, P, close); g.stroke(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); outline(g, P, w); };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); };
const lbl = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.ui, weight: 900 });
const sky = (g, top = SKY2, bot = SKY) => { const gr = g.createLinearGradient(0, -200, 0, 900); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const sun = (g, x, y, r = 70) => { circle(g, x, y, r * 1.6, alpha('#ffd98a', 0.35)); circle(g, x, y, r, '#ffd06a'); };

// ---------------------------------------------------------------- props
export function skull(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  g.beginPath(); g.ellipse(0, -20, 62, 58, 0, 0, Math.PI * 2); g.fillStyle = PAPER; g.fill(); rr(g, -38, 10, 76, 48, 14); g.fill();
  g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(0, -20, 62, 58, 0, Math.PI * 0.82, Math.PI * 2.18); g.stroke(); rr(g, -38, 10, 76, 48, 14); g.stroke();
  circle(g, -22, -10, 15, INK); circle(g, 22, -10, 15, INK); poly(g, [[0, 6], [-8, 22], [8, 22]], INK); for (let i = -2; i <= 2; i++) seg(g, [[i * 12, 38], [i * 12, 56]], 4, INK);
  if (o.label) { const w = o.label.length * 17 + 30; rr(g, -w / 2, 66, w, 40, 8); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); seg(g, [[0, 58], [0, 66]], 3, INK); lbl(g, o.label, 0, 87, 26); }
  g.restore(); }
export function grave(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); const open = clamp(o.open ?? 1);
  // cutaway pit
  shape(g, [[-170, 0], [170, 0], [150, 210], [-150, 210]], SOIL2, 6); g.fillStyle = alpha('#000', 0.12); g.fillRect(-150, 150, 300, 60);
  if (o.coffin !== false) { const lift = o.lift || 0; g.save(); g.translate(0, -lift); coffin(g, 0, 170, 0.8, { lid: o.lid ?? 0.6 * open, empty: o.empty, label: o.label }); g.restore(); }
  // spoil heap + headstone
  shape(g, [[170, 0], [210, -40], [300, -52], [360, 0]], SOIL, 5); if (o.stone !== false) { shape(g, [[-250, 0], [-250, -150], [-200, -190], [-150, -150], [-150, 0]], STONE, 6); if (o.name) lbl(g, o.name, -200, -100, 22); }
  if (o.shovel) { seg(g, [[300, -60], [230, -240]], 9, WOOD); shape(g, [[296, -70], [330, -40], [312, 6], [276, -26]], '#9aa3a8', 5); }
  g.restore(); }
export function coffin(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  const P = [[-200, -40], [-150, -70], [200, -55], [210, 0], [200, 30], [-150, 40], [-200, 20]]; shape(g, P, WOOD, 7);
  if (o.empty) { shape(g, [[-180, -30], [-140, -52], [185, -42], [192, 0], [185, 18], [-140, 26], [-180, 10]], '#5a3d22', 4); }
  const lid = clamp(o.lid || 0); if (lid < 1) { g.save(); g.translate(-200, -40); g.rotate(-lid * 0.9); g.translate(200, 40); shape(g, [[-205, -48], [-150, -80], [205, -64], [215, -40], [-205, -28]], shadeW(), 6); g.restore(); }
  if (o.label) lbl(g, o.label, 10, -4, 34, PAPER);
  if (o.hat) { g.save(); g.translate(o.hatX ?? 40, -78 - (lid < 1 ? 0 : 0)); bowler(g, 0, 0, 0.9); g.restore(); seg(g, [[100, -76], [190, -120]], 8, INK); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(196, -104, 16, Math.PI * 1.1, Math.PI * 2.1); g.stroke(); }
  g.restore(); }
const shadeW = () => '#b98552';
export function bowler(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 70, 14, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(0, -4, 44, Math.PI, 0); g.fill(); g.restore(); }
export function phrenoHead(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.ellipse(0, -40, 170, 190, 0, 0, Math.PI * 2); g.fillStyle = PAPER; g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  shape(g, [[-60, 140], [60, 140], [80, 220], [-80, 220]], STONE, 7); seg(g, [[-120, -60], [120, -60]], 4, MID); seg(g, [[0, -230], [0, 120]], 4, MID); seg(g, [[-150, 40], [150, 40]], 4, MID); seg(g, [[-80, -200], [-80, 100]], 4, MID); seg(g, [[80, -200], [80, 100]], 4, MID);
  const Z = { MUSIC: [-120, -120], GENIUS: [40, -150], MEMORY: [-40, 0], WIT: [120, -10] };
  for (const [k, [zx, zy]] of Object.entries(Z)) { const on = (o.hi || []).includes(k); if (on) circle(g, zx, zy, 46 + Math.sin(t * 6) * 4, alpha(ACC, 0.55)); lbl(g, k, zx, zy + 10, on ? 30 : 24, on ? INK : MID); }
  g.restore(); }
export function fingerEgg(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  shape(g, [[-70, 170], [70, 170], [50, 120], [-50, 120]], '#c9a46a', 6); seg(g, [[0, 120], [0, 80]], 14, '#c9a46a');
  if (o.n === 2) { for (const dx of [-22, 22]) { rr(g, dx - 13, -60, 26, 120, 13); g.fillStyle = '#e8c9a0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); } }
  else { rr(g, -15, -90, 30, 150, 15); g.fillStyle = '#e8c9a0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); seg(g, [[-12, -30], [12, -30]], 3, MID); seg(g, [[-12, 10], [12, 10]], 3, MID); }
  g.beginPath(); g.ellipse(0, -10, 80, 110, 0, 0, Math.PI * 2); g.fillStyle = GLASS; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); seg(g, [[-40, -80], [-55, -30]], 6, '#ffffff');
  g.restore(); }
export function vase(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  box(g, -110, 20, 220, 80, WOOD, 6, 8); g.beginPath(); g.moveTo(-50, 20); g.bezierCurveTo(-90, -40, -60, -110, -30, -130); g.lineTo(30, -130); g.bezierCurveTo(60, -110, 90, -40, 50, 20); g.closePath(); g.fillStyle = GLASS; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  if (o.relics !== false) { for (const dx of [-20, 10]) { rr(g, dx - 8, -80, 16, 70, 8); g.fillStyle = '#e8c9a0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); } rr(g, 26, -40, 18, 22, 5); g.fillStyle = '#fff'; g.fill(); g.stroke(); }
  g.restore(); }
export function headPole(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const fall = clamp(o.fall || 0);
  g.save(); if (fall > 0) { g.translate(0, 0); g.rotate(fall * 0.5); } seg(g, [[0, 0], [0, -300]], 10, WOOD); g.restore();
  const hx = lerp(0, 120, fall), hy = lerp(-330, 560, ease.in(fall)); g.save(); g.translate(hx, hy); g.rotate(fall * 3);
  circle(g, 0, 0, 34, '#cbbfa8'); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 34, 0, Math.PI * 2); g.stroke(); circle(g, -11, -4, 5, INK); circle(g, 11, -4, 5, INK); seg(g, [[-10, 14], [10, 14]], 4, INK); g.restore();
  g.restore(); }
export function head(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); circle(g, 0, 0, 34, '#cbbfa8'); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 34, 0, Math.PI * 2); g.stroke(); circle(g, -11, -4, 5, INK); circle(g, 11, -4, 5, INK); seg(g, [[-10, 14], [10, 14]], 4, INK); g.restore(); }
export function gallows(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); for (const dx of [-160, 160]) seg(g, [[dx, 0], [dx, -420]], 16, WOOD); seg(g, [[-190, -420], [190, -420]], 16, WOOD); seg(g, [[0, -420], [0, -320]], 4, INK); g.restore(); }
export function phoneBox(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s);
  box(g, -60, -300, 120, 300, '#e7e2d6', 6, 8); g.fillStyle = GLASS; g.fillRect(-46, -270, 92, 200); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-46, -270, 92, 200); lbl(g, 'TELEFON', 0, -278, 18);
  if (o.spy) { circle(g, 70, -150, 26, PAPER); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(70, -150, 26, 0, Math.PI * 2); g.stroke(); circle(g, 62, -152, 4, INK); circle(g, 76, -152, 4, INK); g.fillStyle = '#6a5a48'; g.fillRect(44, -186, 52, 14); }
  g.restore(); }
export function buick(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); const b = Math.sin(t * 9) * 2;
  g.translate(0, b); shape(g, [[-300, -40], [-280, -110], [-140, -120], [-80, -190], [130, -190], [200, -120], [300, -110], [310, -40]], '#c9b48a', 7);
  g.fillStyle = GLASS; poly(g, [[-60, -178], [0, -178], [0, -124], [-110, -124]], '#d8ecf2'); poly(g, [[20, -178], [120, -178], [180, -124], [20, -124]], '#d8ecf2');
  if (o.trunk) { const k = clamp(o.trunk); g.save(); g.translate(-280, -110); g.rotate(-k * 1.0); shape(g, [[0, 0], [-10, 60], [130, 60], [140, 0]], '#b9a47a', 5); g.restore(); if (k > 0.5) jar(g, -210, -120, 0.45, { label: 'EINSTEIN' }); }
  g.restore(); for (const wx of [-190, 190]) { circle(g, x + wx * s * (o.f || 1), gy, 46 * s, INK); circle(g, x + wx * s * (o.f || 1), gy, 18 * s, '#bbb'); } }
export function jar(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  rr(g, -110, -200, 220, 260, 30); g.fillStyle = 'rgba(214,232,214,0.55)'; g.fill(); if (o.cubes) brainCubes(g, 0, -50, 0.8, o.cubes); else brain(g, 0, -70, 0.9);
  rr(g, -110, -200, 220, 260, 30); g.strokeStyle = INK; g.lineWidth = 8; g.stroke(); box(g, -120, -240, 240, 50, '#9aa3a8', 7, 10); seg(g, [[-80, -150], [-90, -40]], 8, '#ffffff');
  if (o.label) { const w = o.label.length * 20 + 40; rr(g, -w / 2, -20, w, 56, 6); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); lbl(g, o.label, 0, 18, 32); }
  g.restore(); }
export function brain(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.ellipse(0, 0, 90, 66, 0, 0, Math.PI * 2); g.fillStyle = '#f2a9a2'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  seg(g, [[0, -64], [0, 60]], 4, '#b9635a'); for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { g.strokeStyle = '#b9635a'; g.lineWidth = 4; g.beginPath(); g.arc(sx * 42, -30 + i * 30, 20, sx > 0 ? Math.PI * 0.6 : -Math.PI * 0.4, sx > 0 ? Math.PI * 1.6 : Math.PI * 0.6); g.stroke(); } g.restore(); }
export function brainCubes(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); const r = rng(11);
  for (let i = 0; i < 24; i++) { const cx = (i % 6) * 34 - 85, cy = Math.floor(i / 6) * 34 - 50, d = clamp(k * 1.2 - i / 30); if (d <= 0) continue; const ox = (r() - 0.5) * 30 * d, oy = (r() - 0.5) * 30 * d; rr(g, cx + ox, cy + oy, 28, 28, 4); g.fillStyle = '#f2a9a2'; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
  g.restore(); }
export function ciderBox(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s);
  if (o.cooler !== false) { box(g, -170, -470, 340, 230, '#dfe7ea', 7, 14); lbl(g, 'BEER', 0, -350, 40, '#3c6b8a'); }
  box(g, -160, -230, 320, 230, '#c7a06a', 7, 6); seg(g, [[-160, -170], [160, -170]], 4, SOIL2); lbl(g, 'CIDER', 0, -110, 50, '#7a3d1d');
  if (o.peek) { jar(g, 60, -190, 0.35, {}); }
  g.restore(); }
export function crate(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -150, -160, 300, 160, '#c7a06a', 7, 4); seg(g, [[-150, -160], [150, 0]], 6, SOIL2); seg(g, [[150, -160], [-150, 0]], 6, SOIL2); if (o.label) { rr(g, -100, -110, 200, 56, 6); g.fillStyle = PAPER; g.fill(); lbl(g, o.label, 0, -72, 32); }
  if (o.dust) { g.fillStyle = alpha(MID, 0.4 * clamp(o.dust)); g.fillRect(-150, -170, 300, 14); g.strokeStyle = alpha(INK, 0.5 * clamp(o.dust)); g.lineWidth = 2; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(150, -160); g.lineTo(150 - i * 18, -160 + 60 - i * 6); g.stroke(); } }
  g.restore(); }
export function pamphlet(g, x, y, s = 1, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -80, -110, 160, 220, PAPER, 5, 4); lbl(g, o.title || 'COMMON', 0, -60, 26); if (!o.title) lbl(g, 'SENSE', 0, -28, 26); for (let i = 0; i < 5; i++) seg(g, [[-56, 10 + i * 18], [56, 10 + i * 18]], 3, MID); g.restore(); }
// a row of seven gravestones with silhouettes; lit: array of 7 (0..1 light-up), q: indexes that stay question marks
export function gravestones(g, t, o = {}) { const gy = o.gy ?? 820, names = o.names || ['HAYDN', 'GALILEO', 'CROMWELL', 'CHAPLIN', 'EVITA', 'EINSTEIN', 'PAINE'];
  for (let i = 0; i < 7; i++) { const k = clamp(o.pop ? (t - (o.pop + i * 0.18)) / 0.35 : 1); if (k <= 0) continue; const x = 240 + i * 240; g.save(); g.translate(x, gy); g.scale(1, ease.outBack(k));
    shape(g, [[-90, 0], [-90, -230], [-60, -270], [60, -270], [90, -230], [90, 0]], STONE, 7);
    const q = (o.q || []).includes(i), lit = o.lit ? clamp(o.lit[i] || 0) : 0;
    if (q) { lbl(g, '?', 0, -110, 120, ACC); } else { const c = lit > 0 ? ACC : INK; circle(g, 0, -190, 30, c); g.fillStyle = c; g.beginPath(); g.ellipse(0, -110, 46, 50, 0, Math.PI, Math.PI * 2); g.fill(); g.fillRect(-46, -112, 92, 52); }
    if (o.names !== false) lbl(g, names[i], 0, -26, 22); g.restore(); } }
// schematic route card: stops [[label, x, y, at]] joined by dotted arcs that draw on at stop times
export function routeCard(g, t, stops, o = {}) { const k = (a) => clamp((t - a) / 0.8);
  for (let i = 1; i < stops.length; i++) { const [, x1, y1] = stops[i - 1], [, x2, y2, a] = stops[i], p = k(a); if (p <= 0) continue; g.save(); g.setLineDash([18, 14]); g.strokeStyle = ACC; g.lineWidth = 8; g.beginPath(); const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 160; g.moveTo(x1, y1); for (let u = 0; u <= p; u += 0.02) { const xx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2, yy = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2; g.lineTo(xx, yy); } g.stroke(); g.restore(); }
  stops.forEach(([l, x, y, a]) => { const p = ease.outBack(k(a ?? 0)); if (p <= 0) return; g.save(); g.translate(x, y); g.scale(p, p); circle(g, 0, 0, 22, ACC); ring(g, 0, 0, 22, 5, INK); const w = l.length * 22 + 40; rr(g, -w / 2, 34, w, 54, 10); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); lbl(g, l, 0, 72, 30); g.restore(); }); }
export function trapdoorTomb(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const r = clamp(o.reveal ?? 1);
  box(g, -420, -60, 840, 40, MARBLE, 7, 4); // marble floor
  const lv = (yy, h, a, fill) => { const k = clamp((r - a) / 0.25); if (k <= 0) return; g.save(); g.globalAlpha = k; box(g, -360, yy, 720, h, fill, 6, 4); g.restore(); return k; };
  if (lv(-20, 200, 0.0, '#d8cdb8')) { coffin(g, -150, 100, 0.55, { lid: 0 }); coffin(g, 170, 100, 0.55, { lid: 0 }); lbl(g, 'TRAPDOOR', 300, -40, 22); }
  if (lv(180, 30, 0.35, '#9aa3a8')) lbl(g, 'TRAPDOOR', 300, 200, 22);
  if (lv(210, 240, 0.55, '#cbbfa8')) { coffin(g, 0, 340, 0.7, { lid: 0, label: 'EVITA' }); }
  for (let i = 0; i < 3; i++) { const k = clamp((r - 0.75 - i * 0.08) / 0.15); if (k <= 0) continue; g.save(); g.globalAlpha = k; box(g, -380, 450 + i * 26, 760, 22, '#7d8a90', 4, 2); g.restore(); }
  g.restore(); }

// ---------------------------------------------------------------- sets (each returns { GY })
const ground = (g, gy, c1 = GRASS, c2 = GRASS2) => { g.fillStyle = c1; g.fillRect(-E.W, gy, E.W * 3, E.H); seg(g, [[-E.W, gy], [E.W * 2, gy]], 7, INK); const r = rng(5); for (let i = 0; i < 60; i++) seg(g, [[r() * E.W * 1.4 - 200, gy + 20 + r() * 200], [r() * E.W * 1.4 - 200 + 14, gy + 10 + r() * 200]], 4, c2); };
const tree = (g, x, gy, s = 1, c = '#9bb06a') => { g.save(); g.translate(x, gy); g.scale(s, s); seg(g, [[0, 0], [0, -200]], 22, WOOD); circle(g, 0, -260, 110, c); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, -260, 110, 0, Math.PI * 2); g.stroke(); g.restore(); };
const cypress = (g, x, gy, s = 1) => { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[0, -380], [40, -200], [36, 0], [-36, 0], [-40, -200]], '#6f8a4c', 5); g.restore(); };
const headstone = (g, x, gy, s = 1, label) => { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-60, 0], [-60, -150], [-30, -180], [30, -180], [60, -150], [60, 0]], STONE, 6); seg(g, [[0, -150], [0, -60]], 6, MID); seg(g, [[-26, -120], [26, -120]], 6, MID); if (label) lbl(g, label, 0, -24, 18); g.restore(); };
export function churchyard(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.2, (g) => { o.night ? all(g, '#cfd6e6') : sky(g); if (!o.night) sun(g, 1600, 200); else circle(g, 1600, 200, 60, '#fdf6d8'); });
  layer(g, cam, 0.5, (g) => { // ochre wall with arches + church
    box(g, -200, gy - 330, 2400, 330, o.night ? '#b9b2a2' : OCHRE, 7, 0); for (let i = 0; i < 9; i++) { const x = i * 260 - 40; g.fillStyle = alpha('#000', 0.12); g.beginPath(); g.moveTo(x, gy); g.lineTo(x, gy - 200); g.arc(x + 70, gy - 200, 70, Math.PI, 0); g.lineTo(x + 140, gy); g.fill(); }
    shape(g, [[1180, gy - 330], [1180, gy - 620], [1260, gy - 760], [1340, gy - 620], [1340, gy - 330]], o.night ? '#cfc6b2' : CREAM, 7); seg(g, [[1260, gy - 760], [1260, gy - 830]], 6, INK); seg(g, [[1236, gy - 806], [1284, gy - 806]], 6, INK); });
  layer(g, cam, 0.85, (g) => { ground(g, gy); for (const [x, s] of [[120, 0.8], [520, 0.9], [1500, 0.85], [1800, 0.75]]) headstone(g, x, gy, s); if (o.tree !== false) tree(g, 1720, gy, 0.9);
    if (o.grave != null) grave(g, o.grave, gy, o.gs ?? 0.9, { open: o.open ?? 1, empty: o.empty, lid: o.lid, label: o.label, coffin: o.coffin, shovel: o.shovel, name: o.name }); });
  if (o.night) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(40,50,90,0.18)'; g.fillRect(0, 0, E.W, E.H); g.restore(); }
  return { GY: gy }; }
export function church(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { all(g, '#f3ead8'); for (let i = 0; i < 6; i++) { const x = i * 380 - 60; box(g, x, 80, 90, gy - 80, MARBLE, 6, 0); box(g, x - 20, 60, 130, 40, STONE, 6, 4); g.fillStyle = alpha(OCHRE, 0.5); g.beginPath(); g.arc(x + 235, 300, 140, Math.PI, 0); g.fill(); } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = MARBLE; g.fillRect(-E.W, gy, E.W * 3, E.H); for (let i = -6; i < 16; i++) seg(g, [[i * 160, gy], [i * 160 - 200, E.H + 200]], 3, STONE); seg(g, [[-E.W, gy], [E.W * 2, gy]], 7, INK);
    if (o.tomb) { box(g, 1250, gy - 300, 420, 300, MARBLE, 7, 6); box(g, 1220, gy - 340, 480, 50, STONE, 7, 6); lbl(g, o.label || 'GALILEO', 1460, gy - 150, o.label && o.label.length > 10 ? 28 : 40); }
    if (o.room) { box(g, 200, gy - 330, 360, 330, '#e3d7bf', 7, 4); g.fillStyle = alpha('#000', 0.18); g.fillRect(230, gy - 300, 300, 300); coffin(g, 380, gy - 60, 0.6, { lid: 0 }); } });
  return { GY: gy }; }
export function hall(g, t, cam, o = {}) { const gy = E.H * 0.8, storm = o.storm;
  layer(g, cam, 0.2, (g) => { storm ? all(g, '#c7ccd6') : sky(g, '#f3efe4', '#e8dcc0'); if (storm) { g.strokeStyle = alpha('#5a6478', 0.5); g.lineWidth = 3; const r = rng(4); for (let i = 0; i < 80; i++) { const x = (r() * 2400 + t * 900) % 2400 - 200, y = (r() * 1200 + t * 1600) % 1200 - 100; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 20, y + 50); g.stroke(); } } });
  layer(g, cam, 0.6, (g) => { box(g, 400, gy - 420, 1120, 420, CREAM, 8, 0); shape(g, [[380, gy - 420], [960, gy - 660], [1540, gy - 420]], '#cfc2a6', 8); for (let i = 0; i < 5; i++) { const x = 520 + i * 210; g.fillStyle = alpha('#000', 0.15); g.beginPath(); g.moveTo(x, gy - 80); g.lineTo(x, gy - 260); g.arc(x + 50, gy - 260, 50, Math.PI, 0); g.lineTo(x + 100, gy - 80); g.fill(); }
    for (const x of [400, 1520]) { box(g, x - 70, gy - 520, 140, 520, CREAM, 7, 0); for (let i = 0; i < 4; i++) box(g, x - 70 + i * 36, gy - 550, 28, 30, CREAM, 5, 0); }
    if (o.pole !== false) headPole(g, 1520, gy - 480, 0.8, { fall: o.fall || 0 }); lbl(g, 'WESTMINSTER HALL', 960, gy - 30, 34); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#d8ccb2'; g.fillRect(-E.W, gy, E.W * 3, E.H); seg(g, [[-E.W, gy], [E.W * 2, gy]], 7, INK); });
  return { GY: gy }; }
export function lakeside(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.2, (g) => { sky(g, '#f8f1df', '#fbe3b8'); sun(g, 300, 180, 60); for (const [x, h] of [[200, 380], [700, 460], [1200, 400], [1700, 470]]) { shape(g, [[x - 360, 560], [x, 560 - h], [x + 360, 560]], '#c5c9cc', 6); shape(g, [[x - 90, 560 - h + 90], [x, 560 - h], [x + 90, 560 - h + 90], [x + 30, 560 - h + 110], [x - 30, 560 - h + 90]], '#ffffff', 5); } g.fillStyle = '#a9c8d6'; g.fillRect(-E.W, 540, E.W * 3, 120); seg(g, [[-E.W, 540], [E.W * 2, 540]], 5, INK); });
  layer(g, cam, 0.85, (g) => { ground(g, gy); for (const [x, s] of [[200, 0.7], [1650, 0.8], [1850, 0.65]]) headstone(g, x, gy, s); if (o.grave != null) grave(g, o.grave, gy, 0.9, { open: o.open ?? 1, empty: o.empty, lid: o.lid, coffin: o.coffin, name: 'CHAPLIN', shovel: o.shovel });
    else if (o.stone !== false) { headstone(g, 960, gy, 1.3, 'CHARLES CHAPLIN'); if (o.hat !== false) { bowler(g, 900, gy - 24, 0.8); seg(g, [[1010, gy - 6], [1060, gy - 170]], 8, INK); } } });
  return { GY: gy }; }
export function cornfield(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.2, (g) => { sky(g); sun(g, 1650, 180); });
  layer(g, cam, 0.6, (g) => { for (let row = 0; row < 3; row++) for (let i = 0; i < 26; i++) { const x = i * 90 - 120 + row * 40, y = gy - 40 + row * 30; seg(g, [[x, y], [x + Math.sin(t * 1.4 + i) * 6, y - 300 + row * 30]], 6, '#9aa65a'); g.fillStyle = '#e7c35a'; g.beginPath(); g.ellipse(x + 4, y - 250 + row * 30, 12, 34, 0.2, 0, Math.PI * 2); g.fill(); } });
  layer(g, cam, 0.9, (g) => { ground(g, gy, '#d9c48c', '#c0a86a'); if (o.dig != null) grave(g, o.dig, gy, 0.9, { coffin: true, lid: 0, stone: false, hatX: 40, lift: o.lift || 0 }); if (o.hat) bowler(g, (o.dig ?? 960) + 40, gy - 20, 0.7); });
  return { GY: gy }; }
export function hospital(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.4, (g) => { all(g, TILE); for (let y = 0; y < gy; y += 60) seg(g, [[-E.W, y], [E.W * 2, y]], 2, '#e2cf86'); for (let x = -400; x < 2400; x += 60) seg(g, [[x, 0], [x, gy]], 2, '#e2cf86');
    for (const x of [300, 1500]) { box(g, x, gy - 420, 220, 420, '#f6efe0', 7, 4); circle(g, x + 190, gy - 200, 8, INK); box(g, x + 50, gy - 380, 120, 80, GLASS, 5, 4); }
    seg(g, [[-400, gy - 300], [2400, gy - 300]], 10, '#d6be6c'); lbl(g, o.sign || 'PATHOLOGY', 960, 120, 40); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#e8e2d2'; g.fillRect(-E.W, gy, E.W * 3, E.H); seg(g, [[-E.W, gy], [E.W * 2, gy]], 7, INK); if (o.table) { box(g, 760, gy - 160, 520, 40, '#c7ccd0', 6, 6); seg(g, [[800, gy - 120], [800, gy]], 8, INK); seg(g, [[1240, gy - 120], [1240, gy]], 8, INK); } });
  return { GY: gy }; }
export function highway(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.15, (g) => { sky(g, '#fbf1da', '#f6cf96'); sun(g, 1500, 260, 80); });
  layer(g, cam, 0.35, (g) => { for (const [x, w, h] of [[200, 300, 200], [900, 420, 260], [1600, 340, 180]]) shape(g, [[x - w / 2, gy - 120], [x - w / 2 + 60, gy - 120 - h], [x + w / 2 - 60, gy - 120 - h], [x + w / 2, gy - 120]], '#d99a62', 6); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#e9cf9a'; g.fillRect(-E.W, gy - 120, E.W * 3, E.H); g.fillStyle = '#8c8c8c'; g.fillRect(-E.W, gy - 40, E.W * 3, 120); seg(g, [[-E.W, gy - 40], [E.W * 2, gy - 40]], 6, INK); for (let i = -4; i < 30; i++) { const x = ((i * 160 - t * 600) % 4000) - 400; seg(g, [[x, gy + 20], [x + 80, gy + 20]], 8, '#f7f0e2'); } });
  return { GY: gy }; }
export function farm(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.2, (g) => { o.night ? all(g, '#cfd6e6') : sky(g); if (o.night) circle(g, 1600, 180, 60, '#fdf6d8'); else sun(g, 1600, 200); });
  layer(g, cam, 0.5, (g) => { shape(g, [[100, gy - 120], [100, gy - 300], [250, gy - 400], [400, gy - 300], [400, gy - 120]], '#f0e6d2', 6); box(g, 220, gy - 220, 60, 100, WOOD, 5, 2); for (let x = -200; x < 2400; x += 90) seg(g, [[x, gy - 120], [x, gy - 40]], 6, WOOD); seg(g, [[-200, gy - 100], [2400, gy - 100]], 5, WOOD); });
  layer(g, cam, 0.85, (g) => { ground(g, gy); g.save(); g.translate(1150, gy); g.scale(1.25, 1.25); seg(g, [[0, 0], [0, -230]], 30, WOOD); for (const [dx, dy, r] of [[-100, -290, 110], [90, -300, 120], [0, -380, 120]]) { circle(g, dx, dy, r, '#7f9b4e'); } g.strokeStyle = INK; g.lineWidth = 6; for (const [dx, dy, r] of [[-100, -290, 110], [90, -300, 120], [0, -380, 120]]) { g.beginPath(); g.arc(dx, dy, r, 0, Math.PI * 2); g.stroke(); } g.restore();
    if (o.grave === 'open') grave(g, 1450, gy, 0.8, { open: 1, lid: 1, empty: true, stone: false }); else if (o.grave !== false) { shape(g, [[1300, gy], [1360, gy - 40], [1560, gy - 40], [1620, gy]], SOIL, 6); headstone(g, 1460, gy - 30, 0.7, 'T. PAINE'); }
    if (o.night && o.lanterns) for (const x of [1300, 1650]) { circle(g, x, gy - 180, 60, alpha('#ffd98a', 0.5)); box(g, x - 16, gy - 200, 32, 44, '#ffd06a', 4, 4); } });
  if (o.night) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(40,50,90,0.2)'; g.fillRect(0, 0, E.W, E.H); g.restore(); }
  return { GY: gy }; }
export function auction(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.4, (g) => { all(g, '#efe1c6'); for (let x = -200; x < 2400; x += 140) seg(g, [[x, 0], [x, gy]], 3, '#e0cfad'); for (const [x, w, h] of [[300, 220, 160], [1500, 260, 180]]) { box(g, x, 180, w, h, '#fff7e6', 10, 2); g.strokeStyle = '#c9a46a'; g.lineWidth = 12; g.strokeRect(x - 8, 172, w + 16, h + 16); } lbl(g, o.sign || 'SALE TODAY', 960, 130, 44); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#b48a5a'; g.fillRect(-E.W, gy, E.W * 3, E.H); seg(g, [[-E.W, gy], [E.W * 2, gy]], 7, INK); box(g, 820, gy - 260, 280, 260, WOOD, 7, 6); });
  return { GY: gy }; }
export function milan(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.2, (g) => { sky(g); sun(g, 1600, 200); });
  layer(g, cam, 0.6, (g) => { box(g, -200, gy - 220, 2400, 220, '#f0e2c4', 6, 0); for (const x of [150, 420, 1500, 1780]) cypress(g, x, gy - 40, 1.0); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#e5d7b5', '#cdbb93'); for (const [x, s] of [[620, 0.8], [1300, 0.85]]) headstone(g, x, gy, s); if (o.stone !== false) { g.save(); g.translate(960, gy); g.scale(1.4, 1.4); shape(g, [[-90, 0], [-90, -170], [90, -170], [90, 0]], MARBLE, 6); lbl(g, o.label || 'MARIA MAGGI', 0, -100, 24); g.restore(); } });
  return { GY: gy }; }
export function recoleta(g, t, cam, o = {}) { const gy = E.H * 0.4;
  layer(g, cam, 0.3, (g) => { all(g, '#efe6d6'); box(g, 560, -40, 800, 300, MARBLE, 7, 0); shape(g, [[540, -40], [960, -220], [1380, -40]], '#dcd2c0', 7); lbl(g, 'FAMILIA DUARTE', 960, 200, 36); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#cbbfa8'; g.fillRect(-E.W, gy - 20, E.W * 3, E.H); trapdoorTomb(g, 960, gy + 20, 1.0, t, { reveal: o.reveal ?? 1 }); });
  return { GY: gy }; }
