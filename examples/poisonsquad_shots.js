// all.js — hand-designed shots for "The Government Fed Young Men Poison at Dinner" (the Poison Squad, Washington DC, 1902-1907; 16:9, lamp-lit, voice only).
// Each spec has a `cue` (the words that start the shot); engine/build_shots.py turns cues into shot times in story/shots.json.
// `w:` entries are world-space drawings drawn over the figures (they move with the camera); `fx:` entries are screen overlays.
// Scenes are reconstructions; no dialogue is invented. Name captions on first appearance only. No chapter cards.
import { ease, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, lerp, clamp } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';
import { shot, T } from '../lib/engine.js';
import * as PS from '../lib/poisonsquad.js';
import * as FG from '../lib/fugates.js';
import * as DE from '../lib/demara.js';
import * as TF from '../lib/toft.js';
import * as MC from '../lib/mccurdy.js';
const ACC = '#f07a1a', INK = '#141414', RED = '#d9483b', GREY = '#6f695e', CREAM = '#fbf4e2', GOLD = '#e0b043';
const GY = 864, SEAT = 774;
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const push = (z = 1.12, x = 0, y = 0, z0 = 1) => ({ z: [z0, z], x: [0, x], y: [0, y] });
const on = (x, y, z = 1.6, z0) => ({ z: [z0 ?? z * 0.92, z], x: [x - 960, x - 960], y: [y - 540, y - 540] });
const pan = (x0, x1, y = 540, z = 1.5) => ({ z: [z, z], x: [x0 - 960, x1 - 960], y: [y - 540, y - 540] });
const R = (info, v) => (typeof v === 'number' ? v : T(info, v, 0));
const pop = (t, a, d = 0.4) => ease.outBack(clamp((t - a) / d));
const fl = (a, b, at = 0, d = 1) => (t) => lerp(a, b, clamp((t - at) / d));
// cast
const F = (x, o = {}) => ({ who: 'PLAIN', x, s: 2.0, e: 'neutral', ...o });
const CLERK = (x, o = {}) => F(x, { items: ['darkcoat', 'tie'], ...o });
const CLERK2 = (x, o = {}) => F(x, { items: ['darkcoat', 'tie', 'slick'], ...o });
const CLERK3 = (x, o = {}) => F(x, { items: ['darkcoat', 'tie', 'glasses'], ...o });
const WILEY = (x, o = {}) => F(x, { items: ['darkcoat', 'beard'], ...o });
const COOK = (x, o = {}) => F(x, { items: ['toque', 'apron'], ...o });
const REPORTER = (x, o = {}) => F(x, { items: ['bowler', 'darkcoat'], ...o });
const NEWSBOY = (x, o = {}) => F(x, { items: ['flatcap'], s: 1.6, ...o });
const SINGER = (x, o = {}) => F(x, { items: ['strawhat', 'redcoat'], ...o });
const TOPHAT = (x, o = {}) => F(x, { items: ['tophat', 'darkcoat', 'moustache'], ...o });
const LADY = (x, o = {}) => F(x, { items: ['bun', 'dress'], s: 1.9, ...o });
const TR = (x, o = {}) => F(x, { items: ['darkcoat', 'moustache', 'glasses'], ...o });
const AGENT = (x, o = {}) => F(x, { items: ['bowler', 'darkcoat'], ...o });
const MODERN = (x, o = {}) => F(x, { items: ['hair'], ...o });
const NARR = (x, o = {}) => F(x, { items: ['scarf'], ...o });
const SIT = (mk, x, o = {}) => mk(x, { p: 'sit', y: SEAT, s: 1.8, ...o });
// overlays
const name = (n, r, at, x = 1420, y = 260) => ({ t: 'name', n, r, at, x, y });
const date = (s, sub, at = 0.2, x = 1560, y = 230) => ({ t: 'date', s, sub, at, x, y });
const fn = (f) => ({ t: 'fn', f });
const TXT = (s, at, x = 960, y = 150, size = 50, col = INK) => fn((g, t, info) => { const k = pop(t, R(info, at)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = 'round'; g.font = `900 ${size}px "Nunito"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = '#ffffff'; g.lineWidth = size * 0.22; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); });
const FLASH = (col = '#fff6d8', a = 0.9, d = 0.35) => fn((g, t) => { const k = 1 - clamp(t / d); if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha(col, a * k); g.fillRect(0, 0, 4000, 4000); g.restore(); });
const SHAKE = (amt = 8) => fn((g, t) => { g.translate(Math.sin(t * 50) * amt, Math.cos(t * 43) * amt); });
// big readable figure (world space)
const BIG = (x, y, s, pose, items, mode, o = {}) => (g, t) => { const p = typeof pose === 'string' ? POSES[pose] : pose; FG.who(g, { x, y, s, pose: p, items, facing: o.f ?? 1, t, expr: 'neutral', shadow: false }, INK); FG.faceBig(g, x, y, s, p, mode, o.f ?? 1, { sweat: o.sweat, t, look: o.look, tears: o.tears }, INK); };
// the clerk at the table, lifting his spoon (thumbnail pose)
const SPOON = { head: [6, -186], sh: [2, -156], hip: [0, -80], eF: [44, -120], hF: [40, -170], eB: [30, -110], hB: [70, -96], kF: [40, -78], fF: [42, 0], kB: [34, -76], fB: [36, 0] };
const spoonAt = (g, x, y, s, k = 1) => { g.save(); g.translate(x + 40 * s, y - 170 * s); g.rotate(-0.5); seg(g, [[0, 0], [0, 70 * s * 0.5]], 7, '#9aa0a0'); g.beginPath(); g.ellipse(0, -10, 14, 20, 0, 0, Math.PI * 2); g.fillStyle = '#c9ccc8'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.restore(); };
const BRAVE = (x, y, s, mode = 'grin', o = {}) => (g, t) => { BIG(x, y, s, SPOON, ['darkcoat', 'tie'], mode, { sweat: true, ...o })(g, t); PS.napkin(g, x + 4 * s, y - 152 * s, s * 0.45); spoonAt(g, x, y, s); };
// sets
const BASE = (o = {}) => ({ set: 'basement', so: o, lamp: { x: 0.5, y: 0.25, falloff: 0.55 } });
const LAB = (o = {}) => ({ set: 'wlab', so: o, lamp: { x: 0.45, y: 0.4, falloff: 0.5 } });
const OFF = (o = {}) => ({ set: 'office', so: o, lamp: { x: 0.25, y: 0.35, falloff: 0.5 } });
const STAGE = (o = {}) => ({ set: 'vstage', so: o, lamp: { x: 0.5, y: 0.45, falloff: 0.5 } });
const PREZ = (o = {}) => ({ set: 'prez', so: o, lamp: { x: 0.5, y: 0.35, falloff: 0.55 } });
const CAP = (o = {}) => ({ set: 'dcdome', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const ROOM = (o = {}) => ({ set: 'lamproom', so: o, lamp: { x: 0.5, y: 0.45 } });
const STORE = (o = {}) => ({ set: 'gstore', so: o, lamp: { x: 0.5, y: 0.35 } });
const STREET = (o = {}) => ({ set: 'sfstreet', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const HALL = (o = {}) => ({ set: 'bankhall', so: { sign: 'WASHINGTON, D.C.', ...o }, lamp: { x: 0.5, y: 0.3 } });
const WARE = (o = {}) => ({ set: 'warehouse', so: o, lamp: { x: 0.5, y: 0.3 } });
const HILL = (o = {}) => ({ set: 'boothill', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
// table fronts (draw over seated figures)
const TBL = (x = 960, w = 1100, o = {}) => (g) => PS.table(g, x, GY, w, { h: 250, ...o });
const TWO = (o = {}) => [TBL(520, 760, { places: 3, ...o.a }), TBL(1420, 760, { places: 3, skull: true, ...o.b })];
const ROW = (mk, xs, e = 'neutral', o = {}) => xs.map((x, i) => SIT([CLERK, CLERK2, CLERK3][i % 3], x, { e, f: o.f ?? (i % 2 ? -1 : 1), ...o }));
const EAT = (t, i = 0) => [[0, 'sit'], [0.5 + i * 0.1, 'sitBack'], [1.0 + i * 0.1, 'sit'], [1.6, 'sitBack']];

const S = [
// ========================= COLD OPEN (= thumbnail): the poison table. 2-3 s cuts, a moving character in every shot.
{ cue: 'washington 1902', ...BASE({}), cam: on(960, 520, 1.0, 0.92), figs: ROW(CLERK, [300, 620, 1300, 1620], 'neutral'), w: [...TWO()], fx: [date('1902', 'WASHINGTON, D.C.', 0.3)] },
{ cue: 'a young man tucks a white napkin', ...BASE({ sign: false }), cam: on(760, 520, 1.6, 1.45), w: [BRAVE(760, 900, 2.6, 'smile', { sweat: false }), TBL(960, 1500, { places: 2 })] },
{ cue: 'smiles and picks up his spoon', ...BASE({ sign: false }), cam: on(760, 470, 2.1, 1.9), w: [BRAVE(760, 900, 2.6, 'grin'), TBL(960, 1500, { places: 2 })] },
{ cue: 'somewhere on this table is poison', ...BASE({ sign: false }), cam: on(1180, 600, 2.2, 1.9), w: [BRAVE(760, 900, 2.6, 'grin'), TBL(960, 1500, { places: 2, skull: true, skullX: 1060, skullS: 1.1 })], fx: [FLASH('#fff6d8', 0.4, 0.2)] },
{ cue: 'and he signed up for this', ...BASE({ sign: false }), cam: on(760, 440, 2.4, 2.1), w: [BRAVE(760, 900, 2.6, 'bulge'), TBL(960, 1500, { places: 2, skull: true, skullX: 1060, skullS: 1.1 })] },
{ cue: 'before hes allowed to eat', ...BASE({ scale: 1250 }), cam: push(1.15, 180), figs: [CLERK(0, { walk: [500, 1100, 0, 2], e: 'scared' })] },
{ cue: 'he strips down and steps on a scale', ...BASE({ scale: 1250, needle: 0.6 }), cam: on(1200, 600, 1.8, 1.6), figs: [F(1160, { p: 'crossArms', e: 'scared', items: ['stripped'] })] },
{ cue: 'someone writes down his weight', ...BASE({ sign: false }), cam: on(960, 560, 2.4, 2.1), w: [(g, t) => { PS.ledger(g, 960, 600, 1.3); const k = clamp(t / 1.4); seg(g, [[860, 560], [860 + 160 * k, 560]], 5, INK); seg(g, [[860 + 160 * k, 560], [880 + 160 * k, 470]], 8, '#3a3a3a'); }] },
{ cue: 'then his pulse', ...BASE({ scale: 1450 }), cam: on(900, 520, 2.0, 1.8), figs: [CLERK(780, { p: 'holdFront', e: 'scared' }), WILEY(1050, { p: 'reach', e: 'thinking', f: -1 })] },
{ cue: 'then his temperature', ...BASE({ sign: false }), cam: on(800, 400, 2.6, 2.3), w: [BIG(800, 900, 2.4, 'stand', ['darkcoat', 'tie'], 'bulge', { sweat: true }), (g, t) => PS.thermometer(g, 880, 470 - Math.min(t, 0.5) * 20, 1.3, { rot: 1.2 })] },
{ cue: 'eleven other young men are doing the same thing', ...BASE({ scale: 1500 }), cam: pan(400, 1300, 560, 1.4), figs: [CLERK(200, { e: 'scared' }), CLERK2(420, { e: 'neutral', p: 'crossArms' }), CLERK3(640, { e: 'scared', p: 'handsOnHead' }), CLERK(860, { e: 'neutral' }), CLERK2(1080, { e: 'scared', p: 'crossArms' }), CLERK3(1500, { e: 'scared', p: 'crossArms' })] },
{ cue: 'in the basement of a government building', ...BASE({}), cam: { z: [1.5, 1.0], x: [0, 0], y: [-60, 0] }, figs: ROW(CLERK, [300, 620, 1300, 1620], 'neutral'), w: [...TWO()] },
{ cue: 'in suits and stiff collars', ...BASE({ sign: false }), cam: on(960, 520, 2.0, 1.8), figs: [CLERK(780, { p: 'stand', e: 'neutral' }), CLERK2(1140, { p: [[0, 'stand'], [0.6, 'reach'], [1.2, 'stand']], e: 'smile', f: -1 })] },
{ cue: 'there are two tables', ...BASE({}), cam: push(1.08), figs: ROW(CLERK, [300, 620, 1300, 1620], 'neutral'), w: [...TWO()], fx: [TXT('1', 0.3, 520, 300, 90, INK), TXT('2', 0.7, 1420, 300, 90, INK)] },
{ cue: 'one table gets normal food', ...BASE({}), cam: on(520, 560, 1.7, 1.5), figs: ROW(CLERK, [300, 620], 'smile', { p: EAT() }), w: [TBL(520, 760, { places: 3 })], fx: [TXT('CLEAN', 0.3, 520, 260, 64, '#3d7a3a')] },
{ cue: 'the other gets the dose', ...BASE({}), cam: on(1420, 560, 1.7, 1.5), figs: ROW(CLERK, [1300, 1620], 'scared', { p: EAT() }), w: [TBL(1420, 760, { places: 3, skull: true })], fx: [TXT('DOSED', 0.3, 1420, 260, 64, RED)] },
{ cue: 'and nobody tells you which one', ...BASE({}), cam: on(960, 560, 1.3, 1.2), figs: [CLERK(960, { p: [[0, 'think'], [0.7, 'shrug']], e: 'confused' })], w: [(g) => { PS.plate(g, 760, 640, 1.4); PS.plate(g, 1160, 640, 1.4); }], fx: [TXT('?', 0.4, 760, 520, 90, RED), TXT('?', 0.6, 1160, 520, 90, RED)] },
{ cue: 'youre thinking surely this is illegal', ...BASE({ sign: false }), cam: on(900, 440, 2.3, 2.0), w: [BIG(900, 900, 2.4, 'think', ['darkcoat', 'tie'], 'bulge', { sweat: true })] },
{ cue: 'it isnt', ...BASE({}), cam: on(960, 520, 1.6, 1.4), figs: [CLERK(700, { p: 'sit', y: SEAT, s: 1.8, e: 'shocked' })], w: [TBL(800, 700, { places: 1 })], fx: [TXT("IT ISN'T.", 0.15, 1300, 260, 90, RED)] },
{ cue: 'and the man running it works', ...BASE({}), cam: push(1.1, 200), figs: [WILEY(0, { walk: [1900, 1350, 0, 2.2], f: -1, e: 'determined' }), SIT(CLERK, 600, { e: 'scared' })], w: [TBL(600, 600, { places: 1 })], fx: [name('THE MAN IN CHARGE', 'U.S. GOVERNMENT', 1.0)] },
{ cue: 'so why would anyone sit down', ...BASE({}), cam: on(1300, 480, 2.0, 1.8), figs: [WILEY(1350, { p: 'holdFront', e: 'thinking', f: -1 })], w: [(g) => PS.ledger(g, 1240, 600, 0.45)] },
{ cue: 'and who is really being poisoned here', ...BASE({ sign: false }), cam: on(760, 470, 2.4, 2.1), w: [BRAVE(760, 900, 2.6, 'bulge'), TBL(960, 1500, { places: 2, skull: true, skullX: 1060, skullS: 1.1 })], fx: [SHAKE(3)] },
{ cue: 'because the answer is not who you think', ...BASE({}), cam: { z: [1.6, 1.15], x: [300, 0], y: [0, 0] }, figs: ROW(CLERK, [300, 620, 1300, 1620], 'neutral', { p: EAT() }), w: [...TWO()] },
{ cue: 'day after day the men eat', ...BASE({}), cam: pan(600, 1300, 560, 1.4), figs: ROW(CLERK, [300, 620, 1300, 1620], 'smile', { p: EAT() }), w: [...TWO()] },
{ cue: 'and then they notice something', ...BASE({}), cam: on(620, 520, 2.0, 1.8), figs: [SIT(CLERK2, 620, { e: 'confused', p: [[0, 'sit'], [0.8, 'think']] })], w: [TBL(620, 700, { places: 1, butter: true })] },
{ cue: 'the butter tastes a little off', ...BASE({ sign: false }), cam: on(800, 430, 2.4, 2.1), w: [BIG(800, 900, 2.4, 'think', ['darkcoat', 'tie', 'slick'], 'bulge', {}), (g) => PS.butter(g, 1080, 560, 1.8)] },
{ cue: 'so they quietly stop eating the butter', ...BASE({}), cam: on(960, 600, 1.7, 1.5), w: [TBL(960, 1100, { places: 3 }), (g, t) => PS.butter(g, 760 - clamp(t / 1.2) * 300, 616, 1.0)], figs: [SIT(CLERK, 760, { p: 'reach', e: 'smirk' }), SIT(CLERK3, 1160, { e: 'neutral', f: -1 })] },
{ cue: 'then the milk', ...BASE({}), cam: on(1160, 600, 1.9, 1.7), w: [TBL(960, 1100, { places: 3 }), (g, t) => PS.milkGlass(g, 1240 + clamp(t / 1) * 260, 620, 1.2)], figs: [SIT(CLERK3, 1160, { p: 'reach', e: 'smirk', f: -1 })] },
{ cue: 'the plates come back', ...BASE({}), cam: push(1.12, 300), figs: [COOK(0, { walk: [700, 1500, 0, 2.5], p: 'holdFront', e: 'confused' })], w: [(g, t) => { const x = lerp(820, 1620, clamp(t / 2.5)); PS.plate(g, x, 560, 1.1); PS.butter(g, x + 10, 556, 0.7); }] },
{ cue: 'the man in charge sees it', ...BASE({}), cam: on(1300, 480, 2.0, 1.8), figs: [WILEY(1300, { p: 'crossArms', e: 'angry', f: -1 })] },
{ cue: 'and his answer is simple', ...BASE({}), cam: on(1300, 460, 2.4, 2.1), w: [BIG(1300, 900, 2.4, 'crossArms', ['darkcoat', 'beard'], 'calm', { f: -1 })] },
{ cue: 'no more hiding it in the food', ...BASE({}), cam: on(1100, 520, 1.7, 1.5), figs: [WILEY(1200, { p: 'point', e: 'determined', f: -1 })], w: [(g) => PS.butter(g, 900, 640, 1.4)], fx: [TXT('NO MORE', 0.3, 960, 200, 64, RED)] },
{ cue: 'from now on it comes in a capsule', ...BASE({ sign: false }), cam: on(960, 520, 2.4, 2.1), w: [(g, t) => { PS.capsule(g, 960, 520, 3.2 * pop(t, 0.1), { rot: -0.3 + t * 0.1 }); }] },
{ cue: 'and he stands there', ...BASE({}), cam: on(900, 540, 1.6, 1.45), figs: [SIT(CLERK, 700, { e: 'scared' }), WILEY(1050, { p: 'crossArms', e: 'determined', f: -1 })], w: [TBL(700, 600, { places: 1, capsules: true })] },
{ cue: 'watches you swallow it', ...BASE({ sign: false }), cam: on(760, 440, 2.4, 2.1), w: [BIG(760, 900, 2.4, 'holdFront', ['darkcoat', 'tie'], 'bulge', { sweat: true }), (g, t) => { if (t < 1.0) PS.capsule(g, 790, 420 + t * 30, 0.9); }] },
{ cue: 'on the wall according to later accounts', ...BASE({}), cam: { z: [1.2, 2.0], x: [0, 620 - 960], y: [0, 225 - 540] }, figs: ROW(CLERK, [300, 1300], 'neutral'), w: [TBL(520, 760, { places: 3 })] },
{ cue: 'none but the brave can eat the fare', ...BASE({}), cam: on(760, 420, 1.35, 1.25), figs: [CLERK(1000, { p: [[0, 'stand'], [1.4, 'cheer']], e: 'scared', s: 1.8 })] },
// ========================= CH1 THE CHEMIST WHO COULDN'T PROVE IT (first context at ~1:25)
{ cue: 'the man with the notebook is harvey wiley', ...LAB({}), cam: push(1.08), figs: [WILEY(960, { p: 'explain', e: 'smile' })], fx: [name('HARVEY WILEY', 'CHIEF CHEMIST, U.S. DEPT. OF AGRICULTURE', 0.4)] },
{ cue: 'he grew up on a farm in indiana', ...HILL({}), cam: push(1.08), figs: [F(800, { items: ['strawhat'], s: 1.5, p: [[0, 'reach'], [0.6, 'crouch'], [1.2, 'reach']], e: 'smile' })], fx: [date('INDIANA', 'A FARM BOY', 0.3)] },
{ cue: 'fought briefly in the civil war', ...{ set: 'shiloh', so: {}, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } }, cam: push(1.1), figs: [F(900, { items: ['kepi', 'bluecoat'], s: 1.7, p: 'stand', e: 'determined' })] },
{ cue: 'and since 1883', ...LAB({ sign: 'BUREAU OF CHEMISTRY' }), cam: on(960, 520, 1.3, 1.2), figs: [WILEY(700, { p: 'holdFront', e: 'thinking' })], fx: [date('1883', 'CHIEF CHEMIST', 0.3)] },
{ cue: 'and hes worried about what americans are eating', ...STORE({}), cam: push(1.1), figs: [WILEY(700, { p: 'think', e: 'thinking' }), LADY(1300, { p: 'holdFront', e: 'smile', f: -1 })] },
{ cue: 'because in 1902 theres no national law', ...CAP({}), cam: push(1.08), figs: [WILEY(800, { p: 'shrug', e: 'angry' })], fx: [TXT('NO FOOD LAW', 0.4, 1350, 250, 64, RED)] },
{ cue: 'none', ...CAP({}), cam: on(800, 430, 2.2, 1.9), figs: [WILEY(800, { p: 'crossArms', e: 'angry' })], fx: [TXT('NONE.', 0.1, 1300, 250, 100, RED)] },
{ cue: 'to stop food from rotting', ...STORE({}), cam: pan(500, 1400, 540, 1.3), figs: [F(600, { items: ['apron', 'moustache'], p: [[0, 'reach'], [0.5, 'holdFront'], [1, 'reach']], e: 'smile' })] },
{ cue: 'borax in meat and butter', ...STORE({}), cam: on(900, 560, 1.7, 1.5), figs: [F(760, { items: ['apron', 'moustache'], p: [[0, 'reach'], [0.3, 'holdFront'], [0.6, 'reach'], [0.9, 'holdFront']], e: 'smile' })], w: [(g) => PS.boraxBox(g, 1080, 700, 1.0), (g, t) => { for (let i = 0; i < 12; i++) { const u = (t * 1.5 + i / 12) % 1; circle(g, 940 + i * 6, 560 + u * 120, 5, alpha('#ffffff', 1 - u)); } }] },
{ cue: 'formaldehyde in milk', ...CAP({}), cam: push(1.1), figs: [F(800, { items: ['flatcap'], p: 'holdFront', e: 'smile' })], w: [(g) => { PS.fakeJar(g, 1000, GY, 1.2, { kind: 'churn' }); PS.bottle(g, 880, 640, 0.8, { label: 'FORMALDEHYDE', col: '#e8e4d0', size: 9 }); }] },
{ cue: 'other chemicals in canned goods', ...STORE({}), cam: on(1200, 500, 1.6, 1.45), figs: [LADY(900, { p: 'reach', e: 'smile' })] },
{ cue: 'nobody has to tell you', ...STORE({}), cam: on(900, 480, 2.0, 1.8), figs: [LADY(900, { p: 'holdFront', e: 'happy' })], fx: [TXT('NO LABEL', 0.4, 1350, 260, 60, RED)] },
{ cue: 'and thats just the chemicals', ...LAB({}), cam: push(1.08), figs: [WILEY(800, { p: 'facepalm', e: 'angry' })] },
{ cue: 'wileys lab has spent years catching fake food', ...LAB({}), cam: on(700, 560, 1.5, 1.35), figs: [WILEY(620, { p: 'reach', e: 'thinking' })], w: [(g) => { PS.fakeJar(g, 900, 634, 0.9); PS.fakeJar(g, 1060, 634, 0.9, { kind: 'jam' }); }] },
{ cue: 'cheap syrup sold as honey', ...LAB({}), cam: on(960, 560, 2.2, 1.9), w: [(g, t) => { PS.fakeJar(g, 960, 700, 1.6); for (let i = 0; i < 6; i++) { const u = (t + i / 6) % 1; circle(g, 960, 420 + u * 140, 10, alpha('#f0c35a', 1 - u)); } }], fx: [TXT('HONEY?', 0.4, 960, 200, 70, RED)] },
{ cue: 'milk watered down', ...CAP({}), cam: push(1.12), figs: [F(800, { items: ['flatcap'], p: [[0, 'reach'], [0.5, 'holdFront'], [1, 'reach']], e: 'smirk' })], w: [(g) => PS.fakeJar(g, 1000, GY, 1.2, { kind: 'churn' })], fx: [TXT('+ WATER + CHALK', 0.7, 1300, 260, 54, RED)] },
{ cue: 'strawberry jam made from apples', ...LAB({}), cam: on(960, 560, 2.0, 1.8), w: [(g, t) => { PS.fakeJar(g, 960, 720, 1.8, { kind: 'jam' }); }], fx: [TXT('APPLES + GLUCOSE', 0.4, 960, 180, 52, INK), TXT('+ GRASS SEED', 1.6, 960, 250, 52, RED)] },
{ cue: 'if its in a jar', ...STORE({}), cam: on(960, 500, 1.5, 1.35), figs: [LADY(960, { p: 'shrug', e: 'confused' })] },
{ cue: 'the companies say its harmless', ...HALL({}), cam: push(1.1), figs: [TOPHAT(700, { p: 'explain', e: 'smile' }), TOPHAT(1200, { p: 'crossArms', e: 'smirk', f: -1 })] },
{ cue: 'wiley suspects it isnt', ...LAB({}), cam: on(900, 480, 2.0, 1.8), figs: [WILEY(900, { p: 'think', e: 'thinking' })], w: [(g) => PS.boraxBox(g, 1140, 640, 0.8)] },
{ cue: 'but nobody has ever tested these chemicals', ...LAB({}), cam: push(1.1, -100), figs: [WILEY(800, { p: [[0, 'think'], [1.2, 'point']], e: 'determined' })], fx: [TXT('TESTED ON PEOPLE: 0', 0.5, 1350, 250, 52, RED)] },
{ cue: 'so he decides to', ...LAB({}), cam: on(800, 440, 2.4, 2.1), w: [BIG(800, 900, 2.4, 'point', ['darkcoat', 'beard'], 'grin', {})] },
{ cue: 'congress gives him five thousand dollars', ...CAP({}), cam: push(1.08), figs: [WILEY(900, { p: 'cheer', e: 'happy' })], fx: [TXT('$5,000', 0.4, 1350, 260, 90, '#3d7a3a')] },
{ cue: 'he puts out a call for volunteers', ...OFF({}), cam: push(1.1), figs: [WILEY(700, { p: 'point', e: 'smile' })], w: [(g) => { g.save(); g.translate(1200, 380); g.fillStyle = CREAM; g.fillRect(-180, -120, 360, 240); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(-180, -120, 360, 240); g.restore(); PS.lbl(g, 'WANTED:', 1200, 320, 40, INK); PS.lbl(g, 'VOLUNTEERS', 1200, 380, 40, RED); PS.lbl(g, 'FREE MEALS', 1200, 440, 30, INK); }] },
{ cue: 'young men healthy of good character', ...OFF({}), cam: pan(500, 1400, 560, 1.3), figs: [CLERK(300, {}), CLERK2(560, { e: 'smile' }), CLERK3(820, {}), CLERK(1080, { e: 'smile' }), CLERK2(1340, {}), CLERK3(1600, { e: 'smile' })] },
{ cue: 'hundreds apply', ...CAP({}), cam: push(1.1), figs: [...[200, 380, 560, 740, 920, 1100, 1280, 1460, 1640].map((x, i) => [CLERK, CLERK2, CLERK3][i % 3](x, { s: 1.4, e: 'smile', p: i % 2 ? 'wave' : 'stand' }))], fx: [TXT('HUNDREDS', 0.3, 960, 200, 80, INK)] },
{ cue: 'he picks twelve', ...OFF({}), cam: on(960, 560, 1.3, 1.2), figs: [WILEY(400, { p: 'point', e: 'smile' }), ...[700, 900, 1100, 1300, 1500].map((x, i) => [CLERK, CLERK2, CLERK3][i % 3](x, { s: 1.6, e: 'happy', p: 'cheer' }))], fx: [TXT('12', 0.3, 1400, 200, 110, RED)] },
{ cue: 'many are clerks from his own department', ...OFF({}), cam: on(800, 520, 1.5, 1.35), figs: [SIT(CLERK, 600, { e: 'neutral', p: [[0, 'sit'], [0.5, 'sitBack'], [1, 'sit']] }), SIT(CLERK2, 1300, { e: 'neutral', f: -1 })] },
{ cue: 'some are medical students', ...ROOM({}), cam: push(1.1), figs: [CLERK3(800, { p: 'holdFront', e: 'smile' })], w: [(g) => DE.textbook(g, 1150, 600, 0.9, 0, 'MEDICINE')] },
{ cue: 'the deal three free meals a day', ...BASE({}), cam: push(1.1), figs: ROW(CLERK, [400, 760, 1160], 'happy', { p: EAT() }), w: [TBL(780, 1200, { places: 3 })], fx: [TXT('3 FREE MEALS', 0.4, 1350, 220, 60, '#3d7a3a')] },
{ cue: 'in return you eat your meals here', ...BASE({}), cam: on(780, 560, 1.6, 1.45), figs: [SIT(CLERK, 760, { e: 'neutral' })], w: [TBL(780, 700, { places: 1 })], fx: [TXT('ONLY HERE', 0.4, 1300, 240, 60, INK)] },
{ cue: 'you hand over your urine', ...LAB({}), cam: push(1.12), figs: [CLERK(700, { p: 'holdFront', e: 'scared' }), WILEY(1100, { p: 'reach', e: 'thinking', f: -1 })], w: [(g) => { PS.bottle(g, 880, 600, 0.6, { skull: false, col: '#f0e090', label: 'No. 7' }); }] },
{ cue: 'your sweat your hair', ...LAB({}), cam: on(900, 480, 2.2, 1.9), w: [BIG(800, 900, 2.4, 'stand', ['darkcoat', 'tie'], 'bulge', { sweat: true }), (g, t) => { seg(g, [[950, 260], [1000 + t * 40, 200]], 6, '#9aa0a0'); }] },
{ cue: 'you keep your mouth shut', ...BASE({}), cam: on(900, 440, 2.4, 2.1), w: [BIG(900, 900, 2.4, 'facepalm', ['darkcoat', 'tie', 'slick'], 'calm', {})], fx: [TXT('SHH', 0.3, 1300, 260, 80, INK)] },
{ cue: 'and you agree that if anything happens', ...OFF({}), cam: on(960, 560, 1.7, 1.5), figs: [CLERK(800, { p: 'holdFront', e: 'scared' })], w: [(g, t) => { PS.ledger(g, 1150, 620, 0.7); const k = clamp(t / 2); seg(g, [[1100, 640], [1100 + 120 * k, 630 + Math.sin(k * 20) * 8]], 4, INK); }] },
{ cue: 'you wont sue', ...OFF({}), cam: on(1150, 600, 2.2, 2.0), w: [(g) => { TF.gavel(g, 1150, 600, 1.2); }], fx: [TXT('NO LAWSUITS', 0.2, 1150, 300, 64, RED)] },
{ cue: 'six men eat the clean food', ...BASE({}), cam: on(520, 560, 1.4, 1.3), figs: ROW(CLERK, [240, 520, 800], 'smile', { p: EAT() }), w: [TBL(520, 900, { places: 3 })], fx: [TXT('CLEAN', 0.3, 520, 260, 60, '#3d7a3a')] },
{ cue: 'six eat the dosed food', ...BASE({}), cam: on(1420, 560, 1.4, 1.3), figs: ROW(CLERK, [1140, 1420, 1700], 'scared', { p: EAT() }), w: [TBL(1420, 900, { places: 3, skull: true })], fx: [TXT('DOSED', 0.3, 1420, 260, 60, RED)] },
{ cue: 'every week or two the tables swap', ...BASE({}), cam: push(1.05), figs: [CLERK(0, { walk: [400, 1300, 0, 3], e: 'scared' }), CLERK2(0, { walk: [1500, 600, 0, 3], f: -1, e: 'happy' })], w: [...TWO()] },
{ cue: 'every man takes his turn at the poison table', ...BASE({ sign: false }), cam: on(760, 470, 2.1, 1.9), w: [BRAVE(760, 900, 2.6, 'grin'), TBL(960, 1500, { places: 2, skull: true, skullX: 1060, skullS: 1.1 })] },
{ cue: 'wiley wants it all kept quiet', ...BASE({ stairs: true }), cam: push(1.1, 200), figs: [WILEY(1400, { p: 'reach', e: 'determined', f: 1 })], w: [(g, t) => { const k = clamp(t / 1.5); g.save(); g.fillStyle = '#5a3a24'; g.fillRect(1500, 300, 300 * k, 560); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(1500, 300, 300 * k, 560); g.restore(); }] },
{ cue: 'a government experiment behind closed doors', ...BASE({}), cam: { z: [1.0, 1.25], x: [0, 0], y: [0, 40] }, figs: ROW(CLERK, [300, 620, 1300, 1620], 'neutral', { p: EAT() }), w: [...TWO()] },
{ cue: 'it doesnt stay quiet for long', ...CAP({}), cam: push(1.12, 200), figs: [REPORTER(0, { walk: [1900, 1300, 0, 2], f: -1, e: 'smirk' })] },
// ========================= CH2 FAMOUS OVERNIGHT
{ cue: 'a reporter at the washington post', ...CAP({}), cam: on(1200, 520, 1.6, 1.45), figs: [REPORTER(1200, { p: 'holdFront', e: 'smirk' })], w: [(g, t) => { const k = clamp(t / 2); seg(g, [[1250, 600], [1250 + 60 * k, 600 + Math.sin(t * 20) * 6]], 4, INK); }] },
{ cue: 'and he gives the men a name', ...CAP({}), cam: on(1200, 440, 2.3, 2.0), w: [BIG(1200, 900, 2.4, 'point', ['bowler', 'darkcoat'], 'grin', { f: -1 })] },
{ cue: 'the poison squad', ...ROOM({}), cam: on(960, 520, 1.6, 1.4), w: [(g, t) => PS.paper(g, 960, 520, 0.9 * pop(t, 0, 0.5), { rot: -0.04 + (1 - clamp(t)) * 2 })], fx: [FLASH('#ffffff', 0.6, 0.3)] },
{ cue: 'overnight twelve unknown clerks are famous', ...CAP({ papers: true }), cam: push(1.1), figs: [NEWSBOY(1100, { p: [[0, 'wave'], [0.5, 'holdFront'], [1, 'wave']], e: 'happy' }), LADY(600, { p: 'holdFront', e: 'surprised' }), TOPHAT(1500, { p: 'holdFront', e: 'surprised', f: -1 })] },
{ cue: 'papers across the country follow along', ...ROOM({}), cam: push(1.1), figs: [F(700, { items: ['moustache', 'darkcoat'], p: 'sit', y: SEAT, s: 1.8, e: 'surprised' }), LADY(1200, { p: 'sit', y: SEAT, s: 1.7, e: 'happy', f: -1 })], w: [(g) => PS.paper(g, 900, 560, 0.45, { lines: ['SQUAD', 'DINES'] })] },
{ cue: 'when christmas comes', ...BASE({}), cam: push(1.08), figs: ROW(CLERK, [400, 760, 1160], 'happy', { p: EAT() }), w: [TBL(780, 1200, { places: 3 }), (g) => PS.turkey(g, 780, 600, 1.2)], fx: [date('CHRISTMAS 1902', 'THE BASEMENT TABLE', 0.3)] },
{ cue: 'the post prints what it calls an unofficial menu', ...ROOM({}), cam: on(960, 520, 1.6, 1.45), w: [(g) => PS.paper(g, 960, 520, 0.9, { lines: ['XMAS', 'MENU'], hs: 70 })], fx: [TXT('UNOFFICIAL', 0.6, 1400, 300, 50, RED)] },
{ cue: 'on the day after christmas 1902', ...ROOM({}), cam: on(960, 520, 1.5, 1.4), w: [(g) => PS.paper(g, 960, 540, 0.9, { lines: ['BORAX', 'DIET'], date: 'DEC. 26, 1902' })] },
{ cue: 'the borax diet is beginning to show its effect', ...BASE({ scale: 960, needle: 0.3 }), cam: on(960, 560, 1.7, 1.5), figs: [CLERK(960, { p: 'crossArms', e: 'scared', s: 1.8 })], fx: [TXT('"BEGINNING TO SHOW ITS EFFECT"', 0.4, 1000, 330, 44, RED)] },
{ cue: 'six of the men the paper notes', ...BASE({ scale: 960, needle: 0.1 }), cam: on(960, 500, 2.2, 2.0), w: [(g, t) => PS.brassScale(g, 960, 1000, 1.6, { a: 0.4 - clamp(t / 2) * 0.3, t })], fx: [TXT('AVOIRDUPOIS', 1.6, 960, 180, 64, INK)] },
{ cue: 'thats an old word for weight', ...BASE({}), cam: on(960, 520, 1.8, 1.6), figs: [CLERK(960, { p: 'holdFront', e: 'smirk' })], w: [(g, t) => { seg(g, [[900, 560], [1020, 560]], 10, '#5a3a24'); }], fx: [TXT('= WEIGHT', 0.3, 1350, 280, 64, RED)] },
{ cue: 'and the meals themselves', ...BASE({}), cam: push(1.1), figs: ROW(CLERK, [400, 760, 1160], 'neutral', { p: EAT() }), w: [TBL(780, 1200, { places: 3 })] },
{ cue: 'a white tablecloth', ...BASE({ sign: false }), cam: on(960, 640, 2.2, 1.9), w: [TBL(960, 1400, { places: 2 })] },
{ cue: 'silver on the table', ...BASE({ sign: false }), cam: on(760, 620, 2.6, 2.3), w: [TBL(960, 1400, { places: 2 }), (g, t) => { const k = (t * 0.8) % 1; g.save(); g.globalAlpha = 1 - k; PS.glow(g, 680, 610, 60, '#ffffff', 0.9); g.restore(); }] },
{ cue: 'a hired cook', ...BASE({}), cam: on(1560, 440, 1.8, 1.6), figs: [COOK(1560, { p: [[0, 'holdFront'], [0.8, 'wave']], e: 'happy', y: 640, s: 1.5 })] },
{ cue: 'one los angeles paper noted', ...ROOM({}), cam: push(1.08), w: [(g) => PS.paper(g, 960, 540, 0.9, { mast: 'LOS ANGELES TIMES', lines: ['NO WAIT-', 'RESSES'], hs: 56, red: false })], figs: [LADY(1400, { p: 'holdFront', e: 'smirk', f: -1 })] },
{ cue: 'and that the boarders always leave the table a little hungry', ...BASE({}), cam: on(760, 540, 1.8, 1.6), figs: [SIT(CLERK2, 760, { p: [[0, 'sit'], [0.8, 'facepalm']], e: 'sad' })], w: [TBL(760, 700, { places: 1 }), (g) => PS.plate(g, 760, 618, 1.2, { food: '#ffffff' })], fx: [TXT('STILL HUNGRY', 1.2, 1300, 260, 58, INK)] },
{ cue: 'a newspaper poet writes them an ode', ...ROOM({}), cam: push(1.1), figs: [F(700, { items: ['wildhair', 'darkcoat'], p: [[0, 'think'], [0.8, 'explain']], e: 'happy' })], w: [(g, t) => { for (let i = 0; i < 3; i++) { const k = clamp(t - 0.8 - i * 0.5); if (k <= 0) continue; PS.plate(g, 1100 + i * 220, 420 - k * 60, 0.9, { food: '#ffffff' }); PS.bottle(g, 1100 + i * 220, 400 - k * 60, 0.35, {}); } }] },
{ cue: 'prussic acid morphine stew', ...ROOM({}), cam: on(1320, 360, 1.8, 1.6), w: [(g) => { for (let i = 0; i < 3; i++) { PS.plate(g, 1100 + i * 220, 360, 0.9, { food: '#ffffff' }); PS.bottle(g, 1100 + i * 220, 340, 0.35, {}); } }], fx: [TXT('MORPHINE STEW', 0.6, 1320, 180, 50, RED)] },
{ cue: 'wiley orders the men not to talk', ...BASE({}), cam: push(1.1), figs: [WILEY(1300, { p: 'point', e: 'angry', f: -1 }), CLERK(600, { p: 'facepalm', e: 'scared' }), CLERK2(860, { e: 'scared' })] },
{ cue: 'its no use', ...CAP({}), cam: on(960, 520, 1.5, 1.35), figs: [REPORTER(600, { p: 'point', e: 'happy' }), REPORTER(900, { p: 'holdFront', e: 'smirk' }), REPORTER(1250, { p: 'wave', e: 'happy', f: -1 })] },
{ cue: 'reporters wait outside', ...CAP({}), cam: push(1.12, -100), figs: [REPORTER(500, { p: 'crossArms', e: 'smirk' }), REPORTER(760, { p: 'holdFront', e: 'thinking' }), CLERK(0, { walk: [1500, 1900, 0.6, 1.4], e: 'scared', f: 1 })] },
{ cue: 'people want to know who these brave young men are', ...CAP({}), cam: push(1.08), figs: [LADY(600, { p: 'holdFront', e: 'surprised' }), TOPHAT(900, { p: 'think', e: 'thinking' }), NEWSBOY(1250, { p: 'wave', e: 'happy', f: -1 })], w: [(g) => PS.paper(g, 600, 560, 0.3)] },
{ cue: 'and whether theyll survive dinner', ...BASE({ sign: false }), cam: on(760, 470, 2.1, 1.9), w: [BRAVE(760, 900, 2.6, 'bulge'), TBL(960, 1500, { places: 2, skull: true, skullX: 1060, skullS: 1.1 })] },
{ cue: 'then show business joins in', ...STAGE({}), cam: push(1.1), figs: [SINGER(0, { walk: [400, 900, 0, 1.6], e: 'happy', p: 'cheer', y: 777 })] },
{ cue: 'minstrel shows the big stage acts', ...STAGE({}), cam: on(960, 520, 1.3, 1.2), figs: [SINGER(800, { p: [[0, 'cheer'], [0.4, 'wave'], [0.8, 'cheer'], [1.2, 'wave']], e: 'happy', y: 777 }), SINGER(1120, { p: [[0, 'wave'], [0.4, 'cheer'], [0.8, 'wave']], e: 'happy', y: 777, f: -1 })] },
{ cue: 'add poison squad songs', ...STAGE({}), cam: on(960, 480, 1.7, 1.55), figs: [SINGER(960, { p: [[0, 'cheer'], [0.5, 'explain'], [1, 'cheer']], e: 'happy', y: 777 })], fx: [TXT('♪ POISON SQUAD ♪', 0.4, 960, 160, 56, RED)] },
{ cue: 'one popular number is called', ...STAGE({}), cam: on(960, 520, 1.5, 1.35), figs: [SINGER(960, { p: 'cheer', e: 'happy', y: 777 })], fx: [TXT("THEY'LL NEVER LOOK THE SAME", 0.8, 960, 170, 52, INK)] },
{ cue: 'theyll never look the same', ...STAGE({}), cam: { z: [1.2, 1.6], x: [0, 0], y: [0, 300] }, figs: [SINGER(960, { p: 'wave', e: 'happy', y: 777 })], w: [(g) => { for (const x of [500, 960, 1400]) MC.lbl ? 0 : 0; }] },
{ cue: 'and wiley gets a nickname of his own', ...LAB({}), cam: push(1.1), figs: [WILEY(800, { p: 'holdFront', e: 'confused' })], w: [(g) => PS.paper(g, 1000, 600, 0.35, { lines: ['OLD', 'BORAX'] })] },
{ cue: 'they call him old borax', ...LAB({}), cam: on(900, 480, 2.0, 1.8), figs: [WILEY(800, { p: 'facepalm', e: 'sad' })], w: [(g) => PS.boraxBox(g, 1150, 700, 1.2, { label: 'OLD BORAX' })] },
{ cue: 'its all very funny', ...STAGE({}), cam: on(960, 560, 1.3, 1.2), figs: [SINGER(800, { p: [[0, 'cheer'], [0.3, 'wave'], [0.6, 'cheer'], [0.9, 'wave']], e: 'happy', y: 777 }), SINGER(1120, { p: [[0, 'wave'], [0.3, 'cheer'], [0.6, 'wave']], e: 'happy', y: 777, f: -1 })], fx: [TXT('HA HA HA', 0.2, 960, 200, 80, ACC)] },
{ cue: 'until the borax starts working', ...BASE({}), cam: on(760, 520, 2.0, 1.8), figs: [SIT(CLERK, 760, { p: [[0, 'sit'], [0.6, 'holdFront']], e: 'pain' })], w: [TBL(760, 700, { places: 1, skull: true, skullX: 960 })], fx: [SHAKE(2)] },
// ========================= CH3 THE BORAX STRIKE
{ cue: 'month after month the dose goes up', ...BASE({ sign: false }), cam: on(960, 560, 1.8, 1.6), w: [(g, t) => { for (let i = 0; i < 1 + Math.floor(t * 2.2); i++) PS.capsule(g, 700 + (i % 6) * 100, 600 - Math.floor(i / 6) * 50, 0.9, { rot: 0.2 }); }], fx: [TXT('MORE', 0.8, 960, 200, 70, RED)] },
{ cue: 'and the men start to feel it', ...BASE({}), cam: pan(500, 1400, 560, 1.4), figs: ROW(CLERK, [300, 620, 1300, 1620], 'pain', { p: 'holdFront' }), w: [...TWO()] },
{ cue: 'headaches', ...BASE({ sign: false }), cam: on(800, 430, 2.4, 2.1), w: [BIG(800, 900, 2.4, 'handsOnHead', ['darkcoat', 'tie'], 'scream', { sweat: true })] },
{ cue: 'stomach pain', ...BASE({}), cam: on(960, 520, 1.8, 1.6), figs: [CLERK2(960, { p: 'holdFront', e: 'pain' })], fx: [SHAKE(4)] },
{ cue: 'they lose their appetite', ...BASE({}), cam: on(760, 560, 1.8, 1.6), figs: [SIT(CLERK3, 760, { p: 'sitBack', e: 'sad' })], w: [TBL(760, 700, { places: 1 }), (g, t) => PS.plate(g, 760 + clamp(t) * 160, 618, 1.1)] },
{ cue: 'some lose weight', ...BASE({ scale: 960 }), cam: on(960, 560, 1.7, 1.5), figs: [CLERK(960, { p: 'crossArms', e: 'sad', s: 1.7 })], w: [(g, t) => PS.brassScale(g, 960, GY, 1.2, { a: 0.3 - clamp(t / 1.5) * 0.5, t })] },
{ cue: 'some throw up', ...BASE({ stairs: true }), cam: push(1.1, 300), figs: [CLERK2(0, { walk: [900, 1700, 0, 1.4], e: 'pain', p: 'holdFront' })] },
{ cue: 'wiley writes it all down', ...LAB({}), cam: on(960, 560, 1.7, 1.5), figs: [WILEY(800, { p: 'holdFront', e: 'thinking' })], w: [(g, t) => { PS.ledger(g, 1100, 600, 0.6); const k = (t * 0.8) % 1; seg(g, [[1050 + k * 80, 610], [1060 + k * 80, 560]], 6, '#3a3a3a'); }] },
{ cue: 'some men he notes are unfit for work', ...OFF({}), cam: on(800, 560, 1.7, 1.5), figs: [SIT(CLERK, 800, { p: 'facepalm', e: 'pain' })], w: [(g) => { PS.table; }], fx: [TXT('UNFIT FOR WORK', 0.6, 1350, 260, 56, RED)] },
{ cue: 'heres the strange part', ...BASE({ stairs: true }), cam: push(1.1, 200), figs: [CLERK(1300, { p: 'stand', e: 'thinking' })] },
{ cue: 'nobody is forcing them to stay', ...BASE({ stairs: true }), cam: on(1500, 500, 1.4, 1.3), figs: [CLERK(1400, { p: 'reach', e: 'neutral' })], w: [(g) => PS.glow(g, 1750, 200, 400, '#fff6d8', 0.6)] },
{ cue: 'they can walk out any day', ...BASE({ stairs: true }), cam: on(1500, 500, 1.6, 1.4), figs: [CLERK(0, { walk: [1300, 1600, 0, 1.4], e: 'neutral' })] },
{ cue: 'and for nearly a year most of them dont', ...BASE({}), cam: push(1.1), figs: ROW(CLERK, [300, 620, 1300, 1620], 'determined', { p: EAT() }), w: [...TWO()], fx: [TXT('NEARLY A YEAR', 0.6, 960, 160, 56, INK)] },
{ cue: 'theyre not prisoners', ...OFF({}), cam: push(1.08), figs: [CLERK(0, { walk: [100, 700, 0, 1.6], e: 'smile' })] },
{ cue: 'theyre office workers', ...OFF({}), cam: on(800, 540, 1.6, 1.45), figs: [SIT(CLERK, 590, { p: [[0, 'sit'], [0.4, 'reach'], [0.8, 'sit'], [1.2, 'reach']], e: 'neutral' })], w: [(g, t) => { const k = Math.abs(Math.sin(t * 6)); PS.lbl(g, '', 0, 0); seg(g, [[740, 600 - k * 30], [740, 640 - k * 30]], 14, '#6d4424'); }] },
{ cue: 'they go upstairs after breakfast', ...OFF({ clock: -1.2 }), cam: push(1.1, 100), figs: [CLERK(0, { walk: [200, 900, 0, 2], e: 'neutral' }), CLERK2(0, { walk: [0, 700, 0.3, 2], e: 'pain' })] },
{ cue: 'sit at their desks', ...OFF({ clock: -0.4 }), cam: push(1.1), figs: [SIT(CLERK, 590, { e: 'neutral' }), SIT(CLERK2, 1290, { e: 'pain', f: -1 })] },
{ cue: 'and come back down for lunch', ...BASE({ stairs: true }), cam: push(1.1, 200), figs: [CLERK(0, { walk: [1700, 1300, 0, 2], f: -1, e: 'sad', y: GY })] },
{ cue: 'into the basement', ...BASE({}), cam: { z: [1.5, 1.1], x: [300, 0], y: [-100, 0] }, figs: ROW(CLERK, [300, 620, 1300, 1620], 'sad'), w: [...TWO()] },
{ cue: 'to the table with the sign', ...BASE({}), cam: on(760, 420, 1.4, 1.3), figs: [CLERK(0, { walk: [1500, 1000, 0, 1.8], f: -1, e: 'sad', s: 1.8 })] },
{ cue: 'youd quit right', ...BASE({ sign: false }), cam: on(900, 440, 2.3, 2.0), w: [BIG(900, 900, 2.4, 'shrug', ['darkcoat', 'tie'], 'grin', { sweat: true })] },
{ cue: 'no free lunch is worth a headache', ...BASE({ sign: false }), cam: on(900, 440, 2.3, 2.1), w: [BIG(900, 900, 2.4, 'handsOnHead', ['darkcoat', 'tie'], 'bulge', { sweat: true })] },
{ cue: 'and yet they keep coming back down those stairs', ...BASE({ stairs: true }), cam: on(1500, 540, 1.4, 1.3), figs: [CLERK(0, { walk: [1800, 1350, 0, 2.4], f: -1, e: 'sad' }), CLERK2(0, { walk: [1950, 1550, 0.6, 2.4], f: -1, e: 'pain' })] },
{ cue: 'then in the spring and summer of 1903', ...BASE({}), cam: push(1.08), figs: ROW(CLERK, [300, 620, 1300, 1620], 'angry'), w: [...TWO({ b: { capsules: true } })], fx: [date('1903', 'SPRING AND SUMMER', 0.3)] },
{ cue: 'the men at the borax table have had enough', ...BASE({}), cam: on(1420, 540, 1.6, 1.45), figs: [CLERK(1220, { p: 'crossArms', e: 'angry' }), CLERK2(1460, { p: 'crossArms', e: 'angry', f: -1 }), CLERK3(1700, { p: 'crossArms', e: 'angry', f: -1 })] },
{ cue: 'according to newspapers at the time', ...ROOM({}), cam: on(960, 520, 1.5, 1.35), w: [(g) => PS.paper(g, 960, 540, 0.9, { lines: ['BORAX', 'STRIKE'] })] },
{ cue: 'they refuse to take any more borax', ...BASE({}), cam: on(960, 520, 1.5, 1.4), figs: [CLERK(700, { p: 'crossArms', e: 'angry' }), CLERK2(960, { p: 'crossArms', e: 'angry' }), CLERK3(1220, { p: 'crossArms', e: 'angry', f: -1 })], w: [(g) => { for (let i = 0; i < 3; i++) PS.capsule(g, 760 + i * 220, 860, 1.0, { rot: 0.1 }); }], fx: [TXT('NO MORE BORAX', 0.6, 960, 160, 60, RED)] },
{ cue: 'a government experiment and the lab rats go on strike', ...BASE({}), cam: push(1.12), w: [TBL(960, 1500, { places: 4, capsules: true }), (g, t) => PS.capsule(g, 400 + t * 200, 612 - Math.abs(Math.sin(t * 6)) * 20, 0.8, { rot: t * 4 })], fx: [TXT('ON STRIKE', 0.8, 960, 220, 80, RED)] },
{ cue: 'wiley gives in', ...LAB({}), cam: on(900, 480, 2.0, 1.8), figs: [WILEY(900, { p: 'shrug', e: 'sad' })] },
{ cue: 'and ends the borax trial early', ...LAB({}), cam: on(1000, 540, 1.6, 1.45), figs: [WILEY(780, { p: 'reach', e: 'determined' })], w: [(g) => PS.ledger(g, 1100, 600, 0.6)] },
{ cue: 'his conclusion', ...LAB({}), cam: on(1050, 560, 2.2, 2.0), w: [(g, t) => { PS.ledger(g, 1050, 560, 1.2, { text: t > 0.8 ? 'BORAX: HARMFUL' : '', size: 26 }); }] },
{ cue: 'borax in food every day makes people sick', ...BASE({}), cam: push(1.1), figs: ROW(CLERK, [400, 760, 1160], 'pain', { p: 'holdFront' }), w: [TBL(780, 1200, { places: 3, butter: true })], fx: [TXT('BORAX = SICK', 0.4, 1400, 240, 60, RED)] },
{ cue: 'and youd think thats where it ends', ...LAB({}), cam: push(1.08), figs: [WILEY(800, { p: 'crossArms', e: 'neutral' })] },
{ cue: 'but borax was the gentle one', ...LAB({}), cam: on(1480, 300, 2.0, 1.7), figs: [], w: [(g, t) => { const k = clamp(t / 1.5); PS.bottle(g, 1480, 380 + k * 0, 1.1, { label: 'NEXT', size: 18 }); }] },
// ========================= CH4 WORSE THAN BORAX
{ cue: 'new volunteers sit down', ...BASE({}), cam: push(1.1), figs: ROW(CLERK, [300, 620, 1300, 1620], 'smile'), w: [...TWO()] },
{ cue: 'new chemicals go into the capsules', ...LAB({}), cam: on(960, 520, 1.6, 1.45), figs: [WILEY(700, { p: [[0, 'reach'], [0.6, 'holdFront'], [1.2, 'reach']], e: 'determined' })], w: [(g, t) => { for (let i = 0; i < 4; i++) PS.capsule(g, 1000 + i * 80, 640, 0.6 * pop(t, i * 0.4), { rot: 0.1 }); }] },
{ cue: 'salicylic acid', ...LAB({}), cam: on(960, 520, 2.0, 1.8), w: [(g, t) => PS.bottle(g, 960, 640, 1.6 * pop(t, 0), { label: 'SALICYLIC', size: 11 })] },
{ cue: 'then sulfite', ...LAB({}), cam: on(960, 520, 2.0, 1.8), w: [(g, t) => { PS.bottle(g, 760, 640, 1.2, { label: 'SALICYLIC', size: 11 }); PS.bottle(g, 1060, 640, 1.6 * pop(t, 0), { label: 'SULFITE', size: 13, col: '#e8d48a' }); }] },
{ cue: 'then sodium benzoate', ...LAB({}), cam: on(960, 520, 1.8, 1.6), w: [(g, t) => { PS.bottle(g, 660, 640, 1.0, { label: 'SALICYLIC', size: 11 }); PS.bottle(g, 900, 640, 1.0, { label: 'SULFITE', size: 13, col: '#e8d48a' }); PS.bottle(g, 1160, 640, 1.4 * pop(t, 0), { label: 'BENZOATE', size: 12, col: '#d6c4e6' }); }] },
{ cue: 'then formaldehyde', ...LAB({}), cam: on(1100, 520, 2.2, 1.9), w: [(g, t) => PS.bottle(g, 1100, 660, 1.8 * pop(t, 0), { label: 'FORMALDEHYDE', size: 9, col: '#e8e4d0' })], fx: [SHAKE(2)] },
{ cue: 'the same stuff used to preserve dead bodies', ...{ set: 'parlour', so: {}, lamp: { x: 0.5, y: 0.35 } }, cam: push(1.1), figs: [F(1200, { items: ['tophat', 'darkcoat'], p: 'holdFront', e: 'neutral', f: -1 })], w: [(g) => PS.bottle(g, 1050, 700, 0.6, { label: 'FORMALDEHYDE', size: 9, col: '#e8e4d0' })] },
{ cue: 'the sulfite test goes so badly', ...BASE({}), cam: on(960, 540, 1.6, 1.45), figs: [SIT(CLERK2, 760, { p: 'holdFront', e: 'pain' }), SIT(CLERK3, 1160, { p: 'handsOnHead', e: 'pain', f: -1 })], w: [TBL(960, 900, { places: 2 })], fx: [SHAKE(3)] },
{ cue: 'that wiley stops it halfway through', ...LAB({}), cam: on(1000, 540, 1.8, 1.6), w: [(g, t) => { PS.ledger(g, 1000, 560, 1.1); const k = clamp(t / 0.8); seg(g, [[820, 500], [820 + 360 * k, 640]], 10, RED); }], fx: [TXT('STOPPED', 0.8, 1000, 300, 64, RED)] },
{ cue: 'in the benzoate test he starts with twelve men', ...BASE({}), cam: push(1.05), figs: [...[200, 340, 480, 620, 760, 900, 1040, 1180, 1320, 1460, 1600, 1740].map((x, i) => [CLERK, CLERK2, CLERK3][i % 3](x, { s: 1.3, e: 'neutral', p: 'stand' }))], fx: [TXT('12', 0.3, 960, 200, 100, INK)] },
{ cue: 'only three make it to the end', ...BASE({}), cam: push(1.05), figs: [...[200, 340, 480, 620, 760, 900, 1040, 1180, 1320, 1460, 1600, 1740].map((x, i) => [CLERK, CLERK2, CLERK3][i % 3](i % 4 === 1 ? x : x, { s: 1.3, e: i % 4 === 1 ? 'determined' : 'pain', p: i % 4 === 1 ? 'stand' : 'sad', walk: i % 4 === 1 ? undefined : [x, x + (i < 6 ? -900 : 900), 0.2 + i * 0.05, 1.6] }))], fx: [TXT('3', 1.4, 960, 200, 120, RED)] },
{ cue: 'formaldehyde the experts later wrote', ...LAB({}), cam: on(960, 520, 1.5, 1.35), figs: [CLERK(960, { p: 'holdFront', e: 'pain' })], w: [(g, t) => { const k = 0.5 + 0.5 * Math.sin(t * 6); PS.glow(g, 960 - 18, 650, 60, '#ff6a50', 0.6 * k); PS.glow(g, 960 + 18, 650, 60, '#ff6a50', 0.6 * k); }], fx: [TXT('KIDNEYS', 0.6, 1350, 300, 56, RED)] },
{ cue: 'copper salts damaged livers', ...LAB({}), cam: on(960, 520, 1.6, 1.45), figs: [CLERK2(960, { p: 'holdFront', e: 'pain' })], w: [(g, t) => { const k = 0.5 + 0.5 * Math.sin(t * 6); PS.glow(g, 990, 620, 70, '#ff6a50', 0.6 * k); }], fx: [TXT('LIVERS', 0.4, 1350, 300, 56, RED)] },
{ cue: 'and then the experiment gets a shadow', ...BASE({}), cam: push(1.15), figs: ROW(CLERK, [300, 620, 1300, 1620], 'sad'), w: [...TWO()], fx: [fn((g, t) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#1c1410', 0.35 * clamp(t / 2)); g.fillRect(0, 0, 4000, 4000); g.restore(); })] },
{ cue: 'one former member of the squad dies', ...HILL({}), cam: push(1.1), w: [(g) => PS.wreathGrave(g, 960, GY, 1.4)], fx: [TXT('TUBERCULOSIS', 0.8, 960, 200, 56, INK)] },
{ cue: 'his family says the poison weakened him', ...HILL({}), cam: on(960, 540, 1.4, 1.3), figs: [LADY(700, { p: 'sad', e: 'sad' }), F(1250, { items: ['darkcoat', 'moustache'], p: 'point', e: 'angry', f: -1 })], w: [(g) => PS.wreathGrave(g, 960, GY, 1.2)] },
{ cue: 'they threaten to sue', ...LAB({}), cam: on(960, 520, 1.6, 1.45), figs: [F(700, { items: ['darkcoat', 'moustache'], p: 'point', e: 'angry' }), WILEY(1200, { p: 'crossArms', e: 'scared', f: -1 })] },
{ cue: 'wiley insists the doses were never carried', ...LAB({}), cam: on(1150, 480, 2.2, 1.9), figs: [WILEY(1150, { p: [[0, 'explain'], [0.8, 'crossArms']], e: 'determined', f: -1 })], fx: [TXT('"NEVER TO THE EXTREME"', 0.6, 960, 160, 48, INK)] },
{ cue: 'whether the trials killed him', ...LAB({}), cam: on(1000, 540, 2.2, 2.0), w: [(g) => PS.ledger(g, 1000, 560, 1.2, { blank: true })] },
{ cue: 'but wiley now has years of numbers', ...LAB({}), cam: push(1.12, 0, -80), figs: [WILEY(700, { p: 'holdFront', e: 'determined' })], w: [(g, t) => { for (let i = 0; i < Math.min(14, 1 + Math.floor(t * 5)); i++) PS.ledger(g, 1200, 820 - i * 30, 0.5); }] },
{ cue: 'every meal every weight every symptom', ...LAB({}), cam: on(1200, 540, 1.6, 1.4), w: [(g) => { for (let i = 0; i < 14; i++) PS.ledger(g, 1200, 820 - i * 30, 0.5); }], fx: [TXT('MEAL', 0.2, 600, 300, 50, INK), TXT('WEIGHT', 1.0, 600, 380, 50, INK), TXT('SYMPTOM', 1.8, 600, 460, 50, RED)] },
{ cue: 'and they all say the same thing', ...LAB({}), cam: on(900, 480, 2.0, 1.8), figs: [WILEY(900, { p: 'point', e: 'determined' })] },
{ cue: 'the stuff in americas food isnt safe', ...STORE({}), cam: push(1.12), figs: [WILEY(800, { p: 'point', e: 'angry' })], fx: [TXT('NOT SAFE', 0.5, 1350, 240, 80, RED)] },
{ cue: 'and the idea catches on', ...CAP({}), cam: push(1.08), figs: [NEWSBOY(1100, { p: 'wave', e: 'happy' })], w: [(g) => PS.paper(g, 700, 560, 0.4, { lines: ['NEW', 'SQUADS'] })] },
{ cue: 'other squads spring up', ...BASE({}), cam: { z: [1.0, 0.8], x: [0, 0], y: [0, 0] }, figs: ROW(CLERK, [300, 620, 1300, 1620], 'smile', { p: EAT() }), w: [...TWO()] },
{ cue: 'in the years that follow theres a new york squad', ...CAP({}), cam: push(1.08), figs: [CLERK(700, { p: 'cheer', e: 'happy' }), CLERK2(1000, { p: 'cheer', e: 'happy' })], fx: [date('1908', 'NEW YORK', 0.3)] },
{ cue: 'a coffee squad testing caffeine', ...ROOM({}), cam: on(960, 500, 1.6, 1.45), figs: [CLERK3(800, { p: 'holdFront', e: 'bulge' === 'x' ? 'happy' : 'shocked' })], w: [(g, t) => { TF.waterGlass ? 0 : 0; g.save(); g.translate(980, 560); g.fillStyle = '#ffffff'; g.fillRect(-30, -40, 60, 60); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-30, -40, 60, 60); g.fillStyle = '#6d4424'; g.fillRect(-26, -34, 52, 14); g.restore(); }], fx: [SHAKE(3)] },
{ cue: 'and in 1913 a pittsburgh squad', ...STORE({}), cam: push(1.1), figs: [CLERK(700, { p: [[0, 'holdFront'], [0.6, 'reach'], [1.2, 'holdFront']], e: 'happy' }), COOK(1200, { p: 'holdFront', e: 'smile', f: -1 })], fx: [date('1913', 'PITTSBURGH', 0.3)] },
{ cue: 'testing ice cream', ...STORE({}), cam: on(900, 480, 2.2, 1.9), w: [BIG(800, 900, 2.3, 'holdFront', ['darkcoat', 'tie'], 'grin', {}), (g) => { g.save(); g.translate(1000, 560); g.beginPath(); g.moveTo(-40, 0); g.lineTo(40, 0); g.lineTo(0, 120); g.closePath(); g.fillStyle = '#e0b070'; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); circle(g, 0, -20, 46, '#f8e6f0'); ring(g, 0, -20, 46, 5, INK); g.restore(); }] },
{ cue: 'so who wants him to stop', ...LAB({}), cam: on(900, 480, 2.0, 1.8), figs: [WILEY(900, { p: 'think', e: 'thinking' })], fx: [TXT('?', 0.4, 1300, 260, 100, RED)] },
{ cue: 'the people selling it', ...HALL({}), cam: push(1.12), figs: [TOPHAT(600, { p: 'crossArms', e: 'angry' }), TOPHAT(900, { p: 'point', e: 'angry' }), TOPHAT(1250, { p: 'crossArms', e: 'smirk', f: -1 })] },
// ========================= CH5 A MILLION LETTERS
{ cue: 'food companies fight back hard', ...HALL({}), cam: on(960, 520, 1.5, 1.35), figs: [TOPHAT(700, { p: [[0, 'point'], [0.5, 'explain'], [1, 'point']], e: 'angry' }), TOPHAT(1200, { p: 'explain', e: 'angry', f: -1 })] },
{ cue: 'they call his tests unscientific', ...HALL({}), cam: on(800, 460, 2.0, 1.8), figs: [TOPHAT(800, { p: 'point', e: 'smirk' })], fx: [TXT('"UNSCIENTIFIC"', 0.4, 1350, 260, 56, RED)] },
{ cue: 'they lobby congress', ...CAP({}), cam: push(1.1), figs: [TOPHAT(700, { p: 'holdFront', e: 'smirk' }), F(1100, { items: ['darkcoat', 'moustache', 'tophat'], p: 'reach', e: 'happy', f: -1 })], w: [(g) => TF.coins ? TF.coins(g, 900, 640, 0.8) : 0] },
{ cue: 'bills for a national food law go nowhere', ...CAP({}), cam: on(960, 520, 1.5, 1.35), w: [(g, t) => { const k = clamp(t / 1.2); g.save(); g.translate(lerp(700, 1200, k), lerp(400, 760, k)); g.rotate(k * 3); g.fillStyle = CREAM; g.fillRect(-60, -80, 120, 160); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-60, -80, 120, 160); g.restore(); }], fx: [TXT('YEAR AFTER YEAR', 1.2, 960, 200, 56, INK)] },
{ cue: 'then help comes from somewhere', ...ROOM({ candles: true }), cam: push(1.1), figs: [LADY(900, { p: 'holdFront', e: 'thinking' })], w: [(g) => PS.paper(g, 1000, 560, 0.3)] },
{ cue: 'american housewives', ...ROOM({}), cam: on(900, 460, 2.2, 1.9), w: [BIG(900, 900, 2.3, 'crossArms', ['bun', 'dress'], 'calm', {})] },
{ cue: 'womens clubs across the country start', ...ROOM({}), cam: push(1.08), figs: [LADY(500, { p: 'sit', y: SEAT, s: 1.7, e: 'determined' }), LADY(960, { p: 'sit', y: SEAT, s: 1.7, e: 'determined' }), LADY(1420, { p: 'sit', y: SEAT, s: 1.7, e: 'determined', f: -1 })], w: [TBL(960, 1400, { places: 3, food: '#fbf6e6' })] },
{ cue: 'led by people like alice lakey', ...ROOM({}), cam: on(900, 520, 1.6, 1.45), figs: [LADY(900, { p: 'point', e: 'determined' })], fx: [name('ALICE LAKEY', "PURE FOOD CAMPAIGNER, WOMEN'S CLUBS", 0.5)] },
{ cue: 'by some counts around a million letters', ...HALL({}), cam: push(1.15), w: [(g, t) => { for (let i = 0; i < Math.min(9, 1 + Math.floor(t * 3)); i++) PS.mailSack(g, 400 + (i % 5) * 280, GY - Math.floor(i / 5) * 150, 1.1, { seed: i + 1 }); }], fx: [TXT('~1,000,000 LETTERS', 0.8, 960, 300, 64, RED)] },
{ cue: 'and in 1906 a novel called the jungle', ...ROOM({}), cam: push(1.1), figs: [TOPHAT(700, { p: 'holdFront', e: 'neutral', items: ['darkcoat', 'moustache'] })], w: [(g) => { g.save(); g.translate(880, 580); g.fillStyle = '#3d6a3a'; g.fillRect(-60, -80, 120, 160); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-60, -80, 120, 160); g.restore(); PS.lbl(g, 'THE', 880, 540, 22, '#ffffff'); PS.lbl(g, 'JUNGLE', 880, 580, 24, '#ffffff'); }] },
{ cue: 'the country is disgusted', ...ROOM({}), cam: on(700, 440, 2.3, 2.0), w: [BIG(700, 900, 2.3, 'facepalm', ['darkcoat', 'moustache'], 'bulge', { sweat: true })] },
{ cue: 'on june 30th 1906', ...PREZ({}), cam: push(1.08), figs: [TR(960, { p: 'sit', y: SEAT - 40, s: 1.8, e: 'determined' })], fx: [date('30 JUNE 1906', 'WASHINGTON', 0.3)] },
{ cue: 'president theodore roosevelt signs', ...PREZ({}), cam: on(960, 520, 1.6, 1.45), figs: [TR(960, { p: [[0, 'sit'], [0.6, 'reach'], [1.4, 'sit']], y: SEAT - 40, s: 1.8, e: 'smile' })], w: [(g) => PS.lawPaper(g, 1120, 610, 0.35, { sign: true })], fx: [name('THEODORE ROOSEVELT', 'PRESIDENT', 0.5)] },
{ cue: 'for the first time food in america has to be what the label says', ...STORE({}), cam: on(960, 520, 1.5, 1.35), figs: [LADY(700, { p: 'holdFront', e: 'happy' })], w: [(g) => { PS.fakeJar(g, 1100, 680, 1.2); }], fx: [TXT('LABELS', 0.6, 1350, 260, 64, '#3d7a3a')] },
{ cue: 'wiley later says the womens clubs got it passed', ...ROOM({}), cam: push(1.1), figs: [WILEY(700, { p: 'cheer', e: 'happy' }), LADY(1100, { p: 'cheer', e: 'happy', f: -1 }), LADY(1350, { p: 'wave', e: 'happy', f: -1 })] },
{ cue: 'the same day he signs a second law', ...PREZ({}), cam: on(960, 520, 1.6, 1.45), figs: [TR(960, { p: [[0, 'sit'], [0.6, 'reach']], y: SEAT - 40, s: 1.8, e: 'determined' })], w: [(g) => PS.lawPaper(g, 1120, 610, 0.35, { sign: true })] },
{ cue: 'ordering government inspectors into the meatpacking plants', ...WARE({}), cam: push(1.1), figs: [F(0, { items: ['smock', 'bowler'], walk: [200, 900, 0, 2.4], p: 'holdFront', e: 'determined' })] },
{ cue: 'so thats it', ...ROOM({}), cam: push(1.08), figs: [WILEY(900, { p: 'cheer', e: 'happy' })] },
{ cue: 'the squad suffered the law passed wiley won', ...ROOM({}), cam: on(900, 480, 1.8, 1.6), figs: [WILEY(900, { p: [[0, 'cheer'], [0.8, 'wave'], [1.6, 'cheer']], e: 'happy' })], fx: [TXT('WON?', 2.0, 1350, 260, 80, INK)] },
{ cue: 'didnt he', ...ROOM({}), cam: on(900, 440, 2.4, 2.1), w: [BIG(900, 900, 2.4, 'stand', ['darkcoat', 'beard'], 'calm', {})] },
{ cue: 'because a law on paper is one thing', ...LAB({}), cam: on(1000, 520, 1.8, 1.6), w: [(g) => PS.lawPaper(g, 1000, 540, 0.8)] },
{ cue: 'deciding whats actually allowed in the food', ...LAB({}), cam: on(900, 520, 1.6, 1.45), figs: [WILEY(700, { p: 'think', e: 'thinking' })], w: [(g) => { PS.bottle(g, 1050, 640, 0.8, { label: '?', size: 30 }); PS.bottle(g, 1250, 640, 0.8, { label: '?', size: 30, col: '#e8d48a' }); }] },
{ cue: 'and that fight is only beginning', ...LAB({}), cam: push(1.12), figs: [WILEY(700, { p: 'crossArms', e: 'determined' }), TOPHAT(1300, { p: 'crossArms', e: 'angry', f: -1 })] },
// ========================= PAYOFF: the law that named no poison
{ cue: 'heres the twist', ...HALL({}), cam: on(960, 520, 1.6, 1.4), w: [(g) => PS.lawPaper(g, 960, 540, 0.85)] },
{ cue: 'the final law names no poison at all', ...HALL({}), cam: on(960, 540, 1.9, 1.7), w: [(g, t) => PS.lawPaper(g, 960, 540, 0.85, { cross: clamp(t / 2) })] },
{ cue: 'not borax', ...LAB({}), cam: on(960, 560, 2.0, 1.8), w: [(g) => PS.boraxBox(g, 960, 700, 1.4)], fx: [TXT('NOT NAMED', 0.2, 960, 220, 60, RED)] },
{ cue: 'not formaldehyde', ...LAB({}), cam: on(960, 560, 2.0, 1.8), w: [(g) => PS.bottle(g, 960, 720, 1.4, { label: 'FORMALDEHYDE', size: 9, col: '#e8e4d0' })], fx: [TXT('NOT NAMED', 0.2, 960, 220, 60, RED)] },
{ cue: 'nothing', ...HALL({}), cam: on(960, 520, 1.3, 1.2), w: [(g) => PS.lawPaper(g, 960, 540, 0.85, { cross: 1 })], fx: [TXT('NOTHING', 0.1, 960, 960, 110, RED)] },
{ cue: 'the words that would have let wiley set the standards', ...HALL({}), cam: push(1.12), figs: [TOPHAT(600, { p: 'holdFront', e: 'smirk' }), TOPHAT(1300, { p: 'point', e: 'happy', f: -1 })], w: [(g) => PS.lawPaper(g, 960, 520, 0.45, { cross: 1 })] },
{ cue: 'he even takes on the president', ...PREZ({}), cam: push(1.08), figs: [WILEY(500, { p: 'point', e: 'determined' }), TR(1300, { p: 'crossArms', e: 'angry', f: -1 })] },
{ cue: 'wiley wants saccharin', ...PREZ({}), cam: on(600, 520, 1.8, 1.6), figs: [WILEY(560, { p: 'holdFront', e: 'determined' })], w: [(g) => PS.tin(g, 700, 580, 0.8)] },
{ cue: 'in 1908 according to accounts', ...PREZ({}), cam: on(1300, 480, 1.8, 1.6), figs: [TR(1300, { p: [[0, 'point'], [0.5, 'crossArms'], [1, 'point']], e: 'angry', f: -1 })], fx: [date('1908', 'THE MEETING', 0.3, 400, 230)] },
{ cue: 'anyone who says saccharin is injurious', ...PREZ({}), cam: on(1300, 440, 2.4, 2.1), w: [BIG(1300, 900, 2.4, 'point', ['darkcoat', 'moustache', 'glasses'], 'scream', { f: -1 })], fx: [SHAKE(4), TXT('"...IS AN IDIOT."', 3.0, 700, 220, 64, RED)] },
{ cue: 'his own doctor gives it to him every day', ...PREZ({}), cam: on(1000, 560, 1.8, 1.6), figs: [TR(1250, { p: 'sit', y: SEAT - 40, s: 1.8, e: 'smirk', f: -1 })], w: [(g) => { PS.tin(g, 1000, 640, 0.6); g.save(); g.translate(1100, 640); g.fillStyle = '#ffffff'; g.fillRect(-30, -40, 60, 40); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-30, -40, 60, 40); g.restore(); }] },
{ cue: 'so wiley goes after cocacola instead', ...LAB({}), cam: push(1.1), figs: [WILEY(800, { p: 'point', e: 'determined' })], w: [(g) => { PS.barrel(g, 1200, GY, 1.0, { label: 'SYRUP' }); }] },
{ cue: 'in 1909 on wileys push', ...WARE({}), cam: push(1.1), figs: [AGENT(0, { walk: [200, 700, 0, 2], p: 'holdFront', e: 'determined' })], w: [(g) => { for (let i = 0; i < 6; i++) PS.barrel(g, 900 + (i % 3) * 180, GY - Math.floor(i / 3) * 180, 1.0, { label: 'SYRUP' }); }], fx: [date('1909', 'SEIZED', 0.3)] },
{ cue: 'forty barrels and twenty kegs', ...WARE({}), cam: on(960, 600, 1.4, 1.3), figs: [AGENT(0, { walk: [700, 1500, 0, 2.5], p: 'holdFront', e: 'determined' })], w: [(g, t) => { for (let i = 0; i < 6; i++) PS.barrel(g, 900 + (i % 3) * 180 + (i === 2 ? t * 120 : 0), GY - Math.floor(i / 3) * 180, 1.0, { label: 'SYRUP' }); }], fx: [TXT('40 BARRELS + 20 KEGS', 0.4, 960, 160, 56, INK)] },
{ cue: 'over the caffeine inside', ...WARE({}), cam: on(1080, 700, 2.0, 1.8), w: [(g) => PS.barrel(g, 1080, GY, 1.6, { label: 'CAFFEINE?' })] },
{ cue: 'the case drags through the courts for years', ...HALL({}), cam: { z: [1.2, 1.2], x: [0, 0], y: [-200, 200] }, w: [(g, t) => { const L = 300 + t * 160; g.save(); g.fillStyle = CREAM; g.fillRect(760, 200, 400, L); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(760, 200, 400, L); g.restore(); PS.lbl(g, 'U.S. v. FORTY BARRELS', 960, 260, 26, INK); PS.lbl(g, 'AND TWENTY KEGS', 960, 300, 26, INK); PS.lbl(g, 'OF COCA-COLA', 960, 340, 26, RED); for (let i = 0; i < Math.floor(L / 40) - 9; i++) seg(g, [[800, 380 + i * 40], [1120, 380 + i * 40]], 4, alpha('#8a8070', 0.6)); }] },
{ cue: 'the fights wear him down', ...LAB({}), cam: on(900, 480, 2.0, 1.8), figs: [WILEY(900, { p: 'sad', e: 'sad' })] },
{ cue: 'in 1912 after almost thirty years', ...CAP({}), cam: push(1.1, 200), figs: [WILEY(0, { walk: [700, 1500, 0, 3], p: 'holdFront', e: 'sad' })], w: [(g) => { }], fx: [date('1912', 'HE QUITS', 0.3, 400, 230)] },
{ cue: 'he spends his last eighteen years', ...LAB({ bright: true }), cam: push(1.08), figs: [WILEY(800, { p: [[0, 'holdFront'], [0.8, 'reach'], [1.6, 'holdFront']], e: 'happy' })], w: [(g) => PS.fakeJar(g, 1150, 634, 0.9, { kind: 'jam' })] },
{ cue: 'a womens magazine good housekeeping', ...LAB({ bright: true, sign: 'GOOD HOUSEKEEPING' }), cam: on(1300, 300, 1.6, 1.45), figs: [WILEY(1100, { p: 'point', e: 'smile', f: 1 })] },
{ cue: 'and now look back at that basement', ...BASE({}), cam: { z: [1.6, 1.0], x: [0, 0], y: [0, 0] }, figs: ROW(CLERK, [300, 620, 1300, 1620], 'neutral', { p: EAT() }), w: [...TWO()] },
{ cue: 'you thought the government was poisoning', ...BASE({ sign: false }), cam: on(760, 470, 2.1, 1.9), w: [BRAVE(760, 900, 2.6, 'grin'), TBL(960, 1500, { places: 2, skull: true, skullX: 1060, skullS: 1.1 })] },
{ cue: 'it wasnt not really', ...BASE({ sign: false }), cam: on(760, 520, 1.6, 1.4), w: [BRAVE(760, 900, 2.6, 'calm'), TBL(960, 1500, { places: 2, skull: true, skullX: 1060, skullS: 1.1 })] },
{ cue: 'those men were eating what every american family', ...ROOM({ candles: true }), cam: { z: [1.6, 1.0], x: [0, 0], y: [0, 0] }, figs: [F(500, { items: ['moustache', 'darkcoat'], p: 'sit', y: SEAT, s: 1.8, e: 'happy' }), LADY(900, { p: 'sit', y: SEAT, s: 1.7, e: 'smile' }), F(1300, { items: ['hair'], s: 1.3, p: 'sit', y: SEAT + 30, e: 'happy', f: -1 })], w: [TBL(900, 1300, { places: 3, butter: true, milk: true })] },
{ cue: 'every single day', ...CAP({}), cam: { z: [1.0, 0.7], x: [0, 0], y: [0, 0] }, w: [(g) => { for (let i = 0; i < 8; i++) PS.glow(g, 200 + i * 220, 400, 90, '#ffe7a8', 0.7); }] },
{ cue: 'borax in the butter', ...ROOM({}), cam: on(960, 560, 2.2, 2.0), w: [(g) => { PS.butter(g, 960, 640, 2.0); PS.boraxBox(g, 1200, 680, 0.6); }] },
{ cue: 'formaldehyde in the milk', ...ROOM({}), cam: on(960, 560, 2.2, 2.0), w: [(g) => { PS.milkGlass(g, 960, 680, 2.2); PS.bottle(g, 1200, 680, 0.6, { label: 'FORMALDEHYDE', size: 9, col: '#e8e4d0' }); }] },
{ cue: 'the only difference was that someone was finally writing it down', ...BASE({}), cam: on(1300, 500, 1.6, 1.45), figs: [WILEY(1350, { p: 'holdFront', e: 'thinking', f: -1 })], w: [(g, t) => { PS.ledger(g, 1300, 520, 0.5); }] },
{ cue: 'most of their names are lost', ...BASE({}), cam: push(1.1), figs: ROW(CLERK, [300, 620, 1300, 1620], 'neutral').map((d, i) => ({ ...d, fade: 1 })), w: [...TWO()], fx: [fn((g, t) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha('#f3e2c0', 0.5 * clamp(t / 2)); g.fillRect(0, 0, 4000, 4000); g.restore(); })] },
{ cue: 'according to later accounts they got their health back', ...CAP({}), cam: push(1.08), figs: [CLERK(0, { walk: [300, 900, 0, 3], e: 'happy' }), CLERK2(0, { walk: [100, 700, 0.4, 3], e: 'smile' })] },
{ cue: 'nobody knows what became of them', ...BASE({}), cam: { z: [1.0, 1.3], x: [0, 0], y: [0, 0] }, w: [...TWO()] },
{ cue: 'and harvey wiley dies on june 30th 1930', ...LAB({ bright: true }), cam: on(960, 520, 1.6, 1.45), w: [(g, t) => PS.calendar(g, 960, 520, 0.9, { year: '1930' })] },
{ cue: 'twentyfour years to the day', ...HALL({}), cam: on(960, 520, 1.5, 1.35), w: [(g, t) => { PS.calendar(g, 700, 540, 0.8, { year: '1906' }); PS.calendar(g, 1220, 540, 0.8 * pop(t, 0.8), { year: '1930' }); }], fx: [TXT('SAME DAY', 1.6, 960, 960, 90, RED)] },
{ cue: 'every food label you read today', ...ROOM({ window: true }), cam: on(960, 540, 1.6, 1.45), figs: [MODERN(700, { p: 'holdFront', e: 'thinking' })], w: [(g, t) => PS.cereal(g, 960, 720, 1.0, { back: t > 0.8, rot: 0.05 })] },
{ cue: 'goes back to twelve young men a basement', ...BASE({}), cam: { z: [1.0, 1.3], x: [0, -200], y: [0, 0] }, figs: ROW(CLERK, [300, 620, 1300, 1620], 'smile', { p: EAT() }), w: [...TWO()] },
{ cue: 'and a spoon', ...BASE({ sign: false }), cam: on(760, 470, 2.2, 2.0), w: [BRAVE(760, 900, 2.6, 'grin'), TBL(960, 1500, { places: 2, skull: true, skullX: 1060, skullS: 1.1 })] },
{ cue: 'none but the brave', ...BASE({}), cam: { z: [1.3, 1.8], x: [-200, 620 - 960], y: [-100, 260 - 540] }, figs: [CLERK(1000, { p: 'cheer', e: 'happy', s: 1.8 })] },
// ========================= AFTER THE PAYOFF: ebook line, next video
{ cue: 'if youve ever wondered how videos like this one get made', ...ROOM({}), cam: push(1.06), figs: [NARR(600, { p: 'explain', e: 'smile' })], w: [(g, t) => PS.book(g, 1200, 520, 1.0 * pop(t, 0.4))] },
{ cue: 'i put the whole method in a short guide', ...ROOM({}), cam: on(1100, 520, 1.5, 1.35), figs: [NARR(800, { p: 'holdFront', e: 'happy' })], w: [(g) => PS.book(g, 1180, 520, 1.0)] },
{ cue: 'the link is in the description', ...ROOM({}), cam: push(1.06), figs: [NARR(700, { p: [[0, 'point'], [0.5, 'pointUp'], [1, 'point']], e: 'happy' })], w: [(g) => PS.book(g, 1200, 520, 0.9)], fx: [TXT('LINK BELOW ↓', 0.3, 1200, 880, 56, ACC)] },
{ cue: 'and if you want another time the experts swallowed', ...ROOM({}), cam: push(1.06), figs: [NARR(600, { p: 'point', e: 'smirk' })] },
{ cue: 'this one starts with a woman in bed', ...{ set: 'cottage', so: { bed: true }, lamp: { x: 0.4, y: 0.4 } }, cam: push(1.1), figs: [F(1000, { items: ['bun', 'dress'], p: 'lie', s: 1.6, y: 640, e: 'smile' })] },
{ cue: 'and a rabbit', ...{ set: 'cottage', so: { bed: true }, lamp: { x: 0.4, y: 0.4 } }, cam: on(1000, 560, 1.8, 1.6), w: [(g, t) => TF.swaddled(g, 1000, 560, 1.4, t, {})] },
];
const WC = (cam, d) => ({ t: 'fn', under: true, f: (g, t, info) => { const u = ease.inOut(t / info.dur); const c = { z: lerp(cam.z[0], cam.z[1], u), x: lerp(cam.x[0], cam.x[1], u), y: lerp(cam.y[0], cam.y[1], u) }; layer(g, c, 1, (g) => d(g, t, info)); } });
S.forEach((sp, i) => { const cam = sp.cam || STILL; const ws = (sp.w || []).map((d) => WC(cam, d)); const spec = { band: false, ...sp, cam, fx: [...ws, ...(sp.fx || [])] }; delete spec.w; delete spec.cue; shot('s' + String(i + 1).padStart(3, '0'), spec); });
