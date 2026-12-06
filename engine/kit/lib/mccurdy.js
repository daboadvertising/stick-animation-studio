// mccurdy.js — "A TV Crew Found a Real Body in a Funhouse" (Elmer McCurdy, 1880-1911-1977): sets & props.
// Drawn in the classic palette; the lamplit grade warms them.
// Sets: funhouse (dark-ride corridor under warm work lamps; opts track (default true), gallows x, sign, dark 0..1),
//   pike (1970s seaside amusement park: sea, pier, coaster, "THE PIKE" arch), morgue (coroner's exam room, tiles, steel table; opt table false),
//   maine (snowy 1880s Maine village; opt snow fall), barn (hay shed interior; opts night, dawn), ranch (hay shed outside at dawn, fence),
//   parlour (1911 small-town funeral parlour; opts sign text), tent (striped carnival tent; opts banner text),
//   crimemuseum (dim gallery of wax outlaws on plinths), lobby (1930s cinema lobby; opt poster text), warehouse (LA storage, crates; opt dark 0..1),
//   rushmore (mountain of carved stone heads above a small show tent; opt wind 0..1), boothill (Guthrie hillside cemetery; opt grave x, concrete 0..1),
//   railnight (prairie at night with a steam train; opts stopped, blast 0..1), banknight (small-town brick bank at night), station (police front desk).
// Props: corpse (the mummified outlaw: pose 'hang'|'stand'|'lie'; opts armOff, suit, hat, paint, glow, rot), arm (snapped arm with bone),
//   steelTable, penny, ticket, tweezers, testTube, gasCheck, nitro, safe, fusedCoins, whiskeyJug, pocketWatch, revolver, wanted, tinCup,
//   signBoard, banner, plinth, filmPoster, glassCase, sheetFigure, xrayBox, hearse, cementMixer, gravestone, clapper, tvCamera, rideCar, hayBale,
//   lawBadge, fileCard, timeline.
import { E, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, rng, clamp, lerp, ease } from '/engine/core.js';
const INK = '#141414', RED = '#d9483b', ACC = '#f07a1a', PAPER = '#f4efe4', GREY = '#6f695e', WOOD = '#a0703f', WOOD2 = '#6d4424',
  SKIN = '#a8784c', SKIN2 = '#7a5230', STEEL = '#c9ccc8', STEEL2 = '#9aa0a0', HAY = '#e8c36a', HAY2 = '#c99a3e', COPPER = '#c9743a', SAND = '#e3bd84';
const all = (g, c) => { g.fillStyle = c; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const path = (g, P, close = true) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); };
const shape = (g, P, fill, w = 6) => { poly(g, P, fill); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.lineJoin = 'round'; path(g, P); g.stroke(); } };
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const oval = (g, x, y, rx, ry, fill, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
export const lbl = (g, s, x, y, size = 30, col = INK, font = FONTS.ui) => text(g, s, x, y, { size, color: col, font, weight: 900 });
export const serif = (g, s, x, y, size = 30, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.serif || FONTS.ui, weight: 700 });
const sky = (g, cols) => { const gr = g.createLinearGradient(0, -200, 0, 900); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); g.fillStyle = gr; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9); };
const cloud = (g, x, y, s = 1, c = '#ffffff') => { for (const [dx, dy, r] of [[-60, 0, 46], [0, -24, 60], [64, 0, 46]]) circle(g, x + dx * s, y + dy * s, r * s, c); };
const glow = (g, x, y, r, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, alpha(c, a)); gr.addColorStop(1, alpha(c, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
const bulb = (g, x, y, len, t = 0) => { seg(g, [[x, y - len], [x, y]], 4, INK); glow(g, x, y + 14, 150, '#ffd98a', 0.45); circle(g, x, y + 14, 16, '#fff2c4'); ring(g, x, y + 14, 16, 4, INK); box(g, x - 10, y - 6, 20, 12, '#555', 3, 2); };

// ---------------------------------------------------------------- the corpse (Elmer McCurdy after 1911)
const CP = {
  hang: { head: [6, -196], sh: [0, -166], hip: [0, -78], eF: [10, -122], hF: [14, -86], eB: [-10, -122], hB: [-14, -86], kF: [8, -40], fF: [12, 4], kB: [-6, -40], fB: [-8, 6] },
  stand: { head: [0, -200], sh: [0, -168], hip: [0, -80], eF: [12, -126], hF: [16, -88], eB: [-12, -126], hB: [-16, -88], kF: [8, -40], fF: [10, 0], kB: [-8, -40], fB: [-10, 0] },
  rifle: { head: [0, -200], sh: [0, -168], hip: [0, -80], eF: [26, -132], hF: [34, -150], eB: [-6, -128], hB: [24, -120], kF: [8, -40], fF: [10, 0], kB: [-8, -40], fB: [-10, 0] } };
// x, y = feet (or hip line when lying). o: pose, armOff, suit, hat, paint ('red'), glow, rot, s
export function corpse(g, x, y, s = 1, o = {}) { const pose = o.pose || 'stand'; const lie = pose === 'lie'; const J = CP[lie ? 'stand' : pose] || CP.stand;
  s *= 1.45; g.save(); if (lie) { g.translate(x + 100 * s, y - 22 * s); g.rotate(-Math.PI / 2); } else g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  const body = o.paint === 'red' ? '#c4563e' : SKIN, body2 = o.paint === 'red' ? '#9a3a28' : SKIN2, suit = o.suit ? '#3b3330' : null;
  if (o.glow) glow(g, 0, -110, 170, o.paint === 'red' ? '#ffb08a' : '#fff0a8', 0.35 * o.glow);
  const limb = (pts, w, c) => { seg(g, pts, w + 10, INK); seg(g, pts, w, c); };
  // legs
  limb([J.hip, J.kB, J.fB], 16, suit || body2); limb([J.hip, J.kF, J.fF], 16, suit || body);
  // torso
  limb([J.sh, J.hip], 30, suit || body); if (suit) { poly(g, [[J.sh[0] - 6, J.sh[1] + 4], [J.sh[0] + 6, J.sh[1] + 4], [J.sh[0], J.sh[1] + 40]], '#efe6d6'); seg(g, [[J.sh[0], J.sh[1] + 12], [J.sh[0], J.sh[1] + 40]], 5, RED); }
  // ribs hint
  if (!suit) for (let i = 0; i < 3; i++) seg(g, [[J.sh[0] - 8, J.sh[1] + 22 + i * 14], [J.sh[0] + 8, J.sh[1] + 22 + i * 14]], 3, alpha(INK, 0.5));
  // arms
  limb([J.sh, J.eB, J.hB], 13, suit || body2);
  if (!o.armOff) limb([J.sh, J.eF, J.hF], 13, suit || body); else { seg(g, [J.sh, [J.sh[0] + 10, J.sh[1] + 18]], 23, INK); circle(g, J.sh[0] + 10, J.sh[1] + 20, 8, '#f4ead2'); ring(g, J.sh[0] + 10, J.sh[1] + 20, 8, 4, INK); }
  // head: dried, sunken, eyes shut, mouth slightly open
  const [hx, hy] = J.head; oval(g, hx, hy, 27, 30, body, 7); oval(g, hx - 10, hy - 2, 7, 5, body2, 0); oval(g, hx + 10, hy - 2, 7, 5, body2, 0);
  seg(g, [[hx - 15, hy - 2], [hx - 5, hy - 2]], 4, INK); seg(g, [[hx + 5, hy - 2], [hx + 15, hy - 2]], 4, INK); oval(g, hx, hy + 14, 6, 5, '#3a2416', 3);
  seg(g, [[hx - 18, hy + 6], [hx - 12, hy + 22]], 2, alpha(INK, 0.5)); seg(g, [[hx + 18, hy + 6], [hx + 12, hy + 22]], 2, alpha(INK, 0.5));
  if (o.hat) { box(g, hx - 44, hy - 30, 88, 10, '#5e4a34', 5, 4); box(g, hx - 24, hy - 58, 48, 30, '#5e4a34', 5, 8); }
  if (o.moustache !== false && !o.paint) { seg(g, [[hx - 10, hy + 8], [hx + 10, hy + 8]], 5, '#3a2416'); }
  g.restore(); }
// the snapped arm: elbow-to-hand stick with exposed bone and dried muscle at the break. Drawn horizontally, break at the right.
export function arm(g, x, y, s = 1, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const c1 = o.paint === 'red' ? '#c4563e' : SKIN, c2 = o.paint === 'red' ? '#9a3a28' : SKIN2;
  seg(g, [[-120, 0], [40, 0]], 40, INK); seg(g, [[-120, 0], [40, 0]], 28, c1); oval(g, -138, 0, 24, 20, c1, 6); for (let i = 0; i < 3; i++) { seg(g, [[-152, -12 + i * 11], [-176, -16 + i * 13]], 12, INK); seg(g, [[-152, -12 + i * 11], [-176, -16 + i * 13]], 6, c2); }
  shape(g, [[34, -16], [52, -10], [46, 0], [56, 12], [36, 16]], '#9c3a2a', 4); seg(g, [[40, 0], [96, -4]], 16, INK); seg(g, [[40, 0], [96, -4]], 9, '#f6eedb'); oval(g, 100, -4, 12, 10, '#f6eedb', 4);
  g.restore(); }
// gallows + hanging corpse. x = rope x, gy = floor; s = corpse scale (1 ~ a figure at s 2). Rope from the beam to the neck.
export function gallowsHang(g, x, gy, s = 1, o = {}) { const S = s * 1.45, feet = gy - (o.lift ?? 70), neck = feet - 168 * S, beam = neck - (o.rope ?? 110);
  if (o.frame !== false) { seg(g, [[x + 230, gy], [x + 230, beam - 10]], 22, WOOD); seg(g, [[x - 60, beam], [x + 260, beam]], 20, WOOD); seg(g, [[x + 230, beam + 110], [x + 120, beam]], 12, WOOD); }
  seg(g, [[x, beam], [x + 4, neck - 20]], 6, '#c9a06a'); corpse(g, x, feet, s, { pose: 'hang', ...o }); oval(g, x + 4, neck - 8, 22, 10, alpha('#c9a06a', 0), 5); }

// ---------------------------------------------------------------- props
export function steelTable(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -330, -230, 660, 34, STEEL, 6, 8); seg(g, [[-330, -196], [330, -196]], 4, STEEL2);
  for (const dx of [-280, 280]) box(g, dx - 12, -196, 24, 196, STEEL2, 5, 3); box(g, -280, -60, 560, 14, STEEL2, 4, 3); g.restore(); }
export function penny(g, x, y, s = 1, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); circle(g, 0, 0, 40, '#c77b3e'); ring(g, 0, 0, 40, 6, INK); ring(g, 0, 0, 31, 3, alpha(INK, 0.4)); lbl(g, o.year || '1924', 0, 6, 22, '#5a2e12'); g.restore(); }
export function ticket(g, x, y, s = 1, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -150, -60, 300, 120, '#f2d9a0', 6, 6); for (const dx of [-150, 150]) circle(g, dx, 0, 16, '#00000000');
  g.setLineDash([8, 8]); seg(g, [[90, -56], [90, 56]], 3, INK); g.setLineDash([]); serif(g, o.l1 || "LOUIS SONNEY'S", -30, -20, 22); serif(g, o.l2 || 'MUSEUM OF CRIME', -30, 12, 24, RED); lbl(g, 'ADMIT ONE', -30, 40, 14, GREY); g.restore(); }
export function tweezers(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); seg(g, [[0, 0], [-260, -18]], 9, STEEL2); seg(g, [[0, 0], [-260, 18]], 9, STEEL2); g.restore(); }
export function testTube(g, x, y, s = 1, k = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -22, -150, 44, 170, alpha('#e8f0ee', 0.9), 5, 22); box(g, -18, -40, 36, 56, k > 0.5 ? '#5fae5a' : '#d8e6d0', 0, 16); box(g, -26, -160, 52, 16, '#a8a8a8', 4, 4); g.restore(); }
export function gasCheck(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-40, -24], [40, -24], [34, 24], [-34, 24]], COPPER, 6); oval(g, 0, -24, 40, 10, '#e0915a', 5); g.restore(); }
export function nitro(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-30, 0], [30, 0], [30, -90], [12, -110], [12, -140], [-12, -140], [-12, -110], [-30, -90]], alpha('#e8f2ee', 0.95), 5); box(g, -28, -70, 56, 70, alpha('#f6e58a', 0.7), 0, 4); lbl(g, '☠', 0, -40, 34, INK); g.restore(); }
export function safe(g, x, gy, s = 1, blast = 0, t = 0) { g.save(); g.translate(x, gy); g.scale(s, s); if (blast < 0.5) { box(g, -130, -280, 260, 280, '#3f4a44', 7, 10); circle(g, 30, -150, 34, '#c9b06a'); ring(g, 30, -150, 34, 6, INK); seg(g, [[30, -150], [30, -176]], 5, INK); box(g, -100, -250, 200, 200, alpha('#ffffff', 0.05), 4, 6); }
  else { shape(g, [[-150, 0], [-140, -170], [-90, -230], [-20, -180], [40, -250], [110, -190], [150, -120], [140, 0]], '#3f4a44', 7); shape(g, [[-60, -40], [-50, -120], [30, -140], [80, -60], [40, -30]], '#2a2f2c', 4); for (const [cx, cy] of [[-30, -70], [10, -90], [40, -60], [-10, -50]]) { circle(g, cx, cy, 16, '#cfd2cf'); ring(g, cx, cy, 16, 3, INK); } }
  if (blast > 0 && blast < 0.6) { const k = blast / 0.6; glow(g, 0, -150, 400 * k + 60, '#ffd27a', 0.9 * (1 - k)); for (let i = 0; i < 10; i++) { const a = i * 0.63; seg(g, [[Math.cos(a) * 80 * k, -150 + Math.sin(a) * 80 * k], [Math.cos(a) * 260 * k, -150 + Math.sin(a) * 260 * k]], 10, alpha('#ffb347', 1 - k)); } }
  g.restore(); }
export function fusedCoins(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-90, 20], [-70, -40], [0, -60], [80, -30], [90, 30], [20, 50]], '#5c605b', 6); for (const [cx, cy, r] of [[-40, -10, 22], [10, -24, 20], [50, 4, 22], [-6, 22, 18]]) { circle(g, cx, cy, r, '#d4d7d2'); ring(g, cx, cy, r, 4, INK); } g.restore(); }
export function whiskeyJug(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); oval(g, 0, -60, 56, 62, '#c9a06a', 6); box(g, -14, -146, 28, 34, '#c9a06a', 5, 6); box(g, -10, -160, 20, 16, WOOD2, 4, 3); seg(g, [[-50, -70], [50, -70]], 5, WOOD2); lbl(g, 'XXX', 0, -40, 24, WOOD2); g.restore(); }
export function pocketWatch(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); circle(g, 0, 0, 50, '#e0b043'); ring(g, 0, 0, 50, 6, INK); circle(g, 0, 0, 38, '#fbf3e0'); circle(g, 0, -62, 12, '#e0b043'); ring(g, 0, -62, 12, 4, INK);
  seg(g, [[0, 0], [0, -26]], 5, INK); const a = t * 2; seg(g, [[0, 0], [Math.sin(a) * 30, -Math.cos(a) * 30]], 3, RED); g.restore(); }
export function revolver(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -20, -20, 130, 24, '#4a4a4a', 5, 4); box(g, -30, -30, 50, 40, '#5a5a5a', 5, 8); shape(g, [[-30, 0], [-6, 0], [-20, 70], [-50, 66]], WOOD2, 5); g.restore(); }
export function wanted(g, x, y, s = 1, rot = 0, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -150, -200, 300, 400, '#f3e6c4', 6, 4); serif(g, 'WANTED', 0, -150, 52, INK); box(g, -80, -110, 160, 140, '#e3d2a8', 4, 4);
  circle(g, 0, -60, 36, INK); seg(g, [[0, -24], [0, 30]], 26, INK); seg(g, [[-30, -86], [30, -86]], 8, '#5e4a34'); lbl(g, o.reward || '$2,000', 0, 80, 54, RED); serif(g, 'REWARD', 0, 140, 36); g.restore(); }
export function tinCup(g, x, y, s = 1, n = 3) { g.save(); g.translate(x, y); g.scale(s, s); shape(g, [[-40, -70], [40, -70], [32, 0], [-32, 0]], '#c9ccc8', 5); for (let i = 0; i < n; i++) oval(g, -16 + (i % 3) * 16, -74 - Math.floor(i / 3) * 8, 14, 6, '#d9d2c0', 3); g.restore(); }
export function signBoard(g, x, y, s = 1, lines = [], o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); const w = o.w || 420, h = o.h || 60 + lines.length * 54;
  box(g, -w / 2, -h / 2, w, h, o.bg || '#f3e6c4', 6, 6); lines.forEach((l, i) => serif(g, l, 0, -h / 2 + 48 + i * 54, o.size || 40, i === (o.red ?? -1) ? RED : INK)); g.restore(); }
export function banner(g, x, y, w, lines, o = {}) { g.save(); g.translate(x, y); const h = 70 + lines.length * 50; shape(g, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2 - 30, 0], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2 + 30, 0]], o.bg || '#b8443a', 6);
  lines.forEach((l, i) => serif(g, l, 0, -h / 2 + 52 + i * 50, o.size || 38, o.col || '#fbf0d6')); g.restore(); }
export function plinth(g, x, gy, s = 1, label) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -90, -60, 180, 60, '#8a5a32', 6, 4); if (label) { box(g, -70, -46, 140, 30, '#f3e6c4', 3, 3); lbl(g, label, 0, -30, 16); } g.restore(); }
export function filmPoster(g, x, y, s = 1, title = 'NARCOTIC!') { g.save(); g.translate(x, y); g.scale(s, s); box(g, -150, -220, 300, 440, '#2f2440', 7, 4); box(g, -130, -200, 260, 400, '#f2d9a0', 3, 3);
  for (let i = 0; i < 5; i++) seg(g, [[0, -60], [Math.cos(i * 1.26) * 120, -60 + Math.sin(i * 1.26) * 120]], 18, alpha(RED, 0.35)); circle(g, 0, -60, 40, INK); serif(g, title, 0, 110, title.length > 9 ? 40 : 52, RED); lbl(g, 'SEE IT!', 0, 160, 24); g.restore(); }
export function glassCase(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -110, -440, 220, 440, alpha('#cfe6ea', 0.28), 7, 6); seg(g, [[-80, -420], [-40, -340]], 5, alpha('#ffffff', 0.7)); box(g, -130, -20, 260, 20, WOOD2, 5, 3); g.restore(); }
export function sheetFigure(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-60, 0], [-70, -260], [-40, -380], [0, -410], [40, -380], [70, -260], [60, 0], [20, -16], [-20, -10]], '#ece4d2', 6); g.restore(); }
export function xrayBox(g, x, y, s = 1, k = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -360, -260, 720, 520, '#f6f3ea', 8, 12); glow(g, 0, 0, 380, '#ffffff', 0.4);
  // sepia photo (left base), x-ray skull slides from right to overlap
  box(g, -200, -200, 300, 380, '#d9b98a', 5, 4); circle(g, -50, -50, 90, '#a8805a'); seg(g, [[-50, 40], [-50, 170]], 80, '#a8805a'); seg(g, [[-100, -110], [0, -110]], 14, '#5e4a34'); for (const ex of [-80, -20]) circle(g, ex, -60, 8, INK); seg(g, [[-80, -18], [-20, -18]], 7, '#5e4a34');
  const ox = lerp(260, 0, clamp(k)); g.save(); g.globalAlpha *= 0.72; box(g, -200 + ox, -200, 300, 380, '#1d2a33', 4, 4); circle(g, -50 + ox, -50, 84, alpha('#dfeaf0', 0.85)); for (const ex of [-80, -20]) circle(g, ex + ox, -60, 20, '#1d2a33'); poly(g, [[-50 + ox, -40], [-60 + ox, -10], [-40 + ox, -10]], '#1d2a33'); for (let i = 0; i < 6; i++) box(g, -84 + ox + i * 12, 4, 10, 18, alpha('#dfeaf0', 0.85), 0, 2); g.restore();
  if (k >= 1) { ring(g, -50, -50, 100, 6, '#2fa36b'); } g.restore(); }
export function hearse(g, x, gy, s = 1, t = 0, o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); box(g, -200, -300, 300, 200, '#1d1a1f', 7, 10); for (const wx of [-180, -40]) box(g, wx + 10, -270, 110, 120, alpha('#cfe6ea', 0.5), 4, 4); poly(g, [[-210, -300], [110, -300], [70, -340], [-170, -340]], '#1d1a1f');
  for (const px of [-200, 100]) { seg(g, [[px, -340], [px, -380]], 6, INK); circle(g, px, -390, 12, '#2a2a2a'); }
  for (const wx of [-150, 50]) { circle(g, wx, -70, 66, alpha('#000', 0)); ring(g, wx, -70, 66, 10, INK); for (let i = 0; i < 8; i++) { const a = i * 0.785 + t * 3; seg(g, [[wx, -70], [wx + Math.cos(a) * 60, -70 + Math.sin(a) * 60]], 4, INK); } }
  seg(g, [[100, -150], [260, -140]], 8, WOOD2); g.restore(); }
export function cementMixer(g, x, gy, s = 1, t = 0, tip = 0) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -220, -110, 440, 60, '#d9a03a', 6, 6); for (const wx of [-150, 150]) { circle(g, wx, -40, 40, '#333'); ring(g, wx, -40, 40, 6, INK); }
  g.save(); g.translate(0, -220); g.rotate(-0.4 - tip * 0.6 + Math.sin(t * 3) * 0.02); oval(g, 0, 0, 160, 100, '#c9ccc8', 7); for (let i = 0; i < 4; i++) seg(g, [[-120 + i * 70, -80], [-80 + i * 70, 80]], 5, STEEL2); g.restore();
  if (tip > 0.3) { g.fillStyle = '#8f9290'; g.beginPath(); g.moveTo(140, -260); g.quadraticCurveTo(260, -200, 280, 0); g.lineTo(220, 0); g.quadraticCurveTo(230, -170, 130, -230); g.fill(); } g.restore(); }
export function gravestone(g, x, gy, s = 1, lines = ['ELMER', 'McCURDY'], o = {}) { g.save(); g.translate(x, gy); g.scale(s, s); shape(g, [[-110, 0], [-110, -220], [-80, -270], [80, -270], [110, -220], [110, 0]], '#d9d1c1', 7);
  lines.forEach((l, i) => serif(g, l, 0, -200 + i * 46, l.length > 8 ? 30 : 38)); if (o.nickel) { circle(g, 0, -282, 16, '#d9d2c0'); ring(g, 0, -282, 16, 4, INK); } g.restore(); }
export function clapper(g, x, y, s = 1, k = 0) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -110, -60, 220, 140, '#222', 6, 4); lbl(g, 'SHE FREAK', 0, 10, 26, '#f4efe4'); lbl(g, 'TAKE 1', 0, 50, 20, '#f4efe4');
  g.save(); g.translate(-110, -64); g.rotate(-0.5 * (1 - k)); box(g, 0, -30, 220, 30, '#f4efe4', 5, 3); for (let i = 0; i < 5; i++) poly(g, [[10 + i * 44, -30], [34 + i * 44, -30], [20 + i * 44, 0], [-4 + i * 44, 0]], INK); g.restore(); g.restore(); }
export function tvCamera(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); for (const dx of [-70, 0, 70]) seg(g, [[0, -230], [dx, 0]], 9, '#333'); box(g, -90, -330, 180, 110, '#3a3a3a', 6, 10); box(g, 90, -310, 70, 70, '#222', 5, 8); circle(g, 160, -276, 22, '#6a8aa0'); ring(g, 160, -276, 22, 5, INK);
  if (o.light) circle(g, -60, -310, 10, '#d9483b'); g.restore(); }
export function rideCar(g, x, gy, s = 1, o = {}) { g.save(); g.translate(x, gy); g.scale(s * (o.f || 1), s); shape(g, [[-150, -40], [-160, -170], [-110, -190], [120, -150], [150, -40]], o.col || '#b8443a', 7); for (const wx of [-100, 100]) { circle(g, wx, -26, 26, '#333'); ring(g, wx, -26, 26, 5, INK); } lbl(g, 'LAFF', 0, -96, 34, '#fbf0d6'); g.restore(); }
export function hayBale(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); box(g, -110, -90, 220, 90, HAY, 6, 10); for (let i = 0; i < 9; i++) seg(g, [[-96 + i * 24, -80], [-90 + i * 24, -10]], 3, HAY2); seg(g, [[-50, -90], [-50, 0]], 4, WOOD2); seg(g, [[50, -90], [50, 0]], 4, WOOD2); g.restore(); }
export function fileCard(g, x, y, s = 1, nm = '?', k = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -230, -130, 460, 260, '#fbf6e8', 6, 6); for (let i = 0; i < 4; i++) seg(g, [[-200, -50 + i * 44], [200, -50 + i * 44]], 2, alpha('#6a8aa0', 0.6)); seg(g, [[-230, -90], [230, -90]], 3, RED);
  lbl(g, 'CASE: LONG BEACH, 1976', 0, -108, 22, GREY); lbl(g, 'NAME:', -140, -10, 34); g.save(); g.globalAlpha *= clamp(k); lbl(g, nm, 70, -10, nm.length > 10 ? 40 : 54, nm === '?' ? RED : INK); g.restore(); g.restore(); }
export function timeline(g, x, y, s = 1, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); seg(g, [[-600, 0], [600, 0]], 10, INK); for (const [yr, px] of [[1880, -560], [1900, -340], [1920, -120], [1940, 100], [1960, 320], [1980, 540]]) { seg(g, [[px, -18], [px, 18]], 6, INK); lbl(g, String(yr), px, 56, 30); }
  const a = -560 + (1905 - 1880) * 11, b = -560 + (1940 - 1880) * 11; const kk = clamp(k); box(g, a, -26, (b - a) * kk, 52, alpha(ACC, 0.85), 5, 10); if (kk > 0.9) lbl(g, '1905 – 1940', (a + b) / 2, -60, 40, RED); g.restore(); }
export function lawBadge(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); const P = []; for (let i = 0; i < 12; i++) { const r = i % 2 ? 22 : 46, a = -Math.PI / 2 + i * Math.PI / 6; P.push([Math.cos(a) * r, Math.sin(a) * r]); } shape(g, P, '#e0b043', 5); g.restore(); }
export function rushHeads(g, x, gy, s = 1) { g.save(); g.translate(x, gy); g.scale(s, s); for (const [hx, hy, r] of [[-300, -420, 95], [-110, -440, 100], [70, -415, 92], [250, -400, 88]]) { oval(g, hx, hy, r * 0.8, r, '#cfc4b0', 6); for (const ex of [-0.3, 0.3]) oval(g, hx + ex * r, hy - 0.15 * r, r * 0.14, r * 0.06, '#9a8f7c', 0); seg(g, [[hx - r * 0.2, hy + 0.4 * r], [hx + r * 0.2, hy + 0.4 * r]], 5, '#9a8f7c'); seg(g, [[hx, hy - 0.05 * r], [hx + r * 0.08, hy + 0.2 * r]], 5, '#9a8f7c'); } g.restore(); }

// ---------------------------------------------------------------- sets
export function funhouse(g, t, cam, o = {}) { const gy = E.H * 0.8, dk = clamp(o.dark || 0);
  const W1 = o.warm ? '#e2b27a' : '#5e4b6a', W2 = o.warm ? '#ecc48e' : '#6e5a78';
  layer(g, cam, 0.45, (g) => { all(g, W1); for (let x = -400; x < 2600; x += 300) { box(g, x, -100, 280, gy + 100, W2, 0, 0); seg(g, [[x, -100], [x, gy]], 6, alpha(INK, 0.6)); }
    // painted spooky flats: a moon face, a bat, a skeleton grin, zigzags
    oval(g, 300, 260, 110, 110, '#f2d78a', 6); for (const ex of [270, 330]) circle(g, ex, 240, 12, INK); seg(g, [[260, 300], [340, 300]], 8, INK);
    shape(g, [[1500, 200], [1560, 160], [1600, 210], [1640, 160], [1700, 200], [1640, 230], [1600, 220], [1560, 230]], INK, 0);
    for (let i = 0; i < 12; i++) seg(g, [[700 + i * 70, 560], [735 + i * 70, 520]], 10, i % 2 ? '#f2d78a' : '#d9483b');
    // ceiling beams + work lamps
    for (let x = -200; x < 2400; x += 420) seg(g, [[x, 40], [x + 420, 40]], 18, WOOD2);
    if (o.sign !== false) { box(g, 660, 60, 600, 110, '#2f1501', 6, 10); lbl(g, 'LAFF IN THE DARK', 960, 120, 52, '#f2d78a'); }
    if (o.gallows != null) { const gx = o.gallows; seg(g, [[gx - 120, gy], [gx - 120, 120]], 18, WOOD); seg(g, [[gx - 140, 130], [gx + 40, 130]], 16, WOOD); seg(g, [[gx - 120, 220], [gx - 40, 130]], 10, WOOD); }
    for (const bx of o.bulbs || [240, 980, 1720]) bulb(g, bx, 190, 150, t); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#4a3a30'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK);
    if (o.track !== false) { for (const dy of [50, 110]) seg(g, [[-E.W, gy + dy], [E.W * 3, gy + dy]], 9, '#9aa0a0'); for (let x = -600; x < 2600; x += 90) seg(g, [[x, gy + 34], [x - 20, gy + 126]], 12, WOOD2); } });
  if (dk > 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#140d18', 0.55 * dk); g.fillRect(0, 0, 4000, 4000); g.restore(); }
  return { GY: gy }; }
export function pike(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.1, (g) => { sky(g, ['#f6c98a', '#fce4b8', '#fff4dc']); circle(g, 1580, 260, 90, alpha('#fff6dc', 0.95)); cloud(g, 400, 160, 0.8, '#fff6e6'); });
  layer(g, cam, 0.25, (g) => { g.fillStyle = '#8fc3cf'; g.fillRect(-E.W * 2, gy - 220, E.W * 5, 220); for (let i = 0; i < 12; i++) seg(g, [[-200 + i * 220, gy - 150 + (i % 3) * 30], [-120 + i * 220, gy - 150 + (i % 3) * 30]], 5, alpha('#ffffff', 0.7));
    // pier
    seg(g, [[1300, gy - 230], [2400, gy - 230]], 14, WOOD); for (let x = 1320; x < 2400; x += 80) seg(g, [[x, gy - 230], [x, gy - 140]], 8, WOOD2); });
  layer(g, cam, 0.5, (g) => { // roller coaster lattice
    g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-200, gy - 120); g.bezierCurveTo(100, gy - 640, 400, gy - 640, 560, gy - 260); g.bezierCurveTo(680, gy - 80, 820, gy - 480, 1000, gy - 440); g.stroke();
    for (let x = -100; x < 1000; x += 70) { const yy = gy - 160 - Math.max(0, Math.sin((x + 200) / 1200 * Math.PI)) * 380; seg(g, [[x, gy - 90], [x, yy]], 5, alpha('#f4efe4', 0.95)); seg(g, [[x, gy - 90], [x, yy]], 2, INK); }
    box(g, 1080, gy - 420, 140, 330, '#e8d0a8', 6, 4); poly(g, [[1060, gy - 420], [1240, gy - 420], [1150, gy - 500]], '#b8443a'); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#d9c09a'; g.fillRect(-E.W * 2, gy - 90, E.W * 6, E.H); seg(g, [[-E.W, gy - 90], [E.W * 3, gy - 90]], 7, INK); for (let x = -600; x < 2800; x += 70) seg(g, [[x, gy - 90], [x - 30, gy + 300]], 3, alpha('#8a7a5a', 0.4));
    if (o.arch !== false) { for (const ax of [620, 1300]) box(g, ax - 22, gy - 470, 44, 380, '#e0b043', 6, 4); box(g, 560, gy - 540, 800, 100, '#b8443a', 7, 14); lbl(g, 'THE PIKE', 960, gy - 488, 64, '#fbf0d6'); for (let i = 0; i < 14; i++) circle(g, 590 + i * 57, gy - 560, 9, i % 2 ? '#fff2c4' : '#ffd27a'); } });
  return { GY: gy }; }
export function morgue(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#e6ead8'); for (let x = -400; x < 2600; x += 80) seg(g, [[x, -200], [x, gy]], 2, alpha('#b8bfa8', 0.8)); for (let y = 0; y < gy; y += 80) seg(g, [[-400, y], [2600, y]], 2, alpha('#b8bfa8', 0.8));
    box(g, 1420, 200, 420, 520, '#cfd3c8', 6, 4); for (let r = 0; r < 3; r++) { box(g, 1440, 220 + r * 166, 380, 150, '#dfe3d8', 4, 4); box(g, 1600, 280 + r * 166, 60, 14, STEEL2, 3, 4); }
    box(g, 120, 160, 300, 220, '#f6f3ea', 6, 6); for (let i = 0; i < 4; i++) seg(g, [[150, 200 + i * 44], [390, 200 + i * 44]], 3, alpha('#6a8aa0', 0.5));
    seg(g, [[960, -100], [960, 120]], 6, INK); shape(g, [[860, 120], [1060, 120], [1010, 70], [910, 70]], '#3a4a44', 5); glow(g, 960, 200, 420, '#fff6d8', 0.5); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#b8bca8'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); if (o.table !== false) steelTable(g, o.tx ?? 960, gy, 1); });
  return { GY: gy }; }
export function maine(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.1, (g) => sky(g, ['#c9d3da', '#e8ecee', '#f6f2ea']));
  layer(g, cam, 0.3, (g) => { shape(g, [[-400, gy - 200], [400, gy - 340], [1100, gy - 240], [1800, gy - 360], [2600, gy - 220], [2600, gy], [-400, gy]], '#dfe4e6', 5); for (let i = 0; i < 9; i++) { const x = -200 + i * 300; poly(g, [[x, gy - 120], [x + 40, gy - 260], [x + 80, gy - 120]], '#5f7a66'); } });
  layer(g, cam, 0.65, (g) => { for (const [x, c, h] of [[160, '#e8d0a8', 280], [620, '#c9d6e0', 320], [1120, '#f3e4c4', 260], [1560, '#d9b9a0', 300]]) { box(g, x, gy - h, 340, h, c, 6, 2); shape(g, [[x - 30, gy - h], [x + 170, gy - h - 150], [x + 370, gy - h]], '#f6f6f6', 6); box(g, x + 240, gy - h - 140, 40, 90, '#8a5a3a', 5, 2);
      const sm = (t * 20) % 60; for (let k = 0; k < 3; k++) circle(g, x + 260 + k * 14, gy - h - 170 - k * 40 - sm, 18 + k * 6, alpha('#ffffff', 0.7 - k * 0.2)); box(g, x + 60, gy - h + 70, 70, 80, '#f6e4a8', 5, 2); box(g, x + 200, gy - 130, 70, 130, WOOD2, 5, 2); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#f3f5f5'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 6, INK); });
  if (o.fall !== false) { const r = rng(9); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#ffffff', 0.9); for (let i = 0; i < 70; i++) { const x = (r() * 2200 + t * 30 * (0.5 + r())) % 2000, y = (r() * 1200 + t * 90 * (0.6 + r())) % 1100; g.beginPath(); g.arc(x, y, 3 + r() * 3, 0, 7); g.fill(); } g.restore(); }
  return { GY: gy }; }
export function barn(g, t, cam, o = {}) { const gy = E.H * 0.8, night = !!o.night;
  layer(g, cam, 0.45, (g) => { all(g, '#9a6a3e'); for (let x = -400; x < 2600; x += 110) { seg(g, [[x, -200], [x, gy]], 6, alpha('#6d4424', 0.8)); }
    for (const bx of [560, 1360]) { seg(g, [[bx, -200], [bx, gy]], 30, WOOD2); }
    box(g, -200, 300, 2600, 30, WOOD2, 6, 2); for (let i = 0; i < 40; i++) { const x = -150 + i * 60; poly(g, [[x, 300], [x + 40, 300], [x + 20 + (i % 3) * 6, 250 - (i % 4) * 10]], HAY); }
    box(g, 900, 120, 200, 180, night ? '#2e3550' : o.dawn ? '#f3b6a0' : '#f6e4a8', 7, 4); seg(g, [[1000, 120], [1000, 300]], 6, INK); seg(g, [[900, 210], [1100, 210]], 6, INK);
    for (let i = 0; i < 6; i++) { seg(g, [[1640, gy - i * 90], [1760, gy - i * 90]], 8, WOOD2); } seg(g, [[1640, gy], [1640, 300]], 10, WOOD2); seg(g, [[1760, gy], [1760, 300]], 10, WOOD2); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#c9a46a'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); const r = rng(5); for (let i = 0; i < 80; i++) seg(g, [[r() * 2600 - 300, gy + 10 + r() * 200], [r() * 2600 - 300, gy + 10 + r() * 200]], 3, alpha(HAY2, 0.7));
    if (o.bales !== false) { hayBale(g, 300, gy, 1.2); hayBale(g, 1500, gy, 1.1); hayBale(g, 1480, gy - 100, 1); } });
  if (night) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#1b2040', 0.3); g.fillRect(0, 0, 4000, 4000); g.restore(); }
  return { GY: gy }; }
export function ranch(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.1, (g) => { sky(g, ['#f3a08a', '#f8c8a0', '#fde7c8']); circle(g, 300, gy - 120, 90, alpha('#fff3d0', 0.95)); });
  layer(g, cam, 0.35, (g) => { shape(g, [[-400, gy - 120], [800, gy - 180], [2600, gy - 130], [2600, gy], [-400, gy]], '#c9b07a', 5); for (const tx of [200, 1700]) { seg(g, [[tx, gy - 130], [tx, gy - 260]], 14, WOOD2); circle(g, tx, gy - 300, 70, '#8fa06a'); } });
  layer(g, cam, 0.65, (g) => { box(g, 820, gy - 420, 640, 420, '#a8543a', 7, 4); shape(g, [[790, gy - 420], [1140, gy - 600], [1490, gy - 420]], '#7a3a28', 7); box(g, 1060, gy - 560, 160, 110, '#3a2416', 5, 4); for (let i = 0; i < 4; i++) poly(g, [[1070 + i * 36, gy - 450], [1100 + i * 36, gy - 450], [1086 + i * 36, gy - 490]], HAY);
    box(g, 1040, gy - 260, 200, 260, '#5e3c1c', 6, 3); seg(g, [[1040, gy - 260], [1240, 0 + gy]], 6, INK); seg(g, [[1240, gy - 260], [1040, gy]], 6, INK); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#d9c08a'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); for (let x = -400; x < 2600; x += 160) seg(g, [[x, gy], [x, gy - 110]], 10, WOOD2); for (const dy of [-90, -40]) seg(g, [[-400, gy + dy], [700, gy + dy]], 8, WOOD); for (const dy of [-90, -40]) seg(g, [[1600, gy + dy], [2600, gy + dy]], 8, WOOD); });
  return { GY: gy }; }
export function parlour(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#d8c4a0'); for (let x = -300; x < 2600; x += 90) for (let y = 30; y < gy - 260; y += 90) { circle(g, x + ((y / 90) % 2) * 45, y, 10, alpha('#a88a5a', 0.45)); }
    box(g, -300, gy - 260, 2900, 260, WOOD, 6, 2); for (let x = -260; x < 2600; x += 180) box(g, x, gy - 230, 140, 200, '#8a5a32', 4, 4);
    box(g, 160, 120, 300, 380, '#cfe6ea', 9, 4); cloud(g, 300, 260, 0.6); seg(g, [[310, 120], [310, 500]], 7, INK); seg(g, [[160, 310], [460, 310]], 7, INK);
    for (const cx of [120, 500]) shape(g, [[cx - 40, 90], [cx + 40, 90], [cx + 30, 540], [cx - 50, 540]], '#7a2f2a', 5);
    if (o.sign) { box(g, 1100, 80, 560, 90, '#2f1501', 6, 6); serif(g, o.sign, 1380, 136, 40, '#f8ecd2'); } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#7a5530'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK);
    if (o.fern !== false) { box(g, 1740, gy - 90, 90, 90, '#b8644a', 5, 6); for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.35; seg(g, [[1785, gy - 90], [1785 + Math.cos(a) * 120, gy - 90 + Math.sin(a) * 120]], 10, '#5f7a46'); } } });
  return { GY: gy }; }
export function tent(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { for (let i = -6; i < 30; i++) { g.fillStyle = i % 2 ? '#f3e4c4' : '#c4463a'; g.beginPath(); g.moveTo(960, -300); g.lineTo(-400 + i * 120, gy); g.lineTo(-280 + i * 120, gy); g.closePath(); g.fill(); }
    seg(g, [[960, -300], [960, gy]], 18, WOOD2); for (let i = 0; i < 16; i++) circle(g, 120 + i * 112, 110 + Math.sin(i * 0.4) * 20, 10, i % 2 ? '#fff2c4' : '#ffd27a');
    if (o.banner) banner(g, 960, 250, 1100, o.banner, { size: o.bs || 44 }); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#c9a46a'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); const r = rng(3); for (let i = 0; i < 60; i++) seg(g, [[r() * 2600 - 300, gy + 10 + r() * 200], [r() * 2600 - 300, gy + 14 + r() * 200]], 3, alpha(HAY2, 0.6)); });
  return { GY: gy }; }
export function crimemuseum(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#7a3a34'); for (let x = -300; x < 2600; x += 240) { seg(g, [[x, -100], [x, gy]], 4, alpha('#5a2420', 0.8)); }
    box(g, 520, 70, 880, 100, '#2f1501', 6, 8); serif(g, o.sign || 'MUSEUM OF CRIME', 960, 132, 54, '#f2d78a'); for (const fx of [260, 1660]) { box(g, fx - 110, 220, 220, 260, '#e8d0a8', 7, 4); circle(g, fx, 320, 50, '#5e4a34'); seg(g, [[fx - 60, 420], [fx + 60, 420]], 6, INK); }
    for (const lx of [300, 960, 1620]) { seg(g, [[lx, 0], [lx, 40]], 4, INK); glow(g, lx, 60, 200, '#ffd98a', 0.4); circle(g, lx, 56, 12, '#fff2c4'); } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#5e3c2c'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK);
    if (o.rope !== false) { for (let x = -200; x < 2400; x += 400) { box(g, x - 10, gy - 140, 20, 140 + 30, '#c9a06a', 5, 4); circle(g, x, gy - 146, 14, '#e0b043'); } g.strokeStyle = '#9c1a22'; g.lineWidth = 12; g.beginPath(); for (let x = -200; x < 2400; x += 400) { g.moveTo(x, gy - 130); g.quadraticCurveTo(x + 200, gy - 60, x + 400, gy - 130); } g.stroke(); } });
  return { GY: gy }; }
export function lobby(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#6a2a34'); for (let x = -300; x < 2600; x += 200) { seg(g, [[x, 0], [x, gy]], 10, alpha('#e0b043', 0.5)); }
    box(g, 360, 40, 1200, 120, '#2a1a20', 7, 10); for (let i = 0; i < 26; i++) circle(g, 390 + i * 44, 56, 8, (i + Math.floor(t * 6)) % 3 ? '#ffd27a' : '#fff2c4'); serif(g, 'NOW SHOWING', 960, 116, 54, '#f2d78a');
    if (o.poster !== false) for (const px of [420, 1500]) filmPoster(g, px, 420, 0.9, o.title || 'NARCOTIC!'); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#8a2a30'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); for (let x = -600; x < 2600; x += 120) for (let r = 0; r < 3; r++) circle(g, x + (r % 2) * 60, gy + 40 + r * 60, 10, alpha('#e0b043', 0.5)); });
  return { GY: gy }; }
export function warehouse(g, t, cam, o = {}) { const gy = E.H * 0.8, dk = clamp(o.dark || 0);
  layer(g, cam, 0.45, (g) => { all(g, '#9a8e7a'); for (let x = -400; x < 2600; x += 260) { seg(g, [[x, -100], [x, gy]], 14, '#6d6252'); } for (const wx of [300, 900, 1500]) { box(g, wx, 80, 260, 120, '#e6e8de', 6, 4); seg(g, [[wx + 130, 80], [wx + 130, 200]], 5, INK); glow(g, wx + 130, 300, 260, '#fff6d8', 0.25); }
    for (const [x, w, h] of [[-100, 360, 300], [1500, 420, 360], [1700, 300, 220]]) box(g, x, gy - h, w, h, '#c7a06a', 6, 4); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#7a705e'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); const r = rng(8); for (let i = 0; i < 40; i++) circle(g, r() * 2400 - 200, gy + 20 + r() * 200, 3 + r() * 4, alpha('#5a5040', 0.4)); });
  // dust motes
  const r = rng(12); for (let i = 0; i < 30; i++) circle(g, (r() * 1900 + t * 8) % 1920, (r() * 900 + Math.sin(t + i) * 10), 2 + r() * 2, alpha('#fff6d8', 0.5));
  if (dk > 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#120e0a', 0.75 * dk); g.fillRect(0, 0, 4000, 4000); g.restore(); }
  return { GY: gy }; }
export function rushmore(g, t, cam, o = {}) { const gy = E.H * 0.8, w = clamp(o.wind || 0);
  layer(g, cam, 0.1, (g) => { sky(g, ['#b9d3dc', '#e6efe8', '#fbf3df']); cloud(g, 300 + t * 40 * w, 140, 0.8); cloud(g, 1400 + t * 60 * w, 100, 0.6); });
  layer(g, cam, 0.3, (g) => { shape(g, [[-400, gy - 160], [300, gy - 480], [700, gy - 620], [1200, gy - 640], [1600, gy - 460], [2600, gy - 200], [2600, gy], [-400, gy]], '#b8ad98', 6); rushHeads(g, 960, gy + 20, 1.0); for (let i = 0; i < 12; i++) poly(g, [[-200 + i * 220, gy - 60], [-160 + i * 220, gy - 220], [-120 + i * 220, gy - 60]], '#4f6a4a'); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#c9b07a'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); });
  if (w > 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = alpha('#ffffff', 0.6 * w); g.lineWidth = 5; for (let i = 0; i < 14; i++) { const y = (i * 83) % 1000 + 40, x = ((t * 1400 + i * 300) % 2600) - 400; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 120, y - 20, x + 260, y); g.stroke(); } g.restore(); }
  return { GY: gy }; }
export function boothill(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.1, (g) => { sky(g, o.dusk ? ['#f4b878', '#fcd9a4', '#fff2d8'] : ['#cfe6ea', '#eef4ea', '#fbf3df']); cloud(g, 400, 150, 0.7); });
  layer(g, cam, 0.35, (g) => { shape(g, [[-400, gy - 120], [600, gy - 220], [1400, gy - 160], [2600, gy - 120], [2600, gy], [-400, gy]], '#c9cf8a', 5); for (const tx of [260, 1720]) { seg(g, [[tx, gy - 150], [tx, gy - 330]], 14, WOOD2); circle(g, tx, gy - 380, 80, '#7f9a5a'); } });
  layer(g, cam, 0.7, (g) => { for (const [x, k] of [[200, 0], [420, 1], [1460, 0], [1700, 1], [1880, 0]]) { if (k) { seg(g, [[x, gy], [x, gy - 150]], 14, '#d9d1c1'); seg(g, [[x - 50, gy - 110], [x + 50, gy - 110]], 14, '#d9d1c1'); seg(g, [[x, gy], [x, gy - 150]], 3, INK); } else { shape(g, [[x - 50, gy], [x - 50, gy - 110], [x - 30, gy - 136], [x + 30, gy - 136], [x + 50, gy - 110], [x + 50, gy]], '#cfc7b6', 5); } }
    for (let x = -400; x < 2600; x += 60) seg(g, [[x, gy - 20], [x, gy - 60]], 4, '#8a8478'); seg(g, [[-400, gy - 50], [2600, gy - 50]], 4, '#8a8478'); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#b9c785'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK);
    if (o.grave != null) { const c = clamp(o.concrete || 0); box(g, o.grave - 200, gy + 20, 400, 110, '#8a6a45', 6, 6); if (c > 0) box(g, o.grave - 190, gy + 30 + 90 * (1 - c), 380, 90 * c, '#a8aaa6', 0, 4); } });
  return { GY: gy }; }
export function railnight(g, t, cam, o = {}) { const gy = E.H * 0.8, bl = clamp(o.blast || 0);
  layer(g, cam, 0.1, (g) => { sky(g, ['#1e2440', '#3a3a5a', '#6a5060']); const r = rng(3); for (let i = 0; i < 60; i++) circle(g, r() * 2200, r() * 500, 2 + r() * 2, alpha('#fff6d8', 0.8)); circle(g, 1600, 160, 60, '#f6ecc8'); });
  layer(g, cam, 0.35, (g) => { shape(g, [[-400, gy - 100], [800, gy - 150], [2600, gy - 110], [2600, gy], [-400, gy]], '#3e3a44', 5); });
  layer(g, cam, 0.7, (g) => { const tx = o.stopped ? 0 : -t * 120; g.save(); g.translate(tx, 0);
    // locomotive + cars
    box(g, 900, gy - 300, 360, 220, '#2a2a2e', 7, 6); box(g, 1180, gy - 380, 120, 300, '#2a2a2e', 7, 6); box(g, 1196, gy - 360, 88, 70, '#ffd27a', 4, 4); box(g, 860, gy - 400, 60, 100, '#2a2a2e', 6, 4); poly(g, [[860, gy - 100], [900, gy - 100], [900, gy - 40], [820, gy - 40]], '#8a2a2a');
    circle(g, 880, gy - 280, 30, '#fff2c4'); glow(g, 760, gy - 280, 300, '#ffe2a0', 0.4); for (const wx of [960, 1060, 1180]) { circle(g, wx, gy - 70, 46, '#4a4a4a'); ring(g, wx, gy - 70, 46, 7, INK); }
    for (const cx of [1360, 1900]) { box(g, cx, gy - 300, 500, 220, '#7a2f2a', 7, 6); for (let i = 0; i < 4; i++) box(g, cx + 30 + i * 118, gy - 260, 80, 70, '#ffd27a', 4, 4); for (const wx of [cx + 80, cx + 420]) { circle(g, wx, gy - 70, 40, '#4a4a4a'); ring(g, wx, gy - 70, 40, 6, INK); } }
    const sm = (t * 40) % 80; for (let k = 0; k < 4; k++) circle(g, 890 - k * 50 - sm, gy - 440 - k * 40, 30 + k * 12, alpha('#d9d6d0', 0.6 - k * 0.12)); g.restore(); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#2e2a30'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy - 30], [E.W * 3, gy - 30]], 8, '#8a8a8a'); for (let x = -600; x < 2600; x += 70) seg(g, [[x, gy - 40], [x - 10, gy - 10]], 10, '#4a3a30'); });
  if (bl > 0) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#ffe2a0', 0.7 * (1 - bl)); g.fillRect(0, 0, 4000, 4000); g.restore(); }
  return { GY: gy }; }
export function banknight(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.1, (g) => { sky(g, ['#1e2440', '#34385a', '#5a4a5a']); circle(g, 300, 160, 50, '#f6ecc8'); });
  layer(g, cam, 0.6, (g) => { box(g, 420, gy - 560, 1080, 560, '#8a4a34', 7, 2); for (let r = 0; r < 14; r++) for (let c = 0; c < 9; c++) { g.strokeStyle = alpha('#5a2a1a', 0.6); g.lineWidth = 3; g.strokeRect(420 + c * 120 + (r % 2) * 60, gy - 560 + r * 40, 120, 40); }
    box(g, 520, gy - 640, 880, 90, '#2f1501', 6, 6); serif(g, o.sign || 'CITIZENS BANK', 960, gy - 584, 50, '#f2d78a'); box(g, 560, gy - 420, 200, 200, '#2e3550', 6, 4); box(g, 1160, gy - 420, 200, 200, '#2e3550', 6, 4); box(g, 860, gy - 300, 200, 300, WOOD2, 6, 4);
    if (o.hole) { oval(g, o.hole, gy - 120, 90, 110, '#1a1416', 6); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#5a4a40'; g.fillRect(-E.W * 2, gy, E.W * 6, E.H); seg(g, [[-E.W, gy], [E.W * 3, gy]], 7, INK); });
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#1b2040', 0.2); g.fillRect(0, 0, 4000, 4000); g.restore();
  return { GY: gy }; }
export function station(g, t, cam, o = {}) { const gy = E.H * 0.8;
  layer(g, cam, 0.45, (g) => { all(g, '#cfd6c4'); box(g, -300, gy - 300, 2900, 300, '#8a7a5a', 6, 2); box(g, 160, 120, 420, 300, '#c9a06a', 6, 4); for (let i = 0; i < 5; i++) box(g, 190 + (i % 3) * 130, 150 + Math.floor(i / 3) * 130, 100, 110, '#f3e6c4', 3, 2);
    box(g, 820, 80, 280, 90, '#2f1501', 6, 6); lbl(g, 'POLICE', 960, 128, 44, '#f2d78a'); seg(g, [[1500, 40], [1500, 120]], 4, INK); circle(g, 1500, 190, 70, '#fbf6e8'); ring(g, 1500, 190, 70, 7, INK); seg(g, [[1500, 190], [1500, 140]], 6, INK); seg(g, [[1500, 190], [1540, 200]], 6, INK); });
  layer(g, cam, 0.85, (g) => { g.fillStyle = '#9a8e7a'; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK); if (o.desk !== false) { box(g, 640, gy - 230, 640, 40, WOOD, 6, 4); box(g, 660, gy - 190, 600, 190, WOOD2, 6, 4); } });
  return { GY: gy }; }
