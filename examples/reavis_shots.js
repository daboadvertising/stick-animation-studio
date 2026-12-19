// all.js — hand-designed shots for "He Forged Papers That Said He Owned Arizona" (James Addison Reavis, the "Baron of Arizona", 1883-1914; 16:9, lamp-lit, voice only).
// Each spec has a `cue` (the words that start the shot); engine/build_shots.py turns cues into shot times in story/shots.json.
// `w:` entries are world-space drawings drawn over the figures (they move with the camera); `fx:` entries are screen overlays.
// Scenes are reconstructions; no dialogue is invented. The cold open (seal on the map) dramatises the 1883 filing. Name captions on first appearance only. No chapter cards.
import { ease, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, lerp, clamp } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';
import { shot, T } from '../lib/engine.js';
import * as RV from '../lib/reavis.js';
import * as FG from '../lib/fugates.js';
import * as DM from '../lib/diamonds.js';
import * as DE from '../lib/demara.js';
import * as TF from '../lib/toft.js';
import * as MC from '../lib/mccurdy.js';
import * as FK from '../lib/frankenstein.js';
const ACC = '#f07a1a', INK = '#141414', RED = '#d9483b', GREY = '#6f695e', CREAM = '#fbf4e2', GOLD = '#e0b043', WOOD = '#a0703f', WOOD2 = '#6d4424';
const GY = 864, SEAT = 774;
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const push = (z = 1.12, x = 0, y = 0, z0 = 1) => ({ z: [z0, z], x: [0, x], y: [0, y] });
const on = (x, y, z = 1.6, z0) => ({ z: [z0 ?? z * 0.92, z], x: [x - 960, x - 960], y: [y - 540, y - 540] });
const pan = (x0, x1, y = 540, z = 1.5) => ({ z: [z, z], x: [x0 - 960, x1 - 960], y: [y - 540, y - 540] });
const R = (info, v) => (typeof v === 'number' ? v : T(info, v, 0));
const pop = (t, a, d = 0.4) => ease.outBack(clamp((t - a) / d));
// cast
const F = (x, o = {}) => ({ who: 'PLAIN', x, s: 2.0, e: 'neutral', ...o });
const REAVIS = (x, o = {}) => F(x, { items: ['darkcoat', 'upstache'], ...o });
const NOBLE = (x, o = {}) => F(x, { items: ['redcoat', 'ruff', 'upstache'], ...o });
const OLDR = (x, o = {}) => F(x, { items: ['darkcoat', 'beard'], ...o });
const CLERK = (x, o = {}) => F(x, { items: ['tie', 'glasses'], ...o });
const FARMER = (x, o = {}) => F(x, { items: ['strawhat'], ...o });
const WIFE = (x, o = {}) => F(x, { items: ['bun', 'dress'], s: 1.9, ...o });
const KID = (x, o = {}) => F(x, { items: ['flatcap'], s: 1.3, ...o });
const RIDER = (x, o = {}) => F(x, { items: ['slouch', 'darkcoat'], ...o });
const TOPHAT = (x, o = {}) => F(x, { items: ['tophat', 'darkcoat', 'moustache'], ...o });
const MINER = (x, o = {}) => F(x, { items: ['flatcap'], ...o });
const MCNEIL = (x, o = {}) => F(x, { items: ['tie', 'moustache'], ...o });
const SOLDIER = (x, o = {}) => F(x, { items: ['kepi', 'bluecoat'], ...o });
const WILLING = (x, o = {}) => F(x, { items: ['slouch', 'beard'], ...o });
const SHERIFF = (x, o = {}) => F(x, { items: ['slouch', 'moustache'], ...o });
const SOPHIA = (x, o = {}) => F(x, { items: ['bun', 'dress'], s: 1.9, ...o });
const NUN = (x, o = {}) => F(x, { items: ['habit'], s: 1.9, ...o });
const MACKAY = (x, o = {}) => F(x, { items: ['tophat', 'darkcoat', 'beard'], ...o });
const JOHNSON = (x, o = {}) => F(x, { items: ['darkcoat', 'glasses', 'moustache'], ...o });
const MP = (x, o = {}) => F(x, { items: ['darkcoat', 'tie', 'slick'], ...o });
const ARCHI = (x, o = {}) => F(x, { items: ['glasses', 'beard'], ...o });
const PRIEST = (x, o = {}) => F(x, { items: ['darkcoat', 'cowl'], ...o });
const JUDGE = (x, o = {}) => F(x, { items: ['darkcoat', 'glasses', 'beard'], ...o });
const MARSHAL = (x, o = {}) => F(x, { items: ['slouch', 'darkcoat', 'moustache'], ...o });
const NARR = (x, o = {}) => F(x, { items: ['scarf'], ...o });
// overlays
const name = (n, r, at, x = 1420, y = 260) => ({ t: 'name', n, r, at, x, y });
const date = (s, sub, at = 0.2, x = 1560, y = 230) => ({ t: 'date', s, sub, at, x, y });
const fn = (f) => ({ t: 'fn', f });
const TXT = (s, at, x = 960, y = 150, size = 50, col = INK) => fn((g, t, info) => { const k = pop(t, R(info, at)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = 'round'; g.font = `900 ${size}px "Nunito"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = '#ffffff'; g.lineWidth = size * 0.22; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); });
const FLASH = (col = '#fff6d8', a = 0.9, d = 0.35) => fn((g, t) => { const k = 1 - clamp(t / d); if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha(col, a * k); g.fillRect(0, 0, 4000, 4000); g.restore(); });
// big readable figure (world space)
const lp = (a, b, k) => { const o = {}; for (const key of Object.keys(a)) o[key] = [lerp(a[key][0], b[key][0], k), lerp(a[key][1], b[key][1], k)]; return o; };
const BIG = (x, y, s, pose, items, mode, o = {}) => (g, t) => { const p = typeof pose === 'string' ? POSES[pose] : pose; FG.who(g, { x, y, s, pose: p, items, facing: o.f ?? 1, t, expr: 'neutral', shadow: false }, INK); FG.faceBig(g, x, y, s, p, mode, o.f ?? 1, { sweat: o.sweat, t, look: o.look, tears: o.tears }, INK); };
// the seal slam (thumbnail act): arm up with the wax seal, then down onto the map
const UP = { head: [6, -186], sh: [2, -156], hip: [0, -80], eF: [46, -200], hF: [62, -262], eB: [30, -110], hB: [70, -96], kF: [40, -78], fF: [42, 0], kB: [34, -76], fB: [36, 0] };
const DOWN = { head: [10, -182], sh: [6, -152], hip: [0, -80], eF: [56, -132], hF: [96, -120], eB: [30, -110], hB: [70, -96], kF: [40, -78], fF: [42, 0], kB: [34, -76], fB: [36, 0] };
const SLAM = (x, y, s, o = {}) => (g, t) => { const at = o.at ?? 0.6, k = o.k ?? clamp((t - at) / 0.18); const p = lp(UP, DOWN, ease.inOut(k)); const mode = o.mode || (k > 0.9 ? 'grin' : 'bulge');
  FG.who(g, { x, y, s, pose: p, items: ['redcoat', 'ruff', 'upstache'], facing: 1, t, expr: 'neutral', shadow: false }, INK); RV.sash(g, x + 2 * s, y - 156 * s, s * 0.9, 1);
  FG.faceBig(g, x, y, s, p, mode, 1, { sweat: false, t }, INK); RV.waxSeal(g, x + p.hF[0] * s, y + p.hF[1] * s + 10 * s, s * 0.42, 0.1 + k * 0.1); };
// sets
const OFF = (o = {}) => ({ set: 'surveyor', so: { sign: 'SURVEYOR GENERAL', ...o }, lamp: { x: 0.3, y: 0.35, falloff: 0.55 } });
const ARCH = (o = {}) => ({ set: 'archive', so: o, lamp: { x: 0.5, y: 0.25, falloff: 0.55 } });
const FARM = (o = {}) => ({ set: 'azfarm', so: o, lamp: { x: 0.6, y: 0.3, falloff: 0.6 } });
const MINE = (o = {}) => ({ set: 'mine', so: o, lamp: { x: 0.5, y: 0.25, falloff: 0.6 } });
const AZL = (o = {}) => ({ set: 'arizola', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const TENT = (o = {}) => ({ set: 'camptent', so: o, lamp: { x: 0.5, y: 0.2, falloff: 0.55 } });
const MAD = (o = {}) => ({ set: 'madrid', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const RAIL = (o = {}) => ({ set: 'desertrail', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const MESA = (o = {}) => ({ set: 'mesa', so: { peak: false, ...o }, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const STREET = (o = {}) => ({ set: 'sfstreet', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const HALL = (o = {}) => ({ set: 'bankhall', so: { sign: ' ', ...o }, lamp: { x: 0.5, y: 0.3 } });
const COURT = (o = {}) => ({ set: 'courtroom', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.55 } });
const DESK = (o = {}) => ({ set: 'office', so: o, lamp: { x: 0.25, y: 0.35, falloff: 0.5 } });
const ROOM = (o = {}) => ({ set: 'lamproom', so: o, lamp: { x: 0.5, y: 0.45 } });
const CLOIS = (o = {}) => ({ set: 'cloister', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const CARR = (o = {}) => ({ set: 'carriage', so: o, lamp: { x: 0.5, y: 0.35 } });
const SEA = (o = {}) => ({ set: 'ocean', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const RANCH = (o = {}) => ({ set: 'ranch', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const CELL = (o = {}) => ({ set: 'cellblock', so: o, lamp: { x: 0.5, y: 0.3 } });
const WARD = (o = {}) => ({ set: 'ward', so: o, lamp: { x: 0.5, y: 0.3 } });
const HILL = (o = {}) => ({ set: 'boothill', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const LIB = (o = {}) => ({ set: 'library', so: o, lamp: { x: 0.4, y: 0.4 } });
const TRADE = (o = {}) => ({ set: 'tradepost', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const SNOW = (o = {}) => ({ set: 'maine', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
// a plain table front (draw over seated or standing figures)
const TABLE = (x = 960, w = 1200, top = 640) => (g) => { rr(g, x - w / 2, top, w, 34, 6); g.fillStyle = WOOD; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); rr(g, x - w / 2 + 20, top + 34, w - 40, GY - top - 34 + 200, 4); g.fillStyle = '#8a5a32'; g.fill(); g.stroke(); };
const MAPTABLE = (x, y, s, o = {}) => (g) => RV.claimMap(g, x, y, s, o);
const COINRAIN = (x, y0, y1) => (g, t) => { for (let i = 0; i < 10; i++) { const u = (t * 0.9 + i / 10) % 1; RV.coinsPile(g, x - 120 + (i * 53) % 240, lerp(y0, y1, u), 0.5, 1); } };
const FADEOUT = (draw, a = 0.3) => (g, t, info) => { g.save(); g.globalAlpha = 1 - clamp((t - a) / 1); draw(g, t, info); g.restore(); };

const S = [
// ========================= COLD OPEN (= thumbnail): Tucson, March 1883. 2-3 s cuts, a moving character in every shot.
{ cue: 'tucson arizona march 1883', ...OFF({}), cam: on(760, 520, 1.25, 1.1), w: [MAPTABLE(1100, 700, 0.55, { k: 0, labels: false }), SLAM(700, 1000, 2.6, { at: 1.6 })], fx: [date('MARCH 1883', 'TUCSON, ARIZONA', 0.2)] },
{ cue: 'a man walks into the surveyor generals office', ...OFF({}), cam: push(1.1, 120), figs: [REAVIS(0, { walk: [300, 820, 0, 2.2], e: 'smirk' }), CLERK(1400, { p: 'sit', y: SEAT, s: 1.8, f: -1, e: 'neutral' })], w: [TABLE(1400, 520, 660)] },
{ cue: 'and sets down two trunks', ...OFF({}), cam: on(900, 640, 1.6, 1.45), figs: [REAVIS(780, { p: [[0, 'holdFront'], [0.6, 'crouch'], [1.2, 'stand']], e: 'smirk' })], w: [(g, t) => { RV.trunk(g, 980, lerp(760, GY, clamp(t / 0.6)), 0.9, 0); RV.trunk(g, 1260, lerp(780, GY, clamp((t - 0.3) / 0.6)), 0.9, 0); }] },
{ cue: 'he throws them open', ...OFF({}), cam: on(1080, 640, 1.5, 1.4), figs: [REAVIS(820, { p: [[0, 'reach'], [0.5, 'cheer']], e: 'happy' })], w: [(g, t) => { RV.trunk(g, 1000, GY, 0.9, clamp(t / 0.5)); RV.trunk(g, 1280, GY, 0.9, clamp((t - 0.3) / 0.5)); }] },
{ cue: 'stacks of yellowed paper', ...OFF({}), cam: on(960, 520, 2.3, 2.1), w: [(g, t) => { for (let i = 0; i < 5; i++) RV.parchment(g, 700 + i * 130, 560 - i * 10 - pop(t, i * 0.15) * 30, 0.55, { rot: -0.2 + i * 0.1, lines: 6, seal: i % 2 ? 'pressed' : false }); }] },
{ cue: 'ribbons royal seals', ...OFF({}), cam: on(960, 540, 2.8, 2.5), w: [(g, t) => { RV.parchment(g, 900, 560, 0.9, { rot: -0.05, title: 'REAL CÉDULA', seal: 'pressed', ribbon: true }); RV.sealBlob(g, 1100, 640, 1.3 * pop(t, 0.3), { ribbon: true }); }] },
{ cue: 'spanish signatures that claim to be', ...OFF({}), cam: on(900, 520, 2.1, 1.9), figs: [CLERK(1100, { p: [[0, 'holdFront'], [0.8, 'think']], e: 'surprised', f: -1 })], w: [(g) => RV.parchment(g, 820, 520, 0.7, { rot: 0.08, lines: 7 })], fx: [TXT('1700s?', 0.6, 1400, 260, 60, RED)] },
{ cue: 'and the land they describe', ...OFF({}), cam: on(960, 620, 1.5, 1.35), figs: [REAVIS(560, { p: 'reach', e: 'smirk' }), CLERK(1500, { p: 'holdFront', e: 'surprised', f: -1 })], w: [MAPTABLE(1000, 700, 0.5, { k: 0, labels: false })] },
{ cue: 'it starts near phoenix', ...OFF({ window: false, sign: false }), cam: on(960, 540, 1.4, 1.3), figs: [CLERK(1700, { p: 'point', e: 'surprised', f: -1 })], w: [(g, t) => RV.claimMap(g, 960, 540, 0.95, { k: clamp(t / 2.4) * 0.45 })] },
{ cue: 'it ends at silver city', ...OFF({ window: false, sign: false }), cam: on(1080, 600, 1.6, 1.45), w: [(g, t) => RV.claimMap(g, 960, 540, 0.95, { k: 0.45 + clamp(t / 2.4) * 0.55 })] },
{ cue: 'about eighteen thousand six hundred square miles', ...OFF({ window: false, sign: false }), cam: on(960, 560, 1.25, 1.15), w: [(g, t) => RV.claimMap(g, 960, 540, 0.95, { k: 1, fill: clamp(t / 1.2) })], fx: [{ t: 'counter', from: 0, to: 18600, at: 0.2, dur: 1.6, post: ' SQ MI', x: 960, y: 120 }] },
{ cue: 'roughly twice the size of vermont', ...OFF({}), cam: on(1180, 520, 1.6, 1.45), figs: [CLERK(1260, { p: 'handsOnHead', e: 'shocked', f: -1 })], w: [MAPTABLE(800, 720, 0.4, { k: 1, fill: 1, labels: false })], fx: [TXT('x2 VERMONT', 0.5, 1260, 200, 56, RED)] },
{ cue: 'towns farms mines a railroad', ...RAIL({}), cam: pan(500, 1400, 520, 1.3), w: [(g, t) => FG.train(g, lerp(-200, 2200, t / 3), GY, 1.2, t)] },
{ cue: 'and according to these papers', ...OFF({}), cam: on(800, 560, 1.6, 1.5), w: [SLAM(800, 1000, 2.4, { k: 0, mode: 'grin' })] },
{ cue: 'every acre of it belongs to him', ...OFF({}), cam: on(800, 560, 1.7, 1.5), w: [MAPTABLE(1120, 740, 0.5, { k: 1, fill: 1, labels: false }), SLAM(760, 1000, 2.4, { at: 0.5 })] },
{ cue: 'youre thinking nobody is going to believe that', ...OFF({}), cam: on(1300, 480, 2.1, 1.9), w: [BIG(1300, 960, 2.4, 'think', ['tie', 'glasses'], 'bulge', { f: -1 })] },
{ cue: 'plenty of people did', ...OFF({}), cam: on(1200, 560, 1.7, 1.55), figs: [CLERK(1300, { p: [[0, 'think'], [0.5, 'holdFront']], e: 'smile', f: -1 })], w: [TABLE(1300, 520, 660), (g) => RV.parchment(g, 1240, 630, 0.35, { rot: 0.1, lines: 5, seal: 'pressed' })] },
{ cue: 'because every page in those trunks looks old', ...OFF({ sign: false }), cam: on(960, 520, 2.6, 2.3), w: [(g, t) => RV.parchment(g, 960, 520, 1.0, { rot: -0.03 + t * 0.01, title: 'AÑO DE 1748', lines: 8, seal: 'pressed', ribbon: true })] },
{ cue: 'really old', ...OFF({ sign: false }), cam: on(900, 480, 3.4, 3.0), w: [(g) => RV.parchment(g, 960, 520, 1.0, { rot: -0.03, title: 'AÑO DE 1748', lines: 8, seal: 'pressed', ribbon: true })] },
{ cue: 'and whos going to check', ...OFF({}), cam: on(760, 460, 2.3, 2.1), w: [BIG(760, 960, 2.4, 'crossArms', ['redcoat', 'ruff', 'upstache'], 'calm', { look: 1 })] },
{ cue: 'soon notices go up around phoenix', ...FARM({ notice: true }), cam: { z: [1.0, 1.25], x: [0, 290], y: [0, 40] }, figs: [FARMER(0, { walk: [500, 1180, 0, 2.4], e: 'neutral' })] },
{ cue: 'your land they say is part of a barony', ...FARM({ notice: true }), cam: on(1300, 600, 1.8, 1.65), figs: [FARMER(1230, { p: 'holdFront', e: 'surprised' })] },
{ cue: 'settle with the barons lawyer', ...FARM({}), cam: on(1180, 560, 2.2, 2.0), w: [(g, t) => RV.doorNotice(g, 1180, 560, 1.4, { rot: 0.02 + Math.sin(t * 3) * 0.01 })], fx: [TXT('OR GO TO COURT', 'w:court', 560, 600, 54, RED)] },
{ cue: 'imagine reading that on a house', ...FARM({}), cam: on(1120, 520, 2.2, 1.95), w: [BIG(1120, 960, 2.4, 'holdFront', ['strawhat'], 'bulge', { sweat: true })] },
{ cue: 'you built with your own hands', ...FARM({}), cam: push(1.15, 300, -60), figs: [FARMER(860, { p: [[0, 'pointUp'], [0.8, 'sad']], e: 'sad' }), WIFE(640, { p: 'handsOnHead', e: 'worried' })] },
{ cue: 'soon men are riding from farm to farm', ...FARM({}), cam: pan(300, 1100, 540, 1.3), w: [(g, t) => DM.mule(g, lerp(-100, 900, t / 3), GY, 1.1, t, {})], figs: [RIDER(0, { walk: [-140, 860, 0, 3], e: 'smirk' })] },
{ cue: 'selling something called a quitclaim', ...FARM({}), cam: on(1000, 560, 1.8, 1.6), figs: [RIDER(860, { p: 'holdFront', e: 'smirk' }), FARMER(1240, { p: 'think', e: 'worried', f: -1 })], w: [(g, t) => RV.quitclaim(g, 1010, 590, 0.4 * pop(t, 0.3), { rot: 0.1 })] },
{ cue: 'a paper that says the baron wont take your land', ...FARM({}), cam: on(960, 520, 2.4, 2.2), w: [(g) => RV.quitclaim(g, 960, 540, 1.05, { rot: -0.04 })], fx: [TXT('IF YOU PAY', 'w:pay', 960, 1010, 56, RED)] },
{ cue: 'some families pay', ...FARM({}), cam: on(1060, 600, 2.1, 1.9), figs: [FARMER(1180, { p: 'reach', e: 'sad', f: -1 }), RIDER(880, { p: 'holdFront', e: 'smirk' })], w: [(g, t) => RV.coinsPile(g, 1030, 640 + Math.min(t, 0.8) * 20, 0.6, 3)] },
{ cue: 'some load up a wagon', ...FARM({ empty: true }), cam: push(1.12, -160), figs: [FARMER(520, { p: [[0, 'holdFront'], [0.7, 'reach']], e: 'sad' }), WIFE(780, { p: 'holdFront', e: 'cry' }), KID(320, { p: 'sad', e: 'sad' })], w: [(g, t) => FK.wagon(g, 300, GY - 120, 1.2, t)] },
{ cue: 'and leave rather than fight', ...FARM({ empty: true }), cam: pan(900, 300, 540, 1.3), w: [(g, t) => FK.wagon(g, lerp(500, -200, t / 3), GY - 120, 1.2, t)], figs: [KID(0, { walk: [700, 0, 0, 3], e: 'sad', f: -1 })] },
{ cue: 'and the man with the trunks', ...STREET({}), cam: pan(1400, 900, 540, 1.3), w: [(g, t) => FK.carriage(g, lerp(1500, 900, t / 2.5), 700, 1.4, t)] },
{ cue: 'history remembers him as the baron of arizona', ...ROOM({}), cam: on(760, 470, 2.2, 1.9), w: [BIG(760, 960, 2.4, 'crossArms', ['redcoat', 'ruff', 'upstache'], 'grin', {}), (g) => RV.sash(g, 760 + 4.8, 960 - 156 * 2.4, 2.4 * 0.9, 1)], fx: [TXT('THE BARON', 'w:baron', 1380, 300, 80, INK), TXT('OF ARIZONA', 'w:arizona', 1380, 400, 70, RED)] },
// ========================= CH1 THE BARON COLLECTS
{ cue: 'his name is james addison reavis', ...DESK({}), cam: on(820, 560, 1.6, 1.4), figs: [REAVIS(820, { p: 'explain', e: 'smirk' })], fx: [name('JAMES ADDISON REAVIS', 'THE "BARON OF ARIZONA"', 0.3)] },
{ cue: 'and the money comes in fast', ...DESK({}), cam: on(960, 600, 1.6, 1.45), figs: [REAVIS(760, { p: 'cheer', e: 'joy' })], w: [TABLE(1100, 700, 680), COINRAIN(1100, 300, 680), (g) => RV.coinsPile(g, 1100, 676, 1.2, 14)] },
{ cue: 'the southern pacific railroad', ...RAIL({}), cam: pan(300, 1300, 540, 1.25), w: [(g, t) => FG.train(g, lerp(-300, 2100, t / 4), GY, 1.3, t)] },
{ cue: 'running straight across his so-called barony', ...MESA({}), cam: push(1.05), w: [(g) => RV.claimMap(g, 960, 520, 0.8, { k: 1, fill: 1, labels: false }), (g, t) => { g.save(); g.strokeStyle = INK; g.lineWidth = 10; g.setLineDash([14, 10]); g.beginPath(); g.moveTo(400, 600); g.lineTo(400 + clamp(t / 2) * 1120, 560); g.stroke(); g.restore(); }], fx: [TXT('RAILROAD', 0.6, 1200, 760, 44, INK)] },
{ cue: 'it agrees to pay him fifty thousand dollars', ...DESK({}), cam: on(1100, 540, 1.6, 1.45), figs: [TOPHAT(1260, { p: 'holdFront', e: 'worried', f: -1, sweat: 1 }), REAVIS(700, { p: 'reach', e: 'smirk' })], w: [(g, t) => RV.cheque(g, 980, 560, 0.5, { signK: clamp(t / 1.5) })] },
{ cue: 'for the right to keep using them', ...DESK({}), cam: on(960, 540, 2.4, 2.2), w: [(g) => RV.cheque(g, 960, 540, 1.1, { signK: 1 })] },
{ cue: 'the silver king mine', ...MINE({}), cam: push(1.12, 0, -30), figs: [MINER(0, { walk: [500, 820, 0, 2], e: 'neutral' }), MINER(1300, { p: 'holdFront', e: 'smile', f: -1 })] },
{ cue: 'it agrees to pay him twenty-five thousand', ...MINE({}), cam: on(960, 560, 1.7, 1.55), figs: [TOPHAT(820, { p: 'holdFront', e: 'nervous', sweat: 1 }), REAVIS(1160, { p: 'reach', e: 'smirk', f: -1 })], w: [(g, t) => DE.envelope(g, 990, 560, 0.7 * pop(t, 0.3), '$25,000')] },
{ cue: 'think about that', ...MINE({}), cam: on(820, 460, 2.3, 2.1), w: [BIG(820, 960, 2.4, 'facepalm', ['tophat', 'darkcoat', 'moustache'], 'bulge', { sweat: true })] },
{ cue: 'a mine paying a stranger', ...MINE({}), cam: push(1.15, 0, 40), figs: [TOPHAT(760, { p: 'shrug', e: 'confused' }), REAVIS(1160, { p: 'crossArms', e: 'smirk', f: -1 })], fx: [TXT('TO KEEP ITS OWN MINE', 'w:keep', 960, 200, 54, RED)] },
{ cue: 'ordinary settlers get demands too', ...TRADE({}), cam: pan(500, 1300, 540, 1.3), figs: [FARMER(500, { p: 'holdFront', e: 'worried' }), WIFE(700, { p: 'holdFront', e: 'worried' }), FARMER(900, { p: 'crossArms', e: 'angry', items: ['slouch'] }), RIDER(1400, { p: 'sit', y: SEAT, s: 1.8, f: -1, e: 'smirk' })], w: [TABLE(1450, 460, 660)] },
{ cue: 'some are asked for as much as a thousand dollars', ...TRADE({}), cam: on(1200, 560, 1.8, 1.6), figs: [FARMER(1020, { p: 'handsOnHead', e: 'shocked' }), RIDER(1400, { p: 'sit', y: SEAT, s: 1.8, f: -1, e: 'smirk' })], w: [TABLE(1450, 460, 660)], fx: [TXT('$1,000', 0.6, 1200, 240, 80, RED)] },
{ cue: 'others are let off for almost nothing', ...TRADE({}), cam: on(1200, 560, 1.8, 1.6), figs: [WIFE(1020, { p: 'cheer', e: 'surprised' }), RIDER(1400, { p: 'sit', y: SEAT, s: 1.8, f: -1, e: 'smile' })], w: [TABLE(1450, 460, 660)], fx: [TXT('$0', 0.6, 1200, 240, 80, INK)] },
{ cue: 'the phoenix newspapers are furious', ...STREET({}), cam: push(1.1), figs: [KID(760, { p: [[0, 'holdFront'], [0.5, 'pointUp'], [1, 'holdFront']], e: 'happy' }), FARMER(1200, { p: 'holdFront', e: 'angry', f: -1 })], w: [(g) => DM.paper(g, 820, 620, 0.35, 0, 'DON\'T PAY!')] },
{ cue: 'dont pay they tell their readers', ...STREET({}), cam: on(960, 540, 2.4, 2.1), w: [(g, t) => DM.paper(g, 960, 540, 1.0 * pop(t, 0.1), -0.03, 'DON\'T PAY!')] },
{ cue: 'dont give this man a cent', ...STREET({}), cam: on(960, 560, 1.6, 1.45), figs: [FARMER(760, { p: 'crossArms', e: 'determined' }), WIFE(1000, { p: 'crossArms', e: 'determined' }), FARMER(1240, { p: 'point', e: 'angry', items: ['slouch'], f: -1 })] },
{ cue: 'then in november 1883 it comes out', ...DESK({}), cam: push(1.1, 120), figs: [MCNEIL(900, { p: 'sit', y: SEAT, s: 1.8, e: 'nervous' })], w: [TABLE(960, 700, 660)], fx: [date('NOV 1883', 'PHOENIX', 0.3)] },
{ cue: 'that homer mcneil who owns one of those papers', ...DESK({}), cam: on(900, 520, 1.9, 1.7), figs: [MCNEIL(900, { p: 'sit', y: SEAT, s: 1.8, e: 'worried', sweat: 1 })], w: [TABLE(960, 700, 660)], fx: [name('HOMER McNEIL', 'NEWSPAPER OWNER, PHOENIX', 0.4)] },
{ cue: 'bought a quitclaim himself', ...DESK({}), cam: on(1000, 560, 2.3, 2.1), w: [(g) => RV.quitclaim(g, 1000, 560, 1.0, { rot: 0.05 })], fx: [TXT('HE BOUGHT ONE', 0.8, 1000, 160, 54, RED)] },
{ cue: 'quietly', ...DESK({}), cam: on(880, 440, 2.4, 2.2), w: [BIG(880, 960, 2.4, 'holdFront', ['tie', 'moustache'], 'bulge', { sweat: true })] },
{ cue: 'he has to cancel it in public', ...STREET({}), cam: push(1.12), figs: [MCNEIL(960, { p: 'holdFront', e: 'nervous', sweat: 1 }), FARMER(600, { p: 'point', e: 'angry' }), WIFE(1320, { p: 'point', e: 'angry', f: -1 }), KID(1500, { p: 'point', e: 'happy', f: -1 })] },
{ cue: 'thats how scared people are', ...FARM({}), cam: on(900, 500, 1.8, 1.6), figs: [FARMER(860, { p: 'handsOnHead', e: 'scared' }), WIFE(1100, { p: 'holdFront', e: 'worried', f: -1 })] },
{ cue: 'even the man telling everyone not to pay', ...DESK({}), cam: on(900, 520, 1.8, 1.6), figs: [MCNEIL(900, { p: [[0, 'point'], [1, 'shrug']], e: 'nervous' })] },
{ cue: 'paid', ...DESK({}), cam: on(900, 540, 2.3, 2.1), w: [(g, t) => { const k = clamp(t / 1.2); RV.quitclaim(g, 900 - 120 * k, 540, 0.9, { rot: -0.2 * k }); }], fx: [TXT('PAID.', 0.2, 1350, 260, 100, RED)] },
{ cue: 'towns set up committees against him', ...HALL({ sign: 'TOWN MEETING' }), cam: push(1.1), figs: [FARMER(500, { p: 'cheer', e: 'angry' }), MINER(760, { p: 'point', e: 'angry' }), WIFE(1000, { p: 'cheer', e: 'determined' }), MCNEIL(1260, { p: 'explain', e: 'angry', f: -1 }), FARMER(1480, { p: 'cheer', e: 'angry', items: ['slouch'], f: -1 })] },
{ cue: 'editors call him a fraud', ...STREET({}), cam: on(960, 540, 2.2, 2.0), w: [(g, t) => DM.paper(g, 960, 540, 1.0 * pop(t, 0.1), 0.03, 'FRAUD!')] },
{ cue: 'and still the money keeps coming', ...DESK({}), cam: on(1000, 560, 1.8, 1.6), figs: [REAVIS(760, { p: 'crossArms', e: 'smirk' })], w: [TABLE(1100, 700, 680), COINRAIN(1100, 300, 680), (g) => RV.coinsPile(g, 1100, 676, 1.3, 16)] },
{ cue: 'but the strangest part of this story', ...OFF({}), cam: on(1150, 760, 1.7, 1.5), w: [(g) => RV.trunk(g, 1150, GY, 1.1, 1)] },
{ cue: 'its where those papers came from', ...OFF({ sign: false }), cam: on(1150, 700, 2.8, 2.2), w: [(g) => RV.trunk(g, 1150, GY, 1.1, 1)], fx: [TXT('WHERE?', 0.4, 1150, 300, 90, RED)] },
// ========================= CH2 A DEAD MAN'S DEED (first background, ~2:38)
{ cue: 'reavis was born in missouri in 1843', ...FARM({}), cam: push(1.08), figs: [KID(900, { p: 'stand', e: 'smile', items: [] })], fx: [date('1843', 'MISSOURI', 0.3)] },
{ cue: 'as a young soldier in the civil war', ...TENT({ open: true }), cam: push(1.1), figs: [SOLDIER(820, { p: 'sit', y: SEAT, s: 1.8, e: 'thinking', items: ['kepi', 'bluecoat', 'upstache'] })], w: [TABLE(960, 700, 680)] },
{ cue: 'he discovers a talent', ...TENT({}), cam: on(960, 600, 2.0, 1.8), figs: [SOLDIER(800, { p: 'sit', y: SEAT, s: 1.8, e: 'smirk', items: ['kepi', 'bluecoat', 'upstache'] })], w: [TABLE(960, 700, 680), (g, t) => { RV.pass(g, 1080, 640, 0.45, {}); RV.quill(g, 1100 + Math.sin(t * 8) * 10, 630, 0.5, -0.7); }] },
{ cue: 'he can copy his commanding officers signature', ...TENT({}), cam: on(960, 540, 2.6, 2.3), w: [(g, t) => { RV.pass(g, 760, 540, 0.9, { rot: -0.05 }); RV.pass(g, 1160, 540, 0.9 * pop(t, 0.6), { rot: 0.04 }); }], fx: [TXT('REAL', 0.2, 760, 330, 44, INK), TXT('COPY', 0.8, 1160, 330, 44, RED)] },
{ cue: 'so he writes passes', ...TENT({}), cam: on(900, 600, 1.9, 1.7), figs: [SOLDIER(780, { p: 'sit', y: SEAT, s: 1.8, e: 'smirk', items: ['kepi', 'bluecoat', 'upstache'] })], w: [TABLE(960, 700, 680), (g, t) => { for (let i = 0; i < 4; i++) RV.pass(g, 1040 + i * 30, 640 - i * 14 * clamp(t * 2 - i), 0.35, {}); }] },
{ cue: 'and sells them to other soldiers', ...TENT({ open: true }), cam: push(1.1, 120), figs: [SOLDIER(700, { p: 'holdFront', e: 'smirk', items: ['kepi', 'bluecoat', 'upstache'] }), SOLDIER(1000, { p: 'reach', e: 'happy', f: -1 }), SOLDIER(0, { walk: [1200, 1700, 0.8, 2.6], e: 'happy' })] },
{ cue: 'after the war he ends up in st louis', ...STREET({}), cam: push(1.1), figs: [REAVIS(0, { walk: [500, 900, 0, 2.2], e: 'smile' })], fx: [date('ST LOUIS', 'AFTER THE WAR', 0.3)] },
{ cue: 'and according to later accounts', ...DESK({}), cam: on(960, 560, 1.8, 1.6), figs: [REAVIS(780, { p: 'sit', y: SEAT, s: 1.8, e: 'neutral' })], w: [TABLE(960, 700, 680), (g) => RV.parchment(g, 1060, 640, 0.35, { rot: 0.1, lines: 5, sig: false })] },
{ cue: 'some of the property papers that pass through his hands', ...DESK({}), cam: on(960, 520, 2.5, 2.2), w: [(g, t) => { RV.parchment(g, 960, 520, 0.95, { lines: 8, title: 'DEED' }); const k = clamp(t / 2); g.save(); g.translate(880 + 160 * k, 470); g.rotate(-0.6); rr(g, -8, -90, 16, 90, 3); g.fillStyle = '#c9ccc8'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.restore(); }] },
{ cue: 'come out improved', ...DESK({}), cam: on(960, 520, 2.5, 2.3), w: [(g) => RV.parchment(g, 960, 520, 0.95, { lines: 8, title: 'DEED', erase: [0, 0], eraseText: 'REAVIS' })], fx: [TXT('IMPROVED', 'w:improved', 960, 960, 60, RED)] },
{ cue: 'around 1871 he meets a man named george willing', ...STREET({}), cam: push(1.1), figs: [REAVIS(760, { p: 'talk', e: 'smile' }), WILLING(1180, { p: 'wave', e: 'happy', f: -1 })], fx: [name('GEORGE WILLING', 'PROSPECTOR', 0.8)] },
{ cue: 'willing has a story', ...ROOM({}), cam: on(960, 560, 1.7, 1.55), figs: [REAVIS(700, { p: 'sit', y: SEAT, s: 1.8, e: 'thinking' }), WILLING(1220, { p: 'sit', y: SEAT, s: 1.8, e: 'happy', f: -1 })], w: [TABLE(960, 760, 680)] },
{ cue: 'years earlier out in arizona', ...MESA({}), cam: push(1.12), figs: [WILLING(600, { p: 'holdFront', e: 'smile' }), F(1100, { items: ['slouch', 'moustache'], p: 'holdFront', e: 'neutral', f: -1 })], fx: [TXT('1864', 0.4, 960, 180, 70, INK)] },
{ cue: 'he says he bought the rights to an enormous old spanish land grant', ...MESA({}), cam: on(850, 560, 1.7, 1.5), figs: [WILLING(700, { p: 'reach', e: 'happy' }), F(1000, { items: ['slouch', 'moustache'], p: 'reach', e: 'smile', f: -1 })], w: [(g) => RV.coinsPile(g, 850, 560, 0.5, 4)] },
{ cue: 'from a man named miguel peralta', ...MESA({}), cam: on(1000, 470, 2.2, 2.0), figs: [F(1000, { items: ['slouch', 'moustache'], p: 'holdFront', e: 'smile', f: -1 })], fx: [name('MIGUEL PERALTA', 'ACCORDING TO WILLING', 0.4, 1420, 300)] },
{ cue: 'his proof', ...ROOM({}), cam: on(1100, 520, 2.1, 1.9), figs: [WILLING(1140, { p: 'holdFront', e: 'smile', f: -1 })], w: [(g, t) => RV.scrap(g, 1000, 560, 0.4 * pop(t, 0.2))] },
{ cue: 'a deed he himself described', ...ROOM({}), cam: on(960, 520, 2.6, 2.3), w: [(g, t) => RV.scrap(g, 960, 520, 1.3, { rot: -0.1 + Math.sin(t) * 0.02 })] },
{ cue: 'as a sheet of greasy pencil-marked camp paper', ...ROOM({}), cam: on(960, 520, 3.0, 2.6), w: [(g) => RV.scrap(g, 960, 520, 1.3, { rot: -0.1 })], fx: [TXT('"GREASY, PENCIL-MARKED', 0.4, 960, 160, 46, INK), TXT('CAMP PAPER"', 0.9, 960, 230, 46, RED)] },
{ cue: 'when willing first tried to cash in', ...TRADE({}), cam: push(1.12), figs: [WILLING(0, { walk: [500, 880, 0, 1.8], e: 'happy' }), F(1300, { items: ['apron', 'moustache'], p: 'holdFront', e: 'neutral', f: -1 })], fx: [date('PRESCOTT', '1867', 0.3)] },
{ cue: 'he offered a local man half of the whole claim', ...TRADE({}), cam: on(1100, 540, 1.8, 1.6), figs: [WILLING(920, { p: 'reach', e: 'happy' }), F(1280, { items: ['apron', 'moustache'], p: 'crossArms', e: 'confused', f: -1 })], w: [(g) => RV.scrap(g, 1080, 560, 0.3)], fx: [TXT('HALF!', 'w:half', 1100, 230, 70, RED)] },
{ cue: 'the man turned him down', ...TRADE({}), cam: on(1200, 480, 2.1, 1.9), figs: [F(1240, { items: ['apron', 'moustache'], p: [[0, 'shrug'], [0.6, 'crossArms']], e: 'smirk', f: -1 })], fx: [TXT('NO THANKS', 0.5, 1200, 220, 60, INK)] },
{ cue: 'in march 1874 willing files his claim in prescott', ...TRADE({}), cam: push(1.1), figs: [WILLING(820, { p: 'reach', e: 'determined' }), CLERK(1160, { p: 'holdFront', e: 'neutral', f: -1 })], fx: [date('MARCH 1874', 'PRESCOTT, ARIZONA', 0.3)] },
{ cue: 'the next morning', ...SNOW({ snow: false }), cam: push(1.08), figs: [SHERIFF(0, { walk: [600, 1000, 0, 2], e: 'worried' })] },
{ cue: 'hes found dead', ...ROOM({ table: false }), cam: on(960, 620, 1.7, 1.55), figs: [SHERIFF(1300, { p: 'sad', e: 'sad', f: -1 })], w: [(g) => { rr(g, 600, 720, 560, 60, 8); g.fillStyle = '#8a5a32'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); rr(g, 620, 660, 520, 70, 30); g.fillStyle = '#e8e3d4'; g.fill(); g.stroke(); }] },
{ cue: 'nobody investigates', ...SNOW({ snow: false }), cam: on(960, 520, 1.7, 1.55), figs: [SHERIFF(960, { p: 'shrug', e: 'confused' })] },
{ cue: 'some say poison', ...ROOM({}), cam: on(960, 520, 2.4, 2.2), w: [(g) => MC.whiskeyJug(g, 960, 560, 1.6)], fx: [TXT('POISON?', 0.3, 960, 230, 70, RED)] },
{ cue: 'some say exposure', ...SNOW({}), cam: push(1.1), figs: [SHERIFF(960, { p: 'crossArms', e: 'thinking' })], fx: [TXT('EXPOSURE?', 0.3, 960, 230, 70, RED)] },
{ cue: 'and reavis', ...SEA({}), cam: push(1.1), w: [(g, t) => FK.ship(g, 960, 640, 1.4, t)] },
{ cue: 'hes on a ship to california at the time', ...SEA({}), cam: on(960, 560, 1.8, 1.6), w: [(g, t) => FK.ship(g, 960, 700, 2.0, t)], fx: [TXT('AT SEA', 0.5, 1400, 240, 64, INK)] },
{ cue: 'but willings papers end up with reavis', ...DESK({}), cam: on(960, 560, 1.8, 1.6), figs: [REAVIS(760, { p: 'holdFront', e: 'smirk' })], w: [(g, t) => RV.scrap(g, 900, 600, 0.45 * pop(t, 0.3))] },
{ cue: 'bit by bit he buys out everyone else with a stake', ...STREET({}), cam: pan(500, 1400, 540, 1.3), figs: [REAVIS(0, { walk: [400, 1500, 0, 3.5], e: 'smirk' }), F(800, { items: ['slouch'], p: 'holdFront', e: 'smile' }), F(1200, { items: ['bowler'], p: 'holdFront', e: 'neutral', f: -1 })] },
{ cue: 'in 1882 mary ann willing signs hers over', ...ROOM({}), cam: on(960, 560, 1.8, 1.6), figs: [WIFE(820, { p: 'sit', y: SEAT, s: 1.8, e: 'neutral', items: ['bun', 'dress'] }), REAVIS(1240, { p: 'holdFront', e: 'smile', f: -1 })], w: [TABLE(960, 760, 680), (g) => RV.parchment(g, 960, 660, 0.3, { rot: 0.1, lines: 4 })], fx: [name('MARY ANN WILLING', '1882', 0.4, 560, 200)] },
{ cue: 'for thirty thousand dollars', ...ROOM({}), cam: on(960, 540, 2.2, 2.0), w: [(g, t) => DM.moneySack(g, 960, 600, 1.4 * pop(t, 0.1), '$30,000')] },
{ cue: 'theres just one problem', ...DESK({}), cam: on(860, 460, 2.2, 2.0), w: [BIG(860, 960, 2.4, 'think', ['darkcoat', 'upstache'], 'calm', {})] },
{ cue: 'a greasy scrap of camp paper doesnt get you a state', ...DESK({}), cam: on(960, 540, 1.6, 1.45), w: [(g) => { RV.claimMap(g, 1180, 560, 0.5, { k: 0, labels: false }); RV.scrap(g, 640, 560, 0.7); }], fx: [TXT('≠', 0.6, 920, 560, 120, RED)] },
{ cue: 'for that you need a family tree', ...DESK({}), cam: on(960, 520, 2.0, 1.8), w: [(g, t) => FG.familyTree(g, 960, 540, 1.1, clamp(t / 2.4))] },
{ cue: 'so he writes one', ...DESK({}), cam: on(900, 500, 2.3, 2.1), figs: [REAVIS(820, { p: 'sit', y: SEAT, s: 1.8, e: 'smirk' })], w: [TABLE(960, 700, 680), (g, t) => { RV.parchment(g, 1040, 640, 0.3, { lines: 3, sig: false }); RV.quill(g, 1060 + Math.sin(t * 9) * 8, 630, 0.55, -0.7); RV.inkpot(g, 1180, 676, 0.6); }] },
// ========================= CH3 INVENTING A BARON
{ cue: 'reavis heads to mexico', ...MAD({}), cam: push(1.1), figs: [REAVIS(0, { walk: [400, 900, 0, 2.4], e: 'determined' })], fx: [date('1881', 'GUADALAJARA · MEXICO CITY', 0.3)] },
{ cue: 'to the old archives in guadalajara and mexico city', ...ARCH({}), cam: { z: [1.0, 1.15], x: [0, 0], y: [0, -40] }, figs: [REAVIS(0, { walk: [700, 1000, 0, 2.5], e: 'awe' })] },
{ cue: 'rooms of crumbling spanish records', ...ARCH({}), cam: pan(400, 1500, 420, 1.5), figs: [REAVIS(1300, { p: 'reach', e: 'thinking' })] },
{ cue: 'but first he learns the rules', ...LIB({}), cam: push(1.1), figs: [REAVIS(760, { p: 'sit', y: SEAT, s: 1.8, e: 'thinking' }), F(1180, { items: ['glasses', 'longgrey'], p: 'explain', e: 'smile', f: -1 })], w: [TABLE(960, 760, 680)] },
{ cue: 'he studies spanish land titles with an expert', ...LIB({}), cam: on(960, 560, 1.9, 1.7), figs: [REAVIS(820, { p: 'sit', y: SEAT, s: 1.8, e: 'thinking' }), F(1120, { items: ['glasses', 'longgrey'], p: 'point', e: 'smile', f: -1 })], w: [TABLE(960, 760, 680), (g) => RV.parchment(g, 960, 650, 0.32, { lines: 4, seal: 'pressed' })] },
{ cue: 'until he knows exactly what a real royal grant', ...LIB({}), cam: on(960, 520, 2.5, 2.2), w: [(g) => RV.decree(g, 960, 520, 0.9, {})], fx: [TXT('REAL', 0.4, 1350, 260, 60, '#3d7a3a')] },
{ cue: 'and out of those archives', ...ARCH({ dim: 0.3 }), cam: push(1.15, 0, -40), figs: [REAVIS(960, { p: 'holdFront', e: 'smirk' })], w: [(g) => RV.parchment(g, 1060, 520, 0.4, { lines: 4, seal: 'pressed', rot: 0.1 })] },
{ cue: 'according to the papers he brings home steps a nobleman', ...ARCH({}), cam: on(960, 500, 1.8, 1.6), w: [(g, t) => RV.portrait(g, 960, 480, 1.3 * pop(t, 0.6))] },
{ cue: 'don miguel nemecio silva de peralta', ...ARCH({}), cam: on(960, 480, 2.3, 2.0), w: [(g) => RV.portrait(g, 960, 480, 1.3)], fx: [name('DON MIGUEL NEMECIO SILVA', 'DE PERALTA DE LA CÓRDOBA', 0.2, 1420, 820)] },
{ cue: 'the first baron of arizona', ...ARCH({}), cam: on(960, 520, 1.6, 1.45), figs: [REAVIS(1400, { p: 'wave', e: 'smirk', f: -1 })], w: [(g) => RV.portrait(g, 800, 480, 1.2)], fx: [TXT('THE 1ST BARON', 0.4, 800, 160, 50, RED)] },
{ cue: 'the story goes like this', ...ROOM({}), cam: push(1.08), figs: [NARR(800, { p: 'explain', e: 'smile' })], w: [(g) => FK.easel(g, 1260, 560, 0.9, 1)] },
{ cue: 'the king of spain rewards this loyal nobleman', ...MAD({}), cam: on(960, 540, 1.6, 1.45), figs: [F(1180, { items: ['crown', 'redcoat'], p: 'holdFront', e: 'smile', f: -1 }), F(760, { p: 'kneel', e: 'happy', items: ['periwig', 'redcoat', 'ruff'] })], fx: [TXT('THE STORY', 0.3, 960, 150, 44, GREY)] },
{ cue: 'with a royal decree dated 1748', ...MAD({}), cam: on(960, 520, 2.4, 2.2), w: [(g, t) => RV.decree(g, 960, 540, 1.0 * pop(t, 0.2), {})] },
{ cue: 'and a vast grant of land in the new world', ...MESA({}), cam: push(1.05), w: [(g, t) => RV.claimMap(g, 960, 520, 0.85, { k: clamp(t / 2), fill: clamp(t / 2 - 0.5), labels: false })] },
{ cue: 'its a beautiful story', ...HALL({}), cam: push(1.08), figs: [REAVIS(760, { p: 'explain', e: 'smile' }), CLERK(1200, { p: 'holdFront', e: 'awe', f: -1 })] },
{ cue: 'it has dates', ...HALL({}), cam: on(960, 520, 2.4, 2.2), w: [(g) => RV.decree(g, 960, 520, 0.9, {})], fx: [TXT('DATES', 'w:dates', 600, 300, 50, INK), TXT('SEALS', 'w:seals', 1320, 300, 50, INK), TXT('SIGNATURES', 'w:signatures', 960, 860, 50, INK)] },
{ cue: 'and its in the archives', ...ARCH({}), cam: push(1.15, 0, -30), figs: [CLERK(960, { p: 'holdFront', e: 'awe' })] },
{ cue: 'so it must be real right', ...HALL({}), cam: pan(500, 1400, 540, 1.3), figs: [CLERK(500, { p: 'holdFront', e: 'smile' }), F(800, { items: ['tophat', 'darkcoat'], p: 'holdFront', e: 'smile' }), CLERK(1100, { p: 'holdFront', e: 'smile', items: ['bowler'] }), F(1400, { items: ['tophat', 'darkcoat', 'beard'], p: 'holdFront', e: 'smile' })], fx: [TXT('RIGHT?', 'w:right', 960, 200, 70, RED)] },
{ cue: 'not everyone buys it', ...COURT({ sign: 'TERRITORY OF ARIZONA' }), cam: push(1.1), figs: [F(760, { items: ['darkcoat', 'moustache'], p: 'point', e: 'angry' }), REAVIS(1200, { p: 'crossArms', e: 'neutral', f: -1 })] },
{ cue: 'arizonas attorney general takes him on in court', ...COURT({ sign: 'TERRITORY OF ARIZONA' }), cam: on(760, 520, 1.9, 1.7), figs: [F(760, { items: ['darkcoat', 'moustache'], p: 'explain', e: 'determined' })], fx: [name('ATTORNEY GENERAL', 'ARIZONA TERRITORY', 0.4)] },
{ cue: 'and in 1885 the case goes against him', ...COURT({}), cam: on(960, 400, 1.8, 1.6), w: [(g, t) => TF.gavel(g, 960, 420, 1.4, clamp(t / 0.6))], fx: [date('1885', 'RULED AGAINST', 0.3)] },
{ cue: 'the government stops checking his claim', ...OFF({}), cam: on(960, 560, 1.7, 1.55), figs: [CLERK(860, { p: [[0, 'holdFront'], [0.7, 'crossArms']], e: 'smirk' })], w: [(g) => RV.parchment(g, 1160, 560, 0.5, { stamp: 'HALTED', lines: 5 })] },
{ cue: 'so reavis needs something stronger than old paper', ...DESK({}), cam: push(1.1), figs: [REAVIS(0, { walk: [600, 1300, 0, 2.6], e: 'thinking' })] },
{ cue: 'he needs a living peralta', ...DESK({}), cam: on(1000, 460, 2.3, 2.1), w: [BIG(1000, 960, 2.4, 'pointUp', ['darkcoat', 'upstache'], 'bulge', {})] },
{ cue: 'years earlier on a train in california', ...CARR({}), cam: push(1.1), figs: [REAVIS(700, { p: 'sit', y: SEAT, s: 1.8, e: 'neutral' }), SOPHIA(1200, { p: 'sit', y: SEAT, s: 1.7, e: 'neutral', f: -1, items: ['bun', 'dress', 'apron'] })], fx: [date('1877', 'CALIFORNIA', 0.3)] },
{ cue: 'hed met a young woman named sophia', ...CARR({}), cam: on(1200, 520, 2.0, 1.8), figs: [SOPHIA(1200, { p: 'sit', y: SEAT, s: 1.7, e: 'smile', f: -1, items: ['bun', 'dress', 'apron'] })], fx: [name('SOPHIA', 'A YOUNG HOUSE SERVANT', 0.5, 600, 260)] },
{ cue: 'she works as a house servant on a ranch', ...RANCH({}), cam: push(1.1), figs: [SOPHIA(860, { p: [[0, 'reach'], [0.6, 'holdFront'], [1.2, 'reach']], e: 'neutral', items: ['bun', 'dress', 'apron'] })], w: [(g, t) => FG.washtub(g, 1080, GY, 1.0, t)] },
{ cue: 'now he tells the world she is the last of the peralta line', ...HALL({}), cam: push(1.1), figs: [REAVIS(700, { p: 'explain', e: 'smile' }), SOPHIA(1000, { p: 'stand', e: 'nervous' }), CLERK(1400, { p: 'holdFront', e: 'awe', f: -1 })] },
{ cue: 'the rightful heir to all of it', ...ROOM({}), cam: on(960, 520, 2.0, 1.8), figs: [SOPHIA(960, { p: 'stand', e: 'worried', items: ['bun', 'dress'] })], fx: [TXT('HEIR?', 0.6, 1300, 250, 60, RED)] },
{ cue: 'the papers he produces give her a whole life story', ...DESK({}), cam: on(960, 520, 2.3, 2.1), w: [(g) => RV.register(g, 960, 540, 1.1, { title: 'BAPTISMS', entry: 'SOFÍA, 1862' })] },
{ cue: 'born a twin in california in 1862', ...ROOM({}), cam: on(960, 600, 1.8, 1.6), w: [(g, t) => { FG.baby(g, 840, 600, 1.2, t, { col: INK }); FG.baby(g, 1080, 600, 1.2 * pop(t, 0.5), t, { col: INK }); }], fx: [TXT('1862', 0.3, 960, 230, 70, INK), TXT('THE STORY', 0.3, 960, 150, 36, GREY)] },
{ cue: 'her mother and her twin brother die soon after', ...ROOM({ window: false }), cam: on(960, 600, 1.8, 1.6), w: [(g, t) => { FG.baby(g, 840, 600, 1.2, t, { col: INK }); FADEOUT((g2) => FG.baby(g2, 1080, 600, 1.2, t, { col: INK }), 0.2)(g, t); }] },
{ cue: 'shes raised by other people', ...FARM({}), cam: push(1.1), figs: [KID(860, { p: 'stand', e: 'sad', items: ['bun', 'dress'] }), FARMER(1100, { p: 'holdFront', e: 'neutral', f: -1 }), WIFE(1300, { p: 'holdFront', e: 'smile', f: -1 })] },
{ cue: 'never knowing who she really is', ...FARM({}), cam: on(860, 560, 2.2, 2.0), figs: [KID(860, { p: 'think', e: 'confused', items: ['bun', 'dress'] })] },
{ cue: 'he sends her to a convent school', ...CLOIS({}), cam: push(1.1), figs: [SOPHIA(800, { p: 'stand', e: 'nervous' }), NUN(1200, { p: 'explain', e: 'smile', f: -1 })] },
{ cue: 'to learn the manners of a noblewoman', ...CLOIS({}), cam: on(960, 540, 1.8, 1.6), figs: [SOPHIA(820, { p: [[0, 'stand'], [0.5, 'crouch'], [1.0, 'stand'], [1.5, 'crouch']], e: 'worried' }), NUN(1160, { p: 'crouch', e: 'smile', f: -1 })] },
{ cue: 'then he marries her', ...CLOIS({}), cam: on(960, 540, 1.7, 1.55), figs: [REAVIS(800, { p: 'holdFront', e: 'smile' }), SOPHIA(1100, { p: 'holdFront', e: 'smile', f: -1 })], fx: [{ t: 'notifs', x: 960, y: 300, at: 0.3, out: 2, n: 5 }] },
{ cue: 'and in 1887 he files a new claim', ...OFF({}), cam: push(1.1), figs: [REAVIS(760, { p: 'reach', e: 'smirk' }), CLERK(1300, { p: 'holdFront', e: 'surprised', f: -1 })], w: [(g) => RV.docPile(g, 1060, 700, 0.6, 6)], fx: [date('1887', 'NEW CLAIM', 0.3)] },
{ cue: 'not in his own name this time', ...OFF({}), cam: on(960, 520, 2.4, 2.2), w: [(g) => RV.parchment(g, 960, 540, 0.9, { title: 'PETITION', lines: 7, erase: [0, -40], eraseText: 'SOFÍA' })] },
{ cue: 'sophia baroness of arizona', ...ROOM({}), cam: on(960, 520, 1.9, 1.7), figs: [SOPHIA(800, { p: 'stand', e: 'neutral', items: ['bun', 'dress'] })], fx: [TXT('BARONESS', 0.4, 1350, 260, 70, INK), TXT('OF ARIZONA', 0.7, 1350, 340, 60, RED)] },
{ cue: 'there are even photographs of sophia', ...MESA({}), cam: push(1.1), figs: [SOPHIA(820, { p: 'stand', e: 'neutral' })], w: [(g) => RV.marker(g, 1060, GY, 1.1), (g) => DM.tripod(g, 1500, GY, 1.0)], fx: [FLASH('#ffffff', 0.6, 0.3)] },
{ cue: 'the monument he says marks where the barony begins', ...MESA({}), cam: on(1000, 560, 1.9, 1.7), w: [(g) => RV.marker(g, 1060, GY, 1.3)], figs: [SOPHIA(860, { p: 'point', e: 'neutral' })] },
{ cue: 'youre wondering did she know', ...ROOM({}), cam: on(960, 440, 2.4, 2.2), w: [BIG(960, 960, 2.4, 'stand', ['bun', 'dress'], 'calm', {})] },
{ cue: 'the records dont tell us', ...ARCH({}), cam: on(960, 540, 2.0, 1.8), w: [(g) => RV.register(g, 960, 540, 1.0, { title: 'RECORDS' })], fx: [TXT('?', 0.4, 1080, 520, 120, RED)] },
{ cue: 'heres what nobody saw coming', ...ROOM({}), cam: push(1.1), figs: [NARR(800, { p: 'explain', e: 'smirk' })] },
{ cue: 'with a baroness at his side the whole thing gets bigger', ...MAD({}), cam: { z: [1.4, 1.1], x: [0, 0], y: [0, 0] }, figs: [NOBLE(860, { p: 'wave', e: 'joy' }), SOPHIA(1080, { p: 'wave', e: 'smile', items: ['bun', 'dress'] }), F(400, { items: ['bowler'], p: 'cheer', e: 'happy' }), F(1500, { items: ['tophat'], p: 'cheer', e: 'happy', f: -1 })] },
// ========================= CH4 ROYALTY IN MADRID
{ cue: 'the silver millionaire john mackay', ...HALL({}), cam: push(1.08), figs: [MACKAY(1100, { p: 'crossArms', e: 'smile', f: -1 })], fx: [name('JOHN MACKAY', 'SILVER MILLIONAIRE', 0.4, 560, 260)] },
{ cue: 'one of the richest men in america', ...HALL({}), cam: on(1100, 560, 1.7, 1.55), figs: [MACKAY(1100, { p: 'holdFront', e: 'happy', f: -1 })], w: [(g) => DM.moneySack(g, 1300, GY - 40, 1.2, '$'), (g) => DM.moneySack(g, 1460, GY - 40, 1.0, '$')] },
{ cue: 'pays reavis five hundred dollars a month', ...HALL({}), cam: on(960, 560, 1.8, 1.6), figs: [MACKAY(1180, { p: 'reach', e: 'smile', f: -1 }), REAVIS(760, { p: 'reach', e: 'happy' })], w: [(g, t) => DE.envelope(g, 970, 580, 0.6 * pop(t, 0.3), '$500')], fx: [TXT('$500 A MONTH', 0.6, 960, 220, 60, RED)] },
{ cue: 'to keep searching the archives in spain', ...ARCH({}), cam: pan(500, 1400, 480, 1.4), figs: [REAVIS(900, { p: 'reach', e: 'thinking' })] },
{ cue: 'so the baron and baroness sail for europe', ...SEA({}), cam: pan(700, 1200, 540, 1.3), w: [(g, t) => FK.ship(g, lerp(700, 1300, t / 4), 660, 1.6, t)] },
{ cue: 'in spain theyre treated like nobility', ...MAD({}), cam: push(1.12), figs: [NOBLE(860, { p: 'wave', e: 'smile' }), SOPHIA(1060, { p: 'wave', e: 'smile', items: ['bun', 'dress'] }), F(500, { items: ['bowler'], p: 'crouch', e: 'happy' }), F(1400, { items: ['strawhat'], p: 'crouch', e: 'awe', f: -1 })] },
{ cue: 'at home in arizona he lives in a mansion', ...AZL({}), cam: { z: [1.3, 1.0], x: [0, 0], y: [-60, 0] }, figs: [F(0, { items: ['strawhat'], walk: [300, 700, 0, 3], e: 'awe', s: 1.6 })] },
{ cue: 'built on the spot he says the first baron once lived', ...AZL({ gate: 1 }), cam: push(1.12), w: [(g, t) => FK.carriage(g, lerp(1700, 1000, t / 3), 760, 1.2, t)] },
{ cue: 'he calls it arizola', ...AZL({ gate: 1 }), cam: on(960, 520, 1.5, 1.4), figs: [NOBLE(960, { p: 'wave', e: 'joy', s: 1.6 })], fx: [TXT('ARIZOLA', 0.4, 960, 150, 80, INK)] },
{ cue: 'investors line up', ...HALL({}), cam: pan(400, 1500, 540, 1.35), figs: [TOPHAT(400, { p: 'holdFront', e: 'happy' }), F(640, { items: ['bowler', 'darkcoat'], p: 'holdFront', e: 'happy' }), TOPHAT(880, { p: 'holdFront', e: 'smile' }), F(1120, { items: ['tophat', 'darkcoat', 'beard'], p: 'holdFront', e: 'happy' }), REAVIS(1500, { p: 'reach', e: 'joy', f: -1 })] },
{ cue: 'companies are formed', ...DESK({}), cam: on(960, 540, 2.2, 2.0), w: [(g, t) => { for (let i = 0; i < 3; i++) DM.shareCert(g, 700 + i * 260, 540, 0.8 * pop(t, i * 0.3), -0.1 + i * 0.1, { name: 'BARONY CO.' }); }] },
{ cue: 'lawyers sign on', ...DESK({}), cam: on(960, 560, 1.7, 1.55), figs: [F(760, { items: ['darkcoat', 'glasses', 'tie'], p: 'reach', e: 'smile' }), F(1160, { items: ['darkcoat', 'tie', 'moustache'], p: 'reach', e: 'smile', f: -1 })] },
{ cue: 'everyone wants a slice of a barony', ...MESA({}), cam: push(1.05), w: [(g, t) => { RV.claimMap(g, 960, 520, 0.8, { k: 1, fill: 1, labels: false }); g.save(); g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < 5; i++) { const a = i * 1.25 + t * 0.2; g.beginPath(); g.moveTo(1000, 560); g.lineTo(1000 + Math.cos(a) * 300 * clamp(t), 560 + Math.sin(a) * 200 * clamp(t)); g.stroke(); } g.restore(); }] },
{ cue: 'but in 1889 arizonas surveyor general royal johnson', ...OFF({}), cam: push(1.1), figs: [JOHNSON(960, { p: 'sit', y: SEAT, s: 1.8, e: 'thinking' })], w: [TABLE(960, 760, 680), (g) => RV.docPile(g, 1180, 680, 0.6, 7)], fx: [name('ROYAL JOHNSON', 'SURVEYOR GENERAL, 1889', 0.5)] },
{ cue: 'reads the papers closely', ...OFF({}), cam: on(960, 520, 2.4, 2.1), w: [(g, t) => { RV.decree(g, 960, 540, 0.9, {}); TF.magnifier(g, 860 + Math.sin(t) * 80, 480, 1.4, 0.6); }] },
{ cue: 'his report calls the grant a fraud', ...OFF({}), cam: on(960, 560, 1.9, 1.7), figs: [JOHNSON(780, { p: 'point', e: 'angry' })], w: [(g) => RV.parchment(g, 1120, 560, 0.6, { title: 'REPORT', lines: 6, stamp: 'FRAUD' })] },
{ cue: 'no kings signature', ...OFF({ sign: false }), cam: on(960, 540, 2.6, 2.4), w: [(g) => { RV.decree(g, 960, 540, 1.0, { sig: false }); TF.magnifier(g, 860, 660, 1.3, 0.6); }], fx: [TXT('NO KING\'S SIGNATURE', 0.2, 960, 980, 50, RED)] },
{ cue: 'spelling mistakes no royal clerk would make', ...OFF({ sign: false }), cam: on(960, 540, 2.6, 2.4), w: [(g, t) => { RV.decree(g, 960, 540, 1.0, {}); g.save(); g.strokeStyle = RED; g.lineWidth = 7; g.beginPath(); g.ellipse(900, 520, 110, 26, 0, 0, Math.PI * 2 * clamp(t / 0.8)); g.stroke(); g.restore(); }], fx: [TXT('MISSPELLED', 0.4, 960, 980, 50, RED)] },
{ cue: 'modern paper', ...OFF({ sign: false }), cam: on(960, 540, 2.6, 2.4), w: [(g) => RV.decree(g, 960, 540, 1.0, { col: '#fbf6ea' })], fx: [TXT('MODERN PAPER', 0.2, 960, 980, 50, RED)] },
{ cue: 'writing from modern pens', ...OFF({ sign: false }), cam: on(960, 540, 1.8, 1.6), w: [(g, t) => RV.nibs(g, 960, 520, 1.3, clamp(t / 0.6))] },
{ cue: 'most men would run', ...DESK({}), cam: on(900, 480, 2.0, 1.8), figs: [REAVIS(0, { walk: [700, 1200, 0, 1.5], e: 'scared' })] },
{ cue: 'reavis does the opposite', ...DESK({}), cam: on(900, 440, 2.4, 2.2), w: [BIG(900, 960, 2.4, 'crossArms', ['darkcoat', 'upstache'], 'grin', {})] },
{ cue: 'he sues the united states government for eleven million dollars', ...DESK({}), cam: on(960, 540, 1.8, 1.6), figs: [REAVIS(720, { p: 'point', e: 'smirk' }), CLERK(1260, { p: 'handsOnHead', e: 'shocked', f: -1 })], w: [(g, t) => RV.lawsuit(g, 990, 560, 0.6 * pop(t, 0.6), {})], fx: [{ t: 'counter', from: 0, to: 11000000, at: 1.0, dur: 1.6, pre: '$', x: 960, y: 120 }] },
{ cue: 'and in 1893 in santa fe', ...HALL({ sign: 'SANTA FE' }), cam: push(1.08), figs: [REAVIS(0, { walk: [500, 800, 0, 2], e: 'smirk' })], fx: [date('1893', 'SANTA FE', 0.3)] },
{ cue: 'he files his final claim', ...HALL({}), cam: on(960, 560, 1.6, 1.45), figs: [REAVIS(760, { p: 'reach', e: 'smirk' }), CLERK(1200, { p: 'holdFront', e: 'worried', f: -1 })] },
{ cue: 'his documents cover three large tables', ...HALL({}), cam: { z: [1.5, 1.0], x: [0, 0], y: [80, 0] }, w: [(g, t) => RV.docTables(g, GY, 1, clamp(t / 2.2))], figs: [CLERK(1750, { p: 'handsOnHead', e: 'shocked', f: -1 })] },
{ cue: 'so the government stops arguing about the papers', ...OFF({}), cam: push(1.1), figs: [JOHNSON(760, { p: 'crossArms', e: 'determined' }), CLERK(1160, { p: 'point', e: 'determined', f: -1 })] },
{ cue: 'and decides to check the archives for itself', ...ARCH({}), cam: push(1.12, 0, -30), figs: [ARCHI(960, { p: 'holdFront', e: 'thinking' })] },
{ cue: 'it sends a lawyer who can read old spanish', ...STREET({}), cam: push(1.1), figs: [MP(0, { walk: [500, 960, 0, 2.2], e: 'determined', prop: 'clipboard' })] },
{ cue: 'better than the baron can', ...SEA({}), cam: on(960, 560, 1.6, 1.45), w: [(g, t) => FK.ship(g, lerp(800, 1100, t / 3), 680, 1.8, t)] },
// ========================= CH5 THE INK THAT TALKED
{ cue: 'his name is severo mallet-prevost', ...ARCH({}), cam: push(1.08), figs: [MP(960, { p: 'holdFront', e: 'thinking' })], fx: [name('SEVERO MALLET-PREVOST', 'U.S. GOVERNMENT LAWYER', 0.4)] },
{ cue: 'he goes to the archives in mexico then spain', ...ARCH({}), cam: pan(400, 1500, 480, 1.4), figs: [MP(0, { walk: [300, 1500, 0, 3], e: 'determined' })], fx: [date('1894', 'MEXICO · SPAIN', 0.3)] },
{ cue: 'and opens the same bundles reavis opened', ...ARCH({}), cam: on(960, 540, 1.9, 1.7), figs: [MP(800, { p: 'reach', e: 'thinking' })], w: [TABLE(1100, 600, 680), (g) => RV.docPile(g, 1100, 680, 0.6, 6)] },
{ cue: 'in bundles from the 1700s', ...ARCH({}), cam: on(960, 520, 2.3, 2.1), w: [(g) => { for (let i = 0; i < 3; i++) RV.parchment(g, 760 + i * 200, 540, 0.6, { rot: -0.1 + i * 0.1, lines: 7 }); }], fx: [TXT('1700s', 0.3, 960, 180, 60, INK)] },
{ cue: 'he finds pages that were glued in recently', ...ARCH({}), cam: on(960, 520, 2.6, 2.3), w: [(g, t) => RV.parchment(g, 960, 540, 1.0, { lines: 8, glue: clamp(t / 1.2), rot: -0.03 })], fx: [TXT('GLUED IN', 0.8, 1380, 260, 60, RED)] },
{ cue: 'he finds the peralta name written over spots', ...ARCH({}), cam: on(960, 520, 2.6, 2.3), w: [(g) => { RV.parchment(g, 960, 540, 1.0, { lines: 8, erase: [0, -20], eraseText: 'PERALTA' }); TF.magnifier(g, 1000, 560, 1.6, 0.6); }] },
{ cue: 'where other words were scraped away', ...ARCH({}), cam: on(960, 520, 3.2, 2.9), w: [(g) => RV.parchment(g, 960, 540, 1.0, { lines: 8, erase: [0, -20], eraseText: 'PERALTA' })], fx: [TXT('SCRAPED', 0.4, 960, 300, 50, RED)] },
{ cue: 'he finds royal seals that were never pressed', ...ARCH({}), cam: on(1060, 620, 2.6, 2.3), w: [(g) => RV.parchment(g, 960, 540, 1.0, { lines: 8, seal: 'glued', peel: 0 })] },
{ cue: 'they were glued on', ...ARCH({}), cam: on(1060, 640, 2.8, 2.5), w: [(g, t) => RV.parchment(g, 960, 540, 1.0, { lines: 8, seal: 'glued', peel: clamp(t / 1.0), ribbon: true })], fx: [TXT('GLUED ON', 0.6, 1060, 300, 60, RED)] },
{ cue: 'and then theres the ink', ...ARCH({}), cam: on(960, 520, 2.4, 2.2), w: [(g) => { RV.inkpot(g, 960, 640, 1.6); RV.quill(g, 1000, 560, 1.0, -0.4); }] },
{ cue: 'pages that claim to be from the 1700s', ...ARCH({}), cam: on(960, 540, 2.2, 2.0), w: [(g) => RV.decree(g, 960, 540, 0.9, {})] },
{ cue: 'were written with steel-nibbed pens', ...ARCH({}), cam: on(960, 520, 1.8, 1.6), w: [(g, t) => RV.nibs(g, 960, 520, 1.3, clamp(t / 0.6))] },
{ cue: 'which werent common until the 1800s', ...ARCH({}), cam: on(1160, 520, 2.4, 2.2), w: [(g) => RV.nibs(g, 960, 520, 1.3, 1)], fx: [TXT('NOT IN THE 1700s', 0.4, 700, 300, 54, RED)] },
{ cue: 'one even uses a spanish word that doesnt exist', ...ARCH({}), cam: on(960, 520, 2.4, 2.2), w: [(g) => RV.parchment(g, 960, 540, 1.0, { lines: 8, erase: [0, 0], eraseText: 'TANACIÓN' })], fx: [TXT('NOT A WORD', 0.6, 960, 240, 54, RED)] },
{ cue: 'and some of the paper reportedly', ...ARCH({}), cam: on(960, 520, 2.0, 1.8), figs: [MP(760, { p: 'holdFront', e: 'surprised' })], w: [(g, t) => { RV.lantern(g, 1260, 420, 1.0, t); RV.parchment(g, 1060, 520, 0.6, { lines: 6, col: '#fbf6e6' }); }] },
{ cue: 'carries the watermark of a mill in wisconsin', ...ARCH({}), cam: on(960, 540, 2.5, 2.3), w: [(g, t) => { RV.parchment(g, 960, 540, 1.0, { lines: 0, sig: false, col: '#fff8e4' }); g.save(); g.globalAlpha = 0.25 + 0.35 * clamp(t / 1); g.font = '900 54px Nunito'; g.textAlign = 'center'; g.fillStyle = '#8a7a5a'; g.fillText('WISCONSIN', 960, 560); g.restore(); }], fx: [TXT('REPORTEDLY', 0.6, 960, 860, 40, GREY)] },
{ cue: 'in seville an archivist notices a folded page', ...ARCH({}), cam: push(1.1), figs: [ARCHI(960, { p: 'holdFront', e: 'thinking' })], w: [(g) => RV.parchment(g, 1080, 520, 0.4, { lines: 4, fold: true })], fx: [date('SEVILLE', '1894', 0.3)] },
{ cue: 'it has no number', ...ARCH({}), cam: on(960, 520, 2.5, 2.3), w: [(g) => RV.parchment(g, 960, 540, 0.9, { lines: 8, fold: true })], fx: [TXT('NO NUMBER', 0.3, 960, 980, 56, RED)] },
{ cue: 'it shouldnt be there', ...ARCH({}), cam: on(960, 460, 2.4, 2.2), w: [BIG(960, 960, 2.4, 'holdFront', ['glasses', 'beard'], 'bulge', {})] },
{ cue: 'a warrant goes out', ...MAD({}), cam: push(1.1), figs: [F(0, { items: ['tricorn', 'darkcoat'], walk: [400, 900, 0, 2], e: 'determined' }), F(0, { items: ['tricorn', 'darkcoat'], walk: [200, 700, 0, 2], e: 'determined' })] },
{ cue: 'and reavis leaves spain before they can arrest him', ...SEA({}), cam: pan(800, 1300, 540, 1.3), w: [(g, t) => FK.ship(g, lerp(900, 1600, t / 3), 660, 1.6, t)] },
{ cue: 'in guadalajara the archivist tells an american judge', ...ARCH({}), cam: push(1.1), figs: [ARCHI(760, { p: 'explain', e: 'determined' }), JUDGE(1180, { p: 'holdFront', e: 'surprised', f: -1 })], fx: [date('GUADALAJARA', 'THE ARCHIVE', 0.3)] },
{ cue: 'the heart of the whole claim', ...ARCH({}), cam: on(960, 520, 2.3, 2.1), w: [(g) => RV.decree(g, 960, 540, 1.0, {})], fx: [TXT('THE 1748 DECREE', 0.3, 960, 1000, 54, INK)] },
{ cue: 'isnt in the archive at all', ...ARCH({}), cam: on(960, 520, 1.8, 1.6), figs: [ARCHI(960, { p: 'shrug', e: 'confused' })], w: [FADEOUT((g) => RV.decree(g, 1260, 480, 0.5, {}), 0.2)], fx: [TXT('NOT THERE', 0.8, 960, 180, 70, RED)] },
{ cue: 'june 1895 santa fe', ...COURT({ sign: 'COURT OF PRIVATE LAND CLAIMS' }), cam: { z: [1.3, 1.05], x: [0, 0], y: [-60, 0] }, figs: [JUDGE(760, { p: 'sit', y: SEAT - 140, s: 1.5 }), JUDGE(960, { p: 'sit', y: SEAT - 140, s: 1.5, items: ['darkcoat', 'beard'] }), JUDGE(1160, { p: 'sit', y: SEAT - 140, s: 1.5, items: ['darkcoat', 'moustache'] })], fx: [date('JUNE 1895', 'SANTA FE', 0.3)] },
{ cue: 'the court of private land claims', ...COURT({ sign: 'COURT OF PRIVATE LAND CLAIMS' }), cam: on(960, 420, 1.6, 1.45), figs: [JUDGE(760, { p: 'sit', y: SEAT - 140, s: 1.5 }), JUDGE(960, { p: 'sit', y: SEAT - 140, s: 1.5, items: ['darkcoat', 'beard'] }), JUDGE(1160, { p: 'sit', y: SEAT - 140, s: 1.5, items: ['darkcoat', 'moustache'] })] },
{ cue: 'reavis takes the stand in his own defence', ...COURT({}), cam: push(1.1, 200), figs: [REAVIS(1200, { p: 'explain', e: 'determined', f: -1 })] },
{ cue: 'for days', ...COURT({}), cam: on(1200, 480, 1.9, 1.7), figs: [REAVIS(1200, { p: [[0, 'explain'], [0.6, 'pointUp'], [1.2, 'explain'], [1.8, 'shrug']], e: 'smile', f: -1 })], w: [(g, t) => FG.clock(g, 1500, 300, 60, t, 8)] },
{ cue: 'giving long wandering answers', ...COURT({}), cam: on(960, 420, 1.8, 1.6), figs: [JUDGE(760, { p: 'sit', y: SEAT - 140, s: 1.5, e: 'sleepy' }), JUDGE(960, { p: 'sit', y: SEAT - 140, s: 1.5, items: ['darkcoat', 'beard'], e: 'sleepy' }), JUDGE(1160, { p: 'sit', y: SEAT - 140, s: 1.5, items: ['darkcoat', 'moustache'], e: 'confused' })] },
{ cue: 'then a priest testifies', ...COURT({}), cam: push(1.1, 200), figs: [PRIEST(1200, { p: 'explain', e: 'determined', f: -1 })], fx: [name('A PRIEST', 'SAN BERNARDINO', 0.4, 560, 260)] },
{ cue: 'the baptism record that made sophia a peralta', ...COURT({}), cam: on(960, 540, 2.3, 2.1), w: [(g) => RV.register(g, 960, 540, 1.1, { title: 'BAPTISMS', entry: 'SOFÍA, 1862' })] },
{ cue: 'was forged', ...COURT({}), cam: on(960, 540, 2.3, 2.1), w: [(g, t) => RV.register(g, 960, 540, 1.1, { title: 'BAPTISMS', entry: 'SOFÍA, 1862', forged: t > 0.3 })], fx: [FLASH('#ffffff', 0.5, 0.25)] },
{ cue: 'on june 28th 1895 the court rules', ...COURT({ sign: 'COURT OF PRIVATE LAND CLAIMS' }), cam: on(960, 420, 1.7, 1.5), figs: [JUDGE(960, { p: 'sit', y: SEAT - 140, s: 1.5, items: ['darkcoat', 'beard'], e: 'determined' })], w: [(g, t) => TF.gavel(g, 1200, 480, 1.2, clamp((t - 1.2) / 0.5))], fx: [date('JUNE 28, 1895', 'THE RULING', 0.3)] },
{ cue: 'the claim is in its words', ...COURT({}), cam: on(960, 540, 2.2, 2.0), w: [(g) => RV.parchment(g, 960, 540, 1.0, { title: 'OPINION', lines: 8, col: '#fbf6e6' })] },
{ cue: 'wholly fictitious and fraudulent', ...COURT({}), cam: on(960, 540, 2.2, 2.0), w: [(g) => RV.parchment(g, 960, 540, 1.0, { title: 'OPINION', lines: 8, col: '#fbf6e6' })], fx: [TXT('"WHOLLY FICTITIOUS', 0.2, 960, 420, 64, INK), TXT('AND FRAUDULENT"', 0.8, 960, 520, 64, RED)] },
{ cue: 'think about what that means', ...ROOM({}), cam: push(1.1), figs: [NARR(820, { p: 'think', e: 'thinking' })] },
{ cue: 'the first baron', ...ARCH({}), cam: on(960, 480, 2.0, 1.8), w: [FADEOUT((g) => RV.portrait(g, 960, 480, 1.3))], fx: [TXT('FAKE', 0.6, 960, 480, 120, RED)] },
{ cue: 'the royal decree of 1748', ...ARCH({}), cam: on(960, 520, 2.2, 2.0), w: [FADEOUT((g) => RV.decree(g, 960, 540, 1.0, {}))], fx: [TXT('FAKE', 0.6, 960, 520, 120, RED)] },
{ cue: 'the noble family tree', ...DESK({}), cam: on(960, 520, 2.0, 1.8), w: [FADEOUT((g) => FG.familyTree(g, 960, 540, 1.1, 1))], fx: [TXT('FAKE', 0.5, 960, 520, 120, RED)] },
{ cue: 'even the baronesss own birth record', ...COURT({}), cam: on(960, 540, 2.2, 2.0), w: [FADEOUT((g) => RV.register(g, 960, 540, 1.1, { title: 'BAPTISMS', entry: 'SOFÍA, 1862' }), 0.6)], fx: [TXT('FAKE', 0.9, 960, 540, 120, RED)] },
{ cue: 'none of it was real', ...DESK({}), cam: on(900, 440, 2.4, 2.2), w: [BIG(900, 960, 2.4, 'crossArms', ['redcoat', 'ruff', 'upstache'], 'bulge', { sweat: true })] },
{ cue: 'every one of those pages was a forgery', ...DESK({}), cam: { z: [1.5, 1.0], x: [0, 0], y: [0, 0] }, figs: [REAVIS(700, { p: 'sit', y: SEAT, s: 1.8, e: 'smirk' })], w: [TABLE(900, 900, 680), (g, t) => { RV.docPile(g, 1000, 680, 0.7, 10); RV.quill(g, 820 + Math.sin(t * 9) * 8, 650, 0.55, -0.7); RV.inkpot(g, 1200, 676, 0.6); }], fx: [TXT('FORGED', 0.6, 960, 200, 80, RED)] },
{ cue: 'everyone believed the papers because they looked old', ...HALL({}), cam: pan(500, 1400, 540, 1.3), figs: [CLERK(500, { p: 'holdFront', e: 'smile' }), TOPHAT(800, { p: 'holdFront', e: 'smile' }), MACKAY(1100, { p: 'holdFront', e: 'smile' }), F(1400, { items: ['tophat', 'darkcoat', 'beard'], p: 'holdFront', e: 'smile' })] },
{ cue: 'turns out that was the one thing he was best at', ...DESK({}), cam: on(960, 540, 2.5, 2.3), w: [(g, t) => { RV.parchment(g, 960, 540, 1.0, { title: 'AÑO DE 1748', lines: Math.floor(clamp(t / 2) * 8), seal: false, sig: false }); RV.quill(g, 1100, 400 + clamp(t / 2) * 240, 1.1, -0.6); }] },
{ cue: 'and while all this was going on', ...STREET({}), cam: push(1.1), figs: [F(0, { items: ['slouch'], walk: [200, 700, 0, 2], e: 'happy' }), F(0, { items: ['bowler'], walk: [1700, 1200, 0, 2], e: 'happy', f: -1 })] },
{ cue: 'more than a hundred real people turned up', ...HALL({}), cam: { z: [1.0, 1.2], x: [0, 0], y: [0, 40] }, figs: [300, 520, 740, 960, 1180, 1400, 1620].map((x, i) => F(x, { items: [['slouch'], ['bowler'], ['strawhat'], ['bun', 'dress'], ['flatcap'], ['tophat'], ['slouch', 'beard']][i], p: i % 2 ? 'cheer' : 'holdFront', e: 'happy', f: i < 3 ? 1 : -1, s: 1.8 })), fx: [{ t: 'counter', from: 0, to: 100, at: 0.5, dur: 1.4, post: '+', x: 960, y: 300 }] },
{ cue: 'claiming to be relatives of a miguel peralta', ...HALL({}), cam: on(960, 520, 1.8, 1.6), figs: [F(760, { items: ['slouch'], p: 'pointUp', e: 'happy' }), F(1160, { items: ['bun', 'dress'], p: 'holdFront', e: 'smile', f: -1 })], w: [(g) => FG.familyTree(g, 960, 300, 0.7, 1)] },
{ cue: 'hoping for their share of a fortune that never existed', ...HALL({}), cam: on(960, 560, 2.0, 1.8), w: [FADEOUT((g) => DM.moneySack(g, 960, 620, 1.4, '$'), 1.4)], figs: [F(760, { items: ['slouch'], p: 'reach', e: 'happy' }), F(1160, { items: ['bun', 'dress'], p: 'reach', e: 'happy', f: -1 })] },
{ cue: 'at least thats how one account tells it', ...ROOM({}), cam: push(1.1), figs: [NARR(820, { p: 'shrug', e: 'smirk' })], fx: [TXT('ONE ACCOUNT', 0.5, 1320, 260, 50, GREY)] },
// ========================= AFTERMATH
{ cue: 'reavis is arrested and charged with fraud', ...STREET({}), cam: on(960, 540, 1.7, 1.55), figs: [REAVIS(860, { p: 'sad', e: 'sad' }), MARSHAL(1160, { p: 'reach', e: 'determined', f: -1 })], w: [(g, t) => RV.handcuffs(g, 990, 620, 0.6 * pop(t, 0.8))] },
{ cue: 'at his trial in 1896', ...COURT({}), cam: push(1.08), figs: [REAVIS(700, { p: 'sit', y: SEAT, s: 1.8, e: 'worried' })], fx: [date('1896', 'CRIMINAL TRIAL', 0.3)] },
{ cue: 'two men who had backed up his story', ...COURT({}), cam: on(1200, 520, 1.8, 1.6), figs: [F(1100, { items: ['slouch'], p: 'sad', e: 'nervous', f: -1, sweat: 1 }), F(1360, { items: ['bowler'], p: 'facepalm', e: 'nervous', f: -1 })] },
{ cue: 'admit they lied under oath', ...COURT({}), cam: on(1200, 460, 2.3, 2.1), w: [BIG(1200, 960, 2.4, 'facepalm', ['slouch'], 'bulge', { f: -1, sweat: true })], fx: [TXT('THEY LIED', 0.6, 700, 260, 64, RED)] },
{ cue: 'hes found guilty', ...COURT({}), cam: on(960, 420, 1.8, 1.6), w: [(g, t) => TF.gavel(g, 960, 440, 1.4, clamp(t / 0.5))], fx: [TXT('GUILTY', 0.5, 960, 200, 90, RED)] },
{ cue: 'two years in prison and a five thousand dollar fine', ...CELL({}), cam: push(1.1), figs: [REAVIS(960, { p: 'sad', e: 'sad' })], fx: [TXT('2 YEARS + $5,000', 0.5, 960, 180, 60, INK)] },
{ cue: 'he serves his time', ...CELL({}), cam: on(960, 520, 1.7, 1.55), figs: [REAVIS(960, { p: 'sit', y: SEAT, s: 1.8, e: 'sad' })], fx: [TXT('1896-1898', 0.4, 1400, 240, 50, GREY)] },
{ cue: 'when he gets out he writes his life story', ...ROOM({}), cam: on(960, 560, 1.7, 1.55), figs: [OLDR(820, { p: 'sit', y: SEAT, s: 1.8, e: 'thinking' })], w: [TABLE(960, 700, 680), (g, t) => { RV.parchment(g, 1060, 640, 0.3, { lines: 4, sig: false }); RV.quill(g, 1080 + Math.sin(t * 9) * 8, 630, 0.5, -0.7); }] },
{ cue: 'for a san francisco newspaper', ...STREET({}), cam: on(960, 540, 2.2, 2.0), w: [(g, t) => DM.paper(g, 960, 540, 1.0 * pop(t, 0.1), 0.02, 'THE BARON\'S STORY')], fx: [date('1900', 'SAN FRANCISCO CALL', 0.3)] },
{ cue: 'nobody invests again', ...HALL({}), cam: push(1.1), figs: [OLDR(800, { p: 'reach', e: 'sad' }), TOPHAT(1200, { p: 'crossArms', e: 'angry', f: -1 })] },
{ cue: 'his rich backers disappear', ...HALL({}), cam: on(960, 540, 1.5, 1.4), figs: [OLDR(960, { p: 'sad', e: 'sad' }), TOPHAT(0, { walk: [1300, 1900, 0, 1.5], e: 'smirk' }), MACKAY(0, { walk: [600, 0, 0, 1.5], e: 'neutral', f: -1 })] },
{ cue: 'sophia files for divorce in 1902', ...ROOM({}), cam: on(960, 540, 1.7, 1.55), figs: [SOPHIA(1100, { p: 'holdFront', e: 'determined', f: -1 }), OLDR(760, { p: 'sad', e: 'sad' })], fx: [date('1902', 'DIVORCE', 0.3)] },
{ cue: 'by 1913 hes living in a poorhouse in los angeles', ...WARD({}), cam: push(1.1), figs: [OLDR(960, { p: 'sit', y: SEAT, s: 1.8, e: 'sad' })], fx: [date('1913', 'LOS ANGELES', 0.3)] },
{ cue: 'the next year he dies in denver', ...SNOW({}), cam: push(1.1), figs: [F(0, { items: ['bowler', 'darkcoat'], walk: [400, 900, 0, 3], e: 'sad', s: 1.6 })], fx: [date('1914', 'DENVER', 0.3)] },
{ cue: 'if you like history that sounds made up', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'explain', e: 'smile' })] },
{ cue: 'subscribe', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'point', e: 'happy' })], fx: [{ t: 'subscribe', at: 0.2, press: 1.2, x: 1260, y: 540 }] },
{ cue: 'there are plenty more stories like this one coming', ...ROOM({}), cam: push(1.08), figs: [NARR(700, { p: 'cheer', e: 'happy' })], fx: [{ t: 'logo', at: 0.3, x: 1260, y: 540, s: 1.0 }] },
// ========================= END
{ cue: 'he once claimed nearly twelve million acres', ...MESA({}), cam: STILL, w: [(g) => RV.claimMap(g, 960, 500, 0.8, { k: 1, fill: 1, labels: false })], fx: [TXT('12,000,000 ACRES', 0.6, 960, 940, 54, INK)] },
{ cue: 'he was buried in a paupers grave', ...HILL({}), cam: { z: [1.0, 1.4], x: [0, 0], y: [0, 120] }, w: [(g) => { g.save(); g.fillStyle = '#9a7a52'; g.beginPath(); g.ellipse(960, GY + 6, 120, 22, 0, 0, Math.PI * 2); g.fill(); g.restore(); seg(g, [[960, GY], [960, GY - 90]], 10, '#6d4424'); seg(g, [[920, GY - 60], [1000, GY - 60]], 10, '#6d4424'); }] },
{ cue: 'and if you want to see two drifters', ...MESA({}), cam: push(1.1), figs: [F(760, { items: ['slouch', 'beard'], p: 'crouch', e: 'smirk' }), F(1100, { items: ['slouch', 'moustache'], p: 'point', e: 'smirk', f: -1 })], w: [(g, t) => DM.anthill(g, 960, GY, 1.2, t)] },
{ cue: 'with a bag of diamonds', ...MESA({}), cam: on(960, 600, 2.0, 1.8), w: [(g, t) => { DM.sack(g, 960, 640, 1.4, 1); DM.gemPile(g, 960, 560, 1.2, 10, 3, t); }] },
{ cue: 'watch this one next', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'point', e: 'happy' })], fx: [TXT('WATCH NEXT ▶', 0.3, 1260, 300, 60, ACC)] },
];
const WC = (cam, d) => ({ t: 'fn', under: true, f: (g, t, info) => { const u = ease.inOut(t / info.dur); const c = { z: lerp(cam.z[0], cam.z[1], u), x: lerp(cam.x[0], cam.x[1], u), y: lerp(cam.y[0], cam.y[1], u) }; layer(g, c, 1, (g) => d(g, t, info)); } });
S.forEach((sp, i) => { const cam = sp.cam || STILL; const ws = (sp.w || []).map((d) => WC(cam, d)); const spec = { band: false, ...sp, cam, fx: [...ws, ...(sp.fx || [])] }; delete spec.w; delete spec.cue; shot('s' + String(i + 1).padStart(3, '0'), spec); });
