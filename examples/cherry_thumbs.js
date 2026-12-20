// Thumbnails for "America's Worst Stage Act Sued Its Critics" (lamp-lit method, engine/STYLE.md).
// A: a sister in a frilly 1890s gown sings in total bliss, arms flung wide, as a cabbage flies at her face. "STANDING OVATION" (OVATION red).
// B (later A/B test): a sister sings in the witness box while the judge behind the bench clamps his hands over his ears. "PURE TALENT" (TALENT red).
import { shot } from '../lib/engine.js';
import * as FG from '../lib/fugates.js';
import * as CH from '../lib/cherry.js';
import { tPanel, tWords } from '../lib/lamplit.js';
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const INK = '#141414';
const cam = (x, y, z) => ({ z: [z, z], x: [x - 960, x - 960], y: [y - 540, y - 540] });
const SING = { head: [-6, -190], sh: [0, -158], hip: [0, -80], eF: [56, -186], hF: [104, -222], eB: [-52, -186], hB: [-100, -222], kF: [30, -78], fF: [34, 0], kB: [-30, -76], fB: [-36, 0] };
const EARS = { head: [0, -186], sh: [0, -156], hip: [0, -80], eF: [66, -150], hF: [44, -188], eB: [-66, -150], hB: [-44, -188], kF: [24, -78], fF: [28, 0], kB: [-24, -76], fB: [-28, 0] };
const motion = (g, x, y, dx, dy) => { g.save(); g.strokeStyle = INK; g.lineWidth = 9; g.lineCap = 'round'; for (const o of [-34, 0, 34]) { g.beginPath(); g.moveTo(x + dx * 0.55 - dy * o / 120, y + dy * 0.55 + o); g.lineTo(x + dx - dy * o / 120, y + dy + o); g.stroke(); } g.restore(); };

// A: STANDING OVATION
shot('s001', { set: 'opera', so: { kind: 'plain' }, cam: cam(960, 540, 1), band: false, lamp: { x: 0.32, y: 0.35, falloff: 0.6 }, fx: [
  fn((g) => { const s = 2.75, x = 380, y = 1075;
    FG.who(g, { x, y, s, pose: SING, items: ['gown', 'updo'], facing: 1, t: 0, expr: 'neutral', shadow: false }, INK);
    FG.faceBig(g, x, y, s, SING, 'sing', 1, { t: 0.2 }, INK);
    CH.produce(g, 780, 330, 2.6, 'cabbage', 0.5);
    motion(g, 780, 330, 300, -70);
    CH.produce(g, 1010, 760, 1.5, 'tomato', 0); motion(g, 1010, 760, 190, -30); }, { under: true }),
  fn((g) => tPanel(g, 1200, 220, 680, 470)),
  fn((g) => { tWords(g, [['STANDING', 118, 'ink']], 1540, 350, 1.0); tWords(g, [['OVATION', 128, 'red']], 1540, 520, 1.0); }) ] });

// B: PURE TALENT
shot('s002', { set: 'courtroom', so: {}, cam: cam(960, 540, 1), band: false, lamp: { x: 0.3, y: 0.35, falloff: 0.6 }, fx: [
  fn((g) => {
    FG.who(g, { x: 930, y: 1000, s: 2.5, pose: EARS, items: ['beard'], facing: -1, t: 0, expr: 'pain', shadow: false }, INK);
    FG.faceBig(g, 930, 1000, 2.5, EARS, 'bulge', -1, { sweat: true, t: 0.4 }, INK);
    g.save(); g.fillStyle = '#7a3a1c'; g.strokeStyle = INK; g.lineWidth = 8; g.fillRect(700, 760, 470, 360); g.strokeRect(700, 760, 470, 360); g.fillStyle = '#9a5228'; g.fillRect(680, 740, 510, 30); g.strokeRect(680, 740, 510, 30); g.restore();
    const s = 2.75, x = 360, y = 1075;
    g.save(); g.fillStyle = '#6b3a1f'; g.strokeStyle = INK; g.lineWidth = 8; g.fillRect(120, 880, 500, 240); g.strokeRect(120, 880, 500, 240); g.restore();
    FG.who(g, { x, y, s, pose: SING, items: ['gown2', 'updo'], facing: 1, t: 0, expr: 'neutral', shadow: false }, INK);
    FG.faceBig(g, x, y, s, SING, 'sing', 1, { t: 0.2 }, INK);
    g.save(); g.fillStyle = INK; g.font = '900 90px "Nunito"'; g.fillText('♪', 560, 320); g.font = '900 76px "Nunito"'; g.fillText('♫', 660, 220); g.restore(); }, { under: true }),
  fn((g) => tPanel(g, 1200, 220, 680, 470)),
  fn((g) => { tWords(g, [['PURE', 140, 'ink']], 1540, 350, 1.0); tWords(g, [['TALENT', 140, 'red']], 1540, 520, 1.0); }) ] });
