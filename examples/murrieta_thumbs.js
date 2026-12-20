// Thumbnails for "They Toured an Outlaw's Head in a Jar for $1" (lamp-lit method, engine/STYLE.md).
// A: a showman in top hat and red vest whips the cloth off a glowing jar holding a man's head, huge grin, bulging eyes. "DEFINITELY JOAQUIN" (DEFINITELY red).
// B (later A/B test): a woman in a grey shawl presses up to a museum glass case, screaming at the head in the jar. "NOT MY BROTHER" (NOT red).
import { shot } from '../lib/engine.js';
import * as FG from '../lib/fugates.js';
import * as MU from '../lib/murrieta.js';
import * as MC from '../lib/mccurdy.js';
import { tPanel, tWords } from '../lib/lamplit.js';
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const INK = '#141414';
const cam = (x, y, z) => ({ z: [z, z], x: [x - 960, x - 960], y: [y - 540, y - 540] });
const WHIP = { head: [4, -186], sh: [0, -156], hip: [0, -80], eF: [52, -140], hF: [100, -128], eB: [-30, -196], hB: [10, -240], kF: [40, -78], fF: [44, 0], kB: [-30, -76], fB: [-36, 0] };
const PRESS = { head: [14, -182], sh: [8, -152], hip: [0, -80], eF: [56, -150], hF: [92, -170], eB: [44, -120], hB: [90, -140], kF: [36, -78], fF: [40, 0], kB: [-20, -76], fB: [-26, 0] };

// A: DEFINITELY JOAQUIN
shot('s001', { set: 'exhibit', so: { sign: false }, cam: cam(960, 540, 1), band: false, lamp: { x: 0.35, y: 0.35, falloff: 0.6 }, fx: [
  fn((g) => { const s = 3.6, x = 250, y = 1110;
    g.save(); g.fillStyle = '#9c2f27'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(600, 860); g.lineTo(1120, 860); g.lineTo(1160, 1100); g.lineTo(560, 1100); g.closePath(); g.fill(); g.stroke(); g.restore();
    MU.headJar(g, 860, 650, 1.75, { eyes: 'wide', glow: 1, t: 0.3 });
    const hx = x + 10 * s, hy = y - 240 * s;
    g.save(); g.fillStyle = '#c4463a'; g.strokeStyle = INK; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath();
    g.moveTo(hx, hy); g.quadraticCurveTo(hx + 260, hy - 120, hx + 520, hy + 40); g.quadraticCurveTo(hx + 470, hy + 150, hx + 560, hy + 260);
    g.quadraticCurveTo(hx + 300, hy + 170, hx + 60, hy + 120); g.closePath(); g.fill(); g.stroke(); g.restore();
    FG.who(g, { x, y, s, pose: WHIP, items: ['tophat', 'redvest', 'moustache'], facing: 1, t: 0, expr: 'neutral', shadow: false }, INK);
    FG.faceBig(g, x, y, s, WHIP, 'grin', 1, { sweat: true, t: 0.4 }, INK);
    g.save(); g.strokeStyle = INK; g.lineWidth = 9; g.lineCap = 'round'; for (const a of [-2.6, -2.0, -1.0, -0.4, 0.2]) { g.beginPath(); g.moveTo(860 + Math.cos(a) * 250, 650 + Math.sin(a) * 260); g.lineTo(860 + Math.cos(a) * 310, 650 + Math.sin(a) * 320); g.stroke(); } g.restore(); }, { under: true }),
  fn((g) => tPanel(g, 1180, 230, 700, 470)),
  fn((g) => { tWords(g, [['DEFINITELY', 104, 'red']], 1530, 355, 1.0); tWords(g, [['JOAQUIN', 146, 'ink']], 1530, 505, 1.0); }) ] });

// B: NOT MY BROTHER
shot('s002', { set: 'anatomy', so: {}, cam: cam(960, 540, 1), band: false, lamp: { x: 0.3, y: 0.35, falloff: 0.6 }, fx: [
  fn((g) => { const s = 3.6, x = 270, y = 1110;
    MC.glassCase(g, 830, 1090, 1.55);
    MU.headJar(g, 830, 760, 1.3, { eyes: 'shut', glow: 0.6, t: 0.3 });
    FG.who(g, { x, y, s, pose: PRESS, items: ['shawl'], facing: 1, t: 0, expr: 'neutral', shadow: false }, INK);
    FG.faceBig(g, x, y, s, PRESS, 'scream', 1, { sweat: true, t: 0.4 }, INK); }, { under: true }),
  fn((g) => tPanel(g, 1180, 200, 700, 540)),
  fn((g) => tWords(g, [['NOT', 150, 'red'], ['MY', 150, 'ink'], ['BROTHER', 128, 'ink']], 1530, 300, 1.0)) ] });
