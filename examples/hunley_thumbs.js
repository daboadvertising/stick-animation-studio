// Thumbnails for "The Submarine That Killed Its Own Crew Three Times" (lamp-lit method, engine/STYLE.md).
// A: a sailor in the iron sub gripping the hand crank, screaming, as seawater bursts down through the open hatch. "TRY IT AGAIN" (AGAIN red).
// B (later A/B test): a conservator in a lab coat leaning in at the opened hull, frozen stare, brush in hand, the crew's calm outlines still seated at the crank. "STILL AT WORK" (WORK red).
import { shot } from '../lib/engine.js';
import * as FG from '../lib/fugates.js';
import * as HN from '../lib/hunley.js';
import { tPanel, tWords } from '../lib/lamplit.js';
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const H = HN.HULL;
const cam = (x, y, z) => ({ z: [z, z], x: [x - 960, x - 960], y: [y - 540, y - 540] });
const GY = 1010;
const CRANK = { head: [16, -194], sh: [8, -164], hip: [0, -80], eF: [52, -130], hF: [96, -122], eB: [38, -124], hB: [88, -112], kF: [26, -42], fF: [22, 0], kB: [-12, -40], fB: [-16, 0] };
const LEAN = { head: [26, -190], sh: [14, -162], hip: [0, -80], eF: [56, -150], hF: [98, -170], eB: [40, -120], hB: [70, -100], kF: [12, -40], fF: [16, 0], kB: [-8, -40], fB: [-12, 0] };

function burst(g, x, y0, y1, w) { // seawater pouring down through the hatch
  g.save(); g.beginPath(); g.moveTo(x - w * 0.5, y0); g.lineTo(x + w * 0.5, y0); g.lineTo(x + w * 1.6, y1); g.lineTo(x - w * 1.6, y1); g.closePath();
  g.fillStyle = 'rgba(120,200,235,0.85)'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#141414'; g.stroke();
  for (let i = 0; i < 26; i++) { const k = i / 26, xx = x + Math.sin(i * 2.3) * w * (0.4 + k * 1.3), yy = y0 + (y1 - y0) * ((i * 0.37) % 1), r = 12 + (i % 4) * 7;
    g.beginPath(); g.arc(xx, yy, r, 0, 7); g.fillStyle = 'rgba(255,255,255,0.95)'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#141414'; g.stroke(); }
  g.restore(); }

// A: TRY IT AGAIN
shot('s001', { set: 'subcut', so: { crew: 0, candle: false, hatch: 1, flood: 0.18 }, cam: cam(620, 560, 2.0), band: false, lamp: { x: 0.25, y: 0.45, falloff: 0.5 }, fx: [
  fn((g) => { const s = 3.1, x = 340, y = GY + 60;
    burst(g, 380, -40, 820, 90);
    g.save(); g.lineCap = 'round'; g.lineWidth = 26; g.strokeStyle = '#3a3a3a'; g.beginPath(); g.moveTo(x + 60 * s, y - 116 * s); g.lineTo(980, y - 116 * s); g.stroke(); g.restore();
    FG.who(g, { x, y, s, pose: CRANK, items: ['flatcap'], facing: 1, t: 0, expr: 'neutral', shadow: false }, FG.INK);
    FG.faceBig(g, x, y, s, CRANK, 'scream', 1, { sweat: true, t: 0.3 }, FG.INK);
    g.fillStyle = 'rgba(110,190,230,0.55)'; g.fillRect(0, 900, 1920, 200); g.lineWidth = 6; g.strokeStyle = '#141414'; g.beginPath(); for (let i = 0; i <= 40; i++) { const xx = i * 48, yy = 900 + Math.sin(i * 1.3) * 10; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }, { under: true }),
  fn((g) => tPanel(g, 1110, 230, 760, 460)),
  fn((g) => tWords(g, [['TRY IT', 170, 'ink'], ['AGAIN', 200, 'red']], 1490, 360, 1.0)) ] });

// B: STILL AT WORK
shot('s002', { set: 'subcut', so: { crew: 7, cap: true, remains: true, candle: false, crank: 0, still: true, mud: 0.1 }, cam: cam(1050, 640, 1.7), band: false, lamp: { x: 0.3, y: 0.4, falloff: 0.55 }, fx: [
  fn((g) => { const s = 2.8, x = 330, y = GY + 40;
    FG.who(g, { x, y, s, pose: LEAN, items: ['smock', 'glasses'], facing: 1, t: 0, expr: 'neutral', shadow: false }, FG.INK);
    FG.faceBig(g, x, y, s, LEAN, 'bulge', 1, { sweat: false, t: 0.3 }, FG.INK);
    g.save(); g.translate(x + 98 * s, y - 170 * s); g.rotate(-0.6); g.fillStyle = '#c58a4a'; g.fillRect(0, -9, 90, 18); g.fillStyle = '#f2e6c8'; g.fillRect(90, -16, 40, 32); g.lineWidth = 4; g.strokeStyle = '#141414'; g.strokeRect(0, -9, 90, 18); g.strokeRect(90, -16, 40, 32); g.restore(); }, { under: true }),
  fn((g) => tPanel(g, 1150, 200, 720, 560)),
  fn((g) => tWords(g, [['STILL', 170, 'ink'], ['AT', 150, 'ink'], ['WORK', 200, 'red']], 1510, 320, 1.0)) ] });
