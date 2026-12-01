// Two thumbnails for "The Beer Flood and Other Disasters That Sound Fake" (STYLE.md classic scene method).
import { clamp } from '/engine/core.js';
import { POSES, walkPose } from '/engine/rig2d.js';
import { shot } from '../lib/engine.js';
import { picto } from '../lib/picto.js';
import * as D from '../lib/disasters.js';
const INK = '#141414', RED = '#d9483b', OUT = '#fffaf0';
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const fn = (f) => ({ t: 'fn', f });
const words = (lines, x, y0, o = {}) => fn((g) => { let y = y0; for (const [s, size, col] of lines) { g.save(); g.font = `900 ${size}px "Nunito"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * 0.16; g.strokeStyle = OUT; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); y += size * (o.lead || 1.0); } });
const P = (g, x, y, s, pose, o = {}) => picto(g, { x, y, s, pose: POSES[pose], items: o.items, prop: o.prop, facing: o.f ?? 1, t: o.t || 0, shadow: false, expr: o.e });
const bg = fn((g) => { const gr = g.createLinearGradient(0, 0, 0, 900); gr.addColorStop(0, '#f8e6bf'); gr.addColorStop(1, '#fbf1da'); g.fillStyle = gr; g.fillRect(0, 0, 1920, 1080);
  g.fillStyle = '#c97a5a'; g.fillRect(0, 120, 560, 800); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(-10, 120, 570, 800); g.strokeStyle = '#a95f43'; g.lineWidth = 4; for (let y = 160; y < 900; y += 44) { g.beginPath(); g.moveTo(0, y); g.lineTo(556, y); g.stroke(); }
  g.fillStyle = '#d9d1c1'; g.fillRect(0, 900, 1920, 180); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 900); g.lineTo(1920, 900); g.stroke(); });
shot('s001', { set: 'board', cam: STILL, fx: [bg,
  fn((g, t) => { D.vat(g, 300, 900, 0.78, 0, { burst: 0.12 }); D.beerWave(g, 1060, 1110, 400, 1.3, 1);
    const x = 620, y = 735, s = 2.1; P(g, x, y, s, 'cheer', { items: ['tophat'], f: 1, e: 'shocked' }); const [hx, hy] = D.handAt(POSES.cheer, x, y, s, 1); D.tankard(g, hx, hy - 20, 1.7, 0.3);
    D.barrel(g, 200, 960, 0.9, 0.6); }),
  words([['DROWNED IN', 130, INK], ['BEER', 250, RED]], 1460, 380, { lead: 1.25 }) ] });
shot('s002', { set: 'boston', cam: STILL, so: { tank: false }, fx: [
  fn((g, t) => { D.molassesWave(g, 820, 900, 360, 1.3, -1); D.molassesWave(g, 1500, 900, 470, 2.1, -1);
    const x = 470, y = 900, s = 2.3; picto(g, { x, y, s, pose: walkPose(0.9, { run: true }), items: ['flatcap'], facing: -1, t: 0, shadow: false, expr: 'shocked' }); }),
  words([['KILLED BY', 120, INK], ['MOLASSES', 150, RED]], 1400, 210, { lead: 1.1 }) ] });
