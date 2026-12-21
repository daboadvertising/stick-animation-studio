// Thumbnails for "A Banker Swore He Posed With His Dead Wife" (lamp-lit method, engine/STYLE.md).
// A: an 1860s banker beams for the camera while his see-through ghost wife hugs his neck and kisses his cheek. "STILL TOGETHER" (STILL red).
// B (later A/B test): the banker in the witness box, tearful, thrusts the photograph at us and the ghost wife leans out of it. "THAT'S HER" (HER red).
import { shot } from '../lib/engine.js';
import { seg, circle } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';
import * as FG from '../lib/fugates.js';
import * as MM from '../lib/mumler.js';
import { tPanel, tWords } from '../lib/lamplit.js';
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const INK = '#141414';
const cam = (x, y, z) => ({ z: [z, z], x: [x - 960, x - 960], y: [y - 540, y - 540] });
const BANKI = ['darkcoat', 'tophat', 'tache', 'cravat'], BAREI = ['darkcoat', 'slick', 'tache', 'cravat'];
const veins = (g, x, y, r) => { g.strokeStyle = '#d8262a'; g.lineWidth = 5; g.lineCap = 'round'; for (const a of [0.4, 1.3, 2.5, 3.5, 4.7, 5.7]) { g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95); g.lineTo(x + Math.cos(a + 0.25) * r * 0.52, y + Math.sin(a + 0.25) * r * 0.52); g.stroke(); } };
const heart = (g, x, y, s, c) => { g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y + 24 * s); g.bezierCurveTo(x - 46 * s, y - 8 * s, x - 22 * s, y - 40 * s, x, y - 14 * s); g.bezierCurveTo(x + 22 * s, y - 40 * s, x + 46 * s, y - 8 * s, x, y + 24 * s); g.fill(); g.stroke(); };

// A: STILL TOGETHER
shot('s001', { set: 'mstudio', so: { chair: false, rug: false, ghosts: 0 }, cam: cam(960, 540, 1), band: false, lamp: { x: 0.32, y: 0.35, falloff: 0.65 }, fx: [
  fn((g) => { const s = 4.8, x = 740, y = 1435, P = POSES.stand, hx = x + P.head[0] * s + 2 * s, hy = y + (P.head[1] - 7) * s, r = 25 * s;
    const gs = 4.4, gx = hx - 63 * s, G = (part) => MM.ghost(g, gx, hy + 5 * s + 205 * gs, gs, { kind: 'wife', a: 0.94, t: 0, lean: 14, kiss: true, arms: 'hug', hx: x + 2 * s, hy: y - 142 * s, closed: true, part });
    FG.who(g, { x, y, s, pose: P, items: BANKI.filter((i) => i !== 'tache'), facing: 1, t: 0, expr: 'neutral', shadow: false }, INK);
    FG.faceBig(g, x, y, s, P, 'grin', 1, { look: 0 }, INK);
    MM.faceExtras(g, x, y, s, P, 1, BANKI, 'grin');
    for (const d of [-0.36, 0.36]) veins(g, hx + d * r, hy - 0.12 * r, r * 0.31);
    G('body'); G('arms'); heart(g, hx - r * 2.5, hy - r * 1.75, 1.9, '#d9483b'); }, { under: true }),
  fn((g) => tPanel(g, 1150, 220, 720, 470)),
  fn((g) => { tWords(g, [['STILL', 160, 'red']], 1510, 365, 1.0); tWords(g, [['TOGETHER', 112, 'ink']], 1510, 555, 1.0); }) ] });

// B: THAT'S HER
shot('s002', { set: 'nycourt', so: { bench: false, box: false }, cam: cam(960, 540, 1), band: false, lamp: { x: 0.32, y: 0.35, falloff: 0.65 }, fx: [
  fn((g) => { const s = 4.5, x = 300, y = 1330, P = POSES.stand;
    FG.who(g, { x, y, s, pose: P, items: BAREI.filter((i) => i !== 'tache'), facing: 1, t: 0, expr: 'neutral', shadow: false }, INK);
    FG.faceBig(g, x, y, s, P, 'scream', 1, { look: 0.4, tears: true, t: 0.4 }, INK);
    MM.faceExtras(g, x, y, s, P, 1, BAREI, 'scream');
    { const hx = x + P.head[0] * s + 2 * s, hy = y + (P.head[1] - 7) * s, r = 25 * s; g.fillStyle = '#8fd0f0'; for (const d of [-1, 1]) for (const [a, b, q] of [[0.5, 0.36, 0.1], [0.62, 0.66, 0.13]]) { g.beginPath(); g.moveTo(hx + d * a * r, hy + (b - q * 2) * r); g.quadraticCurveTo(hx + (d * a + q) * r, hy + b * r, hx + d * a * r, hy + (b + q) * r); g.quadraticCurveTo(hx + (d * a - q) * r, hy + b * r, hx + d * a * r, hy + (b - q * 2) * r); g.fill(); } }
    g.save(); g.fillStyle = '#7a3a1c'; g.strokeStyle = INK; g.lineWidth = 8; g.fillRect(60, 930, 560, 260); g.strokeRect(60, 930, 560, 260); g.fillStyle = '#9a5228'; g.fillRect(40, 900, 600, 38); g.strokeRect(40, 900, 600, 38); g.restore();
    MM.spiritPhoto(g, 870, 560, 1.5, { rot: 0.06, ga: 0, cap: ' ' });
    MM.ghost(g, 850, 850, 2.6, { kind: 'wife', a: 0.93, t: 0, f: -1, lean: 26, arms: 'reach', hx: 575, hy: 470 });
    seg(g, [[360, 690], [500, 850], [680, 800]], 60, INK); circle(g, 680, 800, 44, INK); }, { under: true }),
  fn((g) => tPanel(g, 1200, 220, 680, 470)),
  fn((g) => { tWords(g, [["THAT'S", 140, 'ink']], 1540, 365, 1.0); tWords(g, [['HER', 190, 'red']], 1540, 555, 1.0); }) ] });
