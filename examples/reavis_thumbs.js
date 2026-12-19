// Thumbnails for "He Forged Papers That Said He Owned Arizona" (lamp-lit method, engine/STYLE.md).
// A: a con man dressed as a fake Spanish nobleman (red coat, lace ruff, sash) slams a big red wax seal onto a map of Arizona, huge greedy grin. "ALL MINE" (MINE red).
// B (later A/B test): a government investigator, one eye huge behind a magnifying glass, mouth open, a wax seal peeling off an old parchment. "FAKE SEAL" (FAKE red).
import { shot } from '../lib/engine.js';
import * as RV from '../lib/reavis.js';
import * as FG from '../lib/fugates.js';
import * as TF from '../lib/toft.js';
import { tPanel, tWords } from '../lib/lamplit.js';
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const INK = '#141414';
const cam = (x, y, z) => ({ z: [z, z], x: [x - 960, x - 960], y: [y - 540, y - 540] });
const SLAM = { head: [8, -184], sh: [4, -154], hip: [0, -80], eF: [58, -150], hF: [92, -118], eB: [30, -110], hB: [70, -96], kF: [40, -78], fF: [42, 0], kB: [34, -76], fB: [36, 0] };
const LOOK = { head: [6, -186], sh: [2, -156], hip: [0, -80], eF: [40, -150], hF: [30, -196], eB: [50, -130], hB: [96, -170], kF: [40, -78], fF: [42, 0], kB: [34, -76], fB: [36, 0] };

// A: ALL MINE
shot('s001', { set: 'surveyor', so: { sign: false }, cam: cam(960, 540, 1), band: false, lamp: { x: 0.25, y: 0.3, falloff: 0.55 }, fx: [
  fn((g) => { const s = 3.9, x = 300, y = 1110;
    RV.claimMap(g, 700, 830, 0.62, { k: 1, fill: 1, labels: false });
    FG.who(g, { x, y, s, pose: SLAM, items: ['redcoat', 'ruff', 'upstache'], facing: 1, t: 0, expr: 'neutral', shadow: false }, INK);
    RV.sash(g, x + 4 * s, y - 154 * s, s * 0.9, 1);
    FG.faceBig(g, x, y, s, SLAM, 'grin', 1, { sweat: true, t: 0.4 }, INK);
    const hx = x + 92 * s, hy = y - 118 * s; RV.sealBlob(g, hx + 40, hy + 90, 2.4, { ribbon: true });
    g.save(); g.strokeStyle = '#141414'; g.lineWidth = 9; g.lineCap = 'round'; for (const a of [-2.4, -1.9, -0.6, -0.1, 0.4]) { g.beginPath(); g.moveTo(hx + 40 + Math.cos(a) * 120, hy + 90 + Math.sin(a) * 90); g.lineTo(hx + 40 + Math.cos(a) * 175, hy + 90 + Math.sin(a) * 130); g.stroke(); } g.restore(); }, { under: true }),
  fn((g) => tPanel(g, 1130, 230, 740, 470)),
  fn((g) => tWords(g, [['ALL', 210, 'ink'], ['MINE', 210, 'red']], 1500, 360, 1.0)) ] });

// B: FAKE SEAL
shot('s002', { set: 'archive', so: {}, cam: cam(960, 540, 1), band: false, lamp: { x: 0.3, y: 0.3, falloff: 0.55 }, fx: [
  fn((g) => { const s = 3.9, x = 280, y = 1110;
    FG.who(g, { x, y, s, pose: LOOK, items: ['darkcoat', 'tie', 'moustache'], facing: 1, t: 0, expr: 'neutral', shadow: false }, INK);
    RV.parchment(g, 820, 500, 1.2, { rot: 0.1, lines: 7, seal: 'glued', peel: 0.85, ribbon: true });
    FG.faceBig(g, x, y, s, LOOK, 'scream', 1, { sweat: true, t: 0.4 }, INK);
    TF.magnifier(g, 560, 330, 0.9, -0.6); }, { under: true }),
  fn((g) => tPanel(g, 1130, 230, 740, 470)),
  fn((g) => tWords(g, [['FAKE', 210, 'red'], ['SEAL', 210, 'ink']], 1500, 360, 1.0)) ] });
