// roanoke.js — The Lost Colony of Roanoke (1585–1590): sets & props.
// Sets: shore (island beach, sea, anchored ship, smoke, storm), sea (open Atlantic: ship, fleet, storm), fort (palisade, carved post,
// CRO tree, houses up / taken down, broken chests), quay (Tudor English port), whitehall (royal court), dig (Hatteras excavation),
// bmlab (British Museum light table with White's map), ncmap (Carolina sounds), atlantic (England ↔ America).
// Props: ship, post, cartree, chest, whiteMap, signet, slate, shards, gunbits, dareStone, armada, baby, watercolour, letter, bones.
// Light palette; the noir theme remaps it to black / white / red.
import { E, layer, seg, circle, ring, rr, poly, text, FONTS, rng, ease, clamp, lerp } from '/engine/core.js';
const ACC = '#f07a1a', INK = '#141414', PAPER = '#f4efe4', BG = '#f5f2ec', MID = '#9a9488', STONE = '#d8d0c0', CLAY = '#e6dfd0', DARKG = '#8f897d', WOOD = '#8f897d', LAND = '#8f897d', SAND = '#c8c0b0';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const box = (g, x, y, w, h, fill, lw = 6, r = 4) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); };
const outline = (g, P, w = 5, c = INK, close = true) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); g.stroke(); };
const shape = (g, P, fill, w = 5) => { poly(g, P, fill); outline(g, P, w); };

// ---------------------------------------------------------------- ship (Elizabethan galleon, side view). length ≈ 520*s
export function ship(g, x, y, s, t, o = {}) { const bob = Math.sin(t * 1.6 + (o.ph || 0)) * 6, tilt = (o.tilt || 0) + Math.sin(t * 1.2 + (o.ph || 0)) * 0.025 * (o.rock ?? 1);
  g.save(); g.translate(x, y + bob); g.rotate(tilt); g.scale(s * (o.f || 1), s);
  // masts & sails
  for (const [mx, h, w] of [[-120, 300, 120], [30, 360, 150], [170, 250, 100]]) { seg(g, [[mx, -40], [mx, -40 - h]], 9, INK);
    if (o.sails !== false) { const furl = o.furled ? 0.25 : 1; for (const [yy, hh] of [[-40 - h * 0.92, h * 0.34], [-40 - h * 0.5, h * 0.4]]) { const P = [[mx - w / 2, yy], [mx + w / 2, yy], [mx + w / 2 + 8, yy + hh * furl], [mx - w / 2 - 8, yy + hh * furl]]; g.fillStyle = PAPER; g.beginPath(); g.moveTo(P[0][0], P[0][1]); g.lineTo(P[1][0], P[1][1]); g.quadraticCurveTo(mx + w / 2 + 20, yy + hh * furl * 0.5, P[2][0], P[2][1]); g.lineTo(P[3][0], P[3][1]); g.quadraticCurveTo(mx - w / 2 - 4, yy + hh * furl * 0.5, P[0][0], P[0][1]); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); if (o.cross && mx === 30 && yy > -40 - h * 0.6) { seg(g, [[mx, yy + 14], [mx, yy + hh - 14]], 10, ACC); seg(g, [[mx - w / 2 + 16, yy + hh / 2], [mx + w / 2 - 16, yy + hh / 2]], 10, ACC); } } }
    seg(g, [[mx, -40 - h], [mx + 34, -40 - h + 10]], 0.1, INK); }
  // flag
  { const fx = 30, fy = -400; g.fillStyle = o.flagCol || ACC; g.beginPath(); g.moveTo(fx, fy); for (let i = 0; i <= 6; i++) g.lineTo(fx + i * 10, fy + Math.sin(t * 6 + i) * 4); g.lineTo(fx + 60, fy + 26); for (let i = 6; i >= 0; i--) g.lineTo(fx + i * 10, fy + 26 + Math.sin(t * 6 + i) * 4); g.fill(); }
  // rigging
  g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(-250, -40); g.lineTo(-120, -340); g.lineTo(30, -400); g.lineTo(170, -290); g.lineTo(300, -60); g.stroke();
  // hull
  const H = [[-270, -70], [-230, -40], [230, -40], [290, -110], [300, -70], [250, 40], [-200, 50], [-260, -10]]; shape(g, H, WOOD, 7);
  seg(g, [[-240, 0], [260, 0]], 5, INK); for (let i = 0; i < 6; i++) rr(g, -170 + i * 64, -26, 26, 18, 4), (g.fillStyle = INK), g.fill();
  shape(g, [[-270, -70], [-280, -130], [-160, -130], [-160, -40]], WOOD, 6);
  if (o.anchor != null) { const k = clamp(o.anchor); seg(g, [[220, 10], [240, 10 + 220 * k]], 3, INK); if (k > 0.2) { const ay = 10 + 220 * k; seg(g, [[240, ay - 30], [240, ay]], 7, INK); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(240, ay - 14, 20, 0.3, Math.PI - 0.3); g.stroke(); } }
  g.restore(); }
// small rowing boat
export function boat(g, x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 2) * 4); g.scale(s, s); shape(g, [[-120, -20], [120, -20], [90, 24], [-90, 24]], WOOD, 6); seg(g, [[-40, -20], [-110, 30]], 6, INK); seg(g, [[40, -20], [110, 30]], 6, INK); g.restore(); }

// ---------------------------------------------------------------- water band with waves
function water(g, y0, y1, t, o = {}) { g.fillStyle = o.col || MID; g.fillRect(-1600, y0, 5200, y1 - y0); const amp = o.storm ? 22 : 7;
  for (let r = 0; r < 6; r++) { const y = y0 + 18 + r * ((y1 - y0) / 6); g.strokeStyle = INK; g.lineWidth = o.storm ? 5 : 3.5; g.beginPath(); for (let x = -1600; x <= 3600; x += 30) g.lineTo(x + ((t * (30 + r * 8)) % 60), y + Math.sin(x * 0.012 + t * (1.4 + r * 0.2) + r) * amp * (0.5 + r * 0.15)); g.stroke(); } }
function stormSky(g, t, k) { g.save(); g.globalAlpha = 0.55 * k; g.fillStyle = DARKG; g.fillRect(-1600, -1200, 5200, 2000); g.restore();
  for (let i = 0; i < 6; i++) { const x = 200 + i * 300 + Math.sin(i * 3) * 80; g.fillStyle = STONE; g.beginPath(); g.ellipse(x + Math.sin(t * 0.3 + i) * 30, 110 + (i % 2) * 40, 200, 70, 0, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 3; const r = rng(4); for (let i = 0; i < 70 * k; i++) { const x = r() * 2600 - 300, y = ((r() * 900 + t * 900) % 1000) - 50; seg(g, [[x, y], [x - 16, y + 46]], 3, INK); }
  if (Math.sin(t * 2.3) > 0.985) { g.save(); g.globalAlpha = 0.6; g.fillStyle = '#ffffff'; g.fillRect(-1600, -1200, 5200, 2600); g.restore(); } }
function smoke(g, x, y, t, k = 1) { for (let i = 0; i < 9; i++) { const u = ((t * 0.35 + i / 9) % 1), r = 20 + u * 70; g.save(); g.globalAlpha = (1 - u) * 0.9 * k; circle(g, x + Math.sin(u * 5 + i) * 30 + u * 60, y - u * 420, r, STONE); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(x + Math.sin(u * 5 + i) * 30 + u * 60, y - u * 420, r, 0, Math.PI * 2); g.stroke(); g.restore(); } }
function pine(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); seg(g, [[0, 0], [0, -220]], 12, INK); for (let i = 0; i < 4; i++) shape(g, [[-80 + i * 12, -60 - i * 50], [80 - i * 12, -60 - i * 50], [0, -150 - i * 50]], DARKG, 5); g.restore(); }

// ---------------------------------------------------------------- sets
// shore(o: {ship, shipX, smoke, storm, boat, trees})
export function shore(g, t, cam, o = {}) { const hz = E.H * 0.46, wl = E.H * 0.66, gy = E.H * 0.8, sk = clamp(o.storm || 0);
  layer(g, cam, 0.3, (g) => { all(g, BG); if (sk) stormSky(g, t, sk); water(g, hz, wl + 60, t, { storm: sk > 0.5 });
    if (o.ship !== false) ship(g, o.shipX ?? 1450, hz + 40, o.shipS ?? 0.5, t, { furled: !o.sailing, anchor: o.anchor, tilt: sk * Math.sin(t * 2) * 0.1, rock: 1 + sk * 3 });
    if (o.smoke) smoke(g, o.smokeX ?? 420, hz + 20, t, clamp(o.smoke)); });
  layer(g, cam, 0.6, (g) => { if (o.trees !== false) for (const [x, s] of [[-200, 1.1], [80, 0.9], [260, 1.2], [520, 0.8]]) pine(g, x, wl + 40, s); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = SAND; g.beginPath(); g.moveTo(-1600, wl + 40); for (let x = -1600; x <= 3600; x += 40) g.lineTo(x, wl + 40 + Math.sin(x * 0.004) * 16); g.lineTo(3600, 2000); g.lineTo(-1600, 2000); g.fill(); outline(g, Array.from({ length: 131 }, (_, i) => [-1600 + i * 40, wl + 40 + Math.sin((-1600 + i * 40) * 0.004) * 16]), 6, INK, false);
    { const r = rng(9); for (let i = 0; i < 140; i++) circle(g, r() * 4200 - 1400, wl + 70 + r() * 420, 2.5 + r() * 2.5, MID); }
    if (o.boat) boat(g, o.boat, wl + 50, 0.9, t); seg(g, [[-1600, gy + 60], [3600, gy + 60]], 0.1, INK); });
  return { GY: gy }; }
// sea(o: {ship, shipX, storm, fleet, privateers, dir})
export function sea(g, t, cam, o = {}) { const hz = E.H * 0.55, sk = clamp(o.storm || 0);
  layer(g, cam, 0.3, (g) => { all(g, BG); if (sk) stormSky(g, t, sk); water(g, hz, E.H * 2, t, { storm: sk > 0.5 }); if (o.fleet) armada(g, 960, hz + 10, 1, t, o.fleet); });
  layer(g, cam, 0.85, (g) => { if (o.ship !== false) ship(g, o.shipX ?? 960, E.H * 0.74, o.shipS ?? 0.95, t, { f: o.dir || 1, tilt: sk * Math.sin(t * 1.7) * 0.16, rock: 1 + sk * 4, cross: o.cross });
    if (o.privateers) ship(g, o.privX ?? 1600, E.H * 0.7, 0.7, t, { f: -1, ph: 2, flagCol: INK });
    g.save(); g.globalAlpha = 0.9; water(g, E.H * 0.83, E.H * 1.2, t + 3, { storm: sk > 0.5 }); g.restore(); });
  return { GY: E.H * 0.8 }; }
// carved word on a post: k 0..1 letters revealed; cross: draws the warning cross above
export function post(g, x, gy, s, t, o = {}) { const word = o.word ?? 'CROATOAN', k = clamp(o.k ?? 1); g.save(); g.translate(x, gy); g.scale(s, s);
  shape(g, [[-60, 0], [-60, -560], [0, -620], [60, -560], [60, 0]], WOOD, 8); for (let i = 0; i < 5; i++) seg(g, [[-40 + i * 20, -40], [-44 + i * 20, -520]], 2.5, INK);
  const n = Math.floor(word.length * k + 0.001); g.save(); g.translate(0, -300); g.rotate(-Math.PI / 2); const sz = word.length > 4 ? 66 : 90; text(g, word.slice(0, n), -((word.length - n) * sz * 0.33), 22, { size: sz, color: ACC, font: FONTS.ui, weight: 900 }); g.restore();
  if (o.cross) { seg(g, [[0, -600], [0, -510]], 14, ACC); seg(g, [[-34, -570], [34, -570]], 14, ACC); }
  if (o.noCross) { g.save(); g.setLineDash([12, 10]); ring(g, 0, -570, 44, 5, ACC); g.restore(); }
  g.restore(); }
// tree with CRO carved into the bark
export function cartree(g, x, gy, s, t, o = {}) { const k = clamp(o.k ?? 1); g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-70, 0], [-48, -520], [48, -520], [70, 0]], WOOD, 8);
  for (const [a, b] of [[[-48, -500], [-200, -700]], [[40, -480], [210, -660]], [[0, -520], [10, -760]]]) seg(g, [a, b], 22, INK);
  g.fillStyle = DARKG; for (const [cx, cy, rx] of [[-200, -720, 140], [210, -690, 150], [0, -800, 170]]) { g.beginPath(); g.ellipse(cx, cy, rx, rx * 0.6, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); }
  const s3 = 'CRO', n = Math.floor(3 * k + 0.001); for (let i = 0; i < n; i++) text(g, s3[i], 0, -360 + i * 90, { size: 84, color: ACC, font: FONTS.ui, weight: 900 }); g.restore(); }
// timber house: up (k=1) or taken down into a neat pile (down 0..1)
export function house(g, x, gy, s, t, o = {}) { const d = clamp(o.down || 0); g.save(); g.translate(x, gy); g.scale(s, s);
  if (d < 1) { g.save(); g.globalAlpha = 1 - d; g.translate(0, d * 60); box(g, -150, -200, 300, 200, PAPER, 6, 2); shape(g, [[-180, -200], [0, -330], [180, -200]], DARKG, 6); for (const xx of [-150, -50, 50, 150]) seg(g, [[xx, -200], [xx, 0]], 6, INK); seg(g, [[-150, -100], [150, -100]], 6, INK); box(g, -30, -110, 60, 110, WOOD, 5, 2); g.restore(); }
  if (d > 0) { g.save(); g.globalAlpha = d; for (let i = 0; i < 6; i++) { rr(g, -170 + i * 6, -16 - i * 18, 340 - i * 12, 16, 3); g.fillStyle = WOOD; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); } g.restore(); }
  g.restore(); }
// chest (closed | broken & empty, papers spilled)
export function chest(g, x, gy, s, t, o = {}) { g.save(); g.translate(x, gy); g.scale(s, s);
  if (o.broken) { box(g, -110, -80, 220, 80, WOOD, 6, 6); g.save(); g.translate(-110, -80); g.rotate(-0.9); box(g, 0, -34, 220, 34, WOOD, 6, 10); g.restore(); seg(g, [[-30, -80], [-10, -40], [-40, -10]], 4, INK);
    for (let i = 0; i < 4; i++) { g.save(); g.translate(140 + i * 60, -8); g.rotate(0.2 * i - 0.3); box(g, -34, -24, 68, 48, PAPER, 4, 2); seg(g, [[-20, -6], [20, -6]], 3, MID); seg(g, [[-20, 8], [12, 8]], 3, MID); g.restore(); }
    if (o.rain) { g.strokeStyle = INK; const r = rng(6); for (let i = 0; i < 26; i++) { const xx = r() * 600 - 300, yy = ((r() * 400 + t * 500) % 400) - 420; seg(g, [[xx, yy], [xx - 6, yy + 26]], 3, INK); } } }
  else { box(g, -110, -110, 220, 110, WOOD, 6, 8); shape(g, [[-110, -110], [-110, -140], [110, -140], [110, -110]], WOOD, 6); box(g, -16, -120, 32, 34, ACC, 4, 4); }
  g.restore(); }
// bones on the ground (one man)
export function bones(g, x, gy, s) { g.save(); g.translate(x, gy); g.scale(s, s); circle(g, -90, -26, 30, PAPER); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(-90, -26, 30, 0, Math.PI * 2); g.stroke(); circle(g, -100, -30, 7, INK); circle(g, -80, -30, 7, INK);
  for (const [a, b] of [[[-40, -10], [90, -18]], [[-20, -30], [70, -50]], [[20, 0], [130, 4]]]) { seg(g, [a, b], 12, INK); seg(g, [a, b], 6, PAPER); } g.restore(); }
// fort: palisade of trunks with gate; o: {post (k), cross, noCross, tree (k), houses: 'up'|'down'|k, chests:'broken'|'closed', gateX, treeX, empty}
export function fort(g, t, cam, o = {}) { const gy = E.H * 0.8, gx = o.gateX ?? 1180;
  layer(g, cam, 0.3, (g) => { all(g, BG); for (const [x, s] of [[-100, 1.3], [200, 1.1], [600, 1.4], [1000, 1.2], [1400, 1.3], [1800, 1.1], [2100, 1.3]]) pine(g, x, gy - 300, s); });
  layer(g, cam, 0.7, (g) => { if (o.wall !== false) { const top = gy - 400; for (let x = -800; x < 2800; x += 56) { if (Math.abs(x - gx) < 110) continue; const h = 380 + Math.sin(x * 0.7) * 18; shape(g, [[x - 26, gy], [x - 26, gy - h], [x, gy - h - 40], [x + 26, gy - h], [x + 26, gy]], WOOD, 5); } seg(g, [[-800, top + 120], [2800, top + 120]], 6, INK); seg(g, [[-800, top + 300], [2800, top + 300]], 6, INK); }
    g.fillStyle = SAND; g.fillRect(-1600, gy, 5200, 800); seg(g, [[-1600, gy], [3600, gy]], 8, INK);
    if (o.houses !== undefined && o.houses !== false) { const d = o.houses === 'down' ? 1 : o.houses === 'up' ? 0 : clamp(o.houses); for (const [x, s] of o.houseXs || [[260, 0.9], [700, 1.0]]) house(g, x, gy, s, t, { down: d }); } });
  layer(g, cam, 0.9, (g) => { if (o.post !== false) { post(g, gx - 110, gy, 0.85, t, { word: '', k: 0 }); post(g, gx + 110, gy, 0.85, t, { k: o.post ?? 1, cross: o.cross, noCross: o.noCross }); }
    if (o.tree != null) cartree(g, o.treeX ?? -120, gy, 0.9, t, { k: o.tree });
    if (o.chests) for (const x of [1560, 1800]) chest(g, x, gy, 0.8, t, { broken: o.chests === 'broken', rain: o.rain });
    if (o.bones) bones(g, o.bonesX ?? 900, gy, 1.0); });
  return { GY: gy }; }
// Tudor quay: timber-frame warehouses, moored ships
export function quay(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.3, (g) => { all(g, BG); water(g, E.H * 0.5, E.H * 0.7, t); for (const [x, s, ph] of [[300, 0.45, 0], [900, 0.55, 1], [1550, 0.45, 2]]) ship(g, x, E.H * 0.55, s, t, { furled: true, ph, flagCol: o.flag || ACC }); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = STONE; g.fillRect(-1600, E.H * 0.68, 5200, 900); seg(g, [[-1600, E.H * 0.68], [3600, E.H * 0.68]], 8, INK); for (let x = -1600; x < 3600; x += 120) seg(g, [[x, E.H * 0.68], [x, E.H * 0.7]], 4, INK);
    for (const x of [-300, 2200]) { box(g, x - 200, gy - 460, 400, 460, PAPER, 7, 2); shape(g, [[x - 230, gy - 460], [x, gy - 620], [x + 230, gy - 460]], DARKG, 7); for (let i = -2; i <= 2; i++) seg(g, [[x + i * 90, gy - 460], [x + i * 90, gy]], 6, INK); seg(g, [[x - 200, gy - 460], [x + 200, gy - 230]], 6, INK); seg(g, [[x + 200, gy - 460], [x - 200, gy - 230]], 6, INK); }
    for (const x of [150, 1750]) { box(g, x - 40, gy - 90, 80, 90, WOOD, 5, 4); } });
  return { GY: gy }; }
// royal court
export function whitehall(g, t, cam, o = {}) { const gy = E.H * 0.82;
  layer(g, cam, 0.35, (g) => { all(g, BG); g.fillStyle = CLAY; g.fillRect(-1600, -200, 5200, gy + 200); for (const x of [380, 1540]) { box(g, x - 150, 120, 300, 440, STONE, 6, 4); for (let i = 0; i < 4; i++) seg(g, [[x - 120, 170 + i * 100], [x + 120, 170 + i * 100]], 4, MID); poly(g, [[x - 150, 560], [x + 150, 560], [x, 640]], STONE); outline(g, [[x - 150, 560], [x, 640], [x + 150, 560]], 6, INK, false); }
    if (o.cipher !== '') { box(g, 820, 160, 280, 120, ACC, 6, 6); text(g, o.cipher ?? 'E R', 960, 238, { size: 64, color: PAPER, font: FONTS.serif, weight: 900 }); } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = STONE; g.fillRect(-1600, gy, 5200, 600); seg(g, [[-1600, gy], [3600, gy]], 8, INK); box(g, 700, gy - 40, 520, 40, DARKG, 6, 4); box(g, 860, gy - 340, 200, 300, WOOD, 7, 10); box(g, 840, gy - 150, 240, 40, WOOD, 6, 6); });
  return { GY: gy - 40 }; }
// dig: Hatteras dunes, tent, trench with string grid
export function dig(g, t, cam, o = {}) { const gy = E.H * 0.62;
  layer(g, cam, 0.3, (g) => { all(g, BG); g.fillStyle = SAND; g.beginPath(); g.moveTo(-1600, gy); for (let x = -1600; x <= 3600; x += 60) g.lineTo(x, gy - 60 - Math.sin(x * 0.003) * 50); g.lineTo(3600, gy); g.fill(); for (const x of [200, 1700]) pine(g, x, gy - 40, 0.8); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = STONE; g.fillRect(-1600, gy, 5200, 900); seg(g, [[-1600, gy], [3600, gy]], 8, INK);
    if (o.tent !== false) { shape(g, [[1300, gy], [1500, gy - 260], [1700, gy]], PAPER, 7); seg(g, [[1500, gy - 260], [1500, gy]], 5, INK); }
    const x0 = 420, x1 = 1220, y0 = gy + 70, y1 = gy + 380; g.fillStyle = DARKG; g.fillRect(x0, y0, x1 - x0, y1 - y0); outline(g, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 7);
    for (let i = 1; i < 3; i++) seg(g, [[x0, y0 + i * 100], [x1, y0 + i * 100 + Math.sin(i) * 10]], 3, MID);
    g.strokeStyle = PAPER; g.lineWidth = 3; for (let x = x0; x <= x1; x += 160) seg(g, [[x, y0], [x, y1]], 3, PAPER); for (let y = y0; y <= y1; y += 100) seg(g, [[x0, y], [x1, y]], 3, PAPER);
    for (const [fx, fy, kind] of o.finds || []) find(g, kind, fx, fy, 0.5, t);
    if (o.sign) { seg(g, [[300, gy + 60], [300, gy - 160]], 8, INK); box(g, 150, gy - 260, 300, 110, PAPER, 6, 6); text(g, o.sign, 300, gy - 190, { size: 40, color: INK, font: FONTS.ui, weight: 900 }); } });
  return { GY: gy }; }
// British Museum conservation room: light table + map + lamp
export function bmlab(g, t, cam, o = {}) { const gy = E.H * 0.86;
  layer(g, cam, 0.35, (g) => { all(g, BG); g.fillStyle = CLAY; g.fillRect(-1600, -200, 5200, gy + 200); for (let i = 0; i < 6; i++) box(g, 60 + i * 310, 80, 260, 120, STONE, 5, 6); text(g, 'BRITISH MUSEUM', 960, 260, { size: 34, color: MID, font: FONTS.ui, weight: 900 }); });
  layer(g, cam, 0.85, (g) => { box(g, 300, 560, 1320, 60, DARKG, 7, 6); for (const x of [360, 1560]) seg(g, [[x, 620], [x, gy + 100]], 12, INK);
    if (o.map !== false) { g.save(); g.translate(960, 420); g.scale(1, 0.55); whiteMap(g, 0, 0, 0.9, t, { peel: o.peel, glow: o.glow, light: o.light }); g.restore(); }
    seg(g, [[1660, 560], [1660, 120], [1380, 200]], 10, INK); poly(g, [[1330, 190], [1440, 190], [1410, 250], [1360, 250]], INK); if (o.light) { g.save(); g.globalAlpha = 0.25; poly(g, [[1360, 250], [1410, 250], [1300, 560], [900, 560]], ACC); g.restore(); } });
  return { GY: gy }; }

// ---------------------------------------------------------------- White's map ("La Virginea Pars"), stylised. ≈ 900x600 * s
// o.peel 0..1 lifts the patch to reveal the fort symbol; o.glow pulses the symbol
export function whiteMap(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const W = 900, H = 600;
  box(g, -W / 2, -H / 2, W, H, PAPER, 8, 6); g.save(); rr(g, -W / 2, -H / 2, W, H, 6); g.clip();
  // land on the left, sea to the right; barrier islands; rivers
  const coast = [[-450, -300], [-60, -300], [-20, -200], [-80, -120], [40, -40], [-30, 40], [60, 130], [-10, 220], [40, 300], [-450, 300]]; poly(g, coast, STONE); outline(g, coast, 5, INK, false);
  g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(240, -300); g.quadraticCurveTo(300, -60, 230, 120); g.quadraticCurveTo(200, 230, 120, 300); g.stroke();
  g.lineWidth = 4; for (const [a, b] of [[[-60, -120], [-300, -150]], [[-40, -110], [-250, -60]], [[-30, 40], [-260, 80]]]) { g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 30, b[0], b[1]); g.stroke(); }
  g.beginPath(); g.ellipse(130, 20, 26, 60, 0.2, 0, Math.PI * 2); g.fillStyle = STONE; g.fill(); g.stroke();
  for (let i = 0; i < 4; i++) { g.save(); g.translate(360, -200 + i * 120); seg(g, [[-30, 0], [30, 0]], 4, MID); seg(g, [[0, -10], [0, -40]], 4, MID); poly(g, [[0, -40], [20, -26], [0, -18]], MID); g.restore(); }
  text(g, 'VIRGINIA', -250, 250, { size: 46, color: INK, font: FONTS.serif, weight: 900, italic: true });
  // fort symbol under the patch (at head of the river, inland)
  const fx = -300, fy = -150, pk = clamp(o.peel || 0); if (pk > 0 || o.reveal) { const gk = o.glow ? 0.8 + 0.2 * Math.sin(t * 5) : 1; g.save(); g.globalAlpha = gk; ring(g, fx, fy, 30, 7, ACC); seg(g, [[fx - 22, fy + 22], [fx + 22, fy - 22]], 6, ACC); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; poly(g, [[fx + Math.cos(a) * 30, fy + Math.sin(a) * 30], [fx + Math.cos(a + 0.4) * 46, fy + Math.sin(a + 0.4) * 46], [fx + Math.cos(a - 0.4) * 46, fy + Math.sin(a - 0.4) * 46]], ACC); } g.restore(); }
  if (pk < 1) { g.save(); g.translate(fx - 70, fy - 70); g.rotate(-pk * 0.9); g.translate(0, -pk * 160); box(g, 0, 0, 140, 140, CLAY, 4, 2); seg(g, [[20, 70], [120, 70]], 3, MID); g.restore(); }
  // second patch elsewhere (stays down)
  box(g, 60, 160, 110, 90, CLAY, 4, 2);
  if (o.light) { g.save(); g.globalAlpha = 0.2; all(g, '#fff8d8'); g.restore(); }
  g.restore(); g.restore(); }
// ---------------------------------------------------------------- finds
export function signet(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.ellipse(0, 60, 80, 90, 0, 0, Math.PI * 2); g.stroke(); g.strokeStyle = o.col || STONE; g.lineWidth = 14; g.stroke();
  circle(g, 0, -40, 78, o.col || STONE); ring(g, 0, -40, 78, 7, INK); ring(g, 0, -40, 64, 3, INK);
  // stylised lion passant: body, legs, maned head, tail
  g.save(); g.translate(0, -40); g.fillStyle = INK; g.beginPath(); g.ellipse(4, 8, 34, 16, 0, 0, Math.PI * 2); g.fill(); for (const lx of [-20, -6, 16, 30]) seg(g, [[lx, 14], [lx + 2, 36]], 6, INK);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; poly(g, [[-30 + Math.cos(a) * 12, -10 + Math.sin(a) * 12], [-30 + Math.cos(a + 0.3) * 24, -10 + Math.sin(a + 0.3) * 24], [-30 + Math.cos(a - 0.3) * 24, -10 + Math.sin(a - 0.3) * 24]], INK); } circle(g, -30, -10, 13, INK);
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(36, 4); g.quadraticCurveTo(56, -20, 46, -32); g.stroke(); g.restore(); g.restore(); }
export function slate(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || -0.08); g.scale(s, s); box(g, -150, -100, 300, 200, DARKG, 8, 10); g.strokeStyle = PAPER; g.lineWidth = 4; for (let i = 0; i < 4; i++) { g.beginPath(); for (let xx = -110; xx < 110; xx += 12) g.lineTo(xx, -50 + i * 32 + Math.sin(xx * 0.3 + i) * 4); g.stroke(); } g.restore(); }
export function shards(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const P = [[[-120, -40], [-40, -60], [-20, 10], [-100, 30]], [[0, -50], [90, -30], [70, 40], [10, 20]], [[-60, 50], [20, 40], [30, 100], [-50, 110]]]; P.forEach((q, i) => { shape(g, q, i === 1 ? STONE : CLAY, 6); seg(g, [[q[0][0] + 10, q[0][1] + 20], [q[1][0] - 10, q[1][1] + 20]], 4, MID); }); g.restore(); }
export function gunbits(g, x, y, s, t) { g.save(); g.translate(x, y); g.rotate(-0.2); g.scale(s, s); rr(g, -180, -14, 300, 28, 10); g.fillStyle = DARKG; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); shape(g, [[110, -18], [190, -30], [200, 30], [110, 18]], WOOD, 6); seg(g, [[20, 14], [40, 50], [70, 50]], 6, INK); g.restore(); }
function find(g, kind, x, y, s, t) { if (kind === 'ring') signet(g, x, y, s * 0.5, t); else if (kind === 'slate') slate(g, x, y, s * 0.6, t); else if (kind === 'gun') gunbits(g, x, y, s * 0.6, t); else shards(g, x, y, s * 0.7, t); }
export function dareStone(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0.04); g.scale(s, s); const P = [[-170, -110], [150, -130], [190, 40], [140, 120], [-160, 130], [-200, 10]]; shape(g, P, STONE, 8);
  g.strokeStyle = INK; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); for (let xx = -140; xx < 140; xx += 14) g.lineTo(xx, -70 + i * 36 + ((xx * 7 + i * 13) % 9)); g.stroke(); } if (o.fake) { g.save(); g.rotate(-0.15); rr(g, -150, -40, 300, 80, 8); g.strokeStyle = ACC; g.lineWidth = 9; g.stroke(); text(g, 'HOAX', 0, 18, { size: 60, color: ACC, font: FONTS.ui, weight: 900 }); g.restore(); } g.restore(); }
// crescent of ships on the horizon
export function armada(g, x, y, s, t, k = 1) { const n = 13; for (let i = 0; i < n; i++) { const u = i / (n - 1) - 0.5, kk = clamp(k * n - i * 0.6); if (kk <= 0) continue; g.save(); g.globalAlpha = Math.min(1, kk); ship(g, x + u * 1500 * s, y - Math.cos(u * 3) * 50 * s + 30, 0.18 * s, t, { ph: i, flagCol: ACC, cross: true }); g.restore(); } }
export function baby(g, x, y, s, t) { g.save(); g.translate(x, y); g.rotate(-0.35 + Math.sin(t * 2) * 0.05); g.scale(s, s);
  g.fillStyle = PAPER; g.beginPath(); g.moveTo(-40, -30); g.quadraticCurveTo(-70, 40, -20, 70); g.quadraticCurveTo(40, 90, 80, 30); g.quadraticCurveTo(60, -40, -40, -30); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  g.fillStyle = PAPER; g.beginPath(); g.arc(-40, -34, 46, 0, Math.PI * 2); g.fill(); g.stroke(); circle(g, -40, -30, 30, INK);
  g.strokeStyle = PAPER; g.lineWidth = 3.5; g.lineCap = 'round'; for (const ex of [-52, -28]) { g.beginPath(); g.arc(ex, -34, 6, 0.2, Math.PI - 0.2); g.stroke(); } g.beginPath(); g.arc(-40, -20, 5, 0.3, Math.PI - 0.3); g.stroke();
  for (let i = 0; i < 3; i++) seg(g, [[-30 + i * 30, 10 + i * 4], [0 + i * 30, 60 - i * 6]], 4, MID); g.restore(); }
// framed watercolour of a village (longhouses, fields, dancers ring)
export function watercolour(g, x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); box(g, -230, -170, 460, 340, PAPER, 8, 4); g.save(); rr(g, -230, -170, 460, 340, 4); g.clip();
  g.fillStyle = CLAY; g.fillRect(-230, 20, 460, 160); for (let i = 0; i < 3; i++) { const hx = -150 + i * 130; rr(g, hx - 46, -40, 92, 60, 30); g.fillStyle = STONE; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); seg(g, [[hx, -40], [hx, 20]], 3, MID); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + t * 0.5, px = 120 + Math.cos(a) * 60, py = 100 + Math.sin(a) * 22; circle(g, px, py - 40, 8, INK); seg(g, [[px, py - 32], [px, py]], 5, INK); }
  for (let i = 0; i < 5; i++) seg(g, [[-210 + i * 40, 160], [-200 + i * 40, 60]], 4, MID);
  g.restore(); text(g, o.cap || 'JOHN WHITE, c.1585', 0, 200, { size: 26, color: INK, font: FONTS.ui, weight: 900 }); g.restore(); }
export function letter(g, x, y, s, t, k = 1) { g.save(); g.translate(x, y); g.rotate(-0.05); g.scale(s, s); box(g, -220, -280, 440, 560, PAPER, 7, 4); for (let i = 0; i < 12; i++) { const w = clamp(k * 12 - i); if (w > 0) seg(g, [[-170, -220 + i * 40], [-170 + 330 * w * (i % 3 === 2 ? 0.7 : 1), -220 + i * 40]], 5, MID); } g.restore(); }

// ---------------------------------------------------------------- maps
export const PLACES = { roanoke: [-75.67, 35.88], croatoan: [-75.62, 35.4], hatteras: [-75.55, 35.25], sitex: [-76.74, 36.03], chesapeake: [-76.1, 37.15], jamestown: [-76.78, 37.21], england: [-1.5, 52.0], london: [-0.1, 51.5], plymouth: [-4.14, 50.37], spain: [-4.0, 40.2], america: [-77.5, 36.5], carib: [-73, 19], lisbon: [-9.14, 38.7] };
export function mapProj(o = {}) { const lon0 = o.lon0 ?? -76.2, lat0 = o.lat0 ?? 36.2, k = o.k ?? 420, cx = o.cx ?? 960, cy = o.cy ?? 540, cl = Math.cos((lat0 * Math.PI) / 180); return ([lon, lat]) => [cx + (lon - lon0) * k * cl, cy - (lat - lat0) * k]; }
const MAINLAND = [[-80, 39.6], [-76.2, 39.6], [-76.45, 38.9], [-76.3, 38.3], [-76.35, 37.6], [-76.3, 37.15], [-76.1, 36.95], [-75.97, 36.88], [-75.92, 36.6], [-76.0, 36.3], [-76.3, 36.2], [-76.75, 36.12], [-76.3, 36.0], [-75.95, 35.95], [-75.75, 35.85], [-75.82, 35.62], [-76.2, 35.45], [-76.5, 35.25], [-76.45, 35.05], [-76.7, 34.95], [-77.0, 34.68], [-77.4, 34.5], [-77.9, 34.0], [-80, 33.4]];
const DELMARVA = [[-76.2, 39.6], [-75.0, 39.6], [-75.05, 38.45], [-75.45, 37.95], [-75.92, 37.12], [-76.0, 37.35], [-75.95, 37.9], [-76.15, 38.35], [-76.25, 39.0]];
const BANKS = [[-75.92, 36.6], [-75.78, 36.25], [-75.62, 35.95], [-75.5, 35.6], [-75.46, 35.35], [-75.53, 35.23], [-75.75, 35.18], [-76.0, 35.06], [-76.3, 34.85], [-76.55, 34.6]];
const CROATOAN = [[-75.5, 35.6], [-75.46, 35.35], [-75.53, 35.23], [-75.75, 35.18]];
const RIVERS = [[[-76.72, 36.05], [-76.8, 36.3], [-76.9, 36.55]], [[-76.72, 36.0], [-77.0, 35.95], [-77.3, 36.1]], [[-76.75, 37.3], [-77.0, 37.35], [-77.4, 37.45]]];
// ncMap(g,t,{view, pins:[[place,k,label,side,hot]], arrows:[[a,b,k,dashed]], croatoan:k, sitex:k, rivers, labels})
export function ncMap(g, t, o = {}) { const pj = mapProj(o.view || {}); all(g, BG); const land = (P, fill, w = 5) => { const Q = P.map(pj); poly(g, Q, fill); outline(g, Q, w); };
  land(MAINLAND, LAND, 6); land(DELMARVA, LAND, 6);
  g.lineCap = 'round'; const B = BANKS.map(pj); seg(g, B, 22, INK); seg(g, B, 12, LAND);
  if (o.croatoan) { g.save(); g.globalAlpha = clamp(o.croatoan); seg(g, CROATOAN.map(pj), 18, ACC); g.restore(); }
  { const [x, y] = pj(PLACES.roanoke), sc = (o.view?.k ?? 420) / 420; g.fillStyle = LAND; g.beginPath(); g.ellipse(x, y, 10 * sc, 26 * sc, 0.15, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  if (o.rivers !== false) for (const R of RIVERS) seg(g, R.map(pj), 6, BG);
  if (o.sitex) { const [x, y] = pj(PLACES.sitex), k = ease.outBack(clamp(o.sitex)); g.save(); g.translate(x, y); g.scale(k, k); ring(g, 0, 0, 30, 7, ACC); seg(g, [[-22, 22], [22, -22]], 6, ACC); seg(g, [[-22, -22], [22, 22]], 6, ACC); g.restore(); }
  if (o.labels !== false) { const L = (s, p, dx = 0, dy = 0, sz = 30) => { const [x, y] = pj(p); text(g, s, x + dx, y + dy, { size: sz, color: INK, font: FONTS.ui, weight: 900 }); }; L('ATLANTIC OCEAN', [-74.9, 35.6], 0, 0, 36); L('NORTH CAROLINA', [-77.9, 36.85], 0, 0, 34); L('ALBEMARLE SOUND', [-76.2, 36.1], 0, 0, 22); L('PAMLICO SOUND', [-76.0, 35.25], 0, 0, 24); }
  for (const [a, b, k0, dashed] of o.arrows || []) { const k = clamp(k0); if (k <= 0) continue; arrowArc(g, pj(PLACES[a] || a), pj(PLACES[b] || b), k, dashed); }
  for (const p of o.pins || []) pin(g, pj(PLACES[p[0]] || p[0]), ...p.slice(1));
  return {}; }
const NAM = [[-100, 62], [-64, 60], [-55, 52], [-60, 46], [-66, 44.6], [-70, 43.5], [-70.2, 41.7], [-74, 40.5], [-75.5, 37.5], [-75.6, 35.3], [-77.5, 34.4], [-81, 31.5], [-80.1, 27], [-80.4, 25.2], [-81.7, 26], [-82.7, 28], [-84, 30], [-88, 30.3], [-90, 29.2], [-97, 27.5], [-97.5, 20], [-96, 19], [-94.5, 18.2], [-91, 18.7], [-90.4, 21], [-87, 21.5], [-88, 16], [-83.3, 15], [-83.6, 11], [-81.5, 8.8], [-77.5, 8.5], [-75.5, 10.7], [-71.5, 12.3], [-62, 10.6], [-52, 5], [-50, 0], [-100, 0]];
const EURAF = [[-9.3, 43.2], [-8.8, 37], [-6, 36.2], [-5.8, 35.8], [-9.6, 30.4], [-16, 24], [-17, 20], [-17, 0], [40, 0], [40, 62], [8, 62], [8, 54], [4, 51.5], [1.5, 50.2], [-1.5, 48.8], [-4.7, 48.3], [-1.2, 46], [-1.5, 43.4]];
const BRIT = [[-5.7, 50.1], [1.4, 51.2], [1.7, 52.7], [0, 53.5], [-0.3, 54.5], [-1.6, 55.6], [-2, 57.6], [-3.5, 58.6], [-5, 58.6], [-6.2, 56.5], [-4.9, 55], [-3, 54.9], [-3.2, 53.4], [-4.6, 53.3], [-4.2, 52.3], [-5.2, 51.7], [-3.5, 51.2]];
const IRE = [[-6, 52.2], [-6.2, 54], [-7.5, 55.3], [-10, 54.2], [-10.3, 51.8], [-8, 51.6]], CUBA = [[-85, 21.9], [-80, 23.2], [-74.2, 20.2], [-77.7, 19.9], [-81, 21.7]], HISP = [[-74.5, 19.8], [-68.4, 18.6], [-71, 17.6], [-74.4, 18.3]], IBERIA = [[-9.3, 43.2], [-8.8, 37], [-6, 36.2], [-2, 36.7], [0, 38.8], [3.2, 42], [3, 43.3], [-1.5, 43.4]];
// atlanticMap(g,t,{view, england:k, spain:k, colonies:k, pins, arrows})
export function atlanticMap(g, t, o = {}) { const pj = mapProj(o.view || { lon0: -42, lat0: 38, k: 22 }); all(g, BG); const land = (P, fill, w = 5) => { const Q = P.map(pj); poly(g, Q, fill); outline(g, Q, w); };
  land(NAM, LAND, 6); land(EURAF, LAND, 6); land(BRIT, o.england ? ACC : LAND, 6); land(IRE, LAND, 5); land(CUBA, o.spain ? STONE : LAND, 4); land(HISP, o.spain ? STONE : LAND, 4); if (o.spain) land(IBERIA, STONE, 6);
  if (o.labels !== false) { const L = (s, p, sz = 34) => { const [x, y] = pj(p); text(g, s, x, y, { size: sz, color: INK, font: FONTS.ui, weight: 900 }); }; L('ATLANTIC OCEAN', [-40, 33], 40); if (o.spain) { L('SPAIN', [-4, 40.4]); L('NEW SPAIN', [-90, 22], 30); } }
  for (const [a, b, k0, dashed] of o.arrows || []) { const k = clamp(k0); if (k <= 0) continue; arrowArc(g, pj(PLACES[a] || a), pj(PLACES[b] || b), k, dashed); }
  for (const p of o.pins || []) pin(g, pj(PLACES[p[0]] || p[0]), ...p.slice(1));
  if (o.fleet) { const [x, y] = pj([-14, 45]); armada(g, x, y, 0.75, t, o.fleet); }
  return {}; }
function arrowArc(g, A, B, k, dashed) { const m = [(A[0] + B[0]) / 2 + (B[1] - A[1]) * 0.15, (A[1] + B[1]) / 2 - (B[0] - A[0]) * 0.15]; const P = []; for (let i = 0; i <= 30 * k; i++) { const u = i / 30; P.push([(1 - u) * (1 - u) * A[0] + 2 * u * (1 - u) * m[0] + u * u * B[0], (1 - u) * (1 - u) * A[1] + 2 * u * (1 - u) * m[1] + u * u * B[1]]); }
  g.save(); if (dashed) g.setLineDash([18, 14]); seg(g, P, 10, ACC); g.restore();
  if (k >= 1 && P.length > 2) { const [x2, y2] = P[P.length - 1], [x1, y1] = P[P.length - 3], a2 = Math.atan2(y2 - y1, x2 - x1); poly(g, [[x2 + Math.cos(a2) * 24, y2 + Math.sin(a2) * 24], [x2 + Math.cos(a2 + 2.4) * 26, y2 + Math.sin(a2 + 2.4) * 26], [x2 + Math.cos(a2 - 2.4) * 26, y2 + Math.sin(a2 - 2.4) * 26]], ACC); } }
function pin(g, [x, y], k0, label, side, hot) { const k = ease.outBack(clamp(k0)); if (k <= 0) return; circle(g, x, y, 16 * k, hot ? ACC : INK); ring(g, x, y, 24 * k, 5, hot ? ACC : INK);
  if (label) { const sz = 34; g.save(); g.font = `900 ${sz}px ${FONTS.ui}`; const w = g.measureText(label).width + 36; g.restore(); const dx = side === 'l' ? -w - 34 : 34, dy = side === 'u' ? -80 : side === 'd' ? 40 : -sz * 0.7;
    g.save(); g.globalAlpha = clamp(k0 * 2); rr(g, x + (side === 'u' || side === 'd' ? -w / 2 : dx), y + dy, w, sz * 1.5, sz * 0.75); g.fillStyle = hot ? ACC : INK; g.fill(); text(g, label, x + (side === 'u' || side === 'd' ? 0 : dx + w / 2), y + dy + sz * 0.78, { size: sz, color: '#ffffff', font: FONTS.ui, weight: 900 }); g.restore(); } }
export function ncmap(g, t, cam, o = {}) { ncMap(g, t, o); return { GY: E.H * 0.85 }; }
export function atlantic(g, t, cam, o = {}) { atlanticMap(g, t, o); return { GY: E.H * 0.85 }; }
