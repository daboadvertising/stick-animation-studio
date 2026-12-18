// Thumbnails for "The Government Fed Young Men Poison at Dinner" (lamp-lit method, engine/STYLE.md).
// A: a young clerk at the dining table, napkin tucked in, spoon up, forcing a huge sweaty grin beside a skull-and-crossbones jar. "TASTES FINE" (FINE red).
// B (later A/B test): a clerk gulping a glass of milk while a skull-label bottle pours into it from above. "FREE DINNER" (FREE red).
import { seg } from '/engine/core.js';
import { shot } from '../lib/engine.js';
import * as PS from '../lib/poisonsquad.js';
import * as FG from '../lib/fugates.js';
import { tPanel, tWords } from '../lib/lamplit.js';
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const INK = '#141414';
const cam = (x, y, z) => ({ z: [z, z], x: [x - 960, x - 960], y: [y - 540, y - 540] });
const SPOON = { head: [6, -186], sh: [2, -156], hip: [0, -80], eF: [44, -120], hF: [40, -170], eB: [30, -110], hB: [70, -96], kF: [40, -78], fF: [42, 0], kB: [34, -76], fB: [36, 0] };
const DRINK = { head: [-8, -188], sh: [0, -156], hip: [0, -80], eF: [46, -128], hF: [28, -178], eB: [30, -110], hB: [64, -96], kF: [40, -78], fF: [42, 0], kB: [34, -76], fB: [36, 0] };
function spoon(g, x, y) { g.save(); g.translate(x, y); g.rotate(-0.5); seg(g, [[0, 0], [0, 120]], 12, '#9aa0a0'); g.beginPath(); g.ellipse(0, -18, 26, 36, 0, 0, Math.PI * 2); g.fillStyle = '#c9ccc8'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore(); }

// A: TASTES FINE
shot('s001', { set: 'basement', so: { sign: false }, cam: cam(960, 540, 1), band: false, lamp: { x: 0.3, y: 0.3, falloff: 0.55 }, fx: [
  fn((g) => { const s = 3.3, x = 400, y = 900;
    FG.who(g, { x, y, s, pose: SPOON, items: ['darkcoat', 'tie'], facing: 1, t: 0, expr: 'neutral', shadow: false }, INK);
    FG.faceBig(g, x, y, s, SPOON, 'grin', 1, { sweat: true, t: 0.4 }, INK);
    PS.napkin(g, x + 4 * s, y - 152 * s, s * 0.45);
    spoon(g, x + 40 * s, y - 170 * s);
    PS.table(g, 520, 1120, 1300, { h: 470, places: 0 });
    PS.plate(g, 430, 662, 1.6);
    PS.skullJar(g, 840, 668, 1.9); }, { under: true }),
  fn((g) => tPanel(g, 1130, 230, 740, 470)),
  fn((g) => tWords(g, [['TASTES', 170, 'ink'], ['FINE', 210, 'red']], 1500, 360, 1.0)) ] });

// B: FREE DINNER
shot('s002', { set: 'basement', so: { sign: false }, cam: cam(960, 540, 1), band: false, lamp: { x: 0.3, y: 0.3, falloff: 0.55 }, fx: [
  fn((g) => { const s = 3.3, x = 400, y = 920;
    FG.who(g, { x, y, s, pose: DRINK, items: ['darkcoat', 'tie'], facing: 1, t: 0, expr: 'neutral', shadow: false }, INK);
    FG.faceBig(g, x, y, s, DRINK, 'bulge', 1, { sweat: true, t: 0.4 }, INK);
    PS.napkin(g, x + 4 * s, y - 152 * s, s * 0.45);
    // glass at his mouth, a skull bottle pouring into it from above
    const gx = x + 58 * s, gy = y - 150 * s;
    g.save(); g.translate(gx, gy); g.rotate(-0.25); PS.milkGlass(g, 0, 0, 2.2); g.restore();
    g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(190,230,140,0.9)'; g.lineWidth = 22; g.beginPath(); g.moveTo(gx + 51, gy - 206); g.quadraticCurveTo(gx + 40, gy - 180, gx + 30, gy - 140); g.stroke(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.restore();
    g.save(); g.translate(gx + 290, gy - 420); g.rotate(-2.3); PS.bottle(g, 0, 0, 1.5, { label: 'POISON', col: '#a9cfb8', skull: true }); g.restore();
    PS.table(g, 520, 1120, 1300, { h: 470, places: 0 }); }, { under: true }),
  fn((g) => tPanel(g, 1130, 230, 740, 470)),
  fn((g) => tWords(g, [['FREE', 210, 'red'], ['DINNER', 170, 'ink']], 1500, 360, 1.0)) ] });
