// Thumbnails for 'The Woman Who "Gave Birth" to Rabbits' (lamp-lit method, engine/STYLE.md).
// A: Mary Toft sitting up in bed cradling a swaddled rabbit, too-innocent stare, "PROUD MOTHER". B: the King's surgeon holding up a baby rabbit like a newborn, "MEDICAL MIRACLE".
import { shot } from '../lib/engine.js';
import { picto, pictoHead } from '../lib/picto.js';
import { POSES } from '/engine/rig2d.js';
import { rr, circle, alpha } from '/engine/core.js';
import * as TF from '../lib/toft.js';
import { tPanel, tWords, tName } from '../lib/lamplit.js';
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const INK = '#141414';
// big readable faces over a picto head: 'innocent' (huge round eyes staring straight out, tiny flat smile) or 'beam' (bulging bloodshot eyes, huge grin)
const FACE = (g, x, y, s, pose, mode, f = 1) => { const [hx, hy] = pictoHead({ x, y, s, pose, facing: f }); const r = 25 * s; g.save(); g.translate(hx + 2 * s * f, hy);
  circle(g, 0, 0, r * 1.02, INK);
  for (const ex of [-0.36, 0.36]) { const er = r * 0.29; circle(g, ex * r, -0.1 * r, er, '#fdfdfd');
    if (mode === 'beam') { g.strokeStyle = '#d8262a'; g.lineWidth = 2.4; for (const a of [0.3, 1.2, 2.4, 3.4, 4.6, 5.6]) { g.beginPath(); g.moveTo(ex * r + Math.cos(a) * er * 0.95, -0.1 * r + Math.sin(a) * er * 0.95); g.lineTo(ex * r + Math.cos(a + 0.2) * er * 0.5, -0.1 * r + Math.sin(a + 0.2) * er * 0.5); g.stroke(); } }
    circle(g, ex * r, -0.08 * r, mode === 'beam' ? r * 0.07 : r * 0.09, INK); }
  g.strokeStyle = '#fdfdfd'; g.lineCap = 'round';
  if (mode === 'innocent') { g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(-r * 0.14, r * 0.46); g.quadraticCurveTo(0, r * 0.52, r * 0.14, r * 0.46); g.stroke(); }
  else { g.fillStyle = '#fdfdfd'; g.beginPath(); g.moveTo(-r * 0.5, r * 0.28); g.quadraticCurveTo(0, r * 0.95, r * 0.5, r * 0.28); g.closePath(); g.fill(); }
  g.restore(); };
const BEDSIT = { head: [6, -180], sh: [2, -146], hip: [0, -72], eF: [24, -112], hF: [48, -124], eB: [18, -110], hB: [40, -120], kF: [70, -78], fF: [140, -74], kB: [66, -76], fB: [136, -72] };
const RAISE = { head: [4, -207], sh: [1, -173], hip: [0, -100], eF: [26, -196], hF: [44, -236], eB: [16, -198], hB: [32, -238], kF: [7, -50], fF: [10, 0], kB: [-4, -50], fB: [-12, 0] };

// A: PROUD MOTHER
shot('s001', { set: 'cottage', so: { bed: false, window: true, candle: true }, cam: STILL, lamp: { x: 0.24, y: 0.5 }, fx: [
  fn((g) => { const gy = 864; TF.bedFrame(g, 470, gy + 40, 1.7, false);
    const s = 3.0, x = 250, y = gy + 20; picto(g, { x, y, s, pose: BEDSIT, items: ['dress', 'coif'], facing: 1, t: 0, shadow: false, expr: 'neutral' }); FACE(g, x, y, s, BEDSIT, 'innocent');
    rr(g, x + 60, gy - 200, 650, 100, 30); g.fillStyle = '#e8dcc4'; g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
    TF.swaddled(g, x + 175, y - 360, 1.7, 0.4, { rot: -0.08, front: true }); }, { under: true }),
  fn((g) => tPanel(g, 1050, 190, 820, 560)),
  fn((g) => tWords(g, [['PROUD', 190, 'ink'], ['MOTHER', 170, 'red']], 1460, 360, 1.15)) ] });

// B: MEDICAL MIRACLE
shot('s002', { set: 'cottage', so: { bed: false, window: true, candle: false }, cam: STILL, lamp: { x: 0.24, y: 0.45 }, fx: [
  fn((g) => { const s = 3.0, x = 400, y = 1020; const pose = POSES.holdFront; picto(g, { x, y, s, pose, items: ['periwig', 'darkcoat', 'cravat'], facing: 1, t: 0, shadow: false, expr: 'joy' }); FACE(g, x, y, s, pose, 'beam');
    TF.rabbit(g, x + 160, y - 150 * s + 70, 1.55, 0.3, { f: 1 }); }, { under: true }),
  fn((g) => tName(g, "KING'S SURGEON", 420, 150)),
  fn((g) => tPanel(g, 1050, 190, 820, 560)),
  fn((g) => tWords(g, [['MEDICAL', 165, 'ink'], ['MIRACLE', 165, 'red']], 1460, 360, 1.15)) ] });
