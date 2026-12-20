// all.js — hand-designed shots for "America's Worst Stage Act Sued Its Critics" (the Cherry Sisters of Iowa, 1893-1944; 16:9, lamp-lit, voice only).
// Each spec has a `cue` (the words that start the shot); engine/build_shots.py turns cues into shot times in story/shots.json.
// `w:` entries are world-space drawings drawn over the figures (they move with the camera); `fx:` entries are screen overlays.
// Scenes are reconstructions; no dialogue is invented. Thrown food is slapstick (bounces, splats); nobody is hurt. The sisters are drawn with dignity. No chapter cards.
import { ease, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, lerp, clamp } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';
import { shot, T } from '../lib/engine.js';
import * as FG from '../lib/fugates.js';
import * as DM from '../lib/diamonds.js';
import * as MC from '../lib/mccurdy.js';
import * as RV from '../lib/reavis.js';
import * as MU from '../lib/murrieta.js';
import * as CH from '../lib/cherry.js';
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
const EFFIE = (x, o = {}) => F(x, { items: ['gown', 'updo'], s: 1.95, ...o });
const ADDIE = (x, o = {}) => F(x, { items: ['gown2', 'updo'], s: 1.95, ...o });
const LIZZIE = (x, o = {}) => F(x, { items: ['gown4', 'bun'], s: 1.95, ...o });
const JESSIE = (x, o = {}) => F(x, { items: ['gown3', 'bun'], s: 1.8, ...o });
const ELLA = (x, o = {}) => F(x, { items: ['dress', 'bun', 'apron'], s: 1.95, ...o });
const OLDEFFIE = (x, o = {}) => F(x, { items: ['gownold', 'updogrey'], s: 1.85, ...o });
const OLDADDIE = (x, o = {}) => F(x, { items: ['gownold', 'updogrey', 'shawl'], s: 1.85, ...o });
const HECK = (x, o = {}) => F(x, { items: ['flatcap'], ...o });
const HECK2 = (x, o = {}) => F(x, { items: ['bowler', 'moustache'], ...o });
const COP = (x, o = {}) => F(x, { items: ['police', 'moustache'], ...o });
const REP = (x, o = {}) => F(x, { items: ['bowler', 'glasses'], ...o });
const EDITOR = (x, o = {}) => F(x, { items: ['tie', 'glasses', 'moustache'], ...o });
const LAWYER = (x, o = {}) => F(x, { items: ['darkcoat', 'tie', 'moustache'], ...o });
const MJUDGE = (x, o = {}) => F(x, { items: ['darkcoat', 'beard', 'glasses'], ...o });
const JUROR = (x, o = {}) => F(x, { items: ['bowler'], s: 1.7, ...o });
const HAMM = (x, o = {}) => F(x, { items: ['tophat', 'beard'], ...o });
const CRITIC = (x, o = {}) => F(x, { items: ['tophat', 'glasses', 'moustache'], ...o });
const HAMIL = (x, o = {}) => F(x, { items: ['tie', 'moustache', 'slick'], ...o });
const DEEMER = (x, o = {}) => F(x, { items: ['darkcoat', 'beard', 'glasses'], ...o });
const BRO = (x, o = {}) => F(x, { items: ['flatcap'], s: 1.9, ...o });
const BOY = (x, o = {}) => F(x, { items: ['flatcap'], s: 1.4, ...o });
const MANAGER = (x, o = {}) => F(x, { items: ['bowler', 'redvest', 'moustache'], ...o });
const STUDENT = (x, o = {}) => F(x, { items: ['hair', 'glasses'], ...o });
const NARR = (x, o = {}) => F(x, { items: ['scarf'], ...o });
const name = (n, r, at, x = 1420, y = 260) => ({ t: 'name', n, r, at, x, y });
const date = (s, sub, at = 0.2, x = 1560, y = 230) => ({ t: 'date', s, sub, at, x, y });
const fn = (f) => ({ t: 'fn', f });
const TXT = (s, at, x = 960, y = 150, size = 50, col = INK) => fn((g, t, info) => { const k = pop(t, R(info, at)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = 'round'; g.font = `900 ${size}px "Nunito"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = '#ffffff'; g.lineWidth = size * 0.22; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); });
const FLASH = (col = '#fff6d8', a = 0.9, d = 0.35) => fn((g, t) => { const k = 1 - clamp(t / d); if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha(col, a * k); g.fillRect(0, 0, 4000, 4000); g.restore(); });
// big readable figure (world space); mode 'sing' = closed happy eyes + open mouth
const BIG = (x, y, s, pose, items, mode, o = {}) => (g, t) => { const p = typeof pose === 'string' ? POSES[pose] : pose; FG.who(g, { x, y, s, pose: p, items, facing: o.f ?? 1, t, expr: 'neutral', shadow: false }, INK); FG.faceBig(g, x, y, s, p, mode, o.f ?? 1, { sweat: o.sweat, t, look: o.look, tears: o.tears }, INK); };
const SINGER = (x = 960, y = 1000, s = 2.4, mode = 'sing', o = {}) => BIG(x, y, s, o.pose || 'cheer', o.items || ['gown', 'updo'], mode, o);
// produce helpers (world space)
const TOSS = (kind, x0, y0, x1, y1, t0, t1, s = 1, hop = 200) => (g, t) => CH.throwArc(g, t, x0, y0, x1, y1, t0, t1, kind, s, hop);
const LYING = (list) => (g) => list.forEach(([k, x, y, s, r]) => CH.produce(g, x, y, s || 0.8, k, r || 0));
const BOUNCE = (kind, x0, x1, t0 = 0, d = 1.6, s = 0.8) => (g, t) => { const k = clamp((t - t0) / d); if (k <= 0) return; const x = lerp(x0, x1, k), y = GY - 30 - Math.abs(Math.sin(k * Math.PI * 3)) * 120 * (1 - k); CH.produce(g, x, y, s, kind, k * 10); };
const PAPER = (x, y, s, rot, head, mast) => { let H = head; if (typeof head === 'string' && head.length > 14) { const w = head.split(' '); let best = 1, bd = 1e9; for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < bd) { bd = d; best = i; } } H = [w.slice(0, best).join(' '), w.slice(best).join(' ')]; } const L = [].concat(H); const n = Math.max(...L.map(l => l.length)); const hs = Math.min(46, Math.floor(290 / (0.66 * n))); return (g) => DM.paper(g, x, y, s, rot, H, { mast, hs }); };
const TABLE = (x = 960, w = 1200, top = 640) => (g) => { rr(g, x - w / 2, top, w, 34, 6); g.fillStyle = WOOD; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); rr(g, x - w / 2 + 20, top + 34, w - 40, GY - top - 34 + 200, 4); g.fillStyle = '#8a5a32'; g.fill(); g.stroke(); };
// sets
const STAGE = (o = {}) => ({ set: 'opera', so: o, lamp: { x: 0.5, y: 0.45, falloff: 0.7 } });
const STALLS = (o = {}) => ({ set: 'stalls', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.65 } });
const DOOR = (o = {}) => ({ set: 'stagedoor', so: o, lamp: { x: 0.62, y: 0.3, falloff: 0.6 } });
const FARM = (o = {}) => ({ set: 'iowafarm', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.75 } });
const SUP = (o = {}) => ({ set: 'supreme', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.7 } });
const BWAY = (o = {}) => ({ set: 'bway', so: o, lamp: { x: 0.47, y: 0.45, falloff: 0.65 } });
const PARL = (o = {}) => ({ set: 'parlour', so: o, lamp: { x: 0.5, y: 0.35, falloff: 0.6 } });
const KITCH = (o = {}) => ({ set: 'kitchen', so: o, lamp: { x: 0.5, y: 0.35, falloff: 0.6 } });
const COURT = (o = {}) => ({ set: 'courtroom', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.55 } });
const DESK = (o = {}) => ({ set: 'office', so: o, lamp: { x: 0.25, y: 0.35, falloff: 0.5 } });
const TOWN = (o = {}) => ({ set: 'town', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.65 } });
const HOTEL = (o = {}) => ({ set: 'hotel', so: o, lamp: { x: 0.5, y: 0.35, falloff: 0.6 } });
const YARD = (o = {}) => ({ set: 'churchyard', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.7 } });
const STORE = (o = {}) => ({ set: 'gstore', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const ROOM = (o = {}) => ({ set: 'lamproom', so: o, lamp: { x: 0.5, y: 0.45 } });
const CLASS = (o = {}) => ({ set: 'library', so: o, lamp: { x: 0.5, y: 0.35, falloff: 0.6 } });
const TRAIN = (x0, x1, t0 = 0, t1 = 4, s = 1.2) => (g, t) => FG.train(g, lerp(x0, x1, clamp((t - t0) / (t1 - t0))), GY, s, t);
const PLAYBOOK = /*PB*/0;
const S = [
// ========================= COLD OPEN (= thumbnail): Dubuque, Iowa. 2-3 s cuts, a moving character in every shot.
{ cue: 'dubuque iowa', ...STAGE({ house: 1 }), cam: on(960, 560, 1.25, 1.12), figs: [EFFIE(960, { p: 'cheer', e: 'joy' })], w: [TOSS('cabbage', 300, 1200, 930, 470, 0.6, 1.8, 1.1, 260)], fx: [date('DUBUQUE, IOWA', '1890s', 0.2, 1560, 200)] },
{ cue: 'a woman in a frilly dress', ...STAGE({}), cam: on(960, 520, 1.9, 1.7), figs: [EFFIE(960, { p: [[0, 'explain'], [0.8, 'cheer']], e: 'joy' })] },
{ cue: 'is singing her heart out', ...STAGE({}), cam: on(960, 470, 2.6, 2.3), w: [SINGER(960, 1000, 2.4, 'sing')] },
{ cue: 'and a cabbage is flying', ...STAGE({ house: 1 }), cam: pan(500, 900, 600, 1.3), figs: [EFFIE(1150, { p: 'cheer', e: 'joy', f: -1 })], w: [TOSS('cabbage', 200, 1150, 1130, 480, 0.2, 2.0, 1.2, 300)] },
{ cue: 'straight at her head', ...STAGE({}), cam: on(960, 470, 2.4, 2.2), w: [SINGER(960, 1000, 2.4, 'sing'), TOSS('cabbage', 200, 700, 900, 470, 0, 1.6, 1.4, 60)] },
{ cue: 'she doesnt stop', ...STAGE({}), cam: on(960, 470, 2.4, 2.4), w: [SINGER(960, 1000, 2.4, 'sing'), TOSS('cabbage', 820, 440, 1700, 300, 0, 0.6, 1.4, 20)] },
{ cue: 'turnips bounce across the stage', ...STAGE({}), cam: on(960, 760, 1.8, 1.6), figs: [EFFIE(960, { p: 'cheer', e: 'joy' })], w: [BOUNCE('turnip', 200, 1700, 0, 2.0), BOUNCE('turnip', 1800, 500, 0.4, 1.8)] },
{ cue: 'then according to newspaper reports', ...STALLS({ full: 0.7 }), cam: push(1.12, 0, 40), figs: [HECK(760, { p: [[0, 'stand'], [0.6, 'ready'], [1.4, 'point']], e: 'smirk' }), HECK2(1260, { p: 'cheer', e: 'joy', f: -1 })] },
{ cue: 'something big and metal', ...STALLS({ full: 0.7 }), cam: on(900, 520, 1.6, 1.4), figs: [HECK(800, { p: [[0, 'ready'], [0.5, 'cheer']], e: 'joy' })], w: [(g, t) => { const k = clamp((t - 0.4) / 1.4); if (k <= 0 || k >= 1) return; CH.washBoiler(g, lerp(860, 1300, k), lerp(500, 200, k), 0.8, k * 6); }] },
{ cue: 'beside her', ...STAGE({}), cam: on(960, 620, 1.7, 1.5), figs: [EFFIE(840, { p: [[0, 'cheer'], [0.3, 'handsOnHead'], [0.8, 'cheer']], e: [[0, 'joy'], [0.3, 'surprised'], [0.8, 'joy']] })], w: [(g, t) => { const k = clamp(t / 0.35); CH.washBoiler(g, 1180, lerp(300, GY, ease.inOut(k)), 1.0, k < 1 ? k * 2 : 0.18); }], fx: [FLASH('#fff6d8', 0.4, 0.25)] },
{ cue: 'a tin wash boiler', ...STAGE({}), cam: on(1180, 760, 2.6, 2.3), figs: [EFFIE(880, { p: 'cheer', e: 'joy' })], w: [(g) => CH.washBoiler(g, 1180, GY, 1.0, 0.18)], fx: [TXT('A TIN WASH BOILER', 0.3, 960, 180, 64, INK)] },
{ cue: 'there are seven police officers', ...STALLS({ full: 0.6 }), cam: pan(500, 1400, 560, 1.25), figs: [COP(420, { p: 'crossArms', e: 'neutral' }), COP(700, { p: 'stand', e: 'worried' }), COP(980, { p: 'crossArms', e: 'confused' }), COP(1260, { p: 'stand', e: 'neutral', f: -1 }), COP(1540, { p: 'shrug', e: 'confused', f: -1 })], fx: [TXT('7 POLICE', 0.4, 960, 160, 70, RED)] },
{ cue: 'in this hall', ...STALLS({ full: 0.6 }), cam: on(960, 540, 1.7, 1.5), figs: [COP(960, { p: [[0, 'stand'], [0.3, 'crouch']], e: 'scared' })], w: [TOSS('turnip', 400, 700, 1600, 300, 0, 0.9, 0.8, 80)] },
{ cue: 'and somebody still sprays', ...STALLS({ full: 0.6 }), cam: on(1000, 300, 1.8, 1.6), figs: [HECK(1000, { p: [[0, 'stand'], [0.6, 'holdFront']], e: 'smirk', y: 300, s: 1.4 })], w: [(g) => CH.extinguisher(g, 1070, 230, 0.7, -0.6)] },
{ cue: 'a fire extinguisher', ...STALLS({ full: 0.6 }), cam: on(900, 380, 1.5, 1.4), figs: [HECK(1000, { p: 'holdFront', e: 'joy', y: 300, s: 1.4 })], w: [(g) => CH.extinguisher(g, 1070, 230, 0.7, -0.6), (g, t) => CH.spray(g, 1110, 170, 300, 700, t, clamp(t / 0.4))] },
{ cue: 'at the stage', ...STAGE({}), cam: on(960, 520, 1.6, 1.4), figs: [EFFIE(960, { p: 'cheer', e: 'joy' })], w: [(g, t) => CH.spray(g, 1900, 100, 1000, 400, t, 1)] },
{ cue: 'behind her', ...STAGE({}), cam: push(1.1, 0, 30), figs: [EFFIE(960, { p: 'cheer', e: 'joy' }), ADDIE(0, { walk: [200, 640, 0, 1.2], e: 'determined' }), JESSIE(0, { walk: [1800, 1300, 0, 1.2], e: 'determined', f: -1 })], w: [(g, t) => CH.spray(g, 1900, 100, 1000, 400, t, 0.7)] },
{ cue: 'her sisters keep going', ...STAGE({}), cam: on(960, 520, 1.35, 1.25), figs: [ADDIE(640, { p: 'cheer', e: 'joy' }), EFFIE(960, { p: 'cheer', e: 'joy' }), JESSIE(1280, { p: 'cheer', e: 'joy', f: -1 })], w: [BOUNCE('tomato', 1700, 300, 0.3, 1.6, 0.7)] },
{ cue: 'they finish the song', ...STAGE({ house: 1 }), cam: push(1.12, 0, 40), figs: [ADDIE(640, { p: [[0, 'cheer'], [1, 'kneel']], e: 'joy' }), EFFIE(960, { p: [[0, 'cheer'], [1, 'kneel']], e: 'joy' }), JESSIE(1280, { p: [[0, 'cheer'], [1, 'kneel']], e: 'joy' })] },
{ cue: 'youre thinking', ...STALLS({ full: 0.6 }), cam: on(960, 480, 2.1, 1.9), w: [BIG(960, 1000, 2.4, 'ready', ['flatcap'], 'bulge', {}), (g) => CH.produce(g, 1130, 520, 1.1, 'tomato')] },
{ cue: 'why dont they just walk off', ...STAGE({}), cam: on(960, 520, 1.6, 1.5), figs: [EFFIE(960, { p: [[0, 'cheer'], [1.2, 'explain']], e: 'joy' })], fx: [TXT('WHY NOT WALK OFF?', 0.4, 960, 170, 64, RED)] },
{ cue: 'heres the strange part', ...STAGE({}), cam: on(960, 470, 2.4, 2.1), w: [SINGER(960, 1000, 2.4, 'sing', { pose: 'explain' })] },
{ cue: 'they think theyre good', ...STAGE({}), cam: on(960, 460, 2.6, 2.5), w: [SINGER(960, 1000, 2.4, 'smile', { pose: 'crossArms' })], fx: [TXT('THEY THINK THEY\'RE GOOD', 0.4, 960, 940, 60, RED)] },
{ cue: 'and down in the front row', ...STALLS({ full: 0.8 }), cam: push(1.15, 0, 60), figs: [REP(960, { p: 'holdFront', e: 'thinking' }), HECK(640, { p: 'cheer', e: 'joy' }), HECK2(1300, { p: 'point', e: 'joy', f: -1 })] },
{ cue: 'a man is scribbling in a notebook', ...STALLS({}), cam: on(1000, 560, 2.6, 2.3), w: [(g, t) => CH.notebook(g, 1000, 560, 1.4, t)] },
{ cue: 'because what people write', ...STALLS({ full: 0.6 }), cam: on(900, 460, 2.2, 2.0), w: [BIG(900, 980, 2.4, 'holdFront', ['bowler', 'glasses'], 'calm', { look: 1 }), (g, t) => CH.notebook(g, 1180, 640, 0.8, t)] },
{ cue: 'is going to end up', ...STALLS({}), cam: on(1000, 560, 2.8, 2.5), w: [(g, t) => CH.notebook(g, 1000, 560, 1.4, t + 2)] },
{ cue: 'a state supreme court', ...SUP({}), cam: push(1.14, 0, -40), figs: [EFFIE(0, { walk: [400, 900, 0, 2.2], e: 'awe' })], fx: [FLASH('#ffffff', 0.6, 0.4)] },
{ cue: 'when the curtain drops', ...STAGE({ curtain: 0.2 }), cam: STILL, figs: [EFFIE(960, { p: [[0, 'kneel'], [0.6, 'stand']], e: 'happy' }), ADDIE(700, { walk: [700, 400, 0.4, 1.4], e: 'happy', f: -1 })], fx: [fn((g, t) => { const k = 0.62 * clamp(t / 1.2); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#b8423a"; g.fillRect(0, 0, 960 * k, 1080); g.fillRect(1920 - 960 * k, 0, 960 * k, 1080); g.restore(); })] },
{ cue: 'they run for the back door', ...DOOR({}), cam: pan(800, 1100, 560, 1.25), figs: [EFFIE(0, { walk: [900, 1400, 0, 1.6], e: 'scared' }), ADDIE(0, { walk: [700, 1250, 0.2, 1.8], e: 'scared' }), JESSIE(0, { walk: [500, 1100, 0.3, 1.9], e: 'scared' })] },
{ cue: 'eggs and stones fly after them', ...DOOR({}), cam: on(1100, 540, 1.5, 1.35), figs: [JESSIE(0, { walk: [900, 1400, 0, 1.6], e: 'scared' })], w: [TOSS('egg', 300, 400, 860, 500, 0, 0.6, 1, 40), (g, t) => { if (t > 0.6) CH.splat(g, 860, 500, 0.8, '#f6e9b0'); }, TOSS('egg', 200, 600, 700, 420, 0.5, 1.1, 1, 40), (g, t) => { if (t > 1.1) CH.splat(g, 700, 420, 0.7, '#f6e9b0'); }] },
{ cue: 'as they reach their carriage', ...DOOR({}), cam: on(1500, 600, 1.6, 1.45), figs: [EFFIE(0, { walk: [1150, 1400, 0, 1.0], e: 'scared' })], w: [], fx: [] },
{ cue: 'and heres the thing', ...DOOR({ move: true }), cam: pan(1400, 1650, 600, 1.4), figs: [HECK(700, { p: 'cheer', e: 'joy' })] },
{ cue: 'every one of those people', ...STALLS({ full: 1 }), cam: push(1.1, 0, 50), figs: [HECK(600, { p: 'cheer', e: 'joy' }), HECK2(960, { p: 'holdFront', e: 'joy' }), F(1320, { items: ['bun', 'dress'], s: 1.9, p: 'cheer', e: 'joy', f: -1 })] },
{ cue: 'bought a ticket', ...STALLS({ full: 1 }), cam: on(960, 520, 2.3, 2.1), figs: [HECK2(860, { p: 'holdFront', e: 'joy' })], w: [(g, t) => CH.ticketStub(g, 1000, 480, 1.8 * pop(t, 0.1), -0.1)] },
// ========================= CH1 LAUGHTER BY THE YARD
{ cue: 'so how does a family of farm girls', ...FARM({}), cam: { z: [1.3, 1.0], x: [0, 0], y: [40, 0] }, figs: [EFFIE(0, { walk: [500, 760, 0, 2.5], e: 'thinking' })] },
{ cue: 'from iowa end up here', ...FARM({}), cam: push(1.1), figs: [ELLA(700, { p: 'wave', e: 'happy' }), LIZZIE(1240, { p: 'holdFront', e: 'happy', f: -1 })], fx: [date('NEAR CEDAR RAPIDS', 'IOWA', 0.3)] },
{ cue: 'they grew up on a farm', ...FARM({ snow: false }), cam: pan(500, 1300, 560, 1.25), figs: [ELLA(600, { p: 'crouch', e: 'happy' }), ADDIE(900, { p: 'holdFront', e: 'smile' }), JESSIE(0, { walk: [1500, 1150, 0, 2.5], e: 'joy', f: -1 })] },
{ cue: 'their father died in 1888', ...FARM({}), cam: on(960, 560, 1.4, 1.3), figs: [ADDIE(820, { p: 'sad', e: 'sad' }), EFFIE(1100, { p: 'sad', e: 'sad', f: -1 })], fx: [date('1888', 'THEIR FATHER DIES', 0.3)] },
{ cue: 'their brother left for chicago', ...FARM({}), cam: pan(900, 1300, 620, 1.3), figs: [BRO(0, { walk: [960, 1500, 0, 3.5], e: 'determined' })], w: [(g) => { g.save(); g.fillStyle = '#8a6a44'; g.beginPath(); g.ellipse(0, 0, 0, 0, 0, 0, 1); g.restore(); }] },
{ cue: 'and was never heard from again', ...FARM({}), cam: on(1200, 640, 1.6, 1.45), figs: [BRO(0, { walk: [1300, 1700, 0, 3], e: 'neutral', s: 1.4 }), LIZZIE(700, { p: 'wave', e: 'sad' })] },
{ cue: 'that left five unmarried sisters', ...FARM({}), cam: pan(500, 1400, 560, 1.15), figs: [ELLA(520, { p: 'crossArms', e: 'neutral' }), LIZZIE(760, { p: 'stand', e: 'smile' }), ADDIE(1000, { p: 'stand', e: 'determined' }), EFFIE(1240, { p: 'holdFront', e: 'joy' }), JESSIE(1470, { p: 'wave', e: 'joy' })] },
{ cue: 'ella lizzie addie effie and jessie', ...FARM({}), cam: STILL, figs: [ELLA(520, { p: 'wave', e: 'smile' }), LIZZIE(760, { p: 'wave', e: 'smile' }), ADDIE(1000, { p: 'wave', e: 'smile' }), EFFIE(1240, { p: 'wave', e: 'joy' }), JESSIE(1470, { p: 'wave', e: 'joy' })], fx: [TXT('ELLA', 'w:ella', 520, 300, 40), TXT('LIZZIE', 'w:lizzie', 760, 250, 40), TXT('ADDIE', 'w:addie', 1000, 300, 40), TXT('EFFIE', 'w:effie', 1240, 250, 40), TXT('JESSIE', 'w:jessie', 1470, 300, 40)] },
{ cue: 'and not much money', ...KITCH({}), cam: on(960, 560, 1.6, 1.45), figs: [ADDIE(800, { p: [[0, 'reach'], [0.8, 'shrug']], e: 'worried' })], w: [(g, t) => RV.coinsPile(g, 1080, 700, 0.6, 2)] },
{ cue: 'remember that because it matters later', ...KITCH({}), cam: push(1.1), figs: [ADDIE(820, { p: 'think', e: 'worried' }), EFFIE(1150, { p: 'holdFront', e: 'thinking', f: -1 })] },
{ cue: 'they arent rich girls with a hobby', ...KITCH({}), cam: on(960, 520, 1.7, 1.55), figs: [EFFIE(960, { p: 'crossArms', e: 'determined' })] },
{ cue: 'the stage is how they plan to pay the bills', ...KITCH({}), cam: on(960, 520, 1.6, 1.45), figs: [EFFIE(760, { p: 'pointUp', e: 'determined' }), LIZZIE(1180, { p: 'cheer', e: 'joy', f: -1 })], w: [(g, t) => CH.bills(g, 1450, 640, 0.6 * pop(t, 0.6), 3)] },
{ cue: 'so in january 1893', ...TOWN({}), cam: push(1.1), figs: [EFFIE(0, { walk: [400, 860, 0, 2], e: 'happy' })], fx: [date('JANUARY 1893', 'MARION, IOWA', 0.3)] },
{ cue: 'they hire a hall', ...TOWN({}), cam: on(960, 540, 1.5, 1.4), figs: [EFFIE(760, { p: 'holdFront', e: 'joy' }), MANAGER(1160, { p: 'reach', e: 'smirk', f: -1 })], w: [(g, t) => RV.coinsPile(g, 960, 640, 0.5 * pop(t, 0.5), 3)] },
{ cue: 'the poster promises', ...TOWN({}), cam: on(1000, 520, 1.7, 1.55), figs: [EFFIE(760, { p: [[0, 'reach'], [0.6, 'cheer']], e: 'joy' })], w: [(g, t) => CH.poster(g, 1120, 460, 0.8 * pop(t, 0.1), ['CHERRY', 'SISTERS', 'CONCERT'])] },
{ cue: 'lovely costumes rare and sweet music', ...TOWN({}), cam: on(1100, 440, 2.4, 2.2), w: [(g) => CH.poster(g, 1100, 460, 1.0, ['LOVELY COSTUMES', 'RARE AND SWEET MUSIC', 'LAUGHTER BY THE YARD'])] },
{ cue: 'laughter by the yard', ...TOWN({}), cam: on(1000, 500, 1.6, 1.5), figs: [ADDIE(700, { p: 'cheer', e: 'joy' }), JESSIE(1300, { p: 'cheer', e: 'joy', f: -1 })], w: [(g) => CH.poster(g, 1000, 420, 0.6, ['CHERRY', 'SISTERS', 'CONCERT'])], fx: [TXT('"LAUGHTER BY THE YARD"', 0.2, 960, 920, 54, RED)] },
{ cue: 'they write their own songs and sketches', ...PARL({}), cam: push(1.1), figs: [EFFIE(760, { p: 'sit', y: SEAT, s: 1.85, e: 'thinking' }), LIZZIE(1250, { p: 'explain', e: 'joy', f: -1 })], w: [(g, t) => RV.quill(g, 900 + Math.sin(t * 10) * 12, 600, 0.6, -0.7)] },
{ cue: 'nobody has trained them', ...PARL({}), cam: on(1000, 520, 1.6, 1.45), figs: [ADDIE(820, { p: 'cheer', e: 'joy' }), JESSIE(1180, { p: [[0, 'explain'], [0.6, 'cheer']], e: 'joy', f: -1 })] },
{ cue: 'nobody has told them its a bad idea', ...PARL({}), cam: on(1000, 470, 2.2, 2.0), w: [SINGER(1000, 1000, 2.4, 'sing', { items: ['gown2', 'updo'] })] },
{ cue: 'five sisters one plan', ...PARL({}), cam: STILL, figs: [ELLA(480, { p: 'crossArms', e: 'smile' }), LIZZIE(740, { p: 'cheer', e: 'joy' }), ADDIE(1000, { p: 'cheer', e: 'joy' }), EFFIE(1260, { p: 'cheer', e: 'joy' }), JESSIE(1500, { p: 'cheer', e: 'joy', f: -1 })] },
{ cue: 'on the twentieth of january', ...STAGE({ kind: 'plain', house: 1 }), cam: push(1.1), figs: [LIZZIE(700, { p: 'cheer', e: 'joy' }), ADDIE(960, { p: 'cheer', e: 'joy' }), EFFIE(1220, { p: 'explain', e: 'joy' })], fx: [date('20 JANUARY 1893', 'MARION, IOWA', 0.3)] },
{ cue: 'the cherry sisters give their first show', ...STAGE({ kind: 'plain' }), cam: on(960, 500, 1.5, 1.4), figs: [ELLA(560, { p: 'cheer', e: 'joy' }), LIZZIE(800, { p: 'cheer', e: 'joy' }), ADDIE(1040, { p: 'explain', e: 'joy' }), EFFIE(1280, { p: 'cheer', e: 'joy' }), JESSIE(1500, { p: 'wave', e: 'joy', f: -1 })] },
{ cue: 'they make close to two hundred dollars', ...KITCH({}), cam: on(960, 600, 1.7, 1.55), figs: [ADDIE(780, { p: 'reach', e: 'joy' })], w: [TABLE(1060, 600, 680), (g, t) => RV.coinsPile(g, 1060, 676, 1.0, Math.floor(clamp(t / 1.4) * 14))], fx: [TXT('ABOUT $200', 0.5, 960, 200, 70, RED)] },
{ cue: 'and they get laughs', ...STALLS({ full: 1 }), cam: push(1.1, 0, 40), figs: [HECK(700, { p: 'facepalm', e: 'joy' }), HECK2(1240, { p: 'handsOnHead', e: 'joy', f: -1 })] },
{ cue: 'lots of laughs', ...STALLS({ full: 1 }), cam: on(960, 540, 1.5, 1.35), figs: [HECK(600, { p: 'crouch', e: 'joy' }), F(960, { items: ['bun', 'dress'], s: 1.9, p: 'handsOnHead', e: 'joy' }), HECK2(1320, { p: 'facepalm', e: 'joy', f: -1 })], fx: [TXT('HA HA HA', 0.2, 960, 180, 70, INK)] },
{ cue: 'they just arent the kind of laughs', ...STAGE({ kind: 'plain' }), cam: on(960, 500, 1.6, 1.45), figs: [ADDIE(780, { p: [[0, 'cheer'], [0.8, 'kneel']], e: 'joy' }), EFFIE(1140, { p: [[0, 'cheer'], [0.8, 'kneel']], e: 'joy' })] },
{ cue: 'a month later they play the opera house', ...STAGE({ house: 1 }), cam: push(1.12), figs: [ADDIE(700, { walk: [400, 700, 0, 1.5], e: 'joy' }), EFFIE(960, { walk: [600, 960, 0, 1.5], e: 'joy' }), JESSIE(1220, { walk: [900, 1220, 0, 1.5], e: 'joy' })], fx: [date('FEBRUARY 1893', 'CEDAR RAPIDS', 0.3)] },
{ cue: 'the big town next door', ...STAGE({ house: 1 }), cam: on(960, 560, 1.3, 1.2), figs: [EFFIE(960, { p: 'cheer', e: 'joy' })] },
{ cue: 'the local paper the cedar rapids gazette', ...KITCH({}), cam: on(960, 560, 1.6, 1.45), figs: [EFFIE(760, { p: 'holdFront', e: 'happy' }), ADDIE(1180, { walk: [1500, 1180, 0, 1], e: 'happy', f: -1 })], w: [TABLE(980, 500, 680), (g, t) => DM.paper(g, 980, lerp(300, 640, clamp(t / 0.5)), 0.35, 0.05, 'GAZETTE', { mast: 'CEDAR RAPIDS GAZETTE' })] },
{ cue: 'says the sisters simply were awful', ...KITCH({}), cam: on(960, 520, 2.3, 2.1), w: [PAPER(960, 540, 1.0, -0.03, 'SIMPLY AWFUL', 'CEDAR RAPIDS GAZETTE')], fx: [TXT('"SIMPLY WERE AWFUL"', 0.6, 960, 960, 64, RED)] },
{ cue: 'so the sisters write a reply', ...KITCH({}), cam: on(960, 560, 1.7, 1.55), figs: [ADDIE(820, { p: 'sit', y: SEAT, s: 1.85, e: 'determined' }), EFFIE(1160, { p: 'point', e: 'angry', f: -1 })], w: [TABLE(960, 700, 680), (g, t) => { RV.parchment(g, 960, 650, 0.3, { lines: 4, sig: false }); RV.quill(g, 980 + Math.sin(t * 10) * 10, 640, 0.55, -0.7); }] },
{ cue: 'and the paper prints it', ...DESK({}), cam: push(1.1), figs: [EDITOR(900, { p: [[0, 'holdFront'], [0.8, 'facepalm']], e: 'joy' })], w: [(g) => RV.parchment(g, 1080, 520, 0.4, { lines: 5, sig: true })] },
{ cue: 'exactly as they wrote it', ...DESK({}), cam: on(900, 460, 2.2, 2.0), w: [BIG(900, 980, 2.4, 'holdFront', ['tie', 'glasses', 'moustache'], 'grin', {})] },
{ cue: 'it begins', ...DESK({}), cam: on(960, 520, 2.0, 1.8), w: [PAPER(960, 540, 1.0, 0.02, 'WE TAKE IT BACK', 'CEDAR RAPIDS GAZETTE')] },
{ cue: 'the cherry sisters concert that appeared', ...DESK({}), cam: on(960, 520, 2.3, 2.2), w: [PAPER(960, 540, 1.0, 0.02, 'WE TAKE IT BACK', 'CEDAR RAPIDS GAZETTE')], fx: [TXT('"...was entirely a mistake', 'w:entirely', 960, 860, 48, INK), TXT('and we take it back."', 'w:take', 960, 940, 48, RED)] },
{ cue: 'then they sue the editor for libel', ...DESK({}), cam: push(1.12), figs: [EFFIE(0, { walk: [300, 760, 0, 1.2], p: 'point', e: 'angry' }), LAWYER(1200, { p: 'sit', y: SEAT, s: 1.9, e: 'surprised', f: -1 })], w: [(g, t) => { if (t > 1.2) DM.paper(g, 1000, 640, 0.3, 0.1, 'GAZETTE', { mast: 'GAZETTE' }); }], fx: [TXT('LIBEL!', 1.3, 960, 180, 80, RED)] },
{ cue: 'a smalltown paper calls them awful', ...DESK({}), cam: on(1150, 460, 2.2, 2.0), w: [BIG(1150, 980, 2.4, 'sit', ['darkcoat', 'tie', 'moustache'], 'bulge', { f: -1 })] },
{ cue: 'and they go to the law', ...TOWN({}), cam: push(1.08), figs: [EFFIE(0, { walk: [300, 800, 0, 2], e: 'determined' }), ADDIE(0, { walk: [100, 600, 0, 2], e: 'determined' })] },
{ cue: 'it wont be the last time', ...DESK({}), cam: on(960, 540, 1.5, 1.4), figs: [EFFIE(760, { p: 'crossArms', e: 'determined' }), LAWYER(1180, { p: 'shrug', e: 'confused', f: -1 })] },
{ cue: 'and this first trial is even stranger', ...STAGE({ trial: true }), cam: { z: [1.0, 1.25], x: [0, -100], y: [0, 0] }, figs: [MJUDGE(640, { p: 'stand', e: 'smirk', y: 700, s: 1.6 })], fx: [TXT('THE FIRST TRIAL', 0.5, 960, 180, 60, RED)] },
{ cue: 'if youre enjoying a show this bad', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'explain', e: 'smile' })], w: [(g, t) => CH.produce(g, 1300, 560 - Math.abs(Math.sin(t * 3)) * 80, 1.2, 'cabbage', t)] },
{ cue: 'youll want to subscribe', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'point', e: 'happy' })], fx: [{ t: 'subscribe', at: 0.2, press: 1.2, x: 1260, y: 540 }] },
{ cue: 'we dig up stories like this every week', ...ROOM({}), cam: on(1000, 520, 1.6, 1.4), figs: [NARR(800, { p: 'cheer', e: 'joy' })], w: [(g, t) => CH.poster(g, 1300, 480, 0.6 * pop(t, 0.3), ['STRANGE', 'TRUE', 'STORIES'])] },
// ========================= CH2 THE TRIAL IN THE OPERA HOUSE
{ cue: 'the gazette doesnt panic', ...DESK({}), cam: push(1.1), figs: [EDITOR(900, { p: 'crossArms', e: 'smirk' })] },
{ cue: 'it suggests holding the trial in the opera house', ...DESK({}), cam: on(960, 540, 1.6, 1.45), figs: [EDITOR(800, { p: 'pointUp', e: 'joy' })], w: [(g, t) => CH.poster(g, 1220, 460, 0.7 * pop(t, 0.4), ['GRAND', 'TRIAL', 'TONIGHT'])] },
{ cue: 'and charging a fee at the door', ...TOWN({}), cam: on(1000, 500, 1.7, 1.55), figs: [MANAGER(800, { p: 'reach', e: 'smirk' })], w: [(g) => CH.poster(g, 1160, 440, 0.7, ['GRAND TRIAL', 'ADMISSION 25c'])] },
{ cue: 'and thats what happens', ...TOWN({ crowd: 1 }), cam: pan(400, 1500, 560, 1.2), figs: [HECK(0, { walk: [300, 700, 0, 3], e: 'joy' }), HECK2(0, { walk: [100, 500, 0, 3], e: 'joy' }), F(0, { items: ['bun', 'dress'], s: 1.9, walk: [-100, 300, 0, 3], e: 'happy' }), REP(1400, { p: 'point', e: 'happy', f: -1 })] },
{ cue: 'about five hundred people buy tickets', ...STALLS({ full: 1 }), cam: push(1.1, 0, 40), figs: [HECK(900, { p: 'holdFront', e: 'joy' })], w: [(g, t) => { for (let i = 0; i < 5; i++) CH.ticketStub(g, 600 + i * 180, 420 + Math.sin(t * 3 + i) * 20, 1.0 * pop(t, i * 0.2), (i - 2) * 0.1); }], fx: [TXT('ABOUT 500 TICKETS', 0.5, 960, 170, 64, RED)] },
{ cue: 'theres a judge', ...STAGE({ trial: true, house: 1 }), cam: on(640, 500, 1.8, 1.6), figs: [MJUDGE(640, { p: [[0, 'stand'], [0.6, 'pointUp']], e: 'smirk', y: 690, s: 1.6 })], w: [(g, t) => CH.gavel(g, 760, 600, 0.6, Math.sin(t * 6) * 0.3)] },
{ cue: 'a jury', ...STAGE({ trial: true }), cam: on(1350, 560, 1.7, 1.55), figs: [JUROR(1130, { p: 'sit', y: 760, e: 'joy' }), JUROR(1220, { p: 'sit', y: 760, e: 'smirk' }), JUROR(1310, { p: 'sit', y: 760, e: 'joy' }), JUROR(1400, { p: 'sit', y: 760, e: 'happy' }), JUROR(1490, { p: 'sit', y: 760, e: 'joy' }), JUROR(1580, { p: 'sit', y: 760, e: 'smirk' })] },
{ cue: 'and a defendant', ...STAGE({ trial: true }), cam: on(960, 520, 1.8, 1.6), figs: [EDITOR(960, { p: [[0, 'stand'], [0.8, 'shrug']], e: 'smirk' })] },
{ cue: 'the editor who pleads not guilty', ...STAGE({ trial: true }), cam: on(960, 460, 2.3, 2.1), w: [BIG(960, 980, 2.4, 'holdFront', ['tie', 'glasses', 'moustache'], 'calm', {})], fx: [TXT('"NOT GUILTY"', 0.6, 1400, 260, 60, INK)] },
{ cue: 'the jury finds him guilty', ...STAGE({ trial: true, house: 1 }), cam: push(1.1), figs: [MJUDGE(640, { p: 'cheer', e: 'joy', y: 690, s: 1.6 }), EDITOR(1000, { p: 'facepalm', e: 'shocked' })], w: [(g, t) => CH.gavel(g, 760, 600, 0.7, t < 0.6 ? -0.6 + t : 0)], fx: [TXT('GUILTY!', 0.4, 960, 180, 90, RED)] },
{ cue: 'the sentence', ...STAGE({ trial: true }), cam: on(640, 480, 2.0, 1.8), figs: [MJUDGE(640, { p: 'explain', e: 'smirk', y: 690, s: 1.6 })] },
{ cue: 'he has to work on the sisters farm', ...FARM({ snow: false }), cam: push(1.1), figs: [EDITOR(900, { p: [[0, 'crouch'], [0.7, 'reach'], [1.4, 'crouch']], e: 'worried' })], w: [(g, t) => seg(g, [[1040, GY], [1040 + Math.sin(t * 4) * 30, GY - 170]], 10, WOOD2)] },
{ cue: 'and marry one of them', ...STAGE({ trial: true }), cam: on(960, 460, 2.2, 2.0), w: [BIG(960, 980, 2.4, 'handsOnHead', ['tie', 'glasses', 'moustache'], 'scream', { sweat: true })], fx: [TXT('AND MARRY ONE OF THEM', 0.4, 960, 170, 60, RED)] },
{ cue: 'its a joke of course', ...STALLS({ full: 1 }), cam: push(1.1, 0, 40), figs: [HECK(700, { p: 'facepalm', e: 'joy' }), HECK2(1250, { p: 'handsOnHead', e: 'joy', f: -1 })] },
{ cue: 'everyone in the hall is in on it', ...STALLS({ full: 1 }), cam: pan(500, 1400, 540, 1.3), figs: [HECK(560, { p: 'cheer', e: 'joy' }), F(900, { items: ['bun', 'dress'], s: 1.9, p: 'handsOnHead', e: 'joy' }), HECK2(1250, { p: 'crouch', e: 'joy' }), REP(1560, { p: 'cheer', e: 'joy', f: -1 })] },
{ cue: 'well almost everyone', ...STALLS({ full: 1 }), cam: on(960, 520, 1.6, 1.45), figs: [ELLA(560, { p: 'crossArms', e: 'smile' }), LIZZIE(800, { p: 'crossArms', e: 'determined' }), ADDIE(1040, { p: 'crossArms', e: 'determined' }), EFFIE(1280, { p: 'crossArms', e: 'smile' })] },
{ cue: 'the sisters take it as a win', ...STALLS({}), cam: on(1040, 470, 2.2, 2.0), w: [BIG(1040, 980, 2.4, 'crossArms', ['gown2', 'updo'], 'smile', {})] },
{ cue: 'and they hit the road', ...FARM({ snow: false, road: false }), cam: pan(400, 1500, 560, 1.15), w: [TRAIN(-300, 2100, 0, 4, 1.3)], figs: [JESSIE(1500, { p: 'wave', e: 'joy', f: -1 })] },
{ cue: 'for three years they tour the midwest', ...FARM({ road: false }), cam: pan(1400, 500, 560, 1.15), w: [TRAIN(2200, -400, 0, 4.5, 1.3)], fx: [date('1893-1896', 'TOURING THE MIDWEST', 0.3)] },
{ cue: 'in davenport a critic calls it', ...DESK({}), cam: push(1.1), figs: [CRITIC(900, { p: 'sit', y: SEAT, s: 1.9, e: 'smirk' })], w: [(g, t) => RV.quill(g, 1080 + Math.sin(t * 10) * 10, 620, 0.6, -0.7)], fx: [date('DAVENPORT', 'IOWA', 0.3)] },
{ cue: 'an unutterably rank show', ...DESK({}), cam: on(960, 520, 2.2, 2.0), w: [PAPER(960, 540, 1.0, 0.02, 'UNUTTERABLY RANK', 'DAVENPORT')], fx: [TXT('"UNUTTERABLY RANK"', 0.3, 960, 960, 60, RED)] },
{ cue: 'in la porte city', ...STAGE({ kind: 'plain', house: 1 }), cam: push(1.1), figs: [JESSIE(960, { p: 'cheer', e: 'joy' })], fx: [date('LA PORTE CITY', 'IOWA', 0.3)] },
{ cue: 'when the police wont throw out a heckler', ...STALLS({ full: 0.7 }), cam: on(960, 540, 1.6, 1.45), figs: [HECK(800, { p: 'point', e: 'joy' }), COP(1250, { p: [[0, 'crossArms'], [0.8, 'shrug']], e: 'sleepy', f: -1 })] },
{ cue: 'jessie walks over', ...STALLS({ full: 0.7 }), cam: pan(1200, 900, 540, 1.5), figs: [JESSIE(0, { walk: [1500, 1000, 0, 1.4], e: 'angry', f: -1 }), HECK(760, { p: 'point', e: 'joy' })] },
{ cue: 'and hits him with a wooden slat', ...STALLS({ full: 0.7 }), cam: on(880, 520, 1.8, 1.6), figs: [JESSIE(1000, { p: [[0, 'ready'], [0.3, 'kick'], [0.6, 'ready']], e: 'angry', f: -1 }), HECK(740, { p: [[0, 'point'], [0.4, 'fall']], e: 'shocked' })], w: [(g, t) => { const a = t < 0.35 ? -1.2 + t * 4 : 0.2; g.save(); g.translate(950, 560); g.rotate(a); rr(g, -12, -150, 24, 160, 4); g.fillStyle = WOOD; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.restore(); }], fx: [TXT('WHACK!', 0.4, 760, 260, 70, RED)] },
{ cue: 'some critics are almost kind', ...DESK({}), cam: push(1.1), figs: [CRITIC(900, { p: 'holdFront', e: 'smile' })] },
{ cue: 'in 1894 a burlington paper', ...DESK({}), cam: on(960, 520, 1.8, 1.6), figs: [CRITIC(780, { p: 'holdFront', e: 'happy' })], w: [(g) => RV.parchment(g, 1100, 520, 0.4, { lines: 5, sig: false })], fx: [date('1894', 'BURLINGTON, IOWA', 0.3)] },
{ cue: 'and says it ought to make a hit', ...DESK({}), cam: on(900, 460, 2.2, 2.0), w: [BIG(900, 980, 2.4, 'pointUp', ['tophat', 'glasses', 'moustache'], 'smile', {})], fx: [TXT('"OUGHT TO MAKE A HIT"', 0.4, 960, 170, 54, INK)] },
{ cue: 'and it will it adds', ...STAGE({ kind: 'plain' }), cam: on(960, 500, 1.6, 1.45), figs: [EFFIE(960, { p: 'cheer', e: 'joy' }), CRITIC(1500, { p: 'facepalm', e: 'pain', f: -1 })] },
{ cue: 'if miss effie doesnt sing it', ...STAGE({ kind: 'plain' }), cam: on(1000, 470, 2.2, 2.0), w: [SINGER(960, 1000, 2.4, 'sing')], fx: [TXT('"...IF MISS EFFIE DOESN\'T SING IT"', 0.2, 960, 940, 50, RED)] },
{ cue: 'everywhere they go the produce follows', ...STAGE({ house: 1 }), cam: push(1.1), figs: [ADDIE(760, { p: 'cheer', e: 'joy' }), EFFIE(1160, { p: 'cheer', e: 'joy' })], w: [TOSS('tomato', 300, 1150, 800, 500, 0.2, 1.2, 1, 200), TOSS('turnip', 1700, 1150, 1200, 520, 0.6, 1.6, 0.9, 200), TOSS('cabbage', 900, 1150, 1500, 400, 1.0, 2.0, 1, 220)] },
{ cue: 'or so the papers say', ...DESK({}), cam: on(960, 520, 1.9, 1.75), w: [PAPER(960, 540, 0.9, -0.03, 'PELTED AGAIN', 'THE DAILY')], fx: [TXT('REPORTEDLY', 0.3, 960, 950, 54, RED)] },
{ cue: 'the sisters will deny that', ...PARL({}), cam: on(960, 500, 1.7, 1.55), figs: [EFFIE(820, { p: 'crossArms', e: 'angry' }), ADDIE(1140, { p: 'crossArms', e: 'determined', f: -1 })] },
{ cue: 'for the rest of their lives', ...PARL({}), cam: on(820, 460, 2.2, 2.0), w: [BIG(820, 980, 2.4, 'crossArms', ['gown', 'updo'], 'calm', {})] },
{ cue: 'that night in dubuque', ...STAGE({ house: 1 }), cam: on(960, 520, 1.7, 1.5), figs: [EFFIE(960, { p: 'cheer', e: 'joy' })], w: [(g) => CH.produce(g, 900, 480, 1.1, 'cabbage', 0.5), (g) => CH.washBoiler(g, 1240, GY, 0.9, 0.18)], fx: [FLASH('#ffffff', 0.5, 0.4), date('DUBUQUE', 'THAT NIGHT', 0.3)] },
{ cue: 'with the wash boiler and the fire extinguisher', ...STAGE({}), cam: on(960, 520, 1.6, 1.5), figs: [EFFIE(840, { p: 'cheer', e: 'joy' })], w: [(g) => CH.washBoiler(g, 1240, GY, 0.9, 0.18), (g, t) => CH.spray(g, 1900, 100, 900, 420, t, 1)] },
{ cue: 'thats this tour', ...STAGE({ house: 1 }), cam: push(1.12), figs: [EFFIE(960, { p: 'cheer', e: 'joy' })], fx: [TXT('THIS TOUR', 0.3, 960, 170, 70, RED)] },
{ cue: 'and the sisters walk back on stage', ...STAGE({ curtain: 0 }), cam: push(1.1), figs: [ADDIE(0, { walk: [200, 700, 0, 1.6], e: 'determined' }), EFFIE(0, { walk: [1700, 1200, 0, 1.6], e: 'determined', f: -1 })] },
{ cue: 'the next night anyway', ...STAGE({ house: 1 }), cam: on(960, 520, 1.5, 1.4), figs: [ADDIE(760, { p: 'cheer', e: 'joy' }), EFFIE(1160, { p: 'cheer', e: 'joy' })], fx: [date('THE NEXT NIGHT', 'NEXT TOWN', 0.3)] },
{ cue: 'three years of turnips', ...STAGE({}), cam: on(960, 700, 1.6, 1.45), figs: [EFFIE(960, { p: 'shrug', e: 'confused' })], w: [LYING([['turnip', 600, GY - 20, 0.8, 0.5], ['turnip', 1300, GY - 20, 0.8, -0.4], ['cabbage', 1500, GY - 30, 0.8], ['tomato', 700, GY - 10, 0.7]])] },
{ cue: 'and terrible reviews', ...KITCH({}), cam: on(960, 560, 1.7, 1.55), figs: [ADDIE(780, { p: 'sad', e: 'sad' })], w: [TABLE(1060, 600, 680), (g) => { DM.paper(g, 1000, 640, 0.3, -0.1, 'AWFUL', { mast: 'GAZETTE' }); DM.paper(g, 1120, 650, 0.3, 0.12, 'RANK', { mast: 'DAILY' }); }] },
{ cue: 'then a telegram arrives from new york', ...FARM({}), cam: pan(1400, 1000, 600, 1.3), figs: [BOY(0, { walk: [1700, 1050, 0, 1.6], e: 'joy', f: -1 }), EFFIE(800, { p: 'stand', e: 'surprised' })], w: [(g, t) => CH.telegram(g, t < 1.6 ? 1500 - t * 400 : 1000, 640, 0.35, 0.3)] },
{ cue: 'a showman there wants them', ...FARM({}), cam: on(900, 480, 2.0, 1.8), figs: [EFFIE(800, { p: 'holdFront', e: 'awe' })], w: [(g, t) => CH.telegram(g, 980, 500, 0.7, clamp(t / 0.6))] },
{ cue: 'and he wants them because theyre terrible', ...FARM({}), cam: on(840, 440, 2.4, 2.2), w: [BIG(840, 980, 2.4, 'holdFront', ['gown', 'updo'], 'smile', {}), (g) => CH.telegram(g, 1180, 600, 0.6, 1)] },
// ========================= CH3 BROADWAY WANTS THE WORST
{ cue: 'the theatre belongs to oscar hammerstein', ...STAGE({ kind: 'grand' }), cam: push(1.1), figs: [HAMM(0, { walk: [500, 900, 0, 2.2], e: 'thinking' })], fx: [name('OSCAR HAMMERSTEIN', 'NEW YORK SHOWMAN', 0.4)] },
{ cue: 'yes that hammerstein family', ...STAGE({ kind: 'grand' }), cam: on(900, 480, 2.0, 1.8), figs: [HAMM(900, { p: 'pointUp', e: 'smirk' })] },
{ cue: 'his grandson will one day write', ...ROOM({}), cam: push(1.08), figs: [F(900, { items: ['darkcoat', 'tie', 'glasses'], p: 'sit', y: SEAT, s: 1.85, e: 'happy' })], w: [TABLE(1060, 600, 680), (g, t) => { RV.parchment(g, 1080, 640, 0.3, { lines: 4, sig: false }); RV.quill(g, 1100 + Math.sin(t * 9) * 8, 630, 0.5, -0.7); }] },
{ cue: 'the lyrics for the sound of music', ...ROOM({}), cam: on(1060, 560, 2.0, 1.8), figs: [F(900, { items: ['darkcoat', 'tie', 'glasses'], p: 'sit', y: SEAT, s: 1.85, e: 'joy' })], fx: [TXT('THE SOUND OF MUSIC', 0.4, 1200, 220, 56, RED)] },
{ cue: 'right now though hes deep in debt', ...DESK({}), cam: push(1.12), figs: [HAMM(800, { p: 'facepalm', e: 'worried' })], w: [(g) => CH.bills(g, 1180, 660, 0.9, 7)] },
{ cue: 'and his theatre the olympia', ...STAGE({ kind: 'grand', backdrop: false }), cam: pan(400, 1500, 560, 1.2), figs: [HAMM(0, { walk: [300, 1100, 0, 3], e: 'sad' })], fx: [date('THE OLYMPIA', 'NEW YORK', 0.3)] },
{ cue: 'is losing money', ...STALLS({ full: 0 }), cam: push(1.1, 0, 40), figs: [HAMM(960, { p: 'shrug', e: 'sad' })] },
{ cue: 'depending on who tells it', ...DESK({}), cam: on(960, 540, 1.6, 1.45), figs: [HAMM(760, { p: 'think', e: 'thinking' }), F(1180, { items: ['tophat', 'moustache'], p: 'think', e: 'thinking', f: -1 })], fx: [TXT('OSCAR?', 'w:oscar', 760, 260, 50, INK), TXT('WILLIE?', 'w:willie', 1180, 260, 50, INK)] },
{ cue: 'then says something like', ...DESK({}), cam: on(900, 460, 2.2, 2.0), w: [BIG(900, 980, 2.4, 'pointUp', ['tophat', 'beard'], 'grin', {})] },
{ cue: 'ive tried the best', ...DESK({}), cam: on(900, 460, 2.3, 2.2), w: [BIG(900, 980, 2.4, 'explain', ['tophat', 'beard'], 'smile', {})], fx: [TXT('"I\'VE TRIED THE BEST.', 0.2, 1340, 300, 48, INK)] },
{ cue: 'now ill try the worst', ...DESK({}), cam: on(900, 460, 2.4, 2.3), w: [BIG(900, 980, 2.4, 'cheer', ['tophat', 'beard'], 'grin', {})], fx: [TXT('NOW I\'LL TRY THE WORST."', 0.2, 1340, 300, 48, RED)] },
{ cue: 'the sixteenth of november 1896', ...BWAY({}), cam: push(1.1, 0, -20), figs: [F(0, { items: ['tophat'], walk: [200, 600, 0, 2.5], e: 'happy' }), F(1500, { items: ['bun', 'dress'], s: 1.9, p: 'point', e: 'joy', f: -1 })], fx: [date('16 NOVEMBER 1896', 'NEW YORK', 0.3)] },
{ cue: 'the cherry sisters open on broadway', ...BWAY({}), cam: on(960, 560, 1.4, 1.3), figs: [LIZZIE(0, { walk: [300, 640, 0, 1.8], e: 'awe' }), ADDIE(0, { walk: [500, 860, 0, 1.8], e: 'awe' }), EFFIE(0, { walk: [700, 1080, 0, 1.8], e: 'awe' }), JESSIE(0, { walk: [900, 1300, 0, 1.8], e: 'joy' })] },
{ cue: 'ella has left the act by now', ...FARM({ snow: false }), cam: push(1.1), figs: [ELLA(900, { p: 'wave', e: 'smile' })], w: [TRAIN(1000, 2400, 0, 3, 1.2)] },
{ cue: 'so its four of them on the stage', ...STAGE({ kind: 'grand' }), cam: STILL, figs: [LIZZIE(600, { p: 'cheer', e: 'joy' }), ADDIE(840, { p: 'cheer', e: 'joy' }), EFFIE(1080, { p: 'cheer', e: 'joy' }), JESSIE(1320, { p: 'cheer', e: 'joy' })], fx: [TXT('LIZZIE', 'w:lizzie', 600, 300, 40), TXT('ADDIE', 'w:addie', 840, 260, 40), TXT('EFFIE', 'w:effie', 1080, 300, 40), TXT('JESSIE', 'w:jessie', 1320, 260, 40)] },
{ cue: 'the next morning the new york times', ...BWAY({}), cam: on(960, 600, 1.5, 1.35), figs: [BOY(960, { p: 'pointUp', e: 'joy' })], w: [(g) => DM.paper(g, 1080, 640, 0.35, -0.05, 'FOUR FREAKS', { mast: 'THE NEW YORK TIMES' })] },
{ cue: 'calls its review four freaks from iowa', ...BWAY({}), cam: on(960, 520, 2.2, 2.0), w: [PAPER(960, 540, 1.1, -0.02, 'FOUR FREAKS FROM IOWA', 'THE NEW YORK TIMES')], fx: [TXT('"FOUR FREAKS FROM IOWA"', 0.4, 960, 960, 60, RED)] },
{ cue: 'it says it is sincerely to be hoped', ...HOTEL({}), cam: on(960, 560, 1.6, 1.45), figs: [EFFIE(860, { p: 'sit', y: SEAT, s: 1.85, e: 'neutral' })], w: [TABLE(1000, 600, 680), (g) => DM.paper(g, 1000, 600, 0.3, 0.05, 'FOUR FREAKS', { mast: 'NY TIMES' })], fx: [TXT('"It is sincerely to be hoped', 0.3, 960, 180, 44, INK)] },
{ cue: 'that nothing like them will ever be seen again', ...HOTEL({}), cam: on(900, 480, 2.0, 1.8), figs: [EFFIE(860, { p: [[0, 'holdFront'], [1, 'sit']], y: SEAT, s: 1.85, e: 'neutral' })], fx: [TXT('that nothing like them will ever be seen again."', 0.1, 960, 180, 40, RED)] },
{ cue: 'another critic at the herald', ...STAGE({ kind: 'grand' }), cam: on(1700, 420, 1.4, 1.3), figs: [LIZZIE(900, { p: 'cheer', e: 'joy' })], w: [(g, t) => { FG.who(g, { x: 2090, y: 470, s: 1.2, pose: POSES.sit, items: ['tophat', 'glasses'], facing: -1, t, expr: 'sleepy', shadow: false }, INK); }] },
{ cue: 'listens to lizzie sing', ...STAGE({ kind: 'grand' }), cam: on(960, 470, 2.2, 2.0), w: [SINGER(960, 1000, 2.4, 'sing', { items: ['gown4', 'bun'] })] },
{ cue: 'and writes just one line', ...DESK({}), cam: push(1.12), figs: [CRITIC(860, { p: 'sit', y: SEAT, s: 1.9, e: 'sleepy' })], w: [(g, t) => RV.quill(g, 1040 + Math.sin(t * 10) * 10, 620, 0.6, -0.7)] },
{ cue: 'well that is lizzies voice', ...DESK({}), cam: on(960, 520, 2.0, 1.85), w: [PAPER(960, 540, 1.0, 0.02, 'LIZZIE\'S VOICE', 'NEW YORK HERALD')], fx: [TXT('"WELL, THAT IS LIZZIE\'S VOICE."', 0.2, 960, 960, 56, RED)] },
{ cue: 'he also makes fun of jessies', ...STAGE({ kind: 'grand' }), cam: push(1.1), figs: [JESSIE(960, { p: 'cheer', e: 'joy' })], w: [(g, t) => CH.flagSmall(g, 1050, 470, 1.0, t)] },
{ cue: 'a song about fair columbia', ...STAGE({ kind: 'grand' }), cam: on(960, 470, 2.1, 1.9), w: [SINGER(940, 1000, 2.4, 'sing', { items: ['gown3', 'bun'] }), (g, t) => CH.flagSmall(g, 1120, 560, 1.3, t)], fx: [TXT('"FAIR COLUMBIA"', 0.3, 960, 170, 60, RED)] },
{ cue: 'if a review like that makes you want to see the show', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'explain', e: 'smile' })] },
{ cue: 'subscribe', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'point', e: 'happy' })], fx: [{ t: 'subscribe', at: 0.2, press: 1.0, x: 1260, y: 540 }] },
{ cue: 'because new yorks reaction', ...ROOM({}), cam: on(960, 520, 1.5, 1.4), figs: [NARR(800, { p: 'shrug', e: 'smirk' })], w: [(g) => CH.poster(g, 1300, 480, 0.6, ['OLYMPIA', 'NEW YORK'])] },
{ cue: 'and quick one', ...ROOM({}), cam: on(900, 540, 1.5, 1.4), figs: [NARR(900, { p: 'pointUp', e: 'smile' })] },
{ cue: 'if youve ever wondered how a story like this', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'holdFront', e: 'happy' })], fx: [fn((g, t) => { const k = pop(t, 0.2); if (k <= 0) return; g.save(); g.translate(1260, 520); g.scale(k, k); g.rotate(0.04); rr(g, -190, -250, 380, 500, 18); g.fillStyle = '#141414'; g.fill(); g.fillStyle = ACC; g.fillRect(-190, -250, 380, 90); g.font = '900 54px "Nunito"'; g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText('THE STICK', 0, -40); g.fillText('VIDEO', 0, 20); g.fillStyle = ACC; g.fillText('PLAYBOOK', 0, 80); g.restore(); })] },
{ cue: 'i put the whole process in a guide', ...ROOM({}), cam: on(1000, 520, 1.45, 1.35), figs: [NARR(700, { p: 'point', e: 'joy' })], fx: [fn((g, t) => { const k = pop(t + 1, 0.2); if (k <= 0) return; g.save(); g.translate(1260, 520); g.scale(k, k); g.rotate(0.04); rr(g, -190, -250, 380, 500, 18); g.fillStyle = '#141414'; g.fill(); g.fillStyle = ACC; g.fillRect(-190, -250, 380, 90); g.font = '900 54px "Nunito"'; g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText('THE STICK', 0, -40); g.fillText('VIDEO', 0, 20); g.fillStyle = ACC; g.fillText('PLAYBOOK', 0, 80); g.restore(); })] },
{ cue: 'the links in the description', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'point', e: 'happy' })], fx: [TXT('LINK IN THE DESCRIPTION ▼', 0.2, 1260, 900, 50, ACC)] },
{ cue: 'but new york comes anyway', ...BWAY({}), cam: pan(500, 1300, 560, 1.2), figs: [F(0, { items: ['tophat'], walk: [200, 800, 0, 3], e: 'joy' }), F(0, { items: ['bun', 'dress'], s: 1.9, walk: [0, 600, 0, 3], e: 'happy' }), HECK2(0, { walk: [1700, 1000, 0, 3], e: 'joy', f: -1 })] },
{ cue: 'the theatre fills night after night', ...STALLS({ full: 1 }), cam: pan(400, 1500, 520, 1.2), figs: [HECK(600, { p: 'cheer', e: 'joy' }), HECK2(1300, { p: 'cheer', e: 'joy' })] },
{ cue: 'reportedly a net is strung', ...STAGE({ kind: 'grand', net: true }), cam: push(1.1), figs: [EFFIE(960, { p: 'cheer', e: 'joy' })], fx: [TXT('REPORTEDLY', 0.3, 960, 170, 54, RED)] },
{ cue: 'to catch what the crowd throws', ...STAGE({ kind: 'grand', net: true, house: 1 }), cam: on(960, 560, 1.4, 1.3), figs: [ADDIE(760, { p: 'cheer', e: 'joy' }), EFFIE(1160, { p: 'cheer', e: 'joy' })], w: [(g, t) => { const k = clamp(t / 0.8); const k2 = clamp((t - 0.8) / 0.8); CH.produce(g, lerp(400, 800, k), lerp(1100, 800, k) - Math.sin(Math.min(k, 1) * Math.PI) * 120 + k2 * 120, 1, 'cabbage', t * 4); }, (g, t) => { const k = clamp((t - 0.5) / 0.8); CH.produce(g, lerp(1600, 1200, k), lerp(1100, 780, k) + clamp((t - 1.3) / 0.6) * 150, 0.8, 'tomato', t * 4); }] },
{ cue: 'within about twelve days', ...DESK({}), cam: push(1.1), figs: [HAMM(800, { p: 'cheer', e: 'joy' })], w: [(g, t) => CH.bills(g, 1180, 660, 0.9, Math.max(0, 7 - Math.floor(t * 4)))], fx: [TXT('ABOUT 12 DAYS', 0.4, 960, 170, 60, RED)] },
{ cue: 'the sisters have cleared hammersteins debts', ...DESK({}), cam: on(960, 520, 1.6, 1.45), figs: [HAMM(800, { p: 'cheer', e: 'joy' })], w: [(g, t) => CH.confetti(g, t, 1000, 400, 18)] },
{ cue: 'they stay for six weeks', ...STAGE({ kind: 'grand', house: 1 }), cam: push(1.1), figs: [LIZZIE(600, { p: 'kneel', e: 'joy' }), ADDIE(840, { p: 'kneel', e: 'joy' }), EFFIE(1080, { p: 'kneel', e: 'joy' }), JESSIE(1320, { p: 'kneel', e: 'joy' })], fx: [TXT('6 WEEKS', 0.4, 960, 170, 70, RED)] },
{ cue: 'reports of their pay run from five hundred', ...HOTEL({}), cam: on(960, 560, 1.6, 1.45), figs: [ADDIE(800, { p: 'reach', e: 'joy' })], w: [TABLE(1060, 600, 680), (g, t) => RV.coinsPile(g, 1060, 676, 1.0, 6 + Math.floor(clamp(t / 1.5) * 8))], fx: [TXT('$500 - $1,000 A WEEK', 0.5, 960, 170, 60, RED)] },
{ cue: 'the farm girls who started with a poster', ...HOTEL({}), cam: push(1.1), figs: [JESSIE(800, { p: [[0, 'jump'], [0.5, 'cheer'], [1, 'jump']], e: 'joy' }), EFFIE(1180, { p: 'cheer', e: 'joy', f: -1 })] },
{ cue: 'are a hit on broadway', ...BWAY({}), cam: on(960, 520, 1.4, 1.3), figs: [EFFIE(960, { p: 'cheer', e: 'joy' })] },
{ cue: 'and after new york', ...FARM({ snow: false, road: false }), cam: pan(300, 1600, 560, 1.15), w: [TRAIN(-300, 2200, 0, 5, 1.3)], figs: [F(1500, { items: ['strawhat'], p: 'wave', e: 'happy', f: -1 })] },
{ cue: 'playing for anyone wholl buy a ticket', ...STAGE({ kind: 'plain', house: 1 }), cam: push(1.1), figs: [ADDIE(800, { p: 'cheer', e: 'joy' }), EFFIE(1120, { p: 'cheer', e: 'joy' })] },
{ cue: 'eventually they head home to iowa famous', ...FARM({}), cam: push(1.1), figs: [EFFIE(0, { walk: [300, 760, 0, 2], e: 'joy' }), ADDIE(0, { walk: [100, 560, 0, 2], e: 'joy' })] },
{ cue: 'and in one tiny town', ...TOWN({}), cam: pan(400, 1300, 540, 1.2), figs: [HAMIL(0, { walk: [1500, 1100, 0, 2.5], e: 'smirk', f: -1 })] },
{ cue: 'a local editor writes the review', ...DESK({}), cam: on(960, 520, 1.6, 1.45), figs: [HAMIL(860, { p: 'sit', y: SEAT, s: 1.9, e: 'smirk' })], w: [(g, t) => RV.quill(g, 1040 + Math.sin(t * 10) * 10, 620, 0.6, -0.7)] },
{ cue: 'that ends up in the law books', ...SUP({}), cam: on(960, 560, 1.4, 1.3), figs: [F(0, { items: ['darkcoat', 'beard'], walk: [500, 900, 0, 2], e: 'thinking' })], w: [(g, t) => CH.lawBook(g, 1300, 600, 0.6 * pop(t, 0.6), 'LAW')] },
// ========================= CH4 THE REVIEW
{ cue: 'february 1898', ...TOWN({}), cam: push(1.1), figs: [F(0, { items: ['flatcap'], walk: [300, 800, 0, 2.5], e: 'neutral' })], fx: [date('FEBRUARY 1898', 'ODEBOLT, IOWA', 0.3)] },
{ cue: 'a small farm town', ...FARM({ road: false }), cam: pan(400, 1400, 560, 1.15), figs: [F(1300, { items: ['strawhat'], p: 'wave', e: 'happy', f: -1 })], w: [(g) => MC.signBoard(g, 500, 560, 0.7, ['ODEBOLT'])] },
{ cue: 'billy hamilton writing for the local paper', ...STALLS({ full: 0.5 }), cam: on(960, 540, 1.6, 1.45), figs: [HAMIL(960, { p: 'crossArms', e: 'smirk' })], fx: [name('BILLY HAMILTON', 'ODEBOLT CHRONICLE', 0.3)] },
{ cue: 'goes to the show', ...STAGE({ kind: 'plain', house: 1 }), cam: push(1.1), figs: [EFFIE(760, { p: 'cheer', e: 'joy' }), JESSIE(1160, { p: 'cheer', e: 'joy' })] },
{ cue: 'and he writes what he sees', ...DESK({}), cam: on(960, 520, 1.7, 1.55), figs: [HAMIL(860, { p: 'sit', y: SEAT, s: 1.9, e: 'angry' })], w: [(g, t) => RV.quill(g, 1040 + Math.sin(t * 14) * 14, 620, 0.6, -0.7)] },
{ cue: 'he calls the sisters three creatures', ...DESK({}), cam: on(960, 520, 2.0, 1.85), w: [PAPER(960, 540, 1.0, -0.02, 'THE CHERRIES', 'ODEBOLT CHRONICLE')] },
{ cue: 'surpassing the witches in macbeth', ...STAGE({ kind: 'plain' }), cam: on(960, 520, 1.5, 1.4), figs: [ADDIE(700, { p: 'cheer', e: 'joy' }), EFFIE(960, { p: 'cheer', e: 'joy' }), JESSIE(1220, { p: 'cheer', e: 'joy' })], w: [(g, t) => CH.witches(g, 960, 300, 0.9, 0.5 + Math.sin(t * 8) * 0.25)], fx: [TXT('"THE WITCHES IN MACBETH"', 0.3, 960, 950, 54, RED)] },
{ cue: 'in general hideousness', ...STAGE({ kind: 'plain' }), cam: on(960, 470, 2.2, 2.0), w: [SINGER(960, 1000, 2.4, 'calm', { pose: 'stand' })] },
{ cue: 'he writes that effie is an old jade', ...DESK({}), cam: on(960, 520, 2.0, 1.85), w: [PAPER(960, 540, 1.0, 0.02, '"AN OLD JADE OF 50"', 'ODEBOLT CHRONICLE')], fx: [TXT('"EFFIE... AN OLD JADE OF FIFTY SUMMERS"', 0.3, 960, 940, 46, RED)] },
{ cue: 'jessie a frisky filly of forty', ...DESK({}), cam: on(960, 520, 2.1, 1.95), w: [PAPER(960, 540, 1.0, 0.02, '"A FRISKY FILLY OF 40"', 'ODEBOLT CHRONICLE')], fx: [TXT('"JESSIE, A FRISKY FILLY OF FORTY"', 0.2, 960, 940, 46, RED)] },
{ cue: 'effie is around thirty', ...KITCH({}), cam: on(900, 480, 2.0, 1.8), figs: [EFFIE(900, { p: 'holdFront', e: 'neutral' })], fx: [TXT('EFFIE: ABOUT 30', 0.3, 1400, 300, 54, INK)] },
{ cue: 'jessie is in her twenties', ...KITCH({}), cam: on(1000, 470, 2.2, 2.0), w: [BIG(1000, 980, 2.3, 'holdFront', ['gown3', 'bun'], 'calm', {})], fx: [TXT('JESSIE: 20s', 0.3, 1450, 300, 54, INK)] },
{ cue: 'other papers reprint the review', ...DESK({}), cam: push(1.1), w: [(g, t) => { for (let i = 0; i < 4; i++) { const k = pop(t, i * 0.3); if (k > 0) DM.paper(g, 600 + i * 240, 560 + (i % 2) * 40, 0.35 * k, (i - 1.5) * 0.08, 'CHERRIES', { mast: ['CHRONICLE', 'LEADER', 'REGISTER', 'GAZETTE'][i] }); } }], figs: [BOY(1600, { p: 'pointUp', e: 'joy', f: -1 })] },
{ cue: 'including the des moines leader', ...TOWN({}), cam: on(960, 560, 1.6, 1.45), figs: [BOY(860, { p: 'holdFront', e: 'joy' })], w: [(g) => DM.paper(g, 1080, 620, 0.4, -0.05, 'CHERRIES', { mast: 'DES MOINES LEADER' })], fx: [date('DES MOINES', 'THE STATE CAPITAL', 0.3)] },
{ cue: 'this time the sisters arent getting a mock trial', ...KITCH({}), cam: push(1.1), figs: [EFFIE(780, { p: 'point', e: 'angry' }), ADDIE(1140, { p: 'crossArms', e: 'angry', f: -1 })], w: [TABLE(960, 400, 680), (g) => DM.paper(g, 960, 650, 0.3, 0.06, 'CHERRIES', { mast: 'LEADER' })] },
{ cue: 'they file a real lawsuit against both papers', ...DESK({}), cam: on(960, 540, 1.6, 1.45), figs: [ADDIE(700, { p: 'reach', e: 'determined' }), LAWYER(1220, { p: 'holdFront', e: 'determined', f: -1 })], w: [(g, t) => CH.stamp(g, 960, 420, 0.7 * pop(t, 0.8), 'LIBEL SUIT', -0.08)] },
{ cue: 'for fifteen thousand dollars', ...DESK({}), cam: on(960, 520, 2.0, 1.8), figs: [ADDIE(760, { p: 'pointUp', e: 'determined' })], fx: [TXT('$15,000', 0.2, 1250, 400, 120, RED)] },
{ cue: 'remember the stage is how they pay the bills', ...KITCH({}), cam: on(960, 540, 1.6, 1.45), figs: [EFFIE(800, { p: 'think', e: 'worried' })], w: [(g) => CH.bills(g, 1200, 660, 0.7, 4)] },
{ cue: 'a review like this reprinted across the state', ...TOWN({}), cam: on(1000, 520, 1.6, 1.45), figs: [MANAGER(820, { p: 'holdFront', e: 'angry' })], w: [(g) => { CH.poster(g, 1200, 460, 0.6, ['CHERRY', 'SISTERS']); DM.paper(g, 900, 560, 0.25, 0.1, 'CHERRIES', { mast: 'LEADER' }); }] },
{ cue: 'can empty a hall before they even arrive', ...STALLS({ full: 0 }), cam: push(1.1, 0, 40), figs: [MANAGER(960, { p: 'shrug', e: 'sad' })], w: [(g, t) => { g.save(); g.translate(1300, 460); g.rotate(clamp(t / 1) * 0.6); CH.poster(g, 0, lerp(0, 300, clamp(t / 1.2)), 0.5, ['CHERRY', 'SISTERS']); g.restore(); }] },
{ cue: 'and then comes the moment', ...COURT({}), cam: { z: [1.0, 1.15], x: [0, 0], y: [0, 0] }, figs: [LAWYER(0, { walk: [300, 700, 0, 2], e: 'determined' })], fx: [date('1898-1899', 'POLK COUNTY COURT', 0.3)] },
{ cue: 'in court according to accounts of the trial', ...COURT({}), cam: push(1.1), figs: [MJUDGE(1300, { p: 'crossArms', e: 'neutral', f: -1 }), EFFIE(0, { walk: [400, 800, 0, 1.6], e: 'determined' })] },
{ cue: 'the sisters perform their act', ...COURT({}), cam: on(960, 520, 1.5, 1.4), figs: [EFFIE(800, { p: 'cheer', e: 'joy' }), MJUDGE(1300, { p: 'crossArms', e: 'shocked', f: -1 }), LAWYER(1600, { p: 'facepalm', e: 'pain', f: -1 })] },
{ cue: 'for the judge', ...COURT({}), cam: on(1300, 470, 2.2, 2.0), w: [BIG(1300, 980, 2.4, 'handsOnHead', ['darkcoat', 'beard', 'glasses'], 'bulge', { f: -1 })] },
{ cue: 'picture it', ...COURT({}), cam: on(800, 470, 2.2, 2.0), w: [SINGER(800, 1000, 2.4, 'sing')] },
{ cue: 'your whole case depends on proving', ...COURT({}), cam: push(1.1), figs: [EFFIE(800, { p: 'explain', e: 'determined' }), ADDIE(560, { p: 'crossArms', e: 'worried' })] },
{ cue: 'and the only way to prove it', ...COURT({}), cam: on(800, 470, 2.4, 2.2), w: [SINGER(800, 1000, 2.4, 'sing')], fx: [TXT('IS TO DO THE ACT', 'w:do', 1350, 300, 54, RED)] },
{ cue: 'the judge rules for the newspapers', ...COURT({}), cam: on(1300, 520, 1.6, 1.45), figs: [MJUDGE(1300, { p: 'pointUp', e: 'determined', f: -1 }), EFFIE(800, { p: 'sad', e: 'sad' })], w: [(g, t) => CH.gavel(g, 1180, 620, 0.7, t < 0.5 ? -0.6 + t : 0)] },
{ cue: 'stay with me', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'explain', e: 'smile' })] },
{ cue: 'and subscribe if you havent', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'point', e: 'happy' })], fx: [{ t: 'subscribe', at: 0.2, press: 1.0, x: 1260, y: 540 }] },
{ cue: 'because this is where four sisters from iowa', ...COURT({}), cam: pan(1000, 700, 540, 1.3), figs: [ADDIE(0, { walk: [1000, 600, 0, 2.5], e: 'determined', f: -1 }), EFFIE(0, { walk: [1200, 800, 0, 2.5], e: 'determined', f: -1 })] },
{ cue: 'the sisters appeal', ...DESK({}), cam: on(960, 540, 1.6, 1.45), figs: [ADDIE(760, { p: 'reach', e: 'determined' }), LAWYER(1160, { p: 'holdFront', e: 'surprised', f: -1 })], w: [(g, t) => CH.stamp(g, 960, 380, 0.7 * pop(t, 0.6), 'IOWA SUPREME COURT', -0.08)] },
{ cue: 'and now the question isnt whether the act is bad', ...SUP({}), cam: push(1.1), figs: [ADDIE(800, { p: 'think', e: 'thinking' })], fx: [TXT('IS THE ACT BAD?', 0.4, 1300, 260, 54, INK)] },
{ cue: 'its whether a newspaper is allowed to say so', ...SUP({}), cam: on(1100, 520, 1.6, 1.45), w: [(g) => DM.paper(g, 1100, 560, 0.55, -0.04, 'CHERRIES', { mast: 'DES MOINES LEADER' })], figs: [ADDIE(760, { p: 'point', e: 'determined' })], fx: [TXT('CAN A PAPER SAY SO?', 0.4, 1100, 200, 60, RED)] },
{ cue: 'because if the answer is no', ...DESK({}), cam: pan(400, 1500, 540, 1.2), figs: [CRITIC(500, { p: 'sit', y: SEAT, s: 1.8, e: 'worried' }), HAMIL(950, { p: 'sit', y: SEAT, s: 1.8, e: 'shocked' }), EDITOR(1400, { p: 'sit', y: SEAT, s: 1.8, e: 'scared' })] },
{ cue: 'every critic in the country has a problem', ...DESK({}), cam: on(950, 460, 2.2, 2.0), w: [BIG(950, 980, 2.4, 'handsOnHead', ['tie', 'moustache', 'slick'], 'scream', { sweat: true })] },
// ========================= PAYOFF: THE RULING
{ cue: 'the twentyeighth of may 1901', ...SUP({ judges: true }), cam: { z: [1.3, 1.05], x: [0, 0], y: [-60, 0] }, figs: [ADDIE(0, { walk: [300, 600, 0, 2], e: 'nervous' })], fx: [date('28 MAY 1901', 'IOWA SUPREME COURT', 0.3)] },
{ cue: 'the iowa supreme court decides', ...SUP({ judges: true }), cam: on(960, 420, 1.5, 1.4), figs: [DEEMER(960, { p: 'stand', e: 'determined', y: 520, s: 1.6 })] },
{ cue: 'cherry versus des moines leader', ...SUP({}), cam: on(960, 520, 1.6, 1.5), figs: [DEEMER(760, { p: 'holdFront', e: 'neutral' })], fx: [TXT('CHERRY v. DES MOINES LEADER', 0.3, 960, 180, 60, RED)] },
{ cue: 'judge horace deemer writes the opinion', ...DESK({}), cam: push(1.1), figs: [DEEMER(860, { p: 'sit', y: SEAT, s: 1.9, e: 'thinking' })], w: [(g, t) => RV.quill(g, 1040 + Math.sin(t * 10) * 10, 620, 0.6, -0.7)], fx: [name('HORACE DEEMER', 'JUSTICE, IOWA SUPREME COURT', 0.3)] },
{ cue: 'editors he says have the right', ...DESK({}), cam: on(960, 520, 1.8, 1.65), figs: [DEEMER(760, { p: 'pointUp', e: 'determined' })], fx: [TXT('"to freely criticize', 'w:freely', 1250, 300, 48, INK), TXT('any and every kind of', 'w:any', 1250, 380, 48, INK), TXT('public performance."', 'w:public', 1250, 460, 48, RED)] },
{ cue: 'what about the cruel bits', ...DESK({}), cam: on(960, 520, 1.8, 1.65), figs: [DEEMER(800, { p: 'think', e: 'thinking' })], w: [(g) => DM.paper(g, 1180, 560, 0.45, 0.05, 'CHERRIES', { mast: 'LEADER' })] },
{ cue: 'the witches', ...DESK({}), cam: on(1180, 480, 2.0, 1.9), w: [(g, t) => CH.witches(g, 1180, 560, 0.8, 0.9)] },
{ cue: 'the madeup ages', ...DESK({}), cam: on(1100, 500, 2.0, 1.9), w: [PAPER(1100, 540, 0.8, 0.02, '"50" "40"', 'ODEBOLT CHRONICLE'), (g, t) => { g.save(); g.strokeStyle = RED; g.lineWidth = 10; g.beginPath(); g.ellipse(1100, 560, 200 * pop(t, 0.3), 70, 0, 0, Math.PI * 2); g.stroke(); g.restore(); }] },
{ cue: 'he writes mere exaggeration', ...DESK({}), cam: on(860, 460, 2.2, 2.0), w: [BIG(860, 980, 2.4, 'explain', ['darkcoat', 'beard', 'glasses'], 'calm', {})], fx: [TXT('"Mere exaggeration,', 0.3, 1350, 260, 46, INK), TXT('or even gross exaggeration,', 'w:even', 1350, 340, 46, INK)] },
{ cue: 'does not of itself make the comment unfair', ...DESK({}), cam: on(860, 460, 2.3, 2.2), w: [BIG(860, 980, 2.4, 'pointUp', ['darkcoat', 'beard', 'glasses'], 'calm', {})], fx: [TXT('does not of itself', 0.1, 1350, 260, 46, INK), TXT('make the comment unfair."', 0.3, 1350, 340, 46, RED)] },
{ cue: 'get up on a stage and invite the public in', ...STAGE({ house: 1 }), cam: push(1.1), figs: [EFFIE(960, { p: 'cheer', e: 'joy' })] },
{ cue: 'and the public is allowed to say what it thinks', ...STALLS({ full: 1 }), cam: on(960, 520, 1.5, 1.4), figs: [CRITIC(760, { p: 'holdFront', e: 'smirk' }), HECK(1200, { p: 'point', e: 'joy', f: -1 })], w: [(g, t) => CH.notebook(g, 900, 600, 0.6, t)] },
{ cue: 'so heres what really happened', ...SUP({}), cam: { z: [1.5, 1.1], x: [0, 0], y: [-30, 0] }, figs: [EFFIE(0, { walk: [500, 800, 0, 2], e: 'awe' })] },
{ cue: 'everyone assumed the sisters were just a joke', ...STALLS({ full: 1 }), cam: push(1.1, 0, 40), figs: [HECK(700, { p: 'facepalm', e: 'joy' }), HECK2(1250, { p: 'handsOnHead', e: 'joy', f: -1 })] },
{ cue: 'actually their lawsuit helped build a rule', ...SUP({}), cam: on(960, 520, 1.5, 1.4), figs: [ADDIE(760, { p: 'pointUp', e: 'determined' }), EFFIE(1160, { p: 'crossArms', e: 'determined', f: -1 })], w: [(g, t) => CH.lawBook(g, 960, 360, 0.5 * pop(t, 0.6), 'FAIR COMMENT')] },
{ cue: 'called fair comment', ...SUP({}), cam: on(960, 420, 2.2, 2.0), w: [(g) => CH.lawBook(g, 960, 420, 0.9, 'FAIR COMMENT', { ribbon: true })], fx: [TXT('FAIR COMMENT', 0.3, 960, 820, 80, RED)] },
{ cue: 'the legal protection that lets a critic', ...STALLS({}), cam: push(1.1), figs: [CRITIC(900, { p: 'sit', y: SEAT, s: 1.9, e: 'smirk' })], w: [(g, t) => CH.notebook(g, 1120, 620, 0.7, t)] },
{ cue: 'call a show terrible', ...STALLS({}), cam: on(1120, 560, 2.2, 2.0), w: [(g, t) => { CH.notebook(g, 1120, 580, 1.2, 4); }], fx: [TXT('★☆☆☆☆', 0.3, 1120, 260, 90, RED)] },
{ cue: 'lawyers and law books still point', ...CLASS({}), cam: push(1.1), figs: [STUDENT(860, { p: 'sit', y: SEAT, s: 1.9, e: 'thinking' })], w: [TABLE(1060, 600, 680), (g) => CH.lawBook(g, 1080, 600, 0.45, 'LIBEL LAW')] },
{ cue: 'to their case today', ...CLASS({}), cam: on(1060, 560, 2.1, 1.9), w: [(g, t) => { CH.lawBook(g, 1060, 560, 0.9, 'CHERRY v. LEADER'); g.save(); g.fillStyle = alpha('#f6e24a', 0.6); g.fillRect(860, 530, 400 * clamp(t / 1), 60); g.restore(); }] },
{ cue: 'the sisters never accept it', ...PARL({}), cam: push(1.1), figs: [EFFIE(780, { p: 'crossArms', e: 'angry' }), ADDIE(1140, { p: 'crossArms', e: 'angry', f: -1 })] },
{ cue: 'in 1903 jessie the youngest', ...STAGE({ kind: 'plain' }), cam: on(960, 520, 1.6, 1.45), figs: [JESSIE(960, { p: 'sad', e: 'sleepy' })], fx: [date('1903', 'HOT SPRINGS, ARKANSAS', 0.3)] },
{ cue: 'falls ill on tour', ...HOTEL({}), cam: on(960, 560, 1.5, 1.4), figs: [EFFIE(760, { p: 'sad', e: 'worried' }), ADDIE(1180, { p: 'sad', e: 'worried', f: -1 })] },
{ cue: 'and dies', ...YARD({}), cam: push(1.1), figs: [EFFIE(700, { p: 'sad', e: 'sad' }), ADDIE(1240, { p: 'sad', e: 'sad', f: -1 })], w: [(g) => CH.grave(g, 960, GY, 1.2, 'JESSIE')] },
{ cue: 'shes barely in her thirties', ...YARD({}), cam: on(960, 620, 1.6, 1.45), figs: [LIZZIE(700, { p: 'sad', e: 'sad' })], w: [(g) => CH.grave(g, 960, GY, 1.2, 'JESSIE')] },
{ cue: 'in 1924 effie runs for mayor', ...TOWN({}), cam: push(1.1), figs: [OLDEFFIE(860, { p: 'pointUp', e: 'determined' }), F(1400, { items: ['flatcap'], p: 'stand', e: 'confused', f: -1 })], w: [(g) => CH.banner(g, 1100, 380, 0.6, 'EFFIE CHERRY', 'FOR MAYOR')], fx: [date('1924', 'CEDAR RAPIDS', 0.3)] },
{ cue: 'two years later she runs again', ...TOWN({}), cam: on(960, 520, 1.6, 1.45), figs: [OLDEFFIE(860, { p: 'cheer', e: 'joy' })], w: [(g) => CH.banner(g, 1180, 400, 0.6, 'EFFIE CHERRY', 'MORAL UPLIFT')], fx: [date('1926', 'AGAIN', 0.3)] },
{ cue: 'she loses both times', ...TOWN({}), cam: on(860, 460, 2.2, 2.0), w: [BIG(860, 980, 2.3, 'crossArms', ['gownold', 'updogrey'], 'calm', {})], fx: [TXT('LOST. TWICE.', 0.3, 1400, 300, 60, RED)] },
{ cue: 'in 1924 the showbiz paper variety', ...DESK({}), cam: push(1.1), figs: [CRITIC(860, { p: 'sit', y: SEAT, s: 1.9, e: 'smirk' })], w: [(g) => DM.paper(g, 1100, 640, 0.3, 0.05, 'CHERRIES', { mast: 'VARIETY' })] },
{ cue: 'as terribleness their act is perfection', ...DESK({}), cam: on(960, 520, 2.0, 1.85), w: [PAPER(960, 540, 1.0, 0.02, 'PERFECTION', 'VARIETY')], fx: [TXT('"AS TERRIBLENESS, THEIR ACT IS PERFECTION."', 0.2, 960, 960, 46, RED)] },
{ cue: 'they open a bakery in cedar rapids', ...STORE({}), cam: push(1.1), figs: [OLDEFFIE(760, { p: 'holdFront', e: 'happy' }), OLDADDIE(1120, { p: 'reach', e: 'smile', f: -1 })], w: [(g) => { for (let i = 0; i < 4; i++) { g.save(); g.fillStyle = '#d9a35a'; g.beginPath(); g.ellipse(860 + i * 70, 640, 34, 22, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.restore(); } }] },
{ cue: 'they try comeback after comeback', ...STAGE({ kind: 'plain', house: 1 }), cam: push(1.1), figs: [OLDEFFIE(800, { p: 'cheer', e: 'joy' }), OLDADDIE(1120, { p: 'cheer', e: 'joy' })], fx: [date('1930s', 'COMEBACK TOURS', 0.3)] },
{ cue: 'and the crowds still come to watch', ...STALLS({ full: 1 }), cam: pan(500, 1400, 540, 1.25), figs: [HECK(700, { p: 'cheer', e: 'joy' }), HECK2(1300, { p: 'cheer', e: 'joy' })] },
{ cue: 'years later a reporter asks her', ...PARL({}), cam: push(1.1), figs: [OLDEFFIE(760, { p: 'sit', y: SEAT, s: 1.8, e: 'neutral' }), REP(1200, { p: 'holdFront', e: 'thinking', f: -1 })], fx: [date('1935', 'CEDAR RAPIDS', 0.3)] },
{ cue: 'effie says its not true', ...PARL({}), cam: on(760, 460, 2.2, 2.0), w: [BIG(760, 980, 2.3, 'crossArms', ['gownold', 'updogrey'], 'calm', {})], fx: [TXT('"IT\'S NOT TRUE,', 0.2, 1320, 280, 54, INK), TXT('NOT A WORD OF IT."', 'w:word', 1320, 360, 54, RED)] },
{ cue: 'and addie says', ...PARL({}), cam: on(1000, 520, 1.6, 1.45), figs: [OLDADDIE(1000, { p: 'stand', e: 'sad' })] },
{ cue: 'i cant understand why were persecuted', ...PARL({}), cam: on(1000, 460, 2.2, 2.0), w: [BIG(1000, 980, 2.3, 'sad', ['gownold', 'updogrey', 'shawl'], 'calm', { look: 1 })], fx: [TXT('"I CAN\'T UNDERSTAND WHY', 0.2, 960, 160, 48, INK), TXT('WE\'RE PERSECUTED AS WE ARE."', 'w:persecuted', 960, 230, 48, RED)] },
{ cue: 'when effie the last of the act dies in 1944', ...FARM({}), cam: push(1.1), figs: [BOY(0, { walk: [1600, 1100, 0, 2], e: 'neutral', f: -1 })], w: [(g) => DM.paper(g, 900, GY - 20, 0.35, 0.02, 'LIBEL SUIT', { mast: 'DES MOINES REGISTER' })], fx: [date('1944', 'EFFIE DIES', 0.3)] },
{ cue: 'the des moines registers headline is about the lawsuit', ...FARM({}), cam: on(960, 540, 2.0, 1.85), w: [PAPER(960, 560, 1.0, -0.02, 'LIBEL SUIT', 'DES MOINES REGISTER')] },
// ========================= END
{ cue: 'every bad review youve ever read', ...STAGE({ house: 1 }), cam: on(960, 520, 1.4, 1.3), figs: [EFFIE(960, { p: 'cheer', e: 'joy' })] },
{ cue: 'because four sisters from iowa sang for a judge', ...STAGE({}), cam: on(960, 470, 2.0, 1.9), w: [SINGER(960, 1000, 2.4, 'sing')] },
{ cue: 'and lost', ...STAGE({ house: 1 }), cam: { z: [1.9, 1.2], x: [0, 0], y: [-60, 0] }, figs: [EFFIE(960, { p: [[0, 'cheer'], [0.6, 'kneel']], e: 'joy' })] },
{ cue: 'if you want to make videos like this one', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'holdFront', e: 'happy' })], fx: [fn((g, t) => { const k = pop(t, 0.2); if (k <= 0) return; g.save(); g.translate(1260, 520); g.scale(k, k); g.rotate(0.04); rr(g, -190, -250, 380, 500, 18); g.fillStyle = '#141414'; g.fill(); g.fillStyle = ACC; g.fillRect(-190, -250, 380, 90); g.font = '900 54px "Nunito"'; g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText('THE STICK', 0, -40); g.fillText('VIDEO', 0, 20); g.fillStyle = ACC; g.fillText('PLAYBOOK', 0, 80); g.restore(); })] },
{ cue: 'its linked below', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'point', e: 'happy' })], fx: [TXT('LINK BELOW ▼', 0.2, 1260, 900, 54, ACC)] },
{ cue: 'subscribe then watch this next', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'point', e: 'happy' })], fx: [{ t: 'subscribe', at: 0.2, press: 1.0, x: 1260, y: 540 }] },
{ cue: 'the woman who convinced the kings own doctors', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: 'point', e: 'happy' })], fx: [TXT('WATCH NEXT ▶', 0.3, 1260, 300, 60, ACC)] },
];
const WC = (cam, d) => ({ t: 'fn', under: true, f: (g, t, info) => { const u = ease.inOut(t / info.dur); const c = { z: lerp(cam.z[0], cam.z[1], u), x: lerp(cam.x[0], cam.x[1], u), y: lerp(cam.y[0], cam.y[1], u) }; layer(g, c, 1, (g) => d(g, t, info)); } });
S.forEach((sp, i) => { const cam = sp.cam || STILL; const ws = (sp.w || []).map((d) => WC(cam, d)); const spec = { band: false, ...sp, cam, fx: [...ws, ...(sp.fx || [])] }; delete spec.w; delete spec.cue; shot('s' + String(i + 1).padStart(3, '0'), spec); });
