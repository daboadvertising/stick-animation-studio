// Two thumbnails for "History's Greatest Geniuses Were Deeply Weird" (STYLE.md classic scene method, Famous Corpses palette).
import { POSES } from '/engine/rig2d.js';
import { shot } from '../lib/engine.js';
import { picto } from '../lib/picto.js';
import * as D from '../lib/disasters.js';
import * as G from '../lib/geniuses.js';
const INK = '#141414', RED = '#d9483b', OUT = '#fffaf0', ACC = '#f07a1a';
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const fn = (f) => ({ t: 'fn', f });
const words = (lines, x, y0, o = {}) => fn((g) => { let y = y0; for (const [s, size, col] of lines) { g.save(); g.font = `900 ${size}px "Nunito"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * 0.18; g.strokeStyle = OUT; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); y += size * (o.lead || 1.0); } });
const panel = (x, y, w, h) => fn((g) => { g.save(); g.globalAlpha = 0.88; g.fillStyle = '#f7f0e2'; g.beginPath(); g.roundRect(x, y, w, h, 40); g.fill(); g.restore(); });
const name = (s, x, y) => fn((g) => { g.save(); g.font = '900 54px "Nunito"'; const w = g.measureText(s).width + 70; g.fillStyle = INK; g.beginPath(); g.roundRect(x - w / 2, y - 44, w, 88, 44); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); g.restore(); });
const heart = (g, x, y, s, col = RED) => { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -30, -60, 0, -28); g.bezierCurveTo(30, -60, 60, -10, 0, 30); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore(); };
const P = (g, x, y, s, pose, o = {}) => picto(g, { x, y, s, pose: POSES[pose], items: o.items, facing: o.f ?? 1, t: 0, shadow: false, expr: o.e || 'joy', face: o.face });

// A: Newton smiling calmly, needle behind his bulging bloodshot eye: TOTALLY NORMAL
shot('s001', { set: 'nstudy', cam: STILL, fx: [
  fn((g) => G.needleHead(g, 560, 520, 330, { k: 1, bulge: 1, t: 0 })),
  name('ISAAC NEWTON', 560, 110),
  panel(1090, 210, 780, 600),
  words([['TOTALLY', 160, INK], ['NORMAL', 190, RED]], 1480, 410, { lead: 1.15 }) ] });

// B: Tesla cradling his white pigeon, love-struck: TRUE LOVE
shot('s002', { set: 'nyhotel', so: { sill: 1 }, cam: STILL, fx: [
  fn((g) => { const x = 520, y = 1330, s = 3.3; P(g, x, y, s, 'holdFront', { items: ['slick', 'moustache', 'darkcoat', 'tie'], face: { eyes: 'happy', brows: 'up', mouth: 'smile' } });
    const [hx, hy] = D.handAt(POSES.holdFront, x, y, s, 1); G.pigeon(g, hx + 150, hy + 60, 2.2, 0, { col: '#ffffff', tips: 1 });
    heart(g, 860, 300, 1.4); heart(g, 960, 200, 0.9); heart(g, 210, 330, 1.0); }),
  name('NIKOLA TESLA', 520, 110),
  panel(1110, 210, 760, 600),
  words([['TRUE', 200, INK], ['LOVE', 220, RED]], 1490, 400, { lead: 1.1 }) ] });
