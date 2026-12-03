// Two thumbnails for "Wars Named After a Cake, a Pig and a Bucket" (STYLE.md classic scene method, Famous Corpses palette).
import { POSES } from '/engine/rig2d.js';
import { shot } from '../lib/engine.js';
import { picto } from '../lib/picto.js';
import * as D from '../lib/disasters.js';
import * as W from '../lib/wars.js';
const INK = '#141414', RED = '#d9483b', OUT = '#fffaf0';
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const fn = (f) => ({ t: 'fn', f });
const words = (lines, x, y0, o = {}) => fn((g) => { let y = y0; for (const [s, size, col] of lines) { g.save(); g.font = `900 ${size}px "Nunito"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * 0.18; g.strokeStyle = OUT; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); y += size * (o.lead || 1.0); } });
const panel = (x, y, w, h) => fn((g) => { g.save(); g.globalAlpha = 0.88; g.fillStyle = '#f7f0e2'; g.beginPath(); g.roundRect(x, y, w, h, 40); g.fill(); g.restore(); });
const SCREAM = { eyes: 'big', brows: 'angry', mouth: 'oBig' };
const P = (g, x, y, s, pose, o = {}) => picto(g, { x, y, s, pose: POSES[pose], items: o.items, facing: o.f ?? 1, t: 0, shadow: false, expr: o.e || 'angry', face: o.face });

// A: the pastry chef in his wrecked shop, crushed cake in hand: THIS MEANT WAR
shot('s001', { set: 'pastry', so: { smash: 1 }, cam: STILL, fx: [
  fn((g) => { const x = 470, y = 1270, s = 3.4; P(g, x, y, s, 'holdFront', { items: ['toque', 'apron', 'moustache'], face: SCREAM }); const [hx, hy] = D.handAt(POSES.holdFront, x, y, s, 1); W.crushedCake(g, hx + 30, hy + 20, 1.9); }),
  panel(1010, 150, 860, 700),
  words([['THIS', 170, INK], ['MEANT', 170, INK], ['WAR', 270, RED]], 1440, 290, { lead: 1.1 }) ] });

// B: the settler with a smoking rifle over the dead pig in his potato patch: BLAME THE PIG
shot('s002', { set: 'sanjuan', cam: STILL, fx: [
  fn((g, t) => { const x = 420, y = 1260, s = 3.3, f = 1; P(g, x, y, s, 'point', { items: ['strawhat'], face: { eyes: 'big', brows: 'worried', mouth: 'oBig' } });
    const [hx, hy] = D.handAt(POSES.point, x, y, s, f); const mx = hx + 90 * s;
    g.save(); g.lineCap = 'round'; g.strokeStyle = '#4a3a2a'; g.lineWidth = 11 * s; g.beginPath(); g.moveTo(hx - 50 * s, hy + 6 * s); g.lineTo(mx, hy - 6 * s); g.stroke(); g.restore();
    W.smoke(g, mx + 30, hy - 10, 0.9, 0.6, 1);
    W.pig(g, 820, 960, 2.1, 0, { dead: 1, f: -1 }); }),
  panel(1110, 170, 760, 640),
  words([['BLAME', 170, INK], ['THE', 170, INK], ['PIG', 280, RED]], 1490, 310, { lead: 1.1 }) ] });
