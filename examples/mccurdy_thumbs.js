// Thumbnails for "A TV Crew Found a Real Body in a Funhouse" (lamp-lit method, engine/STYLE.md).
// A: a 1970s TV prop man screaming, holding up the snapped red arm with bone at the break; the one-armed hanging figure behind him; "NOT A PROP".
// B (later A/B test): a proud 1911 undertaker shaking a tin cup of nickels at us; the embalmed outlaw's hat and stiff arm at the left edge; "STEP RIGHT UP".
import { shot } from '../lib/engine.js';
import { picto, pictoHead } from '../lib/picto.js';
import { circle, seg } from '/engine/core.js';
import * as MC from '../lib/mccurdy.js';
import { tPanel, tWords } from '../lib/lamplit.js';
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const INK = '#141414', GY = 930;
const FACE = (g, x, y, s, pose, mode, k = 1.3) => { const [hx, hy] = pictoHead({ x, y, s, pose, facing: 1 }); const r = 25 * s * k; g.save(); g.translate(hx, hy);
  circle(g, 0, 0, r, INK);
  for (const ex of [-0.37, 0.37]) { const er = r * 0.33; circle(g, ex * r, -0.12 * r, er, '#fdfdfd'); g.strokeStyle = '#d8262a'; g.lineWidth = r * 0.035;
    for (const a of [0.3, 1.0, 1.9, 2.6, 3.5, 4.3, 5.1, 5.8]) { g.beginPath(); g.moveTo(ex * r + Math.cos(a) * er * 0.95, -0.12 * r + Math.sin(a) * er * 0.95); g.lineTo(ex * r + Math.cos(a + 0.25) * er * 0.45, -0.12 * r + Math.sin(a + 0.25) * er * 0.45); g.stroke(); }
    circle(g, ex * r, -0.1 * r, r * 0.085, INK); }
  g.fillStyle = '#fdfdfd';
  if (mode === 'scream') { g.beginPath(); g.ellipse(0, r * 0.5, r * 0.24, r * 0.32, 0, 0, Math.PI * 2); g.fill(); circle(g, 0, r * 0.58, r * 0.13, '#8a1a1a'); }
  else { g.beginPath(); g.moveTo(-r * 0.52, r * 0.26); g.quadraticCurveTo(0, r * 0.98, r * 0.52, r * 0.26); g.closePath(); g.fill(); }
  g.restore(); };
const HOLDUP = { head: [-6, -200], sh: [-4, -168], hip: [0, -80], eF: [44, -190], hF: [84, -226], eB: [-40, -140], hB: [-56, -118], kF: [16, -40], fF: [26, 0], kB: [-12, -40], fB: [-30, 0] };
const CUP = { head: [8, -200], sh: [4, -168], hip: [0, -80], eF: [52, -150], hF: [100, -170], eB: [-30, -132], hB: [-20, -96], kF: [12, -40], fF: [18, 0], kB: [-10, -40], fB: [-16, 0] };

// A: NOT A PROP
shot('s001', { set: 'funhouse', so: { warm: true, track: true, sign: false, bulbs: [300, 1000] }, cam: STILL, lamp: { x: 0.25, y: 0.45, falloff: 0.45 }, fx: [
  fn((g) => { MC.gallowsHang(g, 820, GY, 1.05, { paint: 'red', armOff: true, frame: true });
    const s = 3.3, x = 330; picto(g, { x, y: GY + 40, s, pose: HOLDUP, items: ['flatcap'], facing: 1, t: 0, shadow: false, expr: 'scared' });
    const hx = x + 84 * s, hy = GY + 40 - 226 * s; MC.arm(g, hx + 20, hy + 5, 1.75, -0.72, { paint: 'red' }); FACE(g, x, GY + 40, s, HOLDUP, 'scream'); }, { under: true }),
  fn((g) => tPanel(g, 1120, 190, 760, 560)),
  fn((g) => tWords(g, [['NOT A', 170, 'ink'], ['PROP', 230, 'red']], 1500, 350, 1.1)) ] });

// B: STEP RIGHT UP
shot('s002', { set: 'parlour', so: { fern: false }, cam: STILL, lamp: { x: 0.3, y: 0.45, falloff: 0.45 }, fx: [
  fn((g) => { MC.corpse(g, 40, GY, 1.6, { pose: 'rifle', suit: true, hat: true });
    const s = 3.2, x = 500; picto(g, { x, y: GY + 40, s, pose: CUP, items: ['hair', 'upstache', 'darkcoat', 'cravat'], facing: 1, t: 0, shadow: false, expr: 'joy' });
    MC.tinCup(g, x + 100 * s + 30, GY + 40 - 170 * s + 40, 2.6, 6); FACE(g, x, GY + 40, s, CUP, 'grin'); }, { under: true }),
  fn((g) => tPanel(g, 1150, 160, 720, 620)),
  fn((g) => tWords(g, [['STEP', 165, 'ink'], ['RIGHT', 165, 'ink'], ['UP', 210, 'red']], 1510, 300, 1.08)) ] });
