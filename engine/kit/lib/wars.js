// wars.js — "Wars Named After a Cake, a Pig and a Bucket": sets & props (locked classic palette).
// Sets: pastry (Tacubaya pastry shop 1832; opts smash 0..1, night), caribbean (open sea; opts ships [{x,s,f,flag}], port),
// italy (map of Modena & Bologna; opts glare), zappolino (rolling fields, walled Bologna far right; opts city, well),
// bwell (night well by a city wall), border (1925 mountain border, barrier, two sentry boxes; opts lift), sanjuan (island farm,
// potato rows, sea; opts ships n, camp, pig), deck (warship deck at sea), stadium (1969 football ground; opts crowd, riot),
// trucks (dusty farm road), tropic (hills + palms; opts planes), veracruz (coast + sea fortress; opts fire 0..1, flagDown, fleet),
// plaza (Mexico City plaza + cathedral; opts statue 1|0 (toppled), crowd), cerrogordo (hill camp + carriage), vault (museum
// gallery with plinths), office (French ministry office).
// Props: brig, warship, earJar, woodBucket, well, pig, dog, football, cake, crushedCake, displayCase, cakeShelf, sentryBox,
// barrier, kegs, match, plane, truck, fortress, cannon, smoke, corkLeg, legCoffin, monument, statue, carriage, glassCase,
// folder, ceasefireClock, crosses, flagPole, map pins.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, ease, clamp, lerp } from '/engine/core.js';
const ACC = '#f07a1a', INK = '#141414', RED = '#d9483b', PAPER = '#f4efe4', BG = '#f7f0e2', SKY = '#f8e6bf', SKY2 = '#fbf1da', OCHRE = '#e9c98c', CREAM = '#f3e4c4',
  STONE = '#d9d1c1', MID = '#9a9488', GRASS = '#cdd79c', GRASS2 = '#b9c785', SOIL = '#b98f62', SOIL2 = '#8d6a45', WOOD = '#a0703f', GREY = '#6f695e';
export const SEA = '#9fc7c9', SEA2 = '#86b4b8', PINK = '#f2a7b5', LEMON = '#f5d76e', CHOC = '#7a4a2a', GOLD = '#e0b043', NAVY = '#34507e', BLUE = '#3f6fb5';
export const C = { ACC, INK, RED, PAPER, BG, SKY, OCHRE, CREAM, STONE, MID, GRASS, SOIL, WOOD, SEA, PINK, LEMON, GOLD, NAVY, BLUE };
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const outline = (g, P, w = 6, c = INK, close = true) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; path(g, P, close); g.stroke(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); outline(g, P, w); };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.ui, weight: 900 });
const sky = (g, top = SKY2, bot = SKY) => { const gr = g.createLinearGradient(0, -200, 0, 900); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const sun = (g, x, y, r = 70) => { circle(g, x, y, r * 1.6, alpha('#ffd98a', 0.35)); circle(g, x, y, r, '#ffd06a'); };
const ground = (g, gy, c1 = '#d8ccb2', line = true) => { g.fillStyle = c1; g.fillRect(-E.W, gy, E.W * 3, E.H); if (line) seg(g, [[-E.W, gy], [E.W * 2, gy]], 7, INK); };
const grass = (g, gy) => { ground(g, gy, GRASS); const r = rng(5); for (let i = 0; i < 70; i++) { const x = r() * 2600 - 300, y = gy + 20 + r() * 200; seg(g, [[x, y], [x + 14, y - 12]], 4, GRASS2); } };
const hills = (g, y, c, amp = 60, ph = 0) => { g.fillStyle = c; g.beginPath(); g.moveTo(-E.W, E.H * 2); for (let x = -E.W; x <= E.W * 2.2; x += 40) g.lineTo(x, y - Math.sin(x * 0.004 + ph) * amp - Math.sin(x * 0.011 + ph * 2) * amp * 0.3); g.lineTo(E.W * 2.2, E.H * 2); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); };
const sea = (g, y, t, c1 = SEA, c2 = SEA2) => { g.fillStyle = c1; g.fillRect(-E.W, y, E.W * 4, E.H * 2); seg(g, [[-E.W, y], [E.W * 3, y]], 6, INK); for (let r = 0; r < 4; r++) for (let x = -200; x < 2300; x += 220) { const xx = x + ((t * 30 + r * 90) % 220); seg(g, [[xx, y + 40 + r * 70], [xx + 60, y + 40 + r * 70]], 5, c2); } };
const cloud = (g, x, y, s = 1) => { for (const [dx, dy, r] of [[-60, 0, 46], [0, -24, 60], [64, 0, 46]]) circle(g, x + dx * s, y + dy * s, r * s, '#fffaf0'); };

// ---------------------------------------------------------------- flags
export function flag(g, x, y, kind, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); seg(g, [[0, 0], [0, -140]], 6, INK); const w = 90, h = 60, wav = (k) => Math.sin(t * 4 + k) * 5;
  g.save(); g.beginPath(); g.moveTo(0, -140); g.lineTo(w, -140 + wav(1)); g.lineTo(w, -140 + h + wav(1)); g.lineTo(0, -140 + h); g.closePath(); g.clip();
  const band = (c, y0, y1) => { g.fillStyle = c; g.fillRect(0, -140 + y0, w, y1 - y0); }, vband = (c, x0, x1) => { g.fillStyle = c; g.fillRect(x0, -150, x1 - x0, h + 20); };
  if (kind === 'uk') { band('#3a4f8a', -10, 80); g.strokeStyle = '#fff'; g.lineWidth = 14; g.beginPath(); g.moveTo(0, -140); g.lineTo(w, -80); g.moveTo(w, -140); g.lineTo(0, -80); g.stroke(); g.strokeStyle = RED; g.lineWidth = 6; g.stroke(); g.fillStyle = '#fff'; g.fillRect(w / 2 - 10, -150, 20, 80); g.fillRect(0, -120, w, 20); g.fillStyle = RED; g.fillRect(w / 2 - 5, -150, 10, 80); g.fillRect(0, -115, w, 10); }
  else if (kind === 'us') { for (let i = 0; i < 7; i++) band(i % 2 ? '#fff' : RED, i * 9, i * 9 + 9); g.fillStyle = '#3a4f8a'; g.fillRect(0, -140, 40, 32); }
  else if (kind === 'spain') { band(RED, -10, 16); band(GOLD, 16, 44); band(RED, 44, 80); }
  else if (kind === 'france') { vband('#3a4f8a', 0, 30); vband('#fff', 30, 60); vband(RED, 60, w); }
  else if (kind === 'mexico') { vband('#4f8a52', 0, 30); vband('#fff', 30, 60); vband(RED, 60, w); circle(g, 45, -110, 8, '#8a6a3a'); }
  else if (kind === 'greece') { for (let i = 0; i < 9; i++) band(i % 2 ? '#fff' : '#4a7ab8', i * 6.7, i * 6.7 + 6.7); g.fillStyle = '#4a7ab8'; g.fillRect(0, -140, 34, 34); g.fillStyle = '#fff'; g.fillRect(14, -140, 6, 34); g.fillRect(0, -126, 34, 6); }
  else if (kind === 'bulgaria') { band('#fff', -10, 20); band('#4f8a52', 20, 40); band(RED, 40, 80); }
  else if (kind === 'pope') { band(GOLD, -10, 80); g.fillStyle = '#fff'; g.fillRect(45, -150, 50, 90); lbl(g, '⚿', 30, -102, 34, INK); }
  else if (kind === 'eagle') { band(GOLD, -10, 80); poly(g, [[45, -125], [60, -108], [80, -118], [62, -96], [45, -90], [28, -96], [10, -118], [30, -108]], INK); }
  else if (kind === 'salvador') { band('#3f6fb5', -10, 20); band('#fff', 20, 40); band('#3f6fb5', 40, 80); }
  else if (kind === 'honduras') { band('#4a7ab8', -10, 20); band('#fff', 20, 40); band('#4a7ab8', 40, 80); circle(g, 45, -110, 4, '#4a7ab8'); }
  else if (kind === 'white') { band('#fff', -10, 80); }
  else band(ACC, -10, 80);
  g.restore(); outline(g, [[0, -140], [w, -140 + wav(1)], [w, -140 + h + wav(1)], [0, -140 + h]], 5); g.restore(); }

// ---------------------------------------------------------------- ships
export function brig(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y + Math.sin(t * 2 + x * 0.01) * 5); g.scale(s * (o.f || 1), s); g.rotate(Math.sin(t * 1.4 + x) * 0.02);
  shape(g, [[-260, -60], [260, -70], [220, 30], [-210, 30]], o.hull || '#8a5a32', 7); seg(g, [[-250, -30], [250, -36]], 6, GOLD);
  if (o.guns) for (let i = 0; i < 7; i++) box(g, -200 + i * 62, -24, 26, 18, INK, 0, 3);
  for (const [mx, mh] of [[-90, 360], [100, 400]]) { seg(g, [[mx, -60], [mx, -60 - mh]], 9, INK); for (let k = 0; k < 3; k++) { const w = 150 - k * 30, yy = -110 - k * 110; const bil = Math.sin(t * 2 + k) * 6; shape(g, [[mx - w / 2, yy - 80], [mx + w / 2, yy - 80], [mx + w / 2 + bil, yy], [mx - w / 2 + bil, yy]], '#fffaf0', 5); } }
  shape(g, [[260, -70], [380, -120], [262, -40]], '#fffaf0', 4);
  if (o.flag) { g.save(); g.scale(o.f || 1, 1); g.restore(); flag(g, 100, -460, o.flag, 0.8, t); }
  if (o.name) lbl(g, o.name, 0, 4, 30, PAPER);
  if (o.smoke) for (let k = 0; k < 4; k++) { const p = ((t * 0.6 + k / 4) % 1); circle(g, 180 + p * 120, -10 - p * 60, 26 + p * 40, alpha('#e8e2d6', 1 - p)); }
  g.restore(); }
export const warship = (g, x, y, s, t, o = {}) => brig(g, x, y, s, t, { guns: 1, hull: '#4a4a52', ...o });

// ---------------------------------------------------------------- small props
export function earJar(g, x, y, s = 1, glow = 0) { g.save(); g.translate(x, y); g.scale(s, s); if (glow) circle(g, 0, 0, 110, alpha('#ffd98a', 0.4 * glow));
  rr(g, -46, -70, 92, 130, 18); g.fillStyle = 'rgba(214,234,230,0.75)'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); box(g, -52, -88, 104, 24, '#8a6a3a', 5, 6);
  g.fillStyle = '#e9a98a'; g.beginPath(); g.moveTo(-6, -30); g.bezierCurveTo(30, -44, 34, 20, 4, 24); g.bezierCurveTo(-8, 26, -2, 8, -12, 4); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  g.beginPath(); g.arc(8, -4, 10, -1.2, 1.6); g.stroke(); g.restore(); }
export function woodBucket(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, -110, 62, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
  shape(g, [[-60, -110], [60, -110], [46, 0], [-46, 0]], WOOD, 6); for (const k of [-20, 20]) seg(g, [[k, -108], [k * 0.8, -4]], 4, '#7a5530');
  for (const yy of [-88, -24]) seg(g, [[-58 + (yy + 110) * 0.12, yy], [58 - (yy + 110) * 0.12, yy]], 9, '#4a4a4a'); oval(g, 0, -110, 60, 12, '#6d4a2a', 5); g.restore(); }
export function well(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -110, -120, 220, 120, STONE, 7, 6); for (let i = 0; i < 3; i++) seg(g, [[-110, -80 + i * 34], [110, -80 + i * 34]], 3, MID);
  seg(g, [[-100, -120], [-100, -300]], 10, WOOD); seg(g, [[100, -120], [100, -300]], 10, WOOD); shape(g, [[-140, -290], [0, -360], [140, -290]], '#b8443a', 6); seg(g, [[-100, -250], [100, -250]], 8, '#6d4a2a');
  if (o.bucket !== false) { seg(g, [[0, -250], [0, -200]], 3, INK); woodBucket(g, 0, -120, 0.55); } g.restore(); }
export function pig(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.f || 1), s); if (o.dead) { g.rotate(Math.PI); g.translate(0, 80); }
  const leg = (lx, ph) => seg(g, [[lx, -40], [lx + Math.sin(t * 8 + ph) * (o.walk ? 8 : 0), 0]], 14, '#3a3030');
  leg(-60, 0); leg(-30, 2); leg(40, 1); leg(66, 3); oval(g, 0, -70, 110, 60, o.col || '#2e2a2a', 6); oval(g, 112, -88, 52, 44, o.col || '#2e2a2a', 6); oval(g, 156, -84, 18, 16, '#e9a9a9', 4);
  circle(g, 152, -88, 3, INK); circle(g, 160, -80, 3, INK); poly(g, [[96, -126], [118, -150], [124, -118]], '#2e2a2a'); circle(g, 118, -100, 7, '#fff'); circle(g, 120, -100, 3.5, INK);
  g.strokeStyle = '#2e2a2a'; g.lineWidth = 5; g.beginPath(); g.moveTo(-108, -80); g.bezierCurveTo(-140, -100, -120, -130, -136, -120); g.stroke();
  if (o.dead) { g.restore(); g.save(); g.translate(x, y); for (const d of [-1, 1]) seg(g, [[d * 12 + 120 * s * (o.f || 1), -70 * s], [-d * 12 + 120 * s * (o.f || 1), -46 * s]], 5, INK); }
  g.restore(); }
export function dog(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.f || 1), s); const run = o.run ? 1 : 0;
  for (const [lx, ph] of [[-50, 0], [-26, Math.PI], [34, Math.PI], [56, 0]]) seg(g, [[lx, -40], [lx + Math.sin(t * 14 + ph) * 18 * run, 0]], 11, '#8a6a4a');
  oval(g, 0, -56, 70, 30, '#c9a06a', 5); oval(g, 76, -86, 30, 26, '#c9a06a', 5); poly(g, [[60, -108], [70, -132], [84, -106]], '#8a6a4a'); circle(g, 86, -90, 4, INK); circle(g, 104, -82, 6, INK);
  g.strokeStyle = '#8a6a4a'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(-66, -66); g.lineTo(-100, -96 + Math.sin(t * 16) * 10); g.stroke(); g.restore(); }
export function football(g, x, y, r = 30, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); circle(g, 0, 0, r, '#fffaf0'); ring(g, 0, 0, r, 4, INK); poly(g, [0, 1, 2, 3, 4].map((i) => [Math.cos(i * 1.2566 - 1.57) * r * 0.42, Math.sin(i * 1.2566 - 1.57) * r * 0.42]), INK); g.restore(); }
export function cake(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const c = o.col || PINK;
  box(g, -80, -50, 160, 50, CREAM, 5, 8); box(g, -64, -96, 128, 46, c, 5, 8); for (let i = 0; i < 5; i++) circle(g, -60 + i * 30, -96, 10, '#fffaf0'); circle(g, 0, -116, 14, RED); ring(g, 0, -116, 14, 4, INK); g.restore(); }
export function crushedCake(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-90, 0], [-70, -40], [-30, -20], [0, -60], [30, -24], [70, -46], [90, 0]], o.col || PINK, 5);
  for (const [dx, dy] of [[-50, -30], [10, -44], [56, -30]]) circle(g, dx, dy, 9, '#fffaf0'); circle(g, 40, -10, 12, RED); g.restore(); }
export function cakeShelf(g, x, y, w, n, cols = [PINK, LEMON, CHOC, '#f2c7a0']) { box(g, x, y, w, 16, WOOD, 5, 3); for (let i = 0; i < n; i++) cake(g, x + (i + 0.5) * (w / n), y, 0.55, { col: cols[i % cols.length] }); }
export function displayCase(g, x, gy, w = 700, smash = 0, t = 0) { const h = 240; box(g, x - w / 2, gy - h * 0.5, w, h * 0.5, WOOD, 7, 6);
  if (smash < 0.5) { g.fillStyle = 'rgba(214,234,230,0.45)'; g.fillRect(x - w / 2, gy - h, w, h * 0.5); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(x - w / 2, gy - h, w, h * 0.5); for (let i = 0; i < 4; i++) cake(g, x - w / 2 + (i + 0.5) * w / 4, gy - h * 0.5, 0.6, { col: [PINK, LEMON, CHOC, PINK][i] }); }
  else { const r = rng(3); for (let i = 0; i < 14; i++) { const gx = x - w / 2 + r() * w, gyy = gy - h * 0.5 - r() * 60; poly(g, [[gx, gyy], [gx + 20, gyy - 30], [gx + 34, gyy + 4]], 'rgba(214,234,230,0.8)'); outline(g, [[gx, gyy], [gx + 20, gyy - 30], [gx + 34, gyy + 4]], 3); }
    seg(g, [[x - w / 2, gy - h], [x - w / 2, gy - h * 0.5]], 6, INK); seg(g, [[x + w / 2, gy - h], [x + w / 2, gy - h * 0.5]], 6, INK); } }
export function sentryBox(g, x, gy, s = 1, stripe = RED) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -60, -260, 120, 260, CREAM, 6, 4); for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? stripe : '#fff'; g.fillRect(-56, -250 + i * 50, 112, 26); }
  shape(g, [[-80, -260], [0, -320], [80, -260]], '#6d4a2a', 6); box(g, -36, -200, 72, 160, '#3a3030', 0, 4); g.restore(); }
export function barrier(g, x, gy, w = 420, lift = 0) { box(g, x - 20, gy - 120, 40, 120, '#6d4a2a', 6, 4); g.save(); g.translate(x, gy - 100); g.rotate(-lift * 1.2);
  box(g, 0, -12, w, 24, '#fff', 5, 8); for (let i = 0; i < w / 60; i++) { g.fillStyle = RED; g.fillRect(10 + i * 60, -10, 30, 20); } g.restore(); }
export function kegs(g, labels, x, y, s = 1, ks = []) { labels.forEach((l, i) => { const k = ks[i] ?? 1; if (k <= 0) return; g.save(); g.translate(x + (i - (labels.length - 1) / 2) * 340, y); g.scale(s * k, s * k);
  shape(g, [[-90, -140], [90, -140], [110, 0], [90, 140], [-90, 140], [-110, 0]], '#5a4636', 7); for (const yy of [-90, 90]) seg(g, [[-100, yy], [100, yy]], 9, '#2a2a2a'); box(g, -80, -36, 160, 72, PAPER, 5, 8); lbl(g, l, 0, 12, 38); seg(g, [[60, -140], [90, -200]], 6, INK); g.restore(); }); }
export function match(g, x, y, s = 1, t = 0, lit = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.4); seg(g, [[0, 0], [0, -150]], 12, '#e9c98c'); circle(g, 0, -158, 16, RED);
  if (lit) { const f = 1 + Math.sin(t * 20) * 0.1; g.fillStyle = '#ffc04a'; g.beginPath(); g.ellipse(0, -196 * f, 22, 40 * f, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = ACC; g.beginPath(); g.ellipse(0, -186, 12, 24, 0, 0, Math.PI * 2); g.fill(); } g.restore(); }
export function plane(g, x, y, s = 1, t = 0, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.f || 1), s); g.rotate(o.rot || 0); const c = o.col || '#6f7d6a';
  shape(g, [[-200, -10], [120, -26], [170, -10], [170, 14], [120, 26], [-200, 10]], c, 6); shape(g, [[-40, -6], [10, -150], [60, -150], [40, -6]], c, 6); shape(g, [[-40, 6], [10, 120], [60, 120], [40, 6]], shade2(c), 6);
  shape(g, [[-200, -10], [-230, -80], [-180, -80], [-150, -10]], c, 6); oval(g, 70, -30, 36, 18, '#cfe0e6', 4); oval(g, 176, 0, 10, 60 * Math.abs(Math.sin(t * 40)) + 6, alpha(INK, 0.5), 0); circle(g, 176, 0, 8, INK);
  if (o.mark) { circle(g, 20, -90, 16, '#fff'); ring(g, 20, -90, 16, 4, o.mark); } g.restore(); }
const shade2 = (c) => '#5e6b59';
export function truck(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); box(g, -260, -200, 300, 150, '#8a7a5a', 6, 6); for (let i = 0; i < 6; i++) seg(g, [[-250 + i * 50, -200], [-250 + i * 50, -60]], 4, '#6d5e44');
  box(g, 50, -170, 150, 120, '#a0703f', 6, 10); box(g, 90, -150, 70, 50, '#cfe0e6', 5, 6); for (const wx of [-180, 120]) { circle(g, wx, -36, 40, INK); circle(g, wx, -36, 16, MID); } g.restore(); }
export function fortress(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-420, 0], [-380, -220], [380, -220], [420, 0]], STONE, 7);
  for (let i = 0; i < 9; i++) box(g, -370 + i * 88, -260, 50, 44, STONE, 5, 0); box(g, -120, -400, 240, 190, '#cfc5b0', 7, 0); for (let i = 0; i < 3; i++) box(g, -110 + i * 80, -440, 50, 44, '#cfc5b0', 5, 0);
  for (let i = 0; i < 5; i++) box(g, -300 + i * 150, -150, 46, 34, INK, 0, 4); if (o.dmg) { const r = rng(2); for (let i = 0; i < 6 * o.dmg; i++) circle(g, -300 + r() * 600, -200 + r() * 160, 18 + r() * 14, '#8a8272'); }
  const fl = o.flagDown ? clamp(o.flagDown) : 0; seg(g, [[0, -400], [0, -560]], 6, INK); g.save(); g.translate(0, fl * 140); flag(g, 0, -420, o.flag || 'mexico', 1); g.restore(); if (fl > 0.9) flag(g, 0, -420, 'white', 0.8); lbl(g, o.label || '', 0, 60, 34, GREY); g.restore(); }
export function cannon(g, x, gy, s = 1, f = 1, fire = 0) { g.save(); g.translate(x, gy); g.scale(s * f, s); for (const wx of [-30]) { circle(g, wx, -40, 40, WOOD); ring(g, wx, -40, 40, 6, INK); circle(g, wx, -40, 10, INK); }
  g.save(); g.translate(-10, -70); g.rotate(-0.25); box(g, -60, -22, 190, 44, '#3a3a3a', 6, 20); g.restore(); if (fire > 0 && fire < 1) { for (let k = 0; k < 6; k++) circle(g, 170 + fire * 120 + k * 30, -110 - k * 14 - fire * 40, 30 + k * 10 * fire, alpha('#e8e2d6', 1 - fire)); circle(g, 160, -100, 40 * (1 - fire), '#ffc04a'); } g.restore(); }
export function smoke(g, x, y, s = 1, t = 0, k = 1) { if (k <= 0) return; for (let i = 0; i < 7; i++) { const p = ((t * 0.3 + i / 7) % 1); circle(g, x + Math.sin(i * 2) * 60 * s, y - p * 220 * s, (40 + p * 70) * s, alpha('#e8e2d6', (1 - p) * k)); } }
export function corkLeg(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); shape(g, [[-34, -200], [34, -200], [26, -40], [40, 0], [70, 10], [70, 34], [-24, 34], [-28, -40]], '#c9a06a', 6);
  for (const yy of [-180, -120]) seg(g, [[-36, yy], [36, yy]], 8, '#6d4a2a'); const r = rng(4); for (let i = 0; i < 14; i++) circle(g, -20 + r() * 40, -160 + r() * 150, 3, '#8a6a3a'); g.restore(); }
export function legCoffin(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-140, -26], [-100, -50], [140, -40], [148, 0], [140, 22], [-100, 30], [-140, 12]], o.col || '#3a3030', 6);
  seg(g, [[-120, -10], [130, -10]], 6, GOLD); if (o.flag) { poly(g, [[-60, -46], [60, -42], [56, 26], [-60, 28]], '#4f8a52'); g.fillStyle = '#fff'; g.fillRect(-20, -46, 40, 74); g.fillStyle = RED; g.fillRect(20, -44, 38, 70); } g.restore(); }
export function monument(g, x, gy, s = 1, open = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -160, -140, 320, 140, MARBLE2, 7, 4); box(g, -120, -320, 240, 180, MARBLE2, 7, 4); poly(g, [[-140, -320], [0, -400], [140, -320]], '#e2dccf'); outline(g, [[-140, -320], [0, -400], [140, -320]], 6);
  if (open > 0) { g.save(); g.translate(0, -230); g.rotate(open * 0.5); box(g, -80, -60, 160, 120, '#3a3030', 6, 4); g.restore(); } else box(g, -80, -290, 160, 120, '#d9d1c1', 5, 4); g.restore(); }
const MARBLE2 = '#ece6da';
export function statue(g, x, gy, s = 1, fall = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -90, -120, 180, 120, STONE, 7, 4); g.translate(0, -120); g.rotate(fall * 1.4); g.translate(0, 0);
  const B = '#9aa39a'; seg(g, [[0, 0], [-20, -110]], 20, B); seg(g, [[0, 0], [24, -110]], 20, B); seg(g, [[0, -110], [0, -240]], 34, B); seg(g, [[0, -220], [70, -290]], 16, B); circle(g, 0, -280, 34, B); ring(g, 0, -280, 34, 5, INK);
  g.fillStyle = '#7a837a'; g.beginPath(); g.ellipse(0, -306, 48, 18, 0, Math.PI, Math.PI * 2); g.fill(); g.restore(); }
export function carriage(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -170, -260, 340, 170, '#6d4424', 7, 18); box(g, -120, -230, 100, 80, '#cfe0e6', 5, 8); box(g, 20, -230, 100, 80, '#cfe0e6', 5, 8);
  for (const wx of [-120, 120]) { circle(g, wx, -60, 60, WOOD); ring(g, wx, -60, 60, 7, INK); for (let i = 0; i < 6; i++) seg(g, [[wx, -60], [wx + Math.cos(i) * 56, -60 + Math.sin(i) * 56]], 4, INK); } if (o.door) { g.save(); g.translate(170, -240); g.rotate(0.6); box(g, 0, 0, 80, 140, '#6d4424', 6, 6); g.restore(); } g.restore(); }
export function glassCase(g, x, gy, w = 420, h = 360, o = {}) { box(g, x - w / 2 - 20, gy - 180, w + 40, 180, '#5a4636', 7, 4); g.fillStyle = 'rgba(214,234,230,0.35)'; g.fillRect(x - w / 2, gy - 180 - h, w, h); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(x - w / 2, gy - 180 - h, w, h);
  seg(g, [[x - w / 2 + 40, gy - 180 - h + 30], [x - w / 2 + 100, gy - 180 - h + 120]], 6, alpha('#fff', 0.8)); if (o.sign) { box(g, x - 170, gy - 120, 340, 60, PAPER, 5, 6); lbl(g, o.sign, x, gy - 80, 26); } }
export function folder(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.06); for (let i = 3; i >= 0; i--) box(g, -170 + i * 8, -120 - i * 10, 340, 240, i ? '#f0e6cc' : '#d8b878', 5, 6);
  lbl(g, o.lab || 'FRENCH CLAIMS', 0, -30, 34); if (o.pastry) { g.save(); g.translate(60, 50); g.rotate(0.12); box(g, -90, -40, 180, 80, '#fff', 4, 4); cake(g, -46, 26, 0.3); lbl(g, '60,000', 30, 12, 24, RED); g.restore(); } g.restore(); }
export function crosses(g, n, x0, gy, gap = 90, k = 1) { for (let i = 0; i < n; i++) { if (i / n > k) break; const x = x0 + i * gap + (i % 2) * 20, y = gy + (i % 3) * 26; seg(g, [[x, y], [x, y - 70]], 9, '#f4efe4'); seg(g, [[x - 24, y - 50], [x + 24, y - 50]], 9, '#f4efe4'); seg(g, [[x, y], [x, y - 70]], 3, INK); } }
export function palm(g, x, gy, s = 1, t = 0) { g.save(); g.translate(x, gy); g.scale(s, s); g.strokeStyle = '#8a6a4a'; g.lineWidth = 18; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, -150, 10, -300); g.stroke();
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.55 + Math.sin(t + i) * 0.04; g.fillStyle = '#7aa05a'; g.beginPath(); g.ellipse(10 + Math.cos(a) * 80, -300 + Math.sin(a) * 50 + 30, 90, 20, a, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); } g.restore(); }
function tent(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-120, 0], [0, -160], [120, 0]], '#efe6d0', 6); poly(g, [[-20, 0], [0, -80], [20, 0]], '#3a3030'); g.restore(); }
function wallCity(g, x, gy, w, h, col = OCHRE) { box(g, x - w / 2, gy - h, w, h, col, 6, 0); for (let i = 0; i < w / 50; i++) box(g, x - w / 2 + i * 50, gy - h - 22, 30, 24, col, 4, 0);
  for (const [dx, th] of [[-w * 0.3, 120], [0, 180], [w * 0.28, 140]]) { box(g, x + dx - 30, gy - h - th, 60, th, '#d9a878', 5, 0); } }

// ---------------------------------------------------------------- sets
export function pastry(g, t, cam, o = {}) { const gy = E.H * 0.8, sm = clamp(o.smash || 0);
  layer(g, cam, 0.45, (g) => { all(g, '#f6dcc0'); for (let x = -300; x < 2300; x += 120) seg(g, [[x, 0], [x, gy]], 4, alpha('#e8b896', 0.7));
    box(g, 120, 140, 420, 320, '#cfe6ea', 8, 10); seg(g, [[330, 140], [330, 460]], 6, INK); seg(g, [[120, 300], [540, 300]], 6, INK); for (const bx of [200, 440]) { box(g, bx - 40, 360, 80, 100, '#e9c98c', 0, 0); }
    lbl(g, o.sign || 'PÂTISSERIE', 1220, 110, 54, '#8a3a4a'); cakeShelf(g, 780, 300, 880, 5); cakeShelf(g, 780, 470, 880, 5, [LEMON, PINK, '#f2c7a0', CHOC]); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#d9c4a0'); for (let x = -300; x < 2400; x += 90) seg(g, [[x, gy], [x - 60, E.H]], 3, alpha('#b89a70', 0.6)); displayCase(g, 1000, gy, 820, sm, t);
    if (sm > 0) { const r = rng(11); for (let i = 0; i < 6; i++) crushedCake(g, 640 + r() * 760, gy + 30 + r() * 120, 0.55, { col: [PINK, LEMON, CHOC][i % 3] }); } });
  return { GY: gy }; }
export function caribbean(g, t, cam, o = {}) { const sy = E.H * 0.56;
  layer(g, cam, 0.3, (g) => { sky(g, '#fdf3dc', '#f8e2b6'); sun(g, 1600, 220); cloud(g, 400, 200, 1.1); cloud(g, 1200, 150, 0.8); if (o.port) { box(g, -100, sy - 140, 700, 140, OCHRE, 6, 0); for (let i = 0; i < 6; i++) box(g, -60 + i * 110, sy - 230, 80, 90, CREAM, 5, 0); } });
  layer(g, cam, 0.8, (g) => { sea(g, sy, t); (o.ships || []).forEach((s) => (s.war ? warship : brig)(g, s.x, s.y ?? sy + 60, s.s || 0.8, t, s)); });
  return { GY: E.H * 0.8 }; }
export function italy(g, t, cam, o = {}) {
  layer(g, cam, 0.6, (g) => { all(g, '#bfdadb'); g.fillStyle = '#e9dcb0'; g.beginPath(); g.moveTo(-200, -200); g.lineTo(2200, -200); g.lineTo(2200, 1300); g.lineTo(1500, 1300); g.bezierCurveTo(1300, 900, 1100, 760, 900, 820); g.bezierCurveTo(600, 900, 300, 780, -200, 700); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
    seg(g, [[760, 480], [1180, 500]], 4, alpha(INK, 0.3)); lbl(g, '~30 MILES', 970, 460, 30, GREY);
    for (const [x, n, fl] of [[700, 'MODENA', 'eagle'], [1240, 'BOLOGNA', 'pope']]) { wallCity(g, x, 560, 220, 70); lbl(g, n, x, 650, 44); flag(g, x + 70, 400, fl, 0.9, t); if (o.glare) { circle(g, x - 20, 520, 16, '#fff'); circle(g, x + (x < 960 ? -12 : -28), 520, 7, INK); } }
    if (o.glare) { const p = (Math.sin(t * 6) + 1) / 2; seg(g, [[860, 520], [1080, 520]], 6, alpha(RED, 0.5 + p * 0.5)); } });
  return { GY: E.H * 0.8 }; }
export function zappolino(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { sky(g); sun(g, 300, 200, 60); cloud(g, 1300, 160); hills(g, 620, '#c6cf96', 50); if (o.city) wallCity(g, 1640, 640, 520, 150); });
  layer(g, cam, 0.8, (g) => { grass(g, gy); if (o.well) well(g, o.well, gy, 0.9, { bucket: o.bucket !== false }); });
  return { GY: gy }; }
export function bwell(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.4, (g) => { sky(g, '#3a4466', '#5a6488'); circle(g, 1500, 200, 60, '#fff4d0'); for (let i = 0; i < 30; i++) circle(g, (i * 263) % 1900, 40 + (i * 97) % 300, 3, '#fff4d0'); box(g, -200, 260, 2400, gy - 260, '#8a7a6a', 7, 0); for (let i = 0; i < 40; i++) box(g, -200 + i * 60, 236, 36, 28, '#8a7a6a', 4, 0); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#6a6458'); well(g, o.wellX ?? 960, gy, 1.1, { bucket: o.bucket !== false }); });
  return { GY: gy }; }
export function border(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { sky(g); g.fillStyle = '#c9bfae'; g.beginPath(); g.moveTo(-300, 700); for (const [x, y] of [[100, 300], [400, 520], [760, 200], [1100, 480], [1400, 260], [1800, 520], [2300, 400]]) g.lineTo(x, y); g.lineTo(2300, 800); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
    for (const [x, y] of [[760, 200], [1400, 260]]) poly(g, [[x - 60, y + 50], [x, y], [x + 60, y + 50]], '#fffaf0'); hills(g, 700, '#c6cf96', 40); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#d8ccb2'); g.save(); g.setLineDash([30, 24]); seg(g, [[960, gy - 10], [960, E.H + 60]], 6, RED); g.restore(); sentryBox(g, 420, gy, 0.9, '#4a7ab8'); sentryBox(g, 1500, gy, 0.9, '#4f8a52'); flag(g, 300, gy - 260, 'greece', 1, t); flag(g, 1620, gy - 260, 'bulgaria', 1, t); barrier(g, 760, gy, 400, o.lift || 0);
    lbl(g, 'GREECE', 420, gy + 90, 36, GREY); lbl(g, 'BULGARIA', 1500, gy + 90, 36, GREY); });
  return { GY: gy }; }
export function sanjuan(g, t, cam, o = {}) { const gy = E.H * 0.8, sy = E.H * 0.5;
  layer(g, cam, 0.3, (g) => { sky(g); cloud(g, 500, 160); sea(g, sy, t); g.fillStyle = '#9fb98a'; g.beginPath(); g.ellipse(1700, sy + 10, 360, 50, 0, Math.PI, Math.PI * 2); g.fill(); for (let i = 0; i < (o.ships || 0); i++) warship(g, 380 + i * 360, sy + 40, 0.45, t, { flag: 'uk' }); });
  layer(g, cam, 0.85, (g) => { grass(g, sy + 120); g.fillStyle = GRASS; g.fillRect(-E.W, sy + 120, E.W * 4, E.H); seg(g, [[-E.W, sy + 120], [E.W * 3, sy + 120]], 6, INK);
    if (o.potatoes !== false) for (let r = 0; r < 4; r++) for (let x = 1050; x < 2000; x += 90) { oval(g, x + r * 30, sy + 200 + r * 70, 34, 14, SOIL, 4); seg(g, [[x + r * 30, sy + 186 + r * 70], [x + r * 30 - 10, sy + 160 + r * 70]], 5, '#6f9a4a'); }
    for (let x = -100; x < 1000; x += 140) { seg(g, [[x, sy + 200], [x, sy + 300]], 8, WOOD); } seg(g, [[-100, sy + 230], [1000, sy + 230]], 6, WOOD); seg(g, [[-100, sy + 270], [1000, sy + 270]], 6, WOOD);
    if (o.camp) { tent(g, 300, sy + 180, 0.8); tent(g, 560, sy + 190, 0.7); flag(g, 760, sy + 180, 'us', 1, t); } });
  return { GY: gy }; }
export function deck(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { sky(g); cloud(g, 1500, 180); sea(g, E.H * 0.55, t); g.fillStyle = '#9fb98a'; g.beginPath(); g.ellipse(500, E.H * 0.55 + 4, 420, 50, 0, Math.PI, Math.PI * 2); g.fill(); });
  layer(g, cam, 0.85, (g) => { box(g, -200, gy - 80, 2400, 500, '#b98f62', 7, 0); for (let x = -200; x < 2300; x += 70) seg(g, [[x, gy - 80], [x, gy + 400]], 3, '#8d6a45'); box(g, -200, gy - 160, 2400, 30, WOOD, 6, 4); for (let x = -100; x < 2200; x += 160) seg(g, [[x, gy - 160], [x, gy - 80]], 8, WOOD);
    seg(g, [[1600, gy - 80], [1600, -200]], 22, '#6d4a2a'); cannon(g, 400, gy - 80, 1, 1); cannon(g, 1200, gy - 80, 1, 1); flag(g, 1600, 60, 'uk', 1.3, t); });
  return { GY: gy - 80 }; }
export function stadium(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.35, (g) => { sky(g); box(g, -200, 160, 2400, 360, '#d9d1c1', 7, 0); const r = rng(8); for (let row = 0; row < 6; row++) for (let x = -180; x < 2200; x += 34) { const c = r() > 0.5 ? '#3f6fb5' : '#e6e2da'; const bob = o.riot ? Math.sin(t * 9 + x) * 6 : Math.sin(t * 2 + x) * 2; circle(g, x + (row % 2) * 16, 190 + row * 54 + bob, 13, c); }
    box(g, -200, 500, 2400, 30, '#8a8272', 6, 0); if (o.riot) { const r2 = rng(3); for (let i = 0; i < 6; i++) { const p = ((t * 0.9 + i / 6) % 1); circle(g, 200 + r2() * 1500, 300 + p * 200, 10, INK); } } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#a9c47a'; g.fillRect(-E.W, 530, E.W * 4, E.H); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#a9c47a' : '#9dba6e'; g.fillRect(-400 + i * 360, 530, 360, E.H); } seg(g, [[-E.W, 530], [E.W * 3, 530]], 6, INK);
    g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.ellipse(960, 760, 200, 70, 0, 0, Math.PI * 2); g.stroke(); seg(g, [[960, 530], [960, E.H]], 6, '#fff');
    if (o.goal !== false) { g.strokeStyle = '#fff'; g.lineWidth = 12; g.strokeRect(o.goalX ?? 1640, 560, 260, 200); g.strokeStyle = alpha('#fff', 0.5); g.lineWidth = 2; for (let k = 0; k < 10; k++) seg(g, [[(o.goalX ?? 1640) + k * 26, 560], [(o.goalX ?? 1640) + k * 26, 760]], 2, alpha('#fff', 0.5)); } });
  return { GY: gy }; }
export function trucks(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { sky(g, '#fdf0d6', '#f5d9a8'); sun(g, 1600, 200, 70); hills(g, 600, '#c8bf8a', 40); for (let i = 0; i < 4; i++) { box(g, 120 + i * 220, 520, 140, 100, CREAM, 5, 0); shape(g, [[110 + i * 220, 520], [190 + i * 220, 470], [270 + i * 220, 520]], '#b8443a', 5); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#d9c49a'); for (const tx of o.trucks || [1300]) truck(g, tx, gy, 1, t, { f: -1 }); });
  return { GY: gy }; }
export function tropic(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { sky(g); cloud(g, 400, 180); hills(g, 560, '#a9c47a', 70, 1); hills(g, 680, '#9dba6e', 40, 2); for (const x of [200, 520, 1500, 1780]) palm(g, x, 700, 0.8, t); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#c9b98a'); if (o.line) { g.save(); g.setLineDash([30, 24]); seg(g, [[o.line, gy - 10], [o.line, E.H + 60]], 6, RED); g.restore(); } });
  return { GY: gy }; }
export function veracruz(g, t, cam, o = {}) { const sy = E.H * 0.58, fire = clamp(o.fire || 0);
  layer(g, cam, 0.3, (g) => { sky(g); sun(g, 300, 180, 60); cloud(g, 1300, 140); g.fillStyle = OCHRE; g.fillRect(-300, sy - 90, 700, 90); for (let i = 0; i < 5; i++) box(g, -260 + i * 130, sy - 170, 100, 80, CREAM, 5, 0); seg(g, [[-300, sy - 90], [400, sy - 90]], 5, INK); lbl(g, 'VERACRUZ', 100, sy - 200, 32, GREY); });
  layer(g, cam, 0.7, (g) => { sea(g, sy, t); fortress(g, o.fortX ?? 760, sy + 60, 0.7, { dmg: fire, flagDown: o.flagDown, label: o.fortLabel }); smoke(g, (o.fortX ?? 760) - 120, sy - 80, 1, t, fire * 0.9); smoke(g, (o.fortX ?? 760) + 140, sy - 60, 0.8, t + 1, fire * 0.7);
    for (let i = 0; i < (o.fleet ?? 3); i++) { const x = 1320 + i * 260; warship(g, x, sy + 120 + i * 30, 0.5, t, { flag: 'france', f: -1, smoke: fire > 0 }); if (fire > 0) { const p = ((t * 1.2 + i * 0.3) % 1); circle(g, lerp(x - 140, 900, p), sy - 60 - Math.sin(p * Math.PI) * 120, 10, INK); } } });
  return { GY: E.H * 0.8 }; }
export function plaza(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.35, (g) => { sky(g); box(g, 560, 160, 800, 460, CREAM, 7, 0); for (const tx of [560, 1260]) { box(g, tx - 20, 20, 140, 600, '#efe2c4', 7, 0); shape(g, [[tx - 30, 20], [tx + 50, -70], [tx + 130, 20]], '#d9c49a', 6); }
    g.beginPath(); g.arc(960, 400, 110, Math.PI, 0); g.lineTo(1070, 620); g.lineTo(850, 620); g.closePath(); g.fillStyle = '#6d4a2a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); circle(g, 960, 260, 56, '#fff'); ring(g, 960, 260, 56, 6, INK);
    box(g, -200, 420, 700, 200, OCHRE, 6, 0); box(g, 1420, 420, 800, 200, OCHRE, 6, 0); for (let i = 0; i < 4; i++) { box(g, -120 + i * 150, 470, 70, 100, '#cfe0e6', 5, 0); box(g, 1480 + i * 170, 470, 70, 100, '#cfe0e6', 5, 0); } });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#e3d3b0'); for (let x = -300; x < 2400; x += 120) seg(g, [[x, gy], [x - 80, E.H]], 3, alpha('#b89a70', 0.5)); if (o.statue != null) statue(g, o.statueX ?? 1500, gy, 1, 1 - o.statue); if (o.monument != null) monument(g, o.monX ?? 400, gy, 0.9, o.monument); });
  return { GY: gy }; }
export function cerrogordo(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { sky(g); hills(g, 520, '#bfc48e', 90, 2); hills(g, 640, '#cdd79c', 50, 4); smoke(g, 300, 520, 1, t, 0.6); });
  layer(g, cam, 0.85, (g) => { grass(g, gy); tent(g, 260, gy, 1); tent(g, 1700, gy, 0.9); carriage(g, o.carX ?? 1000, gy, 1, { door: o.door }); });
  return { GY: gy }; }
export function vault(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#efe6d2'); for (let x = -200; x < 2300; x += 400) { box(g, x, 120, 300, 200, '#f8eedc', 6, 4); box(g, x + 30, 150, 240, 140, '#e0d4ba', 4, 2); } box(g, -200, 560, 2400, 20, WOOD, 5, 0); if (o.sign) lbl(g, o.sign, 960, 90, 40, GREY); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#cbb995'); });
  return { GY: gy }; }
export function office(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#e8e0f0'); for (let x = -200; x < 2300; x += 160) seg(g, [[x, 0], [x, gy]], 6, alpha('#cfc3dc', 0.8)); box(g, 1300, 120, 360, 440, '#cfe6ea', 8, 6); seg(g, [[1480, 120], [1480, 560]], 6, INK); seg(g, [[1300, 340], [1660, 340]], 6, INK);
    box(g, 260, 140, 300, 220, '#f8eedc', 7, 4); flag(g, 900, 400, 'france', 1.3, t); lbl(g, o.sign || 'PARIS', 410, 260, 40, GREY); });
  layer(g, cam, 0.85, (g) => { ground(g, gy, '#a07a52'); box(g, 500, gy - 200, 820, 40, '#6d4424', 7, 4); box(g, 540, gy - 160, 40, 160, '#6d4424', 5, 0); box(g, 1240, gy - 160, 40, 160, '#6d4424', 5, 0); });
  return { GY: gy }; }
