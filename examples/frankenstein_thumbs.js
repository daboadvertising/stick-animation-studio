// Thumbnails for "How a Volcano Created Frankenstein" (lamp-lit method, engine/STYLE.md).
// A: Mary Shelley at a candlelit desk, frozen, giant stitched-hand shadow on the wall. B: Lord Byron, candle under his chin.
import { shot } from '../lib/engine.js';
import { picto, pictoHead } from '../lib/picto.js';
import { POSES } from '/engine/rig2d.js';
import { rr, circle, alpha } from '/engine/core.js';
import * as FK from '../lib/frankenstein.js';
import { tPanel, tWords, tName } from '../lib/lamplit.js';
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const INK = '#141414';
// big readable face drawn over a picto head: mode 'scared' (huge bloodshot eyes, open mouth) or 'grin' (raised brows, wide wicked grin)
const FACE = (g, x, y, s, pose, mode, f = 1) => { const [hx, hy] = pictoHead({ x, y, s, pose, facing: f }); const r = 25 * s; g.save(); g.translate(hx + 4 * s * f, hy);
  circle(g, 0, 0, r * 1.02, INK);
  for (const ex of [-0.36, 0.36]) { const er = mode === 'scared' ? r * 0.3 : r * 0.24; circle(g, ex * r, -0.12 * r, er, '#fdfdfd');
    if (mode === 'scared') { g.strokeStyle = '#d8262a'; g.lineWidth = 2.2; for (const a of [0.3, 1.2, 2.4, 3.4, 4.6, 5.6]) { g.beginPath(); g.moveTo(ex * r + Math.cos(a) * er * 0.95, -0.12 * r + Math.sin(a) * er * 0.95); g.lineTo(ex * r + Math.cos(a + 0.2) * er * 0.55, -0.12 * r + Math.sin(a + 0.2) * er * 0.55); g.stroke(); } }
    circle(g, ex * r + 0.06 * r, -0.1 * r, mode === 'scared' ? r * 0.07 : r * 0.1, INK); }
  if (mode === 'scared') { g.fillStyle = '#fdfdfd'; g.beginPath(); g.ellipse(0, r * 0.45, r * 0.16, r * 0.22, 0, 0, Math.PI * 2); g.fill(); }
  else { g.strokeStyle = '#fdfdfd'; g.lineWidth = r * 0.1; g.lineCap = 'round'; g.beginPath(); g.arc(0, r * 0.15, r * 0.5, 0.25, Math.PI - 0.25); g.stroke(); for (const ex of [-0.36, 0.36]) { g.beginPath(); g.moveTo(ex * r - r * 0.2, -r * 0.5 + (ex < 0 ? r * 0.06 : -r * 0.06)); g.lineTo(ex * r + r * 0.2, -r * 0.5 + (ex < 0 ? -r * 0.06 : r * 0.06)); g.stroke(); } }
  g.restore(); };
const desk = (g, x, y, w) => { rr(g, x - w / 2, y, w, 36, 6); g.fillStyle = '#a0703f'; g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); for (const lx of [x - w / 2 + 30, x + w / 2 - 60]) { rr(g, lx, y + 36, 30, 400, 4); g.fillStyle = '#6d4424'; g.fill(); g.stroke(); } };
const page = (g, x, y) => { rr(g, x - 90, y - 16, 180, 16, 3); g.fillStyle = '#fffaf0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); };

// A
shot('s001', { set: 'lamproom', so: { night: true, table: false, shelf: true }, cam: STILL, lamp: { x: 0.3, y: 0.45 }, fx: [
  fn((g) => FK.handShadow(g, 690, 330, 2.6, 1, -0.4), { under: true }),
  fn((g) => { picto(g, { x: 420, y: 1010, s: 3.3, pose: POSES.sit, items: ['dress', 'bun'], facing: 1, t: 0, shadow: false, expr: 'scared' }); FACE(g, 420, 1010, 3.3, POSES.sit, 'scared'); }, { under: true }),
  fn((g, t) => { desk(g, 560, 690, 560); page(g, 600, 690); FK.candle(g, 780, 690, 0.3, 1.6); }, { under: true }),
  fn((g) => tName(g, 'MARY SHELLEY', 430, 105)),
  fn((g) => tPanel(g, 1050, 170, 820, 640)),
  fn((g) => tWords(g, [['BLAME', 150, 'ink'], ['THE', 150, 'ink'], ['VOLCANO', 160, 'red']], 1460, 320, 1.12)) ] });

// B
shot('s002', { set: 'lamproom', so: { night: true, table: false }, cam: STILL, lamp: { x: 0.12, y: 0.35 }, fx: [
  fn((g) => { picto(g, { x: 520, y: 1180, s: 3.6, pose: POSES.holdFront, items: ['curls', 'darkcoat', 'cravat'], prop: 'candle', facing: 1, t: 0, shadow: false, expr: 'smirk' }); FACE(g, 520, 1180, 3.6, POSES.holdFront, 'grin'); }, { under: true }),
  fn((g) => tName(g, 'LORD BYRON', 520, 105)),
  fn((g) => tPanel(g, 1050, 190, 820, 660)),
  fn((g) => tWords(g, [['I', 150, 'ink'], ['DARE', 210, 'red'], ['YOU', 170, 'ink']], 1460, 330, 1.1)) ] });
