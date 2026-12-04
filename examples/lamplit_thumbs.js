// Lamp-lit thumbnail method (engine/STYLE.md), shown on the Newton "TOTALLY NORMAL" concept that vidIQ graded and Dabo locked on 2026-12-04.
// Project config: "style": "lamplit". Render: node runtime/render.mjs --project <dir> --scale 0.6667 --sheet
import { shot } from '../lib/engine.js';
import * as G from '../lib/geniuses.js';
import { tPanel, tWords, tName } from '../lib/lamplit.js';
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });

// A: Newton smiling calmly, needle behind his bloodshot eye. The character is graded with the room (under: true); the text is not.
shot('s001', { set: 'lamproom', cam: STILL, lamp: { x: 0.22, y: 0.5 }, fx: [
  fn((g) => G.needleHead(g, 560, 520, 330, { k: 1, bulge: 1, t: 0 }), { under: true }),
  fn((g) => tName(g, 'ISAAC NEWTON', 560, 105)),
  fn((g) => tPanel(g, 1030, 200, 860, 560)),
  fn((g) => tWords(g, [['TOTALLY', 165, 'ink'], ['NORMAL', 200, 'red']], 1460, 390, 1.12)) ] });

