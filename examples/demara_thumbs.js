// Thumbnails for "He Faked Being a Monk, a Professor and a Surgeon" (lamp-lit method, engine/STYLE.md).
// A: Fred rips off a brown monk's robe to show the white surgeon's gown underneath, screaming face, ship's sickbay; "NEVER QUALIFIED" (NEVER red).
// B (later A/B test): the fake surgeon, scalpel raised, sweating over an open book "SURGERY FOR BEGINNERS", patient on the table; "HE'S NOT A DOCTOR" (NOT red).
import { shot } from '../lib/engine.js';
import { picto } from '../lib/picto.js';
import * as DE from '../lib/demara.js';
import { tPanel, tWords } from '../lib/lamplit.js';
import { seg } from '/engine/core.js';
// the robe yanked up over his raised arms, flying off to the left (picto units, feet at x, y)
const ROBEOFF = (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  const P = [[-95, -236], [-30, -262], [40, -270], [46, -246], [-18, -236], [-58, -196], [-104, -120], [-146, -36], [-206, -64], [-168, -168]];
  g.beginPath(); P.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fillStyle = '#6b4226'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#141414'; g.stroke();
  seg(g, [[-120, -200], [-170, -60]], 3, 'rgba(40,20,10,0.6)'); seg(g, [[-140, -110], [-120, -30], [-112, 10]], 5, '#d8c28a');
  for (let i = 0; i < 4; i++) seg(g, [[-200 - i * 14, -150 + i * 30], [-240 - i * 18, -160 + i * 30]], 4, 'rgba(255,255,255,0.85)'); g.restore(); };
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const fn = (f, o = {}) => ({ t: 'fn', f, ...o });
const GY = 930;
const RIP = { head: [0, -200], sh: [0, -168], hip: [0, -80], eF: [44, -196], hF: [30, -240], eB: [-50, -190], hB: [-80, -226], kF: [12, -40], fF: [20, 0], kB: [-10, -40], fB: [-20, 0] };
const CUT = { head: [8, -198], sh: [4, -168], hip: [0, -80], eF: [46, -196], hF: [70, -236], eB: [34, -132], hB: [76, -122], kF: [12, -40], fF: [18, 0], kB: [-10, -40], fB: [-16, 0] };

// A: NEVER QUALIFIED
shot('s001', { set: 'sickbay', so: { ladder: false, chest: false, portX: 900 }, cam: STILL, band: false, lamp: { x: 0.25, y: 0.4, falloff: 0.5 }, fx: [
  fn((g) => { const s = 3.4, x = 540;
    picto(g, { x, y: GY + 40, s, pose: RIP, items: ['surgeon', 'smock'], facing: 1, t: 0, shadow: false, expr: 'scared' });
    DE.faceBig(g, x, GY + 40, s, RIP, 'scream', 1, {});
    ROBEOFF(g, x, GY + 40, s); }, { under: true }),
  fn((g) => tPanel(g, 1110, 190, 770, 560)),
  fn((g) => tWords(g, [['NEVER', 200, 'red'], ['QUALIFIED', 120, 'ink']], 1495, 360, 1.0)) ] });

// B: HE'S NOT A DOCTOR
shot('s002', { set: 'sickbay', so: { ladder: false, chest: false, portX: 900 }, cam: STILL, band: false, lamp: { x: 0.25, y: 0.4, falloff: 0.5 }, fx: [
  fn((g) => { const s = 3.2, x = 360;
    DE.opTable(g, 720, GY, 1.4, {});
    picto(g, { x, y: GY + 40, s, pose: CUT, items: ['surgeon', 'smock'], facing: 1, t: 0, shadow: false, expr: 'scared' });
    DE.faceBig(g, x, GY + 40, s, CUT, 'bulge', 1, { sweat: true, t: 0.3, look: 1 });
    DE.scalpel(g, x + 70 * s, GY + 40 - 236 * s, 2.6, -1.1, 1);
    DE.bookCover(g, x + 76 * s + 90, GY + 40 - 130 * s, 1.0); }, { under: true }),
  fn((g) => tPanel(g, 1150, 170, 720, 600)),
  fn((g) => tWords(g, [["HE'S", 150, 'ink'], ['NOT', 200, 'red'], ['A DOCTOR', 130, 'ink']], 1510, 300, 1.0)) ] });
