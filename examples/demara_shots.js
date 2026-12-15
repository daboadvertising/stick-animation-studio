// all.js — hand-designed shots for "He Faked Being a Monk, a Professor and a Surgeon" (Ferdinand "Fred" Demara, 1921-1982; 16:9, lamp-lit, voice only).
// Each spec has a `cue` (the words that start the shot); engine/build_shots.py turns cues into shot times in story/shots.json.
// `w:` entries are world-space drawings (they move with the camera); `fx:` entries are screen overlays.
// Scenes are reconstructions; no dialogue is invented. Name captions on first appearance only. No chapter cards.
import { ease, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, lerp, clamp } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';
import { shot, T } from '../lib/engine.js';
import { picto } from '../lib/picto.js';
import * as DE from '../lib/demara.js';
import * as DM from '../lib/diamonds.js';
import * as FK from '../lib/frankenstein.js';
import * as MC from '../lib/mccurdy.js';
const ACC = '#f07a1a', INK = '#141414', RED = '#d9483b', GREY = '#6f695e', GREEN = '#2f6b3a', CREAM = '#fbf4e2';
const GY = 864;
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const push = (z = 1.12, x = 0, y = 0, z0 = 1) => ({ z: [z0, z], x: [0, x], y: [0, y] });
const on = (x, y, z = 1.6, z0) => ({ z: [z0 ?? z * 0.92, z], x: [x - 960, x - 960], y: [y - 540, y - 540] }); // centre the view on (x, y)
// cast (costumes)
const F = (x, o = {}) => ({ who: 'PLAIN', x, s: 2.0, e: 'neutral', ...o });
const FRED = (x, o = {}) => F(x, { items: ['hair'], ...o });
const SURG = (x, o = {}) => F(x, { items: ['surgeon', 'smock'], ...o });
const DOC = (x, o = {}) => F(x, { items: ['hair', 'smock', 'peaked'], ...o });
const OFF = (x, o = {}) => F(x, { items: ['peaked', 'bluecoat'], ...o });
const MONK = (x, o = {}) => F(x, { items: ['cowl'], ...o });
const BRO = (x, o = {}) => F(x, { items: ['habit', 'hair'], ...o });
const ARMY = (x, o = {}) => F(x, { items: ['flatcap', 'greycoat'], ...o });
const SAIL = (x, o = {}) => F(x, { items: ['flatcap', 'bluecoat'], ...o });
const FRENCH = (x, o = {}) => F(x, { items: ['glasses', 'tie', 'hair'], ...o });
const STU = (x, o = {}) => F(x, { items: ['hair'], s: 1.7, ...o });
const FBI = (x, o = {}) => F(x, { items: ['bowler', 'darkcoat'], ...o });
const CON = (x, o = {}) => F(x, { items: ['flatcap', 'greycoat'], ...o });
const CYR = (x, o = {}) => F(x, { items: ['hair', 'glasses', 'darkcoat'], ...o });
const CAPT = (x, o = {}) => F(x, { items: ['peaked', 'bluecoat', 'beard'], ...o });
const ATT = (x, o = {}) => F(x, { items: ['flatcap', 'smock'], ...o });
const GUARD = (x, o = {}) => F(x, { items: ['peaked', 'greycoat'], ...o });
const TEACH = (x, o = {}) => F(x, { items: ['glasses', 'hair', 'greycoat'], ...o });
const CHAP = (x, o = {}) => F(x, { items: ['hair', 'darkcoat'], ...o });
const OLD = (x, o = {}) => F(x, { items: ['longgrey', 'darkcoat'], ...o });
const KID = (x, o = {}) => F(x, { items: ['hair'], s: 1.3, ...o });
const DAD = (x, o = {}) => F(x, { items: ['tophat', 'moustache', 'darkcoat'], ...o });
const MOM = (x, o = {}) => F(x, { items: ['bun', 'dress'], s: 1.8, ...o });
const REP = (x, o = {}) => F(x, { items: ['bowler', 'greycoat'], ...o });
const NURSE = (x, o = {}) => F(x, { items: ['bun', 'smock'], s: 1.8, ...o });
// overlays
const pill = (s, at = 0.1, x = 960, y = 70, o = {}) => ({ t: 'pill', s, at, x, y, bg: o.bg || INK, size: o.size || 38 });
const stamp = (s, at, x = 960, y = 330, o = {}) => ({ t: 'stamp', s, at, x, y, col: o.col || RED, size: o.size || 86, rot: o.rot });
const name = (n, r, at, x = 1420, y = 260) => ({ t: 'name', n, r, at, x, y });
const date = (s, sub, at = 0.2, x = 1560, y = 230) => ({ t: 'date', s, sub, at, x, y });
const fn = (f) => ({ t: 'fn', f });
const under = (f) => ({ t: 'fn', f, under: true });
const R = (info, v) => (typeof v === 'number' ? v : T(info, v, 0));
const K = (t, info, a, d = 0.5) => clamp((t - R(info, a)) / d);
const pop = (t, a, d = 0.4) => ease.outBack(clamp((t - a) / d));
const P = (g, x, y, s, pose, o = {}) => picto(g, { x, y, s, pose: typeof pose === 'string' ? POSES[pose] : pose, items: o.items, prop: o.prop, facing: o.f ?? 1, t: o.t || 0, shadow: false, expr: o.e ?? 'neutral', alpha: o.a, rot: o.rot });
const lbl = (g, s, x, y, size = 34, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.ui, weight: 900 });
const TXT = (s, at, x = 960, y = 150, size = 50, col = INK) => fn((g, t, info) => { const k = pop(t, R(info, at)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = 'round'; g.font = `900 ${size}px "Nunito"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = '#ffffff'; g.lineWidth = size * 0.22; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); });
const POP = (at, x, y, draw, o = {}) => fn((g, t, info) => { const k = pop(t, R(info, at)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k * (o.s || 1), k * (o.s || 1)); draw(g, t, info); g.restore(); });
const BIG = (s, at, o = {}) => fn((g, t, info) => { const k = pop(t, R(info, at)); if (k <= 0) return; g.save(); g.translate(o.x ?? 960, o.y ?? 470); g.scale(k, k); lbl(g, s, 0, 0, o.size || 200, o.col || ACC); if (o.sub) lbl(g, o.sub, 0, (o.size || 200) * 0.6 + 20, 50, INK); g.restore(); });
const THINK = (x, y, w, h, at, draw) => fn((g, t, info) => FK.thoughtBubble(g, x, y, w, h, (g) => draw(g, t, info), pop(t, R(info, at))));
const FLASH = (col = '#fff6d8', a = 0.9, d = 0.35) => fn((g, t) => { const k = 1 - clamp(t / d); if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha(col, a * k); g.fillRect(0, 0, 4000, 4000); g.restore(); });
// Fred drawn big (world space) with a readable face. c: costume items; mode: face; o.mask, o.robe (rip 0..1 or word), o.sweat, o.collar
const BIGF = (x, s, pose, c, mode, o = {}) => (g, t, info) => { const p = typeof pose === 'string' ? POSES[pose] : pose; const rip = o.robe == null ? null : (typeof o.robe === 'number' ? o.robe : K(t, info, o.robe, 0.6));
  const items = rip != null && rip < 0.5 ? c.filter((i) => i !== 'surgeon') : c; P(g, x, GY + (o.dy || 0), s, p, { items, e: 'neutral', f: o.f, t, prop: o.prop });
  const masked = o.mask && (rip == null || rip >= 0.5); DE.faceBig(g, x, GY + (o.dy || 0), s, p, mode, o.f ?? 1, { mask: masked, sweat: o.sweat, t, look: o.look });
  if (o.collar) { const r = 25 * s; DE.collar(g, x + (p.head[0]) * s * (o.f ?? 1), GY + (o.dy || 0) + (p.head[1] - 7) * s, r); }
  if (rip != null && rip < 1) DE.robe(g, x, GY + (o.dy || 0), s, rip, { t }); };
const LIE = (g, x, y, s, items = [], o = {}) => P(g, x, y, s, 'stand', { items, e: o.e || 'sleepy', rot: -Math.PI / 2, t: o.t });
const CHAIR = (x, f = 1) => (g) => { g.save(); g.translate(x, GY); g.fillStyle = '#8a5a32'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-70, -150, 140, 20); g.strokeRect(-70, -150, 140, 20); for (const dx of [-60, 50]) { g.fillRect(dx, -130, 12, 130); g.strokeRect(dx, -130, 12, 130); } g.fillRect(-70 * f - 6, -330, 14, 200); g.strokeRect(-70 * f - 6, -330, 14, 200); g.restore(); };
const HAND = { head: [6, -200], sh: [2, -168], hip: [0, -80], eF: [40, -150], hF: [80, -170], eB: [-26, -130], hB: [-30, -92], kF: [10, -40], fF: [14, 0], kB: [-8, -40], fB: [-12, 0] };
const READ = { head: [8, -196], sh: [2, -166], hip: [0, -80], eF: [36, -136], hF: [70, -140], eB: [26, -120], hB: [60, -128], kF: [10, -40], fF: [14, 0], kB: [-8, -40], fB: [-12, 0] };
const RIP = { head: [0, -200], sh: [0, -168], hip: [0, -80], eF: [44, -196], hF: [30, -240], eB: [-50, -190], hB: [-80, -226], kF: [12, -40], fF: [20, 0], kB: [-10, -40], fB: [-20, 0] };
const SCALPELHAND = (x, s, at) => (g, t, info) => { const hx = x + 80 * s, hy = GY - 170 * s; DE.scalpel(g, hx + 40, hy - 10, s * 0.9, -0.5, at == null ? 0.6 : K(t, info, at, 0.3) * (0.5 + 0.5 * Math.sin(t * 6))); };
// sets
const BAY = (o = {}) => ({ set: 'sickbay', so: o, lamp: { x: 0.5, y: 0.25, falloff: 0.5 } });
const SEA = (o = {}) => ({ set: 'destroyer', so: o, lamp: o.night ? false : { falloff: 0.45, x: 0.6, y: 0.3 } });
const CAB = (o = {}) => ({ set: 'cabin', so: o, lamp: { x: 0.55, y: 0.3 } });
const MESS = (o = {}) => ({ set: 'messdeck', so: o, lamp: { x: 0.5, y: 0.3 } });
const CLO = (o = {}) => ({ set: 'cloister', so: o, lamp: { x: 0.4, y: 0.4, falloff: 0.5 } });
const LEC = (o = {}) => ({ set: 'lecture', so: o, lamp: { x: 0.4, y: 0.35 } });
const REC = (o = {}) => ({ set: 'recruit', so: { flag: false, ...o }, lamp: { x: 0.5, y: 0.35 } });
const WARD = (o = {}) => ({ set: 'ward', so: o, lamp: { x: 0.45, y: 0.4 } });
const KIT = (o = {}) => ({ set: 'kitchen', so: o, lamp: { x: 0.35, y: 0.4 } });
const BORDER = (o = {}) => ({ set: 'blaine', so: o, lamp: { falloff: 0.45, x: 0.5 } });
const CELL = (o = {}) => ({ set: 'cellblock', so: o, lamp: { x: 0.5, y: 0.35 } });
const SCHOOL = (o = {}) => ({ set: 'islandschool', so: o, lamp: { x: 0.4, y: 0.4 } });
const RADIO = { set: 'radio', lamp: false };
const TOWN = (o = {}) => ({ set: 'lawrence', so: o, lamp: { falloff: 0.45, x: 0.5, y: 0.4 } });
const ROOM = (o = {}) => ({ set: 'lamproom', so: o, lamp: { x: 0.5, y: 0.45 } });
const BOARD = { set: 'board', lamp: false };
const MONKS = (xs, o = {}) => xs.map((x, i) => MONK(x, { p: i % 2 ? 'holdFront' : 'stand', e: 'neutral', s: 1.7, walk: o.walk ? [x, x + 260, 0, 6] : undefined, ...o.fig }));
const STRETCH = (x0, y0, x1, y1, d = 1.6, st = 0) => (g, t) => { const k = ease.inOut(clamp((t - st) / d)); DE.stretcher(g, lerp(x0, x1, k), lerp(y0, y1, k), 1.1, { rot: lerp(0.5, 0, k) }); };

const S = [
// ========================= COLD OPEN (= thumbnail): stays in the sickbay
{ cue: 'the robe comes off', ...BAY({ table: false }), cam: on(700, 560, 1.55, 1.4), w: [BIGF(700, 2.5, RIP, ['surgeon', 'smock'], 'bulge', { robe: 'w:off', mask: true })], fx: [FLASH('#ffffff', 0.4, 0.2)] },
{ cue: 'under it a surgeons gown', ...BAY({ table: false }), cam: on(760, 520, 1.25, 1.6), w: [BIGF(760, 2.5, 'stand', ['surgeon', 'smock'], 'bulge', { mask: true, sweat: true })] },
{ cue: 'and this man has never been', ...BAY({}), cam: push(1.08, -40), w: [BIGF(560, 2.1, 'stand', ['surgeon', 'smock'], 'bulge', { mask: true, sweat: true })], fx: [TXT('NEVER BEEN TO MEDICAL SCHOOL', 'w:medical', 960, 140, 56, RED)] },
{ cue: 'its 1951', ...SEA({ move: 30, coast: true }), cam: push(1.1, 0, 30), fx: [date('1951', 'OFF THE COAST OF KOREA', 'w:1951')] },
{ cue: 'a canadian warship', ...SEA({ move: 30, coast: true }), cam: on(1050, 600, 1.7, 1.5), figs: [SAIL(0, { walk: [700, 1200, 0, 3], s: 0.5, y: 690 })], fx: [pill('HMCS CAYUGA', 'w:warship', 960, 980)] },
{ cue: 'stretchers come sliding down', ...BAY({ ladder: 300, table: false }), cam: on(560, 520, 1.3, 1.2), w: [STRETCH(380, 300, 700, 690, 1.4)], figs: [SAIL(860, { p: 'reach', e: 'worried', f: -1 })] },
{ cue: 'into a tiny sickbay', ...BAY({ ladder: 300, patient: true }), cam: push(1.12, 80), figs: [SAIL(560, { p: 'holdFront', e: 'worried' }), SAIL(1600, { p: 'reach', e: 'worried', f: -1 })], w: [STRETCH(300, 300, 360, 760, 1.2, 0.4)] },
{ cue: 'wounded men', ...BAY({ chest: true }), cam: on(1000, 560, 1.9, 1.6) },
{ cue: 'south korean fighters', ...BAY({ ladder: 260, chest: true, blood: true }), cam: push(1.1, 120), figs: [SAIL(500, { p: 'point', e: 'worried' }), SAIL(1640, { p: 'handsOnHead', e: 'scared', f: -1 })], w: [(g) => DE.stretcher(g, 420, 840, 1.1)] },
{ cue: 'everyone turns to the ships doctor', ...BAY({ chest: true }), cam: push(1.1, -100), figs: [SAIL(1400, { p: 'point', e: 'worried', f: -1 }), SAIL(1640, { p: 'stand', e: 'worried', f: -1 }), ATT(1800, { p: 'stand', e: 'worried', f: -1 })], w: [BIGF(520, 2.1, 'stand', ['surgeon', 'smock'], 'bulge', { mask: true, look: 1 })] },
{ cue: 'he looks at the blood', ...BAY({ chest: true, blood: true }), cam: on(1000, 560, 2.2, 1.9), w: [BIGF(640, 2.1, 'stand', ['surgeon', 'smock'], 'bulge', { mask: true, look: 1, sweat: true })] },
{ cue: 'he looks at the instruments', ...BAY({ table: false }), cam: on(960, 520, 1.8, 1.6), w: [(g, t) => { DE.tray(g, 960, 540, 2.2, t, { rattle: true }); }] },
{ cue: 'an attendant puts a scalpel', ...BAY({ chest: true }), cam: on(760, 480, 1.7, 1.5), figs: [ATT(1000, { p: 'reach', e: 'neutral', f: -1 })], w: [BIGF(600, 2.1, HAND, ['surgeon', 'smock'], 'bulge', { mask: true, sweat: true }), SCALPELHAND(600, 2.1, 'w:scalpel')] },
{ cue: 'one man has a bullet', ...BAY({ chest: true, wound: 1.6 }), cam: on(970, 560, 2.6, 2.2) },
{ cue: 'last year this doctor was a monk', ...CLO({}), cam: push(1.12, -60), figs: [BRO(0, { walk: [500, 1100, 0, 3], e: 'smile' })], w: [(g, t) => DE.robe(g, 0, 0, 0, 1)], fx: [TXT('LAST YEAR: A MONK', 'w:monk', 960, 140, 56)] },
{ cue: 'before that a psychology teacher', ...LEC({ rows: true }), cam: push(1.1, -120), figs: [FRENCH(640, { p: [[0, 'point'], [1.2, 'explain']], e: 'smile' })], fx: [TXT('BEFORE THAT: A TEACHER', 0.3, 1300, 620, 50)] },
{ cue: 'before that a deserter', set: 'field', lamp: { falloff: 0.45 }, cam: push(1.08), figs: [ARMY(0, { walk: [400, 1500, 0, 2.6], e: 'nervous' })], fx: [TXT('BEFORE THAT: A DESERTER', 0.3, 960, 150, 50)] },
{ cue: 'so how is he the one holding the knife', ...BAY({ chest: true }), cam: { z: [1.3, 1.7], x: [-250, -330], y: [-60, -120] }, w: [BIGF(600, 2.1, HAND, ['surgeon', 'smock'], 'bulge', { mask: true, sweat: true }), SCALPELHAND(600, 2.1)] },
{ cue: 'he asks for a minute', ...BAY({ chest: true }), cam: push(1.08, -60), w: [BIGF(560, 2.1, { head: [0, -200], sh: [0, -168], hip: [0, -80], eF: [30, -200], hF: [36, -260], eB: [-24, -128], hB: [-30, -92], kF: [8, -40], fF: [10, 0], kB: [-8, -40], fB: [-10, 0] }, ['surgeon', 'smock'], 'bulge', { mask: true })], figs: [ATT(1500, { p: 'shrug', e: 'confused', f: -1 })] },
{ cue: 'he walks to his cabin', ...CAB({}), cam: push(1.06), figs: [SURG(0, { walk: [1800, 700, 0, 1.8], f: -1, e: 'nervous' })] },
{ cue: 'he shuts the door', ...CAB({}), cam: on(1700, 500, 1.6, 1.5), figs: [SURG(1500, { p: 'reach', e: 'nervous' })], fx: [FLASH(INK, 0.25, 0.2)] },
{ cue: 'he opens a textbook on surgery', ...CAB({}), cam: on(1000, 560, 1.7, 1.5), figs: [SURG(820, { p: 'sit', y: 900, e: 'nervous' })], w: [(g, t) => DE.textbook(g, 1070, 600, 0.8, t * 0.4, 'SURGERY', { diagram: true })] },
{ cue: 'fast', ...CAB({}), cam: on(1070, 520, 2.6, 2.3), w: [(g, t) => DE.textbook(g, 1070, 600, 0.8, t * 2.4, 'SURGERY', { diagram: true })] },
{ cue: 'page after page', ...CAB({}), cam: on(900, 480, 2.0, 1.8), w: [BIGF(840, 1.9, READ, ['surgeon', 'smock'], 'bulge', { mask: true, sweat: true, look: 1 }), (g, t) => DE.textbook(g, 1000, 640, 0.5, t * 3, null)] },
{ cue: 'then he walks back out', ...BAY({ table: false }), cam: push(1.06), figs: [SURG(0, { walk: [200, 900, 0, 1.6], e: 'determined' })], w: [(g, t) => DE.basin(g, 1200, GY, 1.2, t)] },
{ cue: 'washes his hands', ...BAY({ table: false }), cam: on(1150, 560, 1.8, 1.6), figs: [SURG(1020, { p: 'reach', e: 'determined' })], w: [(g, t) => DE.basin(g, 1200, GY, 1.2, t)] },
{ cue: 'and picks the scalpel up again', ...BAY({ chest: true }), cam: on(640, 480, 1.6, 1.8), w: [BIGF(560, 2.1, HAND, ['surgeon', 'smock'], 'bulge', { mask: true }), SCALPELHAND(560, 2.1, 0.4)] },
{ cue: 'his papers say doctor joseph cyr', ...CAB({}), cam: on(1080, 540, 1.6, 1.4), w: [(g) => DE.idCard(g, 1080, 560, 1.1)], figs: [SURG(560, { p: 'think', e: 'nervous' })] },
{ cue: 'that is not his name', ...CAB({}), cam: on(1080, 540, 1.9, 1.6), w: [(g, t, info) => DE.idCard(g, 1080, 560, 1.1, 'DR. JOSEPH CYR', { strike: K(t, info, 'w:not', 0.3) > 0.5 })] },
{ cue: 'his name is fred demara', ...BAY({ chest: true }), cam: { z: [1.2, 1.45], x: [-300, -360], y: [-40, -80] }, w: [BIGF(600, 2.1, HAND, ['surgeon', 'smock'], 'bulge', { mask: true }), SCALPELHAND(600, 2.1)], fx: [name('FRED DEMARA', 'NOT A DOCTOR', 'w:fred', 1380, 240)] },
{ cue: 'and to understand how he got to this table', ...BAY({ chest: true }), cam: { z: [1.5, 1.1], x: [-200, 0], y: [-60, 0] }, w: [BIGF(600, 2.1, HAND, ['surgeon', 'smock'], 'bulge', { mask: true }), SCALPELHAND(600, 2.1)] },
{ cue: 'the first time he put on a costume', ...ROOM({ shelf: false }), cam: push(1.1, -80), w: [BIGF(820, 2.0, RIP, ['hair'], 'grin', { robe: 0 })], figs: [F(1300, { items: ['bun', 'dress'], s: 1.8, p: 'cheer', e: 'awe', f: -1 })] },
// ========================= CH1 THE RUNAWAY MONK
{ cue: 'lawrence massachusetts', ...TOWN({}), cam: push(1.08), fx: [date('1930s', 'LAWRENCE, MASSACHUSETTS', 0.3)] },
{ cue: 'fred grows up comfortable', ...TOWN({}), cam: push(1.12, 0, 60), figs: [KID(960, { p: 'cheer', e: 'joy', y: 830 }), DAD(1300, { p: 'crossArms', e: 'smile', f: -1 })] },
{ cue: 'big house good street', ...TOWN({}), cam: push(1.06, 0, -60), figs: [DAD(500, { p: 'holdFront', prop: 'coin', e: 'smile' })] },
{ cue: 'then the money goes', ...TOWN({}), cam: push(1.08), figs: [DAD(500, { p: 'handsOnHead', e: 'shocked' })], fx: [fn((g, t) => { for (let i = 0; i < 6; i++) { const k = clamp((t - i * 0.2) / 2); if (k > 0) { const x = 540 + k * 900 + i * 30, y = 520 - Math.sin(k * 3) * 120 - i * 20; g.save(); g.translate(x, y); g.rotate(k * 4); g.fillStyle = '#9fc58a'; g.fillRect(-30, -16, 60, 32); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-30, -16, 60, 32); g.restore(); } } })] },
{ cue: 'and the family has to move down', ...TOWN({ small: true }), cam: push(1.08), figs: [DAD(0, { walk: [200, 700, 0, 3], p: 'holdFront', e: 'sad' }), MOM(0, { walk: [60, 560, 0.3, 3], e: 'sad' }), KID(0, { walk: [-60, 420, 0.5, 3], e: 'sad' })] },
{ cue: 'at sixteen fred runs away', ...TOWN({ small: true }), cam: push(1.08), figs: [FRED(0, { walk: [900, 1900, 0, 2.6], s: 1.7, e: 'determined' })], fx: [date('AGE 16', '', 'w:sixteen')] },
{ cue: 'not to the circus', set: 'stage', lamp: false, cam: push(1.08), figs: [FRED(960, { p: 'shrug', s: 1.7, e: 'smirk' })], fx: [stamp('NOPE', 'w:circus', 960, 300, { size: 90 })] },
{ cue: 'to a monastery', ...CLO({ dawn: true }), cam: push(1.12), figs: [FRED(0, { walk: [200, 800, 0, 3], s: 1.7, e: 'awe' })] },
{ cue: 'a trappist monastery in rhode island', ...CLO({ dawn: true, sign: 'OUR LADY OF THE VALLEY' }), cam: push(1.1), figs: MONKS([300, 620, 1300, 1620]), fx: [date('RHODE ISLAND', 'TRAPPIST MONKS', 0.3, 960, 230)] },
{ cue: 'silence in robes praying through the night', ...CLO({}), cam: push(1.15), figs: MONKS([400, 760, 1120, 1480], { fig: { p: 'kneel' } }), fx: [fn((g) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#1c2236', 0.35); g.fillRect(0, 0, 4000, 4000); g.restore(); })] },
{ cue: 'it doesnt last', ...CLO({}), cam: push(1.08), figs: [MONK(1500, { p: 'point', e: 'angry', f: -1 }), FRED(0, { walk: [1100, 300, 0.3, 2.4], f: -1, s: 1.7, e: 'sad' })] },
{ cue: 'but maybe something sticks', set: 'field', lamp: { falloff: 0.45 }, cam: push(1.15, -40), w: [BIGF(900, 2.0, 'stand', ['hair'], 'calm', { robe: 0 })] },
{ cue: 'inside those walls nobody asked', ...CLO({}), cam: push(1.08), figs: MONKS([400, 760, 1500]), w: [BIGF(1120, 2.0, 'stand', ['hair'], 'calm', { robe: 0 })] },
{ cue: 'the robe answered for you', ...CLO({}), cam: on(1120, 520, 1.8, 1.5), w: [BIGF(1120, 2.0, 'stand', ['hair'], 'grin', { robe: 0 })] },
{ cue: 'heres the thing he learns', ...ROOM({}), cam: push(1.08), figs: [FRED(700, { p: 'think', e: 'thinking', s: 1.9 })] },
{ cue: 'a uniform is a password', ...ROOM({}), cam: push(1.1, 100), figs: [FRED(1200, { p: 'point', e: 'smirk', s: 1.9, f: -1 })], w: [(g, t) => { const i = Math.floor(t * 1.5) % 3; const it = [['cowl'], ['flatcap', 'greycoat'], ['surgeon', 'smock']][i]; P(g, 600, GY, 1.9, 'stand', { items: it, e: 'smile', t }); g.save(); g.lineWidth = 8; g.strokeStyle = '#6d4424'; g.strokeRect(470, GY - 500, 260, 520); g.restore(); }] },
{ cue: 'wear the right one', ...ROOM({}), cam: push(1.1), figs: [FRED(560, { items: ['peaked', 'bluecoat'], p: 'wave', e: 'smile' }), F(1300, { items: ['bowler', 'darkcoat'], p: 'wave', e: 'smile', f: -1 })], fx: [stamp('ACCESS GRANTED', 'w:open', 960, 260, { col: GREEN, size: 70 })] },
{ cue: 'in 1941 he joins the us army', set: 'field', lamp: { falloff: 0.45 }, cam: push(1.08), figs: [ARMY(800, { p: 'stand', e: 'determined' }), ARMY(1100, { p: 'stand', e: 'neutral' })], fx: [date('1941', 'U.S. ARMY', 0.2)] },
{ cue: 'soon he wants out', set: 'field', lamp: { falloff: 0.45 }, cam: on(800, 520, 1.6, 1.4), w: [BIGF(800, 2.0, 'stand', ['flatcap', 'greycoat'], 'bulge', { look: -1 })] },
{ cue: 'so he borrows the name', ...BOARD, w: [(g, t) => DE.dogTag(g, 960, 560, 1.6, 'IGNOLIA, A.', t)], cam: STILL, fx: [TXT('ANTHONY IGNOLIA', 'w:anthony', 960, 840, 60, RED)] },
{ cue: 'and walks away', set: 'field', so: {}, lamp: { falloff: 0.45 }, cam: push(1.06), figs: [ARMY(0, { walk: [700, 2000, 0, 2.4], e: 'nervous' })], fx: [fn((g) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#1c2236', 0.35); g.fillRect(0, 0, 4000, 4000); g.restore(); })] },
{ cue: 'where does a deserter hide', set: 'field', lamp: { falloff: 0.45 }, cam: push(1.12), figs: [ARMY(960, { p: 'think', e: 'thinking' })], fx: [BIG('?', 'w:hide', { x: 1200, y: 380, size: 160, col: RED })] },
{ cue: 'fred goes back to what he knows', ...CLO({}), cam: push(1.08), figs: [ARMY(0, { walk: [200, 900, 0, 3], e: 'smile' })] },
{ cue: 'under his army buddys name', ...CLO({ sign: 'KENTUCKY' }), cam: push(1.1), figs: [MONK(1300, { p: 'wave', e: 'smile', f: -1 })], w: [BIGF(700, 2.0, 'stand', ['hair'], 'grin', { robe: 0 })], fx: [pill('"BROTHER" ANTHONY IGNOLIA', 'w:name', 960, 980)] },
{ cue: 'the robe hides him again', ...CLO({ sign: 'KENTUCKY' }), cam: on(700, 520, 1.7, 1.4), w: [BIGF(700, 2.0, 'stand', ['hair'], 'calm', { robe: 0 })] },
{ cue: 'for a while', ...CLO({ sign: 'KENTUCKY' }), cam: push(1.1), figs: [MONK(1300, { p: 'point', e: 'shocked', f: -1 })], w: [BIGF(700, 2.0, 'stand', ['hair'], 'bulge', { robe: 0 })], fx: [stamp('RECOGNISED', 0.6, 1100, 300, { size: 70 })] },
{ cue: 'then he joins the navy', set: 'quay', lamp: { falloff: 0.5 }, cam: push(1.08), figs: [SAIL(800, { p: 'stand', e: 'smile' })], fx: [pill('U.S. NAVY', 0.3, 960, 980)] },
{ cue: 'he trains as a hospital corpsman', ...WARD({}), cam: push(1.1), figs: [ATT(900, { p: 'holdFront', e: 'smile' })], w: [(g) => DE.stethoscope(g, 1100, 520, 1)] },
{ cue: 'he wants more', ...WARD({}), cam: push(1.12, 200), figs: [ATT(700, { p: 'crossArms', e: 'angry' }), DOC(1300, { p: 'point', e: 'smirk', f: -1 })] },
{ cue: 'and so he fakes his own suicide', set: 'quay', lamp: { falloff: 0.5, mix: 0.6 }, cam: push(1.1), w: [(g) => { P(g, 900, GY + 30, 1.6, 'lie', { items: ['flatcap', 'bluecoat'], a: 0 }); g.save(); g.translate(900, GY - 40); g.fillStyle = '#2f3d5c'; g.fillRect(-90, -16, 180, 40); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-90, -16, 180, 40); g.restore(); MC.signBoard ? 0 : 0; }], fx: [TXT('A FOLDED UNIFORM ON A PIER', 0.4, 960, 150, 44)] },
{ cue: 'and comes back as somebody else', set: 'quay', lamp: { falloff: 0.5 }, cam: push(1.12), figs: [FRENCH(0, { walk: [-100, 900, 0, 2.4], e: 'smirk' })] },
// ========================= CH2 DR. FRENCH, PSYCHOLOGY PROFESSOR
{ cue: 'the new man is called robert linton french', ...ROOM({ shelf: true }), cam: push(1.1, 100), figs: [FRENCH(1500, { p: 'point', e: 'smirk', f: -1 })], w: [(g) => DE.diploma(g, 820, 460, 0.9)], fx: [name('"ROBERT LINTON FRENCH"', 'A NAME HE MADE UP', 'w:robert', 1420, 230)] },
{ cue: 'on paper', ...ROOM({}), cam: on(820, 460, 2.0, 1.6), w: [(g) => DE.diploma(g, 820, 460, 0.9)], fx: [stamp('FAKE', 'w:paper', 960, 520, { size: 110 })] },
{ cue: 'and somehow with nothing but that paper', ...LEC({}), cam: push(1.1, -100), figs: [FRENCH(0, { walk: [200, 640, 0, 2.2], e: 'smile' })] },
{ cue: 'gannon college', ...LEC({ board: 'PSYCHOLOGY' }), cam: push(1.1, 200), figs: [FRENCH(640, { p: 'explain', e: 'smile' })], fx: [date('GANNON COLLEGE', 'ERIE, PENNSYLVANIA', 0.2, 1500, 230)] },
{ cue: 'real students', ...LEC({ board: 'PSYCHOLOGY' }), cam: { z: [1.5, 1.5], x: [300, 600], y: [300, 300] } },
{ cue: 'the trick', ...CAB({ door: false, night: true }), cam: push(1.1), figs: [FRENCH(700, { p: 'sit', y: 900, e: 'thinking' })], w: [(g, t) => DE.textbook(g, 1070, 600, 0.8, t * 0.6, 'PSYCH 101')] },
{ cue: 'he stays a chapter ahead', ...LEC({ board: 'CHAPTER 4' }), cam: push(1.12, -60), figs: [FRENCH(640, { p: 'point', e: 'smile' })], fx: [TXT('ONE CHAPTER AHEAD', 'w:chapter', 1300, 620, 50, RED)] },
{ cue: 'hes good in front of a room', ...LEC({ board: 'CHAPTER 4' }), cam: push(1.06), figs: [FRENCH(640, { p: 'cheer', e: 'joy' })], fx: [fn((g, t) => { for (let i = 0; i < 5; i++) { const k = ((t * 0.8 + i * 0.2) % 1); lbl(g, '♥', 900 + i * 180, 900 - k * 300, 50, alpha(RED, 1 - k)); } })] },
{ cue: 'nobody checks', ...LEC({ board: 'CHAPTER 4' }), cam: on(640, 500, 1.7, 1.5), w: [BIGF(640, 2.0, 'stand', ['glasses', 'tie', 'hair'], 'grin')], fx: [stamp('NOBODY CHECKS', 'w:nobody', 1200, 340, { size: 70 })] },
{ cue: 'it helps that fred has a gift', ...CAB({ door: false, night: true }), cam: push(1.1, -60), w: [BIGF(700, 2.0, READ, ['glasses', 'tie', 'hair'], 'calm'), (g, t) => DE.textbook(g, 860, 640, 0.5, t, null)] },
{ cue: 'people who knew him said', ...CAB({ door: false, night: true }), cam: push(1.12), figs: [FRENCH(800, { p: 'think', e: 'thinking' })], fx: [THINK(1300, 360, 520, 320, 0.3, (g, t) => DE.textbook(g, 0, 80, 0.6, t * 2, null)), TXT('REPORTEDLY: A PHOTOGRAPHIC MEMORY', 'w:said', 960, 990, 40)] },
{ cue: 'a whole textbook more or less', ...BOARD, cam: STILL, fx: [fn((g, t) => { DE.textbook(g, 960, 620, 1.6, t * 1.5, 'ONE NIGHT'); }), fn((g, t) => { const h = Math.floor(t * 8) % 12; lbl(g, `${(h % 12) + 1}:00`, 1600, 200, 70, ACC); })] },
{ cue: 'whether that was true or just part of the legend', ...ROOM({}), cam: push(1.08), figs: [FRENCH(960, { p: 'shrug', e: 'smirk' })], fx: [TXT('TRUE?', 0.4, 600, 300, 70, INK), TXT('LEGEND?', 1.2, 1350, 300, 70, RED)] },
{ cue: 'he even teaches at a second college', ...BOARD, cam: STILL, fx: [fn((g, t) => { seg(g, [[300, 700], [1620, 700]], 8, alpha(INK, 0.4)); lbl(g, 'PENNSYLVANIA', 1500, 780, 44, INK); lbl(g, 'WASHINGTON STATE', 420, 780, 44, RED); const k = ease.inOut(clamp(t / 3)); P(g, lerp(1500, 420, k), 680 - Math.sin(k * Math.PI) * 260, 1.4, 'cheer', { items: ['glasses', 'tie', 'hair'], e: 'joy', t }); lbl(g, 'ACROSS THE COUNTRY', 960, 260, 60, INK); })] },
{ cue: 'but the fbi is still looking', ...LEC({ board: 'CHAPTER 9', rows: false }), cam: push(1.08), figs: [FBI(0, { walk: [1900, 1300, 0, 2.4], f: -1, e: 'determined' }), FBI(0, { walk: [2100, 1550, 0.2, 2.6], f: -1, e: 'determined' }), FRENCH(600, { p: 'explain', e: 'smile' })] },
{ cue: 'and eventually they find him', ...LEC({ board: 'CHAPTER 9', rows: false }), cam: on(640, 500, 1.6, 1.4), w: [BIGF(640, 2.0, 'stand', ['glasses', 'tie', 'hair'], 'bulge', { look: 1 })], figs: [FBI(1000, { p: 'point', e: 'angry', f: -1 })] },
{ cue: 'eighteen months in a navy prison', set: 'prison', so: { bars: true }, lamp: { x: 0.5, y: 0.4 }, cam: push(1.06), figs: [FRED(960, { items: ['hair', 'greycoat'], p: 'sad', e: 'sad' })], fx: [date('18 MONTHS', 'NAVY PRISON, CALIFORNIA', 0.3)] },
{ cue: 'most people would stop there', set: 'prison', lamp: { x: 0.5, y: 0.4 }, cam: push(1.08), figs: [FRED(960, { items: ['hair', 'greycoat'], p: 'think', e: 'thinking' })] },
{ cue: 'fred comes out and does it again', set: 'field', lamp: { falloff: 0.45 }, cam: push(1.1), figs: [FRED(0, { walk: [300, 960, 0, 2], e: 'smirk' })] },
{ cue: 'only this time the next lie', ...ROOM({}), cam: push(1.12), figs: [FRED(700, { p: 'think', e: 'thinking' })], fx: [THINK(1300, 380, 560, 340, 0.4, (g, t) => { P(g, -60, 160, 1.3, 'stand', { items: ['hair', 'glasses', 'darkcoat'], e: 'smile', t }); DE.idCard(g, 110, 40, 0.35, 'A REAL PERSON'); })] },
// ========================= CH3 BROTHER JOHN AND DR. CYR
{ cue: 'back in a robe', ...CLO({ sign: 'ALFRED, MAINE', snow: true }), cam: push(1.12, -60), w: [BIGF(700, 2.0, 'stand', ['hair'], 'grin', { robe: 0 })] },
{ cue: 'now hes brother john', ...CLO({ sign: 'ALFRED, MAINE', snow: true }), cam: push(1.08), figs: [BRO(1250, { p: 'wave', e: 'smile', f: -1 }), BRO(1500, { p: 'stand', e: 'smile', f: -1 })], w: [BIGF(700, 2.0, 'stand', ['hair'], 'smile', { robe: 0 })], fx: [name('"BROTHER JOHN"', 'BROTHERS OF CHRISTIAN INSTRUCTION', 'w:john', 1420, 230)] },
{ cue: 'and hes helping start a college in maine', ...CLO({ sign: 'NEW COLLEGE, ALFRED, MAINE', snow: true }), cam: push(1.1, 0, -60), figs: [BRO(700, { p: 'point', e: 'joy' }), BRO(1100, { p: 'cheer', e: 'joy', f: -1 })] },
{ cue: 'somewhere in this life he meets', ...ROOM({}), cam: push(1.1), w: [BIGF(640, 2.0, 'stand', ['hair'], 'smile', { robe: 0 })], figs: [CYR(1300, { p: 'wave', e: 'smile', f: -1 })], fx: [date('NEW BRUNSWICK', 'CANADA', 'w:brunswick', 1560, 200)] },
{ cue: 'joseph cyr', ...ROOM({}), cam: on(1300, 500, 1.7, 1.5), figs: [CYR(1300, { p: 'holdFront', e: 'smile', f: -1 })], fx: [name('DR. JOSEPH CYR', 'A REAL DOCTOR', 0.2, 700, 230)] },
{ cue: 'and fred gets hold of his papers', ...BOARD, cam: STILL, fx: [POP(0.2, 960, 560, (g) => DE.folder(g, 0, 0, 2, 0, { open: true }))] },
{ cue: 'how exactly depends on who you ask', set: 'split', lamp: false, cam: STILL, fx: [fn((g, t) => { P(g, 300, 864, 1.6, 'reach', { items: ['hair'], e: 'smile', t }); P(g, 640, 864, 1.6, 'holdFront', { items: ['hair', 'glasses', 'darkcoat'], e: 'smile', f: -1, t }); DE.folder(g, 470, 560, 0.5); P(g, 1300, 864, 1.6, 'reach', { items: ['hair'], e: 'smirk', t }); g.save(); g.fillStyle = '#6d4424'; g.fillRect(1500, 640, 260, 224); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(1500, 640, 260, 224); g.restore(); DE.folder(g, 1630, 620 - Math.sin(t * 2) * 10, 0.5); }), TXT('LENT?', 'w:lent', 480, 220, 70, GREEN), TXT('STOLEN?', 'w:stole', 1440, 220, 70, RED)] },
{ cue: 'either way theyre his now', ...ROOM({}), cam: push(1.1), w: [BIGF(800, 2.0, 'holdFront', ['hair'], 'grin'), (g) => DE.folder(g, 960, 560, 0.6)] },
{ cue: 'march 1951', ...REC({}), cam: push(1.08), fx: [date('MARCH 1951', 'SAINT JOHN, NEW BRUNSWICK', 0.2, 560, 230)] },
{ cue: 'canada is at war in korea', ...REC({}), cam: on(420, 360, 1.8, 1.5), figs: [OFF(1300, { p: 'crossArms', e: 'neutral' })] },
{ cue: 'in walks doctor joseph cyr', ...REC({}), cam: push(1.08), figs: [FRED(0, { items: ['hair', 'tie', 'darkcoat'], walk: [-100, 800, 0, 2], e: 'joy' }), OFF(1360, { p: 'stand', e: 'neutral', f: -1 })], w: [(g) => DE.folder(g, 0, 0, 0)] },
{ cue: 'nobody checks his background', ...REC({}), cam: on(1300, 560, 1.7, 1.5), w: [(g, t) => DE.stampForm(g, 1300, 620, 0.9, t / 2, 3)], figs: [OFF(1500, { p: 'holdFront', e: 'sleepy', f: -1 })] },
{ cue: 'a process that should take months', ...BOARD, cam: STILL, fx: [fn((g, t) => { const k = clamp(t / 2.5); lbl(g, 'MONTHS', 600, 420, 110, INK); if (k > 0.3) { seg(g, [[420, 420], [780, 420]], 14, RED); } if (k > 0.5) lbl(g, 'DAYS', 1340, 420, 140, RED); FK.calendarCard ? FK.calendarCard(g, 960, 760, 0.6, 'MARCH', String(1 + Math.floor(t * 4) % 28)) : 0; })] },
{ cue: 'hes made a surgeonlieutenant', ...REC({}), cam: push(1.1), w: [BIGF(760, 2.1, 'cheer', ['peaked', 'bluecoat'], 'grin')], fx: [pill('SURGEON-LIEUTENANT, ROYAL CANADIAN NAVY', 'w:surgeon', 960, 980, { size: 34 })] },
{ cue: 'this is a man whose medical training', ...CAB({}), cam: on(900, 500, 1.6, 1.4), w: [BIGF(760, 2.0, 'holdFront', ['peaked', 'bluecoat'], 'bulge'), (g) => DE.stethoscope(g, 1000, 560, 0.9)] },
// ========================= CH4 THE SHIP'S DOCTOR
{ cue: 'soon hes posted to a destroyer', ...SEA({ port: true, move: 40 }), cam: push(1.1), fx: [pill('HMCS CAYUGA', 'w:destroyer', 960, 980)] },
{ cue: 'over two hundred men on board', ...SEA({ move: 20 }), cam: on(900, 600, 1.8, 1.6), figs: [SAIL(780, { s: 0.45, y: 700, p: 'wave' }), SAIL(860, { s: 0.45, y: 700 }), SAIL(940, { s: 0.45, y: 700, p: 'point' }), SAIL(1040, { s: 0.45, y: 700 })], fx: [TXT('219 CREW', 'w:hundred', 960, 160, 60)] },
{ cue: 'and one doctor', ...SEA({ move: 20 }), cam: on(1000, 620, 2.4, 2.0), figs: [OFF(1000, { s: 0.55, y: 700, p: 'wave', e: 'joy' })], fx: [TXT('1 DOCTOR', 0.2, 960, 160, 70, RED)] },
{ cue: 'before that he passes through', ...WARD({ sign: 'RCN HOSPITAL, HALIFAX' }), cam: push(1.08), figs: [OFF(0, { walk: [200, 1500, 0, 3], e: 'smile' })] },
{ cue: 'and one person does notice', ...ROOM({}), cam: push(1.12, 140), figs: [OFF(1300, { items: ['peaked', 'bluecoat', 'glasses', 'moustache'], p: 'think', e: 'thinking', f: -1 })], w: [(g) => DE.report(g, 700, 520, 0.6, 0)] },
{ cue: 'a senior medical officer writes', ...BOARD, cam: STILL, fx: [fn((g, t, info) => DE.report(g, 960, 540, 1.3, 0))] },
{ cue: 'lacks training in medicine', ...BOARD, cam: STILL, fx: [fn((g, t) => DE.report(g, 960, 600, 1.8, clamp(t / 2.5)))] },
{ cue: 'read that again', ...BOARD, cam: STILL, fx: [fn((g) => DE.report(g, 960, 700, 2.2, 1))] },
{ cue: 'and nothing happens', ...ROOM({}), cam: push(1.08), w: [(g, t) => DE.cabinet(g, 1000, GY, 1.1, 1 - clamp(t / 1.2))], figs: [OFF(700, { p: 'shrug', e: 'sleepy', items: ['peaked', 'bluecoat', 'glasses', 'moustache'] })], fx: [stamp('FILED', 1.2, 1350, 380, { size: 90 })] },
{ cue: 'and fred goes to war', ...SEA({ move: 60 }), cam: push(1.08) },
{ cue: 'on the ship the men like him', ...MESS({}), cam: push(1.08), figs: [OFF(960, { p: 'explain', e: 'joy' }), SAIL(560, { p: 'cheer', e: 'joy' }), SAIL(1360, { p: 'cheer', e: 'joy', f: -1 })] },
{ cue: 'one officer later remembered him', ...MESS({}), cam: push(1.1), figs: [OFF(960, { p: 'cheer', e: 'joy' }), SAIL(560, { p: 'point', e: 'joy' }), SAIL(1360, { p: 'handsOnHead', e: 'joy', f: -1 })], fx: [TXT('"ALWAYS THE LIFE OF THE PARTY"', 'w:life', 960, 160, 48)] },
{ cue: 'he jokes he listens he hands out pills', ...MESS({}), cam: on(900, 560, 1.5, 1.3), figs: [OFF(800, { p: 'holdFront', e: 'smile' }), SAIL(1150, { p: 'reach', e: 'sleepy', f: -1 })], w: [(g) => DE.pills(g, 960, 620, 0.9)] },
{ cue: 'most of what a ships doctor does', ...BOARD, cam: STILL, fx: [POP('w:colds', 480, 520, (g) => lbl(g, 'COLDS', 0, 0, 80, INK)), POP('w:cuts', 960, 520, (g) => lbl(g, 'CUTS', 0, 0, 80, INK)), POP('w:hangovers', 1440, 520, (g) => lbl(g, 'HANGOVERS', 0, 0, 80, RED))] },
{ cue: 'that part a good talker can handle', ...MESS({}), cam: push(1.1), figs: [OFF(800, { p: 'explain', e: 'smirk' }), SAIL(1150, { p: 'stand', e: 'smile', f: -1 })] },
{ cue: 'the first real test', ...CAB({}), cam: push(1.12, 0, -20), figs: [CAPT(1100, { p: 'handsOnHead', e: 'cry', f: -1 })], fx: [name('THE CAPTAIN', 'HMCS CAYUGA', 0.4, 600, 230)] },
{ cue: 'the captain has a badly infected tooth', ...CAB({}), cam: on(1100, 400, 2.2, 1.8), figs: [CAPT(1100, { p: 'handsOnHead', e: 'cry', f: -1 })], w: [(g, t) => { circle(g, 1060, 470, 26, alpha(RED, 0.4 + 0.3 * Math.sin(t * 8))); }] },
{ cue: 'and the only medical man', ...CAB({}), cam: push(1.08), figs: [CAPT(1300, { p: 'point', e: 'angry', f: -1 })], w: [BIGF(700, 2.0, 'stand', ['peaked', 'bluecoat'], 'bulge', { look: 1 })] },
{ cue: 'so fred goes to his cabin', ...CAB({ night: true }), cam: push(1.1), figs: [OFF(700, { p: 'sit', y: 900, e: 'thinking' })], w: [(g, t) => DE.textbook(g, 1070, 600, 0.8, t * 0.8, 'DENTISTRY')] },
{ cue: 'then he pulls it', ...CAB({}), cam: on(960, 500, 1.4, 1.3), figs: [CAPT(1150, { p: 'sit', y: 900, e: 'scared', f: -1 }), OFF(780, { p: 'reach', e: 'determined' })], w: [(g, t) => { const k = clamp((t - 0.6) / 0.4); DE.pliers(g, 1000 + k * -60, 480, 0.8, 0.2, 0.3); if (k > 0.8) DE.tooth(g, 900, 470, 0.6); }], fx: [FLASH('#ffffff', 0.4, 0.2)] },
{ cue: 'reportedly the captain called it', ...CAB({}), cam: push(1.12, 100), figs: [CAPT(1150, { p: 'cheer', e: 'joy', f: -1 }), OFF(780, { p: 'shrug', e: 'smirk' })], fx: [TXT('"THE NICEST JOB OF TOOTH-PULLING"', 'w:nicest', 960, 150, 48)] },
{ cue: 'then comes the day from the beginning', ...BAY({ table: false }), cam: push(1.2, 0, -40), fx: [fn((g, t) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#1c2236', 0.2); g.fillRect(0, 0, 4000, 4000); g.restore(); })] },
{ cue: 'the cayuga is working the west coast', ...SEA({ coast: true, move: 20 }), cam: push(1.08), fx: [date('WEST COAST', 'OF KOREA', 0.3, 1560, 200)] },
{ cue: 'landing raiders on islands', ...SEA({ coast: true, night: true, guns: true }), cam: push(1.12, -200), fx: [fn((g, t) => { for (let i = 0; i < 2; i++) { const x = 900 - t * 60 - i * 160; g.save(); g.translate(x, 790); g.fillStyle = '#3a3a3a'; g.beginPath(); g.moveTo(-60, 0); g.lineTo(60, 0); g.lineTo(46, 24); g.lineTo(-46, 24); g.closePath(); g.fill(); for (let j = 0; j < 3; j++) circle(g, -30 + j * 30, -10, 10, INK); g.restore(); } })] },
{ cue: 'sooner or later somebody was going to come back', ...SEA({ coast: true, night: true }), cam: on(900, 640, 1.6, 1.4) },
{ cue: 'fighters from a raid on the coast', ...BAY({ ladder: 300, table: false, night: true }), cam: push(1.08), w: [STRETCH(380, 300, 700, 690, 1.4), STRETCH(380, 300, 1300, 760, 1.6, 0.8)], figs: [SAIL(1650, { p: 'reach', e: 'scared', f: -1 })] },
{ cue: 'the numbers differ between accounts', ...BOARD, cam: STILL, fx: [POP(0.2, 480, 500, (g) => lbl(g, '3', 0, 0, 160, INK)), POP(0.6, 960, 500, (g) => lbl(g, '16–17', 0, 0, 140, INK)), POP(1.0, 1440, 500, (g) => lbl(g, '19', 0, 0, 160, INK)), TXT('DEPENDING ON WHICH ACCOUNT YOU READ', 0.4, 960, 760, 44, GREY)] },
{ cue: 'according to the naval museum of alberta', ...BAY({ chest: true, night: true }), cam: push(1.12, 40), w: [BIGF(560, 2.1, HAND, ['surgeon', 'smock'], 'bulge', { mask: true, sweat: true }), SCALPELHAND(560, 2.1)], fx: [pill('ACCORDING TO THE NAVAL MUSEUM OF ALBERTA', 0.3, 960, 980, { size: 30 })] },
{ cue: 'fred takes a bullet out', ...BAY({ chest: true, wound: 0.6, night: true }), cam: on(900, 520, 2.0, 1.7), w: [(g, t, info) => DE.dish(g, 760, 520, 1.2, K(t, info, 'w:bullet', 0.6))] },
{ cue: 'and amputates another mans foot', ...BAY({ night: true }), cam: push(1.15, 100), figs: [ATT(1650, { p: 'handsOnHead', e: 'scared', f: -1 })], w: [BIGF(600, 2.1, 'holdFront', ['surgeon', 'smock'], 'bulge', { mask: true, sweat: true })], fx: [TXT('(WE WON\'T SHOW THAT)', 0.8, 1300, 300, 40, GREY)] },
{ cue: 'by most accounts the men he works on survive', ...WARD({ night: true, beds: [500, 1400] }), cam: push(1.08), w: [(g) => { LIE(g, 550, GY - 94, 1.25, ['bandage']); LIE(g, 1450, GY - 94, 1.25, ['bandage']); }], figs: [ATT(960, { p: 'wave', e: 'smile' })], fx: [TXT('BY MOST ACCOUNTS: THEY LIVE', 'w:survive', 960, 150, 48)] },
{ cue: 'the sickbay is the size of a closet', ...BAY({ roll: 1, chest: true, night: true }), cam: push(1.0, 0, 0, 1.0), figs: [SURG(560, { p: 'reach', e: 'nervous' }), ATT(1500, { p: 'holdFront', e: 'nervous', f: -1 })] },
{ cue: 'he has an attendant a', ...BAY({ roll: 1, chest: true, night: true, portX: 1800 }), cam: on(700, 480, 1.4, 1.25), figs: [SURG(560, { p: 'reach', e: 'nervous' }), ATT(1500, { p: 'holdFront', e: 'nervous', f: -1 })], fx: [POP('w:attendant', 1500, 260, (g) => lbl(g, '✓ ATTENDANT', 0, 0, 40)), POP('w:lamp', 1500, 320, (g) => lbl(g, '✓ LAMP', 0, 0, 40)), POP('w:anaesthetic', 1500, 380, (g) => lbl(g, '✓ ANAESTHETIC', 0, 0, 40)), POP('w:antibiotics', 1500, 440, (g) => lbl(g, '✓ ANTIBIOTICS', 0, 0, 40)), POP('w:whatever', 1500, 520, (g) => lbl(g, '✓ ONE BOOK', 0, 0, 50, RED))] },
{ cue: 'think about that', ...CLO({}), cam: push(1.1), w: [BIGF(760, 2.0, 'stand', ['hair'], 'calm', { robe: 0 })] },
{ cue: 'a runaway monk operating by lamplight', ...BAY({ chest: true, night: true, roll: 0.5 }), cam: { z: [1.15, 1.35], x: [-200, -260], y: [-20, -60] }, w: [BIGF(600, 2.1, HAND, ['surgeon', 'smock'], 'bulge', { mask: true }), SCALPELHAND(600, 2.1), (g, t) => DE.textbook(g, 1500, 640, 0.5, 0, 'SURGERY')] },
{ cue: 'and it works', ...BAY({ chest: true }), cam: on(640, 480, 1.7, 1.4), w: [BIGF(600, 2.1, 'cheer', ['surgeon', 'smock'], 'grin', { mask: true })] },
{ cue: 'the crew is amazed', ...MESS({ table: false }), cam: push(1.08), figs: [SAIL(500, { p: 'cheer', e: 'joy' }), SAIL(800, { p: 'handsOnHead', e: 'awe' }), OFF(1150, { p: 'shrug', e: 'smirk', f: -1 }), SAIL(1500, { p: 'cheer', e: 'joy', f: -1 })] },
{ cue: 'they want him decorated', ...MESS({ table: false }), cam: on(1150, 520, 1.7, 1.4), figs: [OFF(1150, { p: 'stand', e: 'joy', f: -1 })], w: [(g, t) => { const k = ease.outBack(clamp(t / 0.6)); g.save(); g.translate(1150, 640); g.scale(k, k); seg(g, [[-14, -40], [14, -40]], 20, '#2f3d5c'); circle(g, 0, 0, 30, '#e0b043'); ring(g, 0, 0, 30, 5, INK); g.restore(); }] },
{ cue: 'war reporters pick up the story', ...MESS({ table: false }), cam: push(1.1, 100), figs: [OFF(800, { p: 'explain', e: 'smile' }), REP(1300, { p: 'holdFront', prop: 'clipboard', e: 'awe', f: -1 })] },
{ cue: 'and it ends up in the canadian newspapers', ...BOARD, cam: STILL, fx: [POP(0.2, 960, 540, (g) => DM.paper(g, 0, 0, 1.4, -0.04, ['HERO SURGEON', 'AT SEA'], { mast: 'CANADIAN PRESS', hs: 44 }))] },
{ cue: 'which is exactly the wrong place', ...BOARD, cam: STILL, fx: [fn((g) => DM.paper(g, 960, 540, 1.4, -0.04, ['HERO SURGEON', 'AT SEA'], { mast: 'CANADIAN PRESS', hs: 44 })), stamp('WRONG PLACE', 'w:wrong', 960, 760, { size: 80 })] },
// ========================= CH5 THE REAL DR. CYR
{ cue: 'because in grand falls new brunswick', ...KIT({}), cam: push(1.08), figs: [CYR(860, { p: 'sit', y: 900, e: 'smile' })], fx: [date('GRAND FALLS', 'NEW BRUNSWICK', 0.2, 1560, 200)] },
{ cue: 'opens his paper and reads', ...KIT({}), cam: on(900, 520, 1.6, 1.3), figs: [CYR(860, { p: 'sit', y: 900, e: [[0, 'smile'], ['w:own', 'shocked']] })], w: [(g) => DM.paper(g, 1010, 600, 0.5, 0.05, ['HERO SURGEON'], { mast: 'THE NEWS', hs: 30 })] },
{ cue: 'he has never been on that ship', ...KIT({}), cam: on(860, 480, 2.0, 1.8), w: [BIGF(860, 2.0, 'sit', ['hair', 'glasses', 'darkcoat'], 'scream', { dy: 36 })] },
{ cue: 'out in korea the cayuga', ...SEA({ night: true, guns: true, coast: true }), cam: push(1.08), fx: [FLASH('#ffd27a', 0.3, 0.3)] },
{ cue: 'one of the officers later wrote down', ...RADIO, cam: push(1.08), figs: [SAIL(700, { p: 'sit', y: 900, e: 'worried' })] },
{ cue: 'have reason to believe', ...BOARD, cam: STILL, fx: [fn((g, t, info) => DE.signal(g, 960, 540, 1.6, ['CAPTAIN\'S EYES ONLY:', 'HAVE REASON TO BELIEVE', 'YOUR MEDICAL OFFICER', 'IS IMPOSTOR'], clamp(t / 3.2)))] },
{ cue: 'fred locks himself in his cabin', ...CAB({ night: true }), cam: on(1700, 500, 1.5, 1.4), figs: [OFF(1500, { p: 'reach', e: 'scared' })], fx: [FLASH(INK, 0.4, 0.25)] },
{ cue: 'he stays there for days', ...CAB({ night: true }), cam: push(1.1), figs: [OFF(460, { p: 'sit', y: 760, e: 'sad' })], fx: [fn((g, t) => { g.save(); g.translate(1500, 300); circle(g, 0, 0, 70, '#f3efe0'); ring(g, 0, 0, 70, 6, INK); seg(g, [[0, 0], [Math.sin(t * 6) * 50, -Math.cos(t * 6) * 50]], 6, INK); seg(g, [[0, 0], [Math.sin(t * 0.5) * 34, -Math.cos(t * 0.5) * 34]], 8, INK); g.restore(); })] },
{ cue: 'according to that same officer', ...CAB({ night: true }), cam: on(700, 600, 1.6, 1.4), figs: [OFF(460, { p: 'sit', y: 760, e: 'sleepy' })], w: [(g) => DE.pills(g, 760, 700, 0.9)] },
{ cue: 'then he gives himself up', ...SEA({ night: true }), cam: on(960, 620, 2.2, 1.8), figs: [OFF(960, { s: 0.55, y: 700, p: 'cheer', e: 'sad' }), SAIL(860, { s: 0.5, y: 700, p: 'point' }), SAIL(1070, { s: 0.5, y: 700, p: 'point', f: -1 })] },
{ cue: 'and heres the strange part', ...ROOM({}), cam: push(1.08), figs: [OFF(960, { p: 'shrug', e: 'confused', items: ['hair', 'bluecoat'] })] },
{ cue: 'canada doesnt put him on trial', set: 'courtroom', lamp: { x: 0.5, y: 0.4 }, cam: push(1.08), fx: [stamp('NO TRIAL', 'w:trial', 960, 400, { size: 110 })] },
{ cue: 'the navy decides the whole thing', ...ROOM({}), cam: push(1.1), figs: [OFF(800, { items: ['peaked', 'bluecoat', 'moustache'], p: 'shrug', e: 'sleepy' })], w: [(g, t) => DE.cabinet(g, 1200, GY, 1.0, 1 - clamp(t / 1.2))], fx: [TXT('"BEST FORGOTTEN"', 'w:forgotten', 960, 160, 56)] },
{ cue: 'they pay him off', ...BORDER({}), cam: push(1.08), figs: [OFF(600, { items: ['peaked', 'bluecoat', 'moustache'], p: 'holdFront', e: 'neutral' }), FRED(900, { items: ['hair', 'greycoat'], p: 'reach', e: 'smirk', f: -1 })], w: [(g) => DE.envelope(g, 760, 560, 0.7, '$')] },
{ cue: 'back pay and all', ...BORDER({}), cam: on(760, 520, 2.2, 1.9), w: [(g) => DE.envelope(g, 760, 560, 0.9, '~$1,000')] },
{ cue: 'they hand him over at blaine', ...BORDER({}), cam: push(1.1, 100), figs: [FRED(0, { items: ['hair', 'greycoat'], walk: [700, 1250, 0, 2.6], e: 'smile' }), GUARD(1650, { p: 'shrug', e: 'neutral', f: -1 })], fx: [date('BLAINE', 'WASHINGTON STATE', 0.3, 360, 200)] },
{ cue: 'and the american authorities have nothing', ...BORDER({}), cam: push(1.08), figs: [GUARD(1500, { p: 'wave', e: 'sleepy', f: -1 }), FRED(0, { items: ['hair', 'greycoat'], walk: [1250, 2100, 0, 3], e: 'joy' })] },
// ========================= PAYOFF: THE LAST COSTUME
{ cue: 'so he goes straight back to work', set: 'field', lamp: { falloff: 0.45 }, cam: push(1.08), figs: [FRED(0, { items: ['hair', 'greycoat'], walk: [200, 1400, 0, 3], e: 'joy' })] },
{ cue: 'the fake lives now come faster', ...ROOM({}), cam: on(960, 520, 1.6, 1.4), w: [(g, t) => { const L = [['cowl'], ['glasses', 'tie', 'hair'], ['peaked', 'bluecoat'], ['surgeon', 'smock'], ['peaked', 'greycoat'], ['glasses', 'hair', 'greycoat']]; const i = Math.floor(t * 3) % L.length; P(g, 960, GY, 2.1, 'cheer', { items: L[i], e: 'joy', t }); }] },
{ cue: 'he gets a job at a prison', ...CELL({ sign: 'HUNTSVILLE, TEXAS' }), cam: push(1.08), figs: [GUARD(800, { p: 'crossArms', e: 'smirk' })], w: [(g, t) => DE.keys(g, 900, 700, 0.8, t)] },
{ cue: 'a man who has broken a dozen', ...CELL({}), cam: push(1.12, -100), figs: [GUARD(700, { p: 'point', e: 'determined' }), CON(1300, { p: 'crossArms', e: 'angry', f: -1 })] },
{ cue: 'until one inmate picks up', ...CELL({}), cam: on(1300, 560, 1.6, 1.4), figs: [CON(1200, { p: 'sit', y: 900, e: 'sleepy' })], w: [(g) => DE.lifeMag(g, 1380, 620, 0.5)] },
{ cue: 'theres an article about a famous impostor', ...BOARD, cam: STILL, fx: [POP(0.2, 960, 560, (g) => DE.lifeMag(g, 0, 0, 1.5, { cap: true }))] },
{ cue: 'the inmate looks at the photo', ...CELL({}), cam: push(1.12), figs: [CON(1200, { p: 'holdFront', e: [[0, 'thinking'], ['w:guard', 'shocked']], f: -1 }), GUARD(600, { p: 'stand', e: 'smile' })], w: [(g) => DE.lifeMag(g, 1060, 600, 0.35)] },
{ cue: 'found out', ...CELL({}), cam: on(640, 500, 1.8, 1.5), w: [BIGF(640, 2.0, 'stand', ['peaked', 'greycoat'], 'bulge'), (g, t) => DE.keys(g, 760, lerp(640, 840, clamp(t / 0.5)), 0.8, t)] },
{ cue: 'fred runs', ...CELL({}), cam: push(1.06), figs: [GUARD(0, { walk: [600, 2100, 0, 1.4], e: 'scared' })] },
{ cue: 'he becomes a schoolteacher on an island', ...SCHOOL({}), cam: push(1.08), figs: [TEACH(700, { p: 'explain', e: 'smile' }), KID(1200, { p: 'stand', e: 'smile', f: -1 }), KID(1450, { p: 'stand', e: 'smile', f: -1 })], fx: [date('AN ISLAND', 'MAINE', 0.3, 1560, 200)] },
{ cue: 'the islanders get suspicious', set: 'bar', lamp: { x: 0.5, y: 0.45 }, cam: push(1.1), figs: [TEACH(600, { p: 'holdFront', e: 'smile' }), F(1300, { items: ['flatcap', 'beard'], p: 'reach', e: 'smirk', f: -1 })], w: [(g, t) => DE.beerGlass(g, lerp(820, 1150, clamp((t - 1.5) / 1)), 640, 0.8, { print: true })] },
{ cue: 'fingerprints off a beer glass', ...BOARD, cam: STILL, fx: [POP(0.2, 960, 640, (g) => DE.beerGlass(g, 0, 0, 2.6, { print: true }))] },
{ cue: 'caught again', ...SCHOOL({}), cam: push(1.08), figs: [TEACH(600, { p: 'shrug', e: 'smirk' }), F(1300, { items: ['peaked', 'darkcoat'], p: 'point', e: 'determined', f: -1 }), F(1550, { items: ['peaked', 'darkcoat'], p: 'crossArms', e: 'determined', f: -1 })], fx: [stamp('PROBATION', 'w:probation', 960, 300, { size: 80 })] },
{ cue: 'youd think the problem by now', ...ROOM({}), cam: push(1.08), figs: [FRED(960, { p: 'shrug', e: 'confused' })] },
{ cue: 'its the opposite', ...ROOM({}), cam: push(1.12), figs: [FRED(960, { p: 'cheer', e: 'joy' }), F(500, { items: ['bun', 'dress'], s: 1.8, p: 'cheer', e: 'joy' }), F(1400, { items: ['bowler'], p: 'cheer', e: 'joy', f: -1 }), F(1650, { items: ['hair', 'tie'], p: 'cheer', e: 'joy', f: -1 })] },
{ cue: 'the problem is that sooner or later', ...ROOM({}), cam: push(1.1), figs: [FRED(960, { p: 'cheer', e: [[0, 'joy'], ['w:newspaper', 'shocked']] }), F(1400, { items: ['bowler'], p: 'holdFront', e: 'shocked', f: -1 })], w: [(g, t, info) => { if (K(t, info, 'w:newspaper', 0.3) > 0) DM.paper(g, 1310, 600, 0.45, 0.05, ['IMPOSTOR!'], { hs: 40 }); }] },
{ cue: 'by now his story is', ...BOARD, cam: STILL, fx: [POP(0.2, 640, 560, (g) => DE.bookCover(g, 0, 0, 1.1, ['THE GREAT', 'IMPOSTOR'], '#2f3d5c'))] },
{ cue: 'then a hollywood film', set: 'cinema', lamp: false, cam: push(1.08), fx: [fn((g, t) => DE.marquee(g, 960, 640, 1.1, t))] },
{ cue: 'plenty of people know his face now', set: 'street', lamp: { x: 0.5 }, cam: push(1.1), figs: [FRED(960, { p: 'handsOnHead', e: 'nervous' }), F(500, { items: ['bun', 'dress'], s: 1.8, p: 'point', e: 'shocked' }), F(1450, { items: ['bowler'], p: 'point', e: 'shocked', f: -1 })] },
{ cue: 'the great impostor has run out', set: 'street', lamp: { x: 0.5 }, cam: on(960, 500, 1.8, 1.5), w: [BIGF(960, 2.0, 'stand', ['hair'], 'bulge')] },
{ cue: 'so the last costume he puts on', ...ROOM({}), cam: on(900, 520, 1.6, 1.4), figs: [CHAP(900, { p: 'reach', e: 'neutral' })], w: [(g, t) => { const k = clamp(t / 2); const r = 25 * 2.0; if (k > 0.5) DE.collar(g, 900 + 0, GY + (-200 - 7) * 2.0, r); }] },
{ cue: 'he becomes a minister', ...WARD({ sign: 'HOSPITAL CHAPEL' }), cam: push(1.08), w: [BIGF(900, 2.0, 'stand', ['hair', 'darkcoat'], 'calm', { collar: true })] },
{ cue: 'and he ends up as a chaplain', ...WARD({ sign: 'ORANGE COUNTY, CALIFORNIA' }), cam: push(1.1), figs: [CHAP(0, { walk: [-100, 900, 0, 3], e: 'smile' })] },
{ cue: 'he walks the wards', ...WARD({ night: true }), cam: push(1.08), figs: [CHAP(0, { walk: [200, 1100, 0, 3], e: 'neutral', prop: 'glass' })] },
{ cue: 'he sits with frightened people', ...WARD({ night: true }), cam: on(560, 560, 1.6, 1.4), w: [(g, t) => { LIE(g, 470, GY - 94, 1.25, ['longgrey'], { e: 'worried', t }); P(g, 780, GY, 1.9, 'sit', { items: ['hair', 'darkcoat'], e: 'smile', f: -1, t }); DE.collar(g, 780 - 0, GY + (-200 - 7) * 1.9 + 60, 25 * 1.9); }] },
{ cue: 'people who worked with him said', ...WARD({}), cam: push(1.1), figs: [NURSE(500, { p: 'wave', e: 'smile' }), CHAP(960, { p: 'wave', e: 'smile' }), NURSE(1400, { p: 'cheer', e: 'smile', f: -1 })] },
{ cue: 'maybe the best job he ever faked', ...WARD({}), cam: on(960, 500, 1.6, 1.4), w: [BIGF(960, 2.0, 'stand', ['hair', 'darkcoat'], 'calm', { collar: true })] },
{ cue: 'except this time', ...WARD({ night: true }), cam: on(960, 500, 2.0, 1.7), w: [BIGF(960, 2.0, 'stand', ['hair', 'darkcoat'], 'calm', { collar: true })] },
{ cue: 'and when someone digs up his past', ...ROOM({}), cam: push(1.08), figs: [F(600, { items: ['glasses', 'tie', 'hair'], p: 'holdFront', e: 'angry' })], w: [(g) => DM.paper(g, 760, 600, 0.45, 0.05, ['IMPOSTOR!'], { hs: 40 })] },
{ cue: 'the chief of staff stands up for him', ...ROOM({}), cam: push(1.1), figs: [F(600, { items: ['glasses', 'tie', 'hair'], p: 'shrug', e: 'confused' }), F(1100, { items: ['smock', 'glasses', 'longgrey'], p: 'point', e: 'determined', f: -1 }), CHAP(1400, { p: 'stand', e: 'smile', f: -1 })], fx: [name('CHIEF OF STAFF', 'GOOD SAMARITAN HOSPITAL', 'w:chief', 1420, 230)] },
{ cue: 'he stays', ...WARD({}), cam: on(960, 520, 1.5, 1.3), figs: [CHAP(960, { p: 'cheer', e: 'joy' })] },
{ cue: 'in november 1980', ...WARD({ night: true, beds: [700] }), cam: push(1.08), w: [(g, t) => { LIE(g, 750, GY - 94, 1.25, [], { t }); }], fx: [date('NOVEMBER 1980', '', 'w:november', 1300, 200)] },
{ cue: 'steve mcqueen', ...WARD({ night: true, beds: [700] }), cam: on(800, 560, 1.6, 1.4), w: [(g, t) => { LIE(g, 750, GY - 94, 1.25, [], { t }); P(g, 1050, GY, 2.0, 'kneel', { items: ['hair', 'darkcoat'], e: 'sad', f: -1, t }); }], fx: [pill('STEVE McQUEEN, ACTOR', 'w:steve', 960, 980)] },
{ cue: 'and reportedly its fred demara', ...WARD({ night: true, beds: [700] }), cam: on(1050, 480, 2.0, 1.7), figs: [CHAP(1050, { p: 'pointUp', e: 'sad', f: -1 })], w: [(g) => LIE(g, 750, GY - 94, 1.25, [])], fx: [TXT('REPORTEDLY', 0.3, 960, 980, 40, GREY)] },
{ cue: 'monk teacher deserter fake surgeon', ...ROOM({}), cam: on(960, 520, 1.6, 1.4), w: [(g, t) => { const L = [['cowl'], ['glasses', 'tie', 'hair'], ['flatcap', 'greycoat'], ['surgeon', 'smock']]; const i = Math.min(3, Math.floor(t * 1.6)); P(g, 960, GY, 2.1, 'stand', { items: L[i], e: 'smile', t }); }], fx: [fn((g, t) => { const L = ['MONK', 'TEACHER', 'DESERTER', 'FAKE SURGEON']; const i = Math.min(3, Math.floor(t * 1.6)); lbl(g, L[i], 960, 180, 70, i === 3 ? RED : INK); })] },
{ cue: 'who gives him his last rites', ...WARD({ night: true, beds: [700] }), cam: on(1000, 520, 1.5, 1.3), w: [(g, t) => { LIE(g, 750, GY - 94, 1.25, [], { t }); }], figs: [CHAP(1150, { p: 'pointUp', e: 'sad', f: -1 })] },
{ cue: 'for the first time in his life', ...WARD({}), cam: push(1.08), figs: [CHAP(0, { walk: [200, 900, 0, 3], e: 'smile' }), NURSE(1400, { p: 'wave', e: 'smile', f: -1 })] },
{ cue: 'they know exactly who he is', ...WARD({}), cam: on(960, 500, 1.6, 1.4), w: [BIGF(960, 2.0, 'stand', ['hair', 'darkcoat'], 'grin', { collar: true })] },
{ cue: 'he dies in 1982', ...WARD({ beds: [] }), cam: push(1.1), w: [(g) => { g.save(); g.translate(1100, GY); g.fillStyle = '#7a4a2a'; g.fillRect(-90, -200, 180, 200); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(-90, -200, 180, 200); g.fillRect(-110, -220, 220, 30); g.strokeRect(-110, -220, 220, 30); g.fillRect(-90, -340, 20, 130); g.fillRect(70, -340, 20, 130); g.restore(); }], fx: [date('1982', 'ANAHEIM, CALIFORNIA', 0.3, 560, 200)] },
// ========================= END
{ cue: 'people asked him for years', ...ROOM({}), cam: push(1.08), w: [CHAIR(800)], figs: [OLD(800, { p: 'sit', y: 900, e: 'smile' }), REP(1300, { p: 'holdFront', prop: 'clipboard', e: 'thinking', f: -1 })] },
{ cue: 'his answer was three words', ...ROOM({}), cam: on(800, 480, 1.8, 1.5), w: [CHAIR(800), BIGF(800, 2.0, 'sit', ['longgrey', 'darkcoat'], 'grin', { dy: 36, collar: true })] },
{ cue: 'rascality', ...ROOM({}), cam: on(800, 480, 2.1, 1.9), w: [CHAIR(800), BIGF(800, 2.0, 'sit', ['longgrey', 'darkcoat'], 'grin', { dy: 36, collar: true })], fx: [TXT('"RASCALITY.', 'w:rascality', 1300, 380, 70), TXT('PURE RASCALITY."', 'w:pure', 1300, 480, 70, RED)] },
{ cue: 'he wasnt the only american', ...ROOM({}), cam: push(1.08), figs: [FRED(960, { p: 'shrug', e: 'smirk', items: ['surgeon', 'smock'] })] },
{ cue: 'one of them did it after', ...ROOM({}), cam: push(1.06), figs: [FRED(560, { p: 'point', e: 'smirk', items: ['surgeon', 'smock'] })], fx: [POP('w:outlaw', 1300, 480, (g) => { g.save(); g.fillStyle = '#fbf4e2'; g.fillRect(-330, -190, 660, 380); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(-330, -190, 660, 380); lbl(g, 'A TV CREW FOUND A', 0, -60, 40); lbl(g, 'REAL BODY IN A FUNHOUSE', 0, 0, 40); lbl(g, 'WATCH NEXT ▶', 0, 100, 44, RED); g.restore(); })] },
];
const WC = (cam, d) => ({ t: 'fn', under: true, f: (g, t, info) => { const u = ease.inOut(t / info.dur); const c = { z: lerp(cam.z[0], cam.z[1], u), x: lerp(cam.x[0], cam.x[1], u), y: lerp(cam.y[0], cam.y[1], u) }; layer(g, c, 1, (g) => d(g, t, info)); } });
S.forEach((sp, i) => { const cam = sp.cam || STILL; const spec = { band: false, ...sp, cam, fx: [...(sp.w || []).map((d) => WC(cam, d)), ...(sp.fx || [])] }; delete spec.w; delete spec.cue; shot('s' + String(i + 1).padStart(3, '0'), spec); });
