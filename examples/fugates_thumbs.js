// Thumbnails for "Generations of This Family Were Born Blue" (lamp-lit method, engine/STYLE.md).
// A: a mountain mother in a lamp-lit cabin holds her bright blue newborn up high, screaming; the baby smiles calmly. "PERFECTLY HEALTHY" (HEALTHY red).
// B (later A/B test): a blue mountain man scrubbing his arm over a washtub, bulging eyes and sweat; "IT WON'T WASH" (WASH red).
import { shot } from '../lib/engine.js';
import * as FG from '../lib/fugates.js';
import { tPanel, tWords } from '../lib/lamplit.js';
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const GY = 930;
const LIFT = { head: [0, -200], sh: [2, -168], hip: [0, -80], eF: [52, -206], hF: [92, -252], eB: [40, -200], hB: [78, -258], kF: [10, -40], fF: [14, 0], kB: [-8, -40], fB: [-12, 0] };
const SCRUB = { head: [8, -196], sh: [4, -166], hip: [0, -80], eF: [46, -128], hF: [86, -118], eB: [30, -118], hB: [70, -106], kF: [12, -40], fF: [18, 0], kB: [-8, -40], fB: [-12, 0] };

// A: PERFECTLY HEALTHY
shot('s001', { set: 'fcabin', so: { door: null, bedX: 700, lampX: 120 }, cam: STILL, band: false, lamp: { x: 0.22, y: 0.4, falloff: 0.5 }, fx: [
  fn((g) => { const s = 2.8, x = 400, y = GY + 60;
    FG.who(g, { x, y, s, pose: LIFT, items: ['coif', 'dress'], facing: 1, t: 0, expr: 'neutral', shadow: false }, FG.INK);
    FG.faceBig(g, x, y, s, LIFT, 'scream', 1, { sweat: true, t: 0.3 }, FG.INK);
    FG.baby(g, x + 92 * s, y - 292 * s, s * 0.55, 0.2, { col: FG.BLUE, kick: true, cry: false }); }, { under: true }),
  fn((g) => tPanel(g, 1080, 250, 790, 400)),
  fn((g) => tWords(g, [['PERFECTLY', 140, 'ink'], ['HEALTHY', 170, 'red']], 1475, 365, 1.0)) ] });

// B: IT WON'T WASH
shot('s002', { set: 'fcabin', so: { door: null, bed: false, lampX: 120 }, cam: STILL, band: false, lamp: { x: 0.22, y: 0.4, falloff: 0.5 }, fx: [
  fn((g) => { const s = 3.0, x = 380, y = GY + 40;
    FG.washtub(g, x + 260, y, 1.6, 0.4);
    FG.who(g, { x, y, s, pose: SCRUB, items: ['flatcap'], facing: 1, t: 0, expr: 'neutral', shadow: false }, FG.BLUE);
    FG.faceBig(g, x, y, s, SCRUB, 'bulge', 1, { sweat: true, t: 0.3 }, FG.BLUE);
    FG.cloth(g, x + 70 * s, y - 116 * s, s * 0.42, 0.5); for (const [dx, dy, r] of [[40, -150, 7], [60, -165, 5], [95, -140, 6], [20, -132, 5]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fillStyle = 'rgba(255,255,255,0.9)'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#141414'; g.stroke(); } }, { under: true }),
  fn((g) => tPanel(g, 1110, 250, 760, 420)),
  fn((g) => tWords(g, [["IT WON'T", 150, 'ink'], ['WASH', 220, 'red']], 1490, 370, 1.0)) ] });
