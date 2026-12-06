// Thumbnails for "How Two Drifters Conned America's Richest Men" (lamp-lit method, engine/STYLE.md).
// A: a prospector kneeling at an anthill, pushing a big glowing ruby into it with a stick, looking back at us with guilty bulging eyes, "DIAMOND MINE".
// B (later A/B test): a banker in a top hat on his knees in the dirt, fists full of gems, wild grin, "WE'RE RICH".
import { shot } from '../lib/engine.js';
import { picto, pictoHead } from '../lib/picto.js';
import { seg, circle } from '/engine/core.js';
import * as DM from '../lib/diamonds.js';
import { tPanel, tWords } from '../lib/lamplit.js';
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const INK = '#141414', GY = 900;
// oversized face over the picto head: bloodshot bulging eyes; 'guilty' (tight wobbly mouth) or 'grin'
const FACE = (g, x, y, s, pose, mode, k = 1.25) => { const [hx, hy] = pictoHead({ x, y, s, pose, facing: 1 }); const r = 25 * s * k; g.save(); g.translate(hx, hy);
  circle(g, 0, 0, r, INK);
  for (const ex of [-0.37, 0.37]) { const er = r * 0.33; circle(g, ex * r, -0.1 * r, er, '#fdfdfd'); g.strokeStyle = '#d8262a'; g.lineWidth = r * 0.035;
    for (const a of [0.3, 1.0, 1.9, 2.6, 3.5, 4.3, 5.1, 5.8]) { g.beginPath(); g.moveTo(ex * r + Math.cos(a) * er * 0.95, -0.1 * r + Math.sin(a) * er * 0.95); g.lineTo(ex * r + Math.cos(a + 0.25) * er * 0.45, -0.1 * r + Math.sin(a + 0.25) * er * 0.45); g.stroke(); }
    circle(g, ex * r, -0.08 * r, r * 0.085, INK); }
  g.strokeStyle = '#fdfdfd'; g.fillStyle = '#fdfdfd'; g.lineCap = 'round';
  if (mode === 'grin') { g.beginPath(); g.moveTo(-r * 0.52, r * 0.26); g.quadraticCurveTo(0, r * 0.98, r * 0.52, r * 0.26); g.closePath(); g.fill(); }
  else { g.lineWidth = r * 0.07; g.beginPath(); g.moveTo(-r * 0.26, r * 0.5); g.quadraticCurveTo(-r * 0.13, r * 0.42, 0, r * 0.5); g.quadraticCurveTo(r * 0.13, r * 0.58, r * 0.26, r * 0.5); g.stroke(); }
  g.restore(); };
const KNEELR = { head: [14, -168], sh: [8, -134], hip: [0, -62], eF: [40, -112], hF: [80, -100], eB: [-3, -101], hB: [-5, -67], kF: [35, -46], fF: [35, 0], kB: [-5, -4], fB: [-47, 0] };
const KNEELUP = { head: [4, -176], sh: [2, -142], hip: [0, -66], eF: [62, -150], hF: [96, -196], eB: [-58, -150], hB: [-92, -196], kF: [48, -4], fF: [96, 4], kB: [-48, -4], fB: [-96, 4] };

// A: DIAMOND MINE
shot('s001', { set: 'mesa', so: { peak: false, bushes: true }, cam: STILL, lamp: { x: 0.3, y: 0.5, falloff: 0.55 }, fx: [
  fn((g, t) => { const s = 3.2, x = 260, ax = 820, as = 2.0;
    DM.anthill(g, ax, GY, as, 0, { hole: 1, ants: true });
    picto(g, { x, y: GY, s, pose: KNEELR, items: ['slouch', 'beard', 'greycoat'], facing: 1, t: 0, shadow: false, expr: 'neutral' });
    const hx = x + 80 * s, hy = GY - 100 * s, tip = [ax + 60 * as - 10, GY - 78 * as - 20];
    seg(g, [[hx - 20, hy + 6], tip], 16, '#6d4424');
    DM.gem(g, tip[0] + 10, tip[1] - 40, 3.0, 'ruby', 0.4, { glow: 1, sparkle: true });
    FACE(g, x, GY, s, KNEELR, 'guilty'); }, { under: true }),
  fn((g) => tPanel(g, 1110, 190, 770, 560)),
  fn((g) => tWords(g, [['DIAMOND', 150, 'ink'], ['MINE', 210, 'red']], 1495, 360, 1.1)) ] });

// B: WE'RE RICH
shot('s002', { set: 'mesa', so: { peak: true, bushes: false }, cam: STILL, lamp: { x: 0.3, y: 0.5, falloff: 0.55 }, fx: [
  fn((g) => { const s = 3.1, x = 520;
    picto(g, { x, y: GY, s, pose: KNEELUP, items: ['tophat', 'upstache', 'darkcoat'], facing: 1, t: 0, shadow: false, expr: 'joy' });
    for (const [hx, hy, sd] of [[x + 96 * s, GY - 196 * s, 7], [x - 92 * s, GY - 196 * s, 9]]) DM.gemPile(g, hx, hy + 24, 1.5, 6, sd, 0.4, {});
    DM.gemPile(g, x, GY + 40, 2.4, 18, 5, 0.4, {}); FACE(g, x, GY, s, KNEELUP, 'grin'); }, { under: true }),
  fn((g) => tPanel(g, 1150, 190, 720, 560)),
  fn((g) => tWords(g, [["WE'RE", 190, 'ink'], ['RICH', 220, 'red']], 1510, 360, 1.1)) ] });
