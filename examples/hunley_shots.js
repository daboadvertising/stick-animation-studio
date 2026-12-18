// all.js — hand-designed shots for "The Submarine That Killed Its Own Crew Three Times" (the H.L. Hunley, Charleston 1863-2004; 16:9, lamp-lit, voice only).
// Each spec has a `cue` (the words that start the shot); engine/build_shots.py turns cues into shot times in story/shots.json.
// `w:` entries are world-space drawings (they move with the camera); `fx:` entries are screen overlays.
// Scenes are reconstructions; no dialogue is invented. The dead are shown only as calm grey outlines or covered stretchers. Name captions on first appearance only. No chapter cards.
import { ease, layer, seg, circle, ring, rr, poly, alpha, text, FONTS, lerp, clamp } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';
import { shot, T } from '../lib/engine.js';
import * as HN from '../lib/hunley.js';
import * as FG from '../lib/fugates.js';
import * as DE from '../lib/demara.js';
import * as MC from '../lib/mccurdy.js';
import * as FK from '../lib/frankenstein.js';
const ACC = '#f07a1a', INK = '#141414', RED = '#d9483b', GREY = '#6f695e', CREAM = '#fbf4e2', GOLD = '#e0b043';
const GY = 864, H = HN.HULL;
const STILL = { z: [1, 1], x: [0, 0], y: [0, 0] };
const push = (z = 1.12, x = 0, y = 0, z0 = 1) => ({ z: [z0, z], x: [0, x], y: [0, y] });
const on = (x, y, z = 1.6, z0) => ({ z: [z0 ?? z * 0.92, z], x: [x - 960, x - 960], y: [y - 540, y - 540] });
const pan = (x0, x1, y = 540, z = 1.5) => ({ z: [z, z], x: [x0 - 960, x1 - 960], y: [y - 540, y - 540] });
// timing helpers
const R = (info, v) => (typeof v === 'number' ? v : T(info, v, 0));
const K = (t, info, a, d = 0.5) => clamp((t - R(info, a)) / d);
const pop = (t, a, d = 0.4) => ease.outBack(clamp((t - a) / d));
// cast
const F = (x, o = {}) => ({ who: 'PLAIN', x, s: 2.0, e: 'neutral', ...o });
const SAILOR = (x, o = {}) => F(x, { items: ['flatcap'], ...o });
const PAYNE = (x, o = {}) => F(x, { items: ['greykepi', 'greycoat'], ...o });
const HUNLEY = (x, o = {}) => F(x, { items: ['tophat', 'darkcoat', 'moustache'], ...o });
const DIXON = (x, o = {}) => F(x, { items: ['greykepi', 'greycoat'], ...o });
const BEAU = (x, o = {}) => F(x, { items: ['greykepi', 'greycoat', 'moustache'], ...o });
const WORKER = (x, o = {}) => F(x, { items: ['flatcap', 'apron'], ...o });
const UNION = (x, o = {}) => F(x, { items: ['kepi', 'bluecoat'], ...o });
const ADMIRAL = (x, o = {}) => F(x, { items: ['bicorne', 'bluecoat'], ...o });
const LABBY = (x, o = {}) => F(x, { items: ['smock', 'glasses'], ...o });
const LABW = (x, o = {}) => F(x, { items: ['smock', 'ponytail'], s: 1.9, ...o });
const MODERN = (x, o = {}) => F(x, { items: ['hair'], ...o });
const TOWNW = (x, o = {}) => F(x, { items: ['bun', 'dress'], s: 1.9, ...o });
const REENACT = (x, o = {}) => F(x, { items: ['greykepi', 'greycoat'], s: 1.6, ...o });
// overlays
const stamp = (s, at, x = 960, y = 330, o = {}) => ({ t: 'stamp', s, at, x, y, col: o.col || RED, size: o.size || 86, rot: o.rot });
const name = (n, r, at, x = 1420, y = 260) => ({ t: 'name', n, r, at, x, y });
const date = (s, sub, at = 0.2, x = 1560, y = 230) => ({ t: 'date', s, sub, at, x, y });
const fn = (f) => ({ t: 'fn', f });
const lbl = (g, s, x, y, size = 34, col = INK) => text(g, s, x, y, { size, color: col, font: FONTS.ui, weight: 900 });
const TXT = (s, at, x = 960, y = 150, size = 50, col = INK) => fn((g, t, info) => { const k = pop(t, R(info, at)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = 'round'; g.font = `900 ${size}px "Nunito"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = '#ffffff'; g.lineWidth = size * 0.22; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); });
const POP = (at, x, y, draw, o = {}) => fn((g, t, info) => { const k = pop(t, R(info, at)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k * (o.s || 1), k * (o.s || 1)); draw(g, t, info); g.restore(); });
const FLASH = (col = '#fff6d8', a = 0.9, d = 0.35) => fn((g, t) => { const k = 1 - clamp(t / d); if (k <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha(col, a * k); g.fillRect(0, 0, 4000, 4000); g.restore(); });
const DARK = (a = 0.55, col = '#1c2236') => fn((g) => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = alpha(col, a); g.fillRect(0, 0, 4000, 4000); g.restore(); });
const SHAKE = (amt = 8) => fn((g, t) => { g.translate(Math.sin(t * 50) * amt, Math.cos(t * 43) * amt); });
// big readable figure (world space)
const BIG = (x, y, s, pose, items, mode, o = {}) => (g, t) => { const p = typeof pose === 'string' ? POSES[pose] : pose; FG.who(g, { x, y, s, pose: p, items, facing: o.f ?? 1, t, expr: 'neutral', shadow: false }, INK); FG.faceBig(g, x, y, s, p, mode, o.f ?? 1, { sweat: o.sweat, t, look: o.look, tears: o.tears }, INK); };
const GRIP = { head: [-14, -176], sh: [-8, -146], hip: [0, -72], eF: [-44, -118], hF: [-80, -104], eB: [-36, -112], hB: [-72, -96], kF: [-43, -74], fF: [-45, 0], kB: [-39, -72], fB: [-37, 0] };
const SPRAY = (x, y, k = 1) => (g, t) => { for (let i = 0; i < 30; i++) { const u = ((t * 2.4 + i / 30) % 1); circle(g, x + Math.sin(i * 2.3) * 70 * u, y + u * 420, (10 + u * 22) * k, alpha('#e8f6fa', 0.9)); } g.save(); g.globalAlpha = 0.85; g.fillStyle = '#d6eef4'; rr(g, x - 40, y - 20, 80, 260 * k, 30); g.fill(); g.restore(); };
const RISE = (y0, k = 1) => (g, t, info) => { const wy = y0 - Math.min(1, t / Math.max(1, info.dur)) * 200 * k; g.save(); g.fillStyle = alpha('#4f9fb0', 0.72); g.beginPath(); g.moveTo(-400, wy); for (let x = -400; x <= 2400; x += 40) g.lineTo(x, wy + Math.sin(x * 0.03 + t * 7) * 8); g.lineTo(2400, 2000); g.lineTo(-400, 2000); g.closePath(); g.fill(); g.restore(); seg(g, [[-400, wy], [2400, wy]], 4, alpha('#ffffff', 0.6)); };
// sets
const SUB = (o = {}) => ({ set: 'subcut', so: o, lamp: { x: 0.33, y: 0.55, falloff: 0.55 } });
const SUBN = (o = {}) => ({ set: 'subcut', so: { mode: 'night', ...o }, lamp: { x: 0.33, y: 0.55, falloff: 0.5 } });
const DOWN = (o = {}) => ({ set: 'subcut', so: { mode: 'under', ...o }, lamp: { x: 0.33, y: 0.55, falloff: 0.55 } });
const BOT = (o = {}) => ({ set: 'subcut', so: { mode: 'bottom', ...o }, lamp: { x: 0.33, y: 0.55, falloff: 0.55 } });
const DOCK = (o = {}) => ({ set: 'harbor', so: { view: 'dock', ...o }, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const BLOCK = (o = {}) => ({ set: 'harbor', so: { view: 'blockade', ...o }, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const BEACH = (o = {}) => ({ set: 'harbor', so: { view: 'beach', ...o }, lamp: { x: 0.25, y: 0.55, falloff: 0.5 } });
const BARGE = (o = {}) => ({ set: 'harbor', so: { view: 'barge', ...o }, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const DIVE = (o = {}) => ({ set: 'harbor', so: { view: 'dive', ...o }, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const DECK = (o = {}) => ({ set: 'sloop', so: o, lamp: { x: 0.25, y: 0.45, falloff: 0.5 } });
const LAB = (o = {}) => ({ set: 'conlab', so: o, lamp: { x: 0.5, y: 0.2, falloff: 0.6 } });
const FIELD = (o = {}) => ({ set: 'shiloh', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const MAG = (o = {}) => ({ set: 'magnolia', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const ROOM = (o = {}) => ({ set: 'lamproom', so: o, lamp: { x: 0.5, y: 0.45 } });
const STORM = (o = {}) => ({ set: 'stormsea', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const SHOP = (o = {}) => ({ set: 'drillworks', so: o, lamp: { x: 0.5, y: 0.35 } });
const TRAIN = (o = {}) => ({ set: 'hollow', so: { train: (t) => clamp(t / 3.5), ...o }, lamp: { x: 0.5, y: 0.35, falloff: 0.6 } });
const STAD = (o = {}) => ({ set: 'stadium', so: o, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } });
const CREW = { crew: 7, cap: true };
const fl = (a, b, at = 0, d = 1) => (t) => lerp(a, b, clamp((t - at) / d));
const CLIMB = (x, y0, y1, at, d, items, pose, expr, s = 1.45) => (g, t) => { const y = lerp(y0, y1, ease.inOut(clamp((t - at) / d))); FG.who(g, { x, y, s, pose: POSES[pose], items, facing: 1, t, expr, shadow: false }, INK); };

const S = [
// ========================= COLD OPEN (= thumbnail): the first sinking, 2-3 s cuts, a moving character in every shot
{ cue: 'charleston harbor august', ...SUB({ ...CREW, candle: true, crank: 3 }), cam: on(1000, 560, 1.05, 0.95), fx: [date('AUGUST 1863', 'CHARLESTON HARBOR', 0.5)] },
{ cue: 'eight men are folded', ...SUB({ ...CREW, candle: true, crank: 4 }), cam: on(1000, 640, 1.9, 1.7) },
{ cue: 'an iron tube barely wider', ...SUB({ ...CREW, candle: true, crank: 4 }), cam: on(1180, 640, 2.4, 2.2), fx: [] },
{ cue: 'then the boat lurches', ...SUB({ ...CREW, candle: true, crank: 6, tilt: 0.05, hatch: 1 }), cam: on(900, 600, 1.4, 1.2), fx: [SHAKE(10)] },
{ cue: 'and through the open hatch', ...SUB({ ...CREW, candle: true, crank: 6, hatch: 1, spray: 1, flood: 0.05, expr: 'shocked' }), cam: on(H.fwd + 80, 560, 1.9, 1.6) },
{ cue: 'the sea comes in', ...SUB({ crew: 0, candle: true, hatch: 1, spray: 1, flood: fl(0.05, 0.15) }), cam: on(H.fwd + 60, 560, 2.2, 2.0), w: [BIG(H.fwd + 110, 1000, 2.3, GRIP, ['flatcap'], 'scream', { f: 1, sweat: true }), SPRAY(H.fwd, 300, 1)], fx: [FLASH('#e8f6fa', 0.5, 0.25)] },
{ cue: 'cold water at the ankles', ...SUB({ ...CREW, hatch: 1, spray: 1, flood: fl(0.12, 0.25, 0, 2), expr: 'shocked', crank: 7 }), cam: on(1150, 800, 2.6, 2.3) },
{ cue: 'then the knees', ...SUB({ ...CREW, hatch: 1, spray: 1, flood: fl(0.25, 0.42, 0, 1.5), expr: 'shocked', crank: 8 }), cam: on(1050, 720, 2.0, 1.8) },
{ cue: 'the only way out is the same hatch', ...SUB({ ...CREW, hatch: 1, spray: 1, flood: fl(0.4, 0.5, 0, 2), expr: 'scared' }), cam: on(H.fwd, 440, 2.2, 1.9) },
{ cue: 'up front the commander pulls himself', ...SUB({ crew: 7, hatch: 1, flood: 0.55, expr: 'scared' }), cam: on(H.fwd, 420, 1.6, 1.4), w: [CLIMB(H.fwd - 10, H.floor, 560, 0.3, 1.4, ['greykepi', 'greycoat'], 'reach', 'shocked')] },
{ cue: 'behind him one man squeezes out the back', ...SUB({ crew: 6, hatch: 1, hatchB: 1, flood: 0.6, expr: 'scared' }), cam: on(H.aft, 430, 1.5, 1.35), w: [CLIMB(H.aft, H.floor, 600, 0, 1.6, ['flatcap'], 'reach', 'shocked')] },
{ cue: 'another is caught by the hatch cover', ...SUB({ crew: 5, hatch: 0.4, flood: 0.75, expr: 'scared' }), cam: on(H.fwd, 430, 1.9, 1.7), figs: [SAILOR(H.fwd, { y: H.towerTop + 230, p: 'handsOnHead', e: 'shocked', s: 1.45 })] },
{ cue: 'rides the boat all the way to the bottom', ...BOT({ crew: 5, flood: 0.95, candle: false, hatch: 0.4 }), cam: { z: [1.0, 1.1], x: [0, 0], y: [-40, 60] }, figs: [SAILOR(H.fwd, { y: H.towerTop + 190, p: 'reach', e: 'shocked', s: 1.45 })] },
{ cue: 'and somehow kicks free', ...DOWN({ crew: 0, flood: 1, candle: false }), cam: push(1.15, 0, -120), w: [CLIMB(H.fwd, H.towerTop + 100, 150, 0, 2.5, ['flatcap'], 'jump', 'determined')] },
{ cue: 'the other five never come up', ...BOT({ crew: 5, remains: true, flood: 1, candle: false }), cam: { z: [1.3, 1.0], x: [0, 0], y: [0, 0] } },
{ cue: 'youre thinking', ...DOCK({ bubbles: 1, crane: false }), cam: push(1.08), figs: [PAYNE(300, { p: 'sad', e: 'sad', s: 1.7 }), SAILOR(520, { p: 'handsOnHead', e: 'shocked', s: 1.7 })] },
{ cue: 'thats the end of that boat', ...DOCK({ crane: false }), cam: on(1000, 640, 1.6, 1.4), figs: [SAILOR(720, { p: 'shrug', e: 'sad', s: 1.7, f: 1 })] },
{ cue: 'it isnt', ...DOCK({ crane: false }), cam: on(1000, 640, 1.9, 1.6), fx: [TXT("IT ISN'T.", 0.2, 1300, 260, 90, RED)], figs: [SAILOR(720, { p: 'stand', e: 'surprised', s: 1.7, f: 1 })] },
{ cue: 'weeks later divers find it', ...BOT({ crew: 0, flood: 1, candle: false }), cam: on(700, 500, 1.4, 1.2), w: [(g, t) => HN.diver(g, 380 + Math.sin(t) * 20, 900, 1.6, t, { pose: 'reach', f: 1 })] },
{ cue: 'and drag it up onto the dock', ...DOCK({ tube: true, tx: 1250, hook: 300, trot: -0.05 }), cam: push(1.1, 120), figs: [WORKER(300, { p: [[0, 'reach'], [0.5, 'crouch'], [1, 'reach']], e: 'determined' }), WORKER(520, { p: [[0, 'crouch'], [0.5, 'reach']], e: 'determined' })] },
{ cue: 'dripping', ...DOCK({ tube: true, tx: 1250, hook: 300 }), cam: on(1250, 640, 2.2, 1.9), w: [(g, t) => { for (let i = 0; i < 14; i++) { const u = ((t * 1.5 + i / 14) % 1); circle(g, 1060 + i * 30, 690 + u * 120, 7, alpha('#bfe8f2', 1 - u)); } }] },
{ cue: 'they carry out five bodies', ...DOCK({ tube: true, tx: 1350 }), cam: push(1.08), figs: [WORKER(0, { walk: [1000, 500, 0, 3], f: -1, p: 'holdFront' }), WORKER(0, { walk: [1300, 800, 0, 3], f: -1, p: 'holdFront' })], w: [(g, t) => DE.stretcher(g, lerp(1150, 650, clamp(t / 3)), GY - 150, 1.0)] },
{ cue: 'they pump out the water', ...DOCK({ tube: true, tx: 1300 }), cam: on(900, 640, 1.6, 1.4), w: [(g, t) => HN.pump(g, 860, GY - 70, 1.3, t)], figs: [WORKER(760, { p: [[0, 'reach'], [0.4, 'crouch'], [0.8, 'reach'], [1.2, 'crouch'], [1.6, 'reach']], e: 'determined' })] },
{ cue: 'they scrub it clean', ...SUB({ crew: 0, candle: true }), cam: on(1100, 700, 1.8, 1.6), figs: [SAILOR(0, { y: H.floor, s: 1.45, walk: [900, 1300, 0, 2.5], p: 'crouch', e: 'neutral' })], w: [(g, t) => { const x = 1000 + Math.sin(t * 8) * 60; HN.lbl(g, '', x, 0); seg(g, [[x, H.floor - 20], [x + 60, H.floor - 20]], 14, '#d9a03a'); }] },
{ cue: 'and then something happens that makes no sense', ...DOCK({ tube: true, tx: 1250, crane: false }), cam: push(1.12, 60, -20), figs: [SAILOR(0, { walk: [-200, 400, 0, 2.5], e: 'neutral', s: 1.8 }), SAILOR(0, { walk: [-400, 200, 0.3, 2.5], e: 'neutral', s: 1.8 })] },
{ cue: 'people want to climb back inside', ...DOCK({ tube: true, tx: 1250, crane: false }), cam: on(1150, 600, 1.8, 1.6), figs: [SAILOR(980, { p: 'reach', e: 'determined', s: 1.8, f: 1 })] },
{ cue: 'first in line is a man in a good coat', ...DOCK({ crane: false }), cam: push(1.1, 100), figs: [HUNLEY(0, { walk: [-100, 760, 0, 2.6], e: 'determined', s: 1.9 }), SAILOR(1200, { p: 'stand', e: 'surprised', f: -1, s: 1.7 })] },
{ cue: 'he paid for this boat', ...DOCK({ tube: true, tx: 1250, crane: false }), cam: on(900, 560, 1.8, 1.6), figs: [HUNLEY(860, { p: 'point', e: 'determined', s: 1.9 })] },
{ cue: 'and he wants it back', ...DOCK({ tube: true, tx: 1250, crane: false }), cam: on(860, 430, 2.4, 2.1), w: [BIG(860, GY, 1.9, 'crossArms', ['tophat', 'darkcoat', 'moustache'], 'grin', {})] },
// ========================= CH1 THE IRON TUBE
{ cue: 'his name is horace hunley', ...ROOM({}), cam: push(1.08), figs: [HUNLEY(800, { p: 'explain', e: 'smile' })], fx: [name('HORACE HUNLEY', 'NEW ORLEANS LAWYER', 'w:hunley', 1420, 260)] },
{ cue: 'and hes obsessed with one idea', ...ROOM({}), cam: on(900, 500, 1.5, 1.35), figs: [HUNLEY(760, { p: 'think', e: 'thinking' })], w: [(g) => { HN.tube(g, 1220, 520, 0.9, {}); }] },
{ cue: 'a boat that can sneak under the sea', ...DOWN({ crew: 0, candle: true }), cam: { z: [0.6, 0.7], x: [-200, 200], y: [0, 0] }, w: [(g) => { HN.ship(g, 1500, 120, 1.2, { smoke: true }); }] },
{ cue: 'hes tried twice already', ...ROOM({}), cam: push(1.1, -60), figs: [HUNLEY(760, { p: 'shrug', e: 'smirk' })], fx: [TXT('TWO BOATS', 0.3, 1350, 250, 64, GREY)] },
{ cue: 'his first submarine had to be sunk', ...HARBORDARK(), cam: push(1.1), figs: [SAILOR(600, { p: [[0, 'ready'], [0.6, 'kick'], [1.2, 'ready'], [1.8, 'kick']], e: 'determined' }), SAILOR(900, { p: [[0, 'kick'], [0.6, 'ready']], e: 'determined', f: -1 })], w: [(g, t) => HN.tube(g, 1250, 640 + t * 20, 0.8, { rot: t * 0.05 })] },
{ cue: 'so the union couldnt capture it', ...HARBORDARK(), cam: on(1250, 640, 1.6, 1.4), w: [(g, t) => { HN.tube(g, 1250, 640 + t * 40, 0.8, { rot: t * 0.08 }); for (let i = 0; i < 10; i++) { const u = ((t + i / 10) % 1); circle(g, 1200 + i * 12, 600 - u * 100, 8, alpha('#fff', 1 - u)); } }] },
{ cue: 'his second sank in rough water', ...STORM({}), cam: push(1.1), w: [(g, t) => HN.tube(g, 960 + Math.sin(t) * 30, 640 + t * 30, 0.9, { rot: Math.sin(t * 2) * 0.3 })] },
{ cue: 'so he builds a third', ...ROOM({}), cam: on(900, 520, 1.5, 1.3), figs: [HUNLEY(760, { p: [[0, 'facepalm'], [1, 'point']], e: 'determined' })], fx: [TXT('#3', 0.6, 1300, 300, 140, RED)] },
{ cue: 'this one is built in mobile alabama', ...SHOP({}), cam: push(1.08), figs: [WORKER(500, { p: [[0, 'ready'], [0.4, 'kick'], [0.8, 'ready'], [1.2, 'kick']], e: 'determined' }), WORKER(1300, { p: [[0, 'kick'], [0.4, 'ready'], [0.8, 'kick']], e: 'determined', f: -1 })], w: [(g) => HN.tube(g, 900, 700, 1.4, {})], fx: [date('1863', 'MOBILE, ALABAMA', 'w:mobile')] },
{ cue: 'its about forty feet long', ...SHOP({}), cam: on(900, 650, 1.3, 1.2), w: [(g, t) => { HN.tube(g, 900, 700, 1.4, {}); const k = clamp(t / 1.2); seg(g, [[560, 560], [560 + k * 700, 560]], 6, RED); lbl(g, '~40 FEET', 900, 520, 40, RED); }], figs: [WORKER(400, { p: 'point', e: 'smile', s: 1.7 })] },
{ cue: 'then its loaded onto a train', ...TRAIN({}), cam: push(1.08, 120), figs: [WORKER(500, { p: 'wave', e: 'happy', s: 1.7 })] },
{ cue: 'because charleston is in trouble', ...BLOCK({ ships: 4 }), cam: push(1.1), fx: [date('CHARLESTON', 'UNDER BLOCKADE', 0.4)] },
{ cue: 'union warships sit right outside', ...BLOCK({ ships: 4 }), cam: pan(500, 1400, 620, 1.6) },
{ cue: 'and almost nothing gets in or out', ...BLOCK({ ships: 5 }), cam: on(960, 600, 1.3, 1.2), w: [(g, t) => { const x = 400 + t * 120; HN.ship(g, x, 640, 0.3, {}); }] },
{ cue: 'now picture the inside', ...SUB({ crew: 0, candle: true, still: true }), cam: { z: [0.85, 1.0], x: [0, 0], y: [0, 0] } },
{ cue: 'the tube is about four feet tall', ...SUB({ crew: 0, candle: true, still: true }), cam: on(1100, 640, 1.4, 1.3), w: [(g, t) => { const k = clamp(t / 1); seg(g, [[1580, H.cy + H.hh - 10], [1580, H.cy + H.hh - 10 - k * 440]], 7, RED); lbl(g, '~4 FT', 1660, 640, 44, RED); }] },
{ cue: 'you cant stand', ...SUB({ crew: 0, candle: true, still: true }), cam: on(1000, 620, 1.8, 1.6), figs: [SAILOR(1000, { y: H.floor, s: 1.45, p: [[0, 'stand'], [0.4, 'handsOnHead']], e: 'pain' })], fx: [TXT('BONK', 0.35, 960, 260, 60, RED)] },
{ cue: 'you cant even sit up straight', ...SUB({ crew: 0, candle: true, still: true }), cam: on(1000, 640, 2.0, 1.8), figs: [SAILOR(1000, { y: H.floor, s: 1.45, p: 'sit', e: 'confused' })] },
{ cue: 'seven men sit in a row', ...SUB({ crew: 7, candle: true, crank: 3, still: true }), cam: pan(700, 1400, 640, 1.6) },
{ cue: 'turning one long crank by hand', ...SUB({ crew: 7, candle: true, crank: 5, still: true }), cam: on(1050, 700, 2.4, 2.2) },
{ cue: 'that crank is the engine', ...SUB({ crew: 7, candle: true, crank: 6, still: true }), cam: on(1700, 640, 2.0, 1.8), fx: [TXT('THE ENGINE', 0.3, 960, 180, 60, ACC)] },
{ cue: 'the eighth man up front', ...SUB({ ...CREW, candle: true, crank: 4, still: true }), cam: on(H.fwd, 560, 2.0, 1.8) },
{ cue: 'peering through a tiny window', ...SUB({ ...CREW, candle: true, crank: 4, still: true }), cam: on(H.fwd - 30, 380, 3.0, 2.6) },
{ cue: 'theres no air supply', ...SUB({ ...CREW, candle: true, crank: 4, hatch: fl(1, 0, 0.5, 1), still: true }), cam: on(H.fwd, 460, 1.8, 1.6) },
{ cue: 'the light is a candle', ...SUB({ ...CREW, candle: true, crank: 4, still: true }), cam: on(H.fwd + 70, 620, 3.2, 2.8) },
{ cue: 'and according to later accounts', ...SUB({ ...CREW, candle: true, crank: 4, still: true }), cam: on(H.fwd + 70, 620, 2.6, 2.4), fx: [TXT('THE AIR GAUGE', 0.6, 960, 180, 60, ACC)] },
{ cue: 'when the flame starts to die', ...SUB({ ...CREW, candle: fl(1, 0.25, 0, 2), crank: 3, still: true, expr: 'worried' }), cam: on(H.fwd + 70, 600, 2.8, 3.0) },
{ cue: 'time to come up', ...SUB({ ...CREW, candle: 0.3, crank: 8, still: true, hatch: fl(0, 1, 0.3, 0.6) }), cam: on(H.fwd, 460, 1.6, 1.8) },
{ cue: 'heres what nobody in charleston understands', ...DOCK({ crane: false }), cam: push(1.08), figs: [SAILOR(500, { p: 'sad', e: 'sad', s: 1.6 }), SAILOR(700, { p: 'sit', e: 'sad', s: 1.6 }), PAYNE(900, { p: 'crossArms', e: 'worried', s: 1.6 })] },
{ cue: 'that was the lucky one', ...DOCK({ crane: false }), cam: on(700, 560, 1.8, 1.5), fx: [TXT('THE LUCKY ONE', 0.2, 1300, 250, 70, RED)], figs: [SAILOR(500, { p: 'sad', e: 'sad', s: 1.6 }), SAILOR(700, { p: 'sit', e: 'sad', s: 1.6 }), PAYNE(900, { p: 'crossArms', e: 'worried', s: 1.6 })] },
{ cue: 'three men got out', ...DOCK({ crane: false }), cam: on(700, 560, 2.2, 2.0), figs: [SAILOR(500, { p: 'sad', e: 'sad', s: 1.6 }), SAILOR(700, { p: 'sit', e: 'sad', s: 1.6 }), PAYNE(900, { p: 'crossArms', e: 'worried', s: 1.6 })], fx: [TXT('3', 0.2, 700, 200, 120, ACC)] },
// ========================= CH2 THE INVENTOR CLIMBS IN
{ cue: 'october 15th', ...DOCK({ tube: true, tx: 1250, crane: false }), cam: push(1.08), figs: [HUNLEY(700, { p: 'cheer', e: 'joy' })], fx: [date('15 OCTOBER 1863', 'CHARLESTON', 0.3)] },
{ cue: 'and he wants to prove its safe', ...DOCK({ tube: true, tx: 1250, crane: false }), cam: on(800, 520, 1.8, 1.6), figs: [HUNLEY(760, { p: 'point', e: 'smirk' })], fx: [TXT('PERFECTLY SAFE', 0.4, 1400, 250, 60, ACC)] },
{ cue: 'so he climbs in himself', ...SUB({ crew: 7, candle: true, crank: 0, still: true }), cam: on(H.fwd, 460, 1.8, 1.6), w: [CLIMB(H.fwd, H.towerTop + 40, H.floor, 0.2, 1.6, ['darkcoat', 'moustache'], 'reach', 'determined')] },
{ cue: 'the plan is simple', ...HARBORSHIP(), cam: push(1.08), w: [(g, t) => HN.tube(g, 500 + t * 60, 660, 0.6, {})] },
{ cue: 'and pop up on the other side', ...HARBORSHIP(), cam: on(1000, 560, 1.2, 1.1), w: [(g, t) => { g.save(); g.setLineDash([18, 14]); g.strokeStyle = ACC; g.lineWidth = 8; g.beginPath(); g.moveTo(500, 660); g.quadraticCurveTo(1000, 900, 1500, 660); g.stroke(); g.restore(); HN.tube(g, 500 + clamp(t / 2) * 200, 660, 0.6, {}); }] },
{ cue: 'people watch from the deck', ...HARBORSHIP(), cam: on(1150, 420, 1.8, 1.6), figs: [] , w: [(g, t) => { for (let i = 0; i < 4; i++) HN.lbl(g, '', 0, 0); }] },
{ cue: 'the boat slips under the water', ...HARBORSHIP(), cam: on(700, 640, 1.6, 1.5), w: [(g, t) => { const k = clamp(t / 2.5); g.save(); g.beginPath(); g.rect(0, 0, 4000, 660); g.clip(); HN.tube(g, 650 + k * 60, 660 + k * 160, 0.6, {}); g.restore(); }] },
{ cue: 'and doesnt come up', ...HARBORSHIP(), cam: on(1500, 640, 1.6, 1.4), w: [(g, t) => { for (let i = 0; i < 6; i++) { const u = ((t * 0.6 + i / 6) % 1); circle(g, 1500 + Math.sin(i) * 60, 680 - u * 30, 7, alpha('#fff', 1 - u)); } }] },
{ cue: 'they wait', ...HARBORSHIP(), cam: on(1150, 420, 2.0, 1.8), w: [(g, t) => MC.pocketWatch(g, 1500, 300, 1.4, t)] },
{ cue: 'then hours', ...HARBORSHIP({ dusk: true }), cam: on(1150, 500, 1.4, 1.2), fx: [TXT('HOURS', 0.2, 960, 200, 70, GREY)] },
{ cue: 'it takes more than three weeks to find it', ...BOT({ crew: 0, candle: false, tilt: -0.3, flood: 1, sand: 0.3 }), cam: push(1.1, 0, 0, 0.9), fx: [TXT('3 WEEKS', 0.4, 1400, 200, 70, RED)] },
{ cue: 'on november 7th divers spot it', ...BOT({ crew: 0, candle: false, tilt: -0.3, flood: 1, sand: 0.3 }), cam: on(700, 600, 1.4, 1.2), w: [(g, t) => HN.diver(g, 1300 - t * 40, 950, 1.5, t, { pose: 'point', f: -1 })], fx: [date('7 NOVEMBER 1863', 'HARBOUR CHANNEL', 'w:november')] },
{ cue: 'its nose buried in the mud', ...BOT({ crew: 0, candle: false, tilt: -0.3, flood: 1, sand: 0.3 }), cam: { z: [1.0, 1.3], x: [0, -300], y: [0, 120] } },
{ cue: 'when they open it horace hunley', ...SUB({ crew: 6, remains: true, candle: false, crank: 0, still: true, flood: 0.9 }), cam: on(H.fwd, 470, 2.0, 1.8), figs: [HUNLEY(H.fwd, { y: H.towerTop + 120, p: 'reach', e: 'neutral', s: 1.45, items: [], a: 0.6 })] },
{ cue: 'hes still holding a candle', ...SUB({ crew: 0, candle: false, still: true, flood: 0.9 }), cam: on(H.fwd, 470, 3.0, 2.6), w: [(g, t) => HN.candle(g, H.fwd + 40, 470, 1.4, t, 0)] },
{ cue: 'another man thomas park', ...SUB({ crew: 5, remains: true, candle: false, crank: 0, still: true, flood: 0.9 }), cam: on(H.aft, 470, 2.0, 1.8), figs: [SAILOR(H.aft, { y: H.towerTop + 120, p: 'reach', e: 'neutral', s: 1.45, items: [], a: 0.6 })], fx: [name('THOMAS PARK', 'CREWMAN', 'w:thomas', 1420, 200)] },
{ cue: 'both were trying to reach air', ...SUB({ crew: 0, candle: false, still: true, flood: 0.9 }), cam: { z: [1.2, 1.0], x: [0, 0], y: [-100, 0] }, w: [(g, t) => { for (const x of [H.fwd, H.aft]) for (let i = 0; i < 5; i++) { const u = ((t * 0.7 + i / 5) % 1); circle(g, x + Math.sin(i) * 20, 470 - u * 120, 8, alpha('#fff', 1 - u)); } }] },
{ cue: 'and the cause', ...SUB({ crew: 0, candle: false, still: true }), cam: on(H.x0 + 330, 740, 2.0, 1.8), w: [(g) => HN.valve(g, H.x0 + 330, H.floor - 80, 1.4, 1)] },
{ cue: 'a valve on the front ballast tank is still open', ...SUB({ crew: 0, candle: false, still: true }), cam: on(H.x0 + 330, 740, 2.8, 2.4), w: [(g) => HN.valve(g, H.x0 + 330, H.floor - 80, 1.4, 1)] },
{ cue: 'the wrench to close it', ...SUB({ crew: 0, candle: false, still: true }), cam: on(H.x0 + 420, 800, 2.8, 2.4), w: [(g) => { HN.valve(g, H.x0 + 330, H.floor - 80, 1.4, 1); HN.wrench(g, H.x0 + 520, H.floor - 14, 1.0, 0.1); }] },
{ cue: 'someone was a few turns away', ...SUB({ crew: 0, candle: false, still: true }), cam: on(H.x0 + 400, 760, 2.2, 2.0), w: [(g, t) => { HN.valve(g, H.x0 + 330, H.floor - 80, 1.4, 1); HN.wrench(g, H.x0 + 520, H.floor - 14, 1.0, 0.1); g.save(); g.strokeStyle = ACC; g.lineWidth = 7; g.setLineDash([12, 10]); g.beginPath(); g.arc(H.x0 + 330, H.floor - 100, 90, -2.6 + t, 0.4 + t); g.stroke(); g.restore(); }] },
{ cue: 'eight more dead', ...MAG({ graves: 0 }), cam: push(1.08), w: [(g, t) => { const n = Math.min(13, Math.floor(t * 6)); for (let i = 0; i < n; i++) HN.grave(g, 160 + i * 128, GY + 20, 0.55, [], { col: i < 5 ? '#cfcabb' : '#e2ddd0' }); }] },
{ cue: 'thats thirteen men', ...MAG({ graves: 0 }), cam: on(960, 720, 1.3, 1.2), w: [(g) => { for (let i = 0; i < 13; i++) HN.grave(g, 160 + i * 128, GY + 20, 0.55, [], { col: i < 5 ? '#cfcabb' : '#e2ddd0' }); }], fx: [TXT('13', 0.2, 960, 220, 140, RED)] },
{ cue: 'and the boat hasnt fired a single shot', ...DOCK({ tube: true, tx: 1150, crane: false }), cam: on(1150, 640, 1.8, 1.6), fx: [TXT('0 SHOTS', 0.4, 960, 220, 80, GREY)] },
{ cue: 'hunley is buried in magnolia cemetery', ...MAG({}), cam: push(1.08), figs: [REENACT(700, { p: 'sad', e: 'sad', items: ['darkcoat'] }), TOWNW(900, { p: 'sad', e: 'sad' })], w: [(g) => HN.grave(g, 1300, GY + 20, 1.1, ['H.L.', 'HUNLEY'])] },
{ cue: 'hes thirtynine', ...MAG({}), cam: on(1300, 700, 2.2, 2.0), w: [(g) => HN.grave(g, 1300, GY + 20, 1.1, ['H.L.', 'HUNLEY', '1823-1863'])] },
{ cue: 'the boat he paid for has now killed him', ...DOCK({ tube: true, tx: 1050, crane: false }), cam: push(1.12, 0, 0, 1.0), figs: [SAILOR(500, { p: 'crossArms', e: 'worried', s: 1.6 })] },
{ cue: 'with his name on it', ...DOCK({ tube: true, tx: 1050, crane: false }), cam: on(1050, 660, 2.4, 2.1), w: [(g) => lbl(g, 'H.L. HUNLEY', 1050, 560, 40, CREAM)] },
{ cue: 'general beauregard', ...ROOM({ window: true }), cam: push(1.08), figs: [BEAU(800, { p: 'crossArms', e: 'angry' })], fx: [name('GEN. P.G.T. BEAUREGARD', 'DEFENCE OF CHARLESTON', 'w:beauregard', 1420, 260)] },
{ cue: 'has seen enough', ...ROOM({}), cam: on(800, 500, 1.8, 1.6), w: [BIG(800, GY, 2.0, 'facepalm', ['greykepi', 'greycoat', 'moustache'], 'bulge', {})] },
{ cue: 'he orders that this boat must never again dive', ...ROOM({}), cam: on(960, 600, 1.4, 1.3), figs: [BEAU(700, { p: 'point', e: 'angry' })], w: [(g, t) => DE.signal(g, 1250, 600, 0.9, ['ORDER:', 'NO MORE', 'DIVING ATTACKS'], clamp(t / 1.5))] },
{ cue: 'so youd think they scrap it', ...DOCK({ tube: true, tx: 1150, crane: false }), cam: push(1.1), figs: [WORKER(700, { p: 'shrug', e: 'confused' })] },
{ cue: 'instead they pump it out', ...DOCK({ tube: true, tx: 1300, crane: false }), cam: on(900, 640, 1.6, 1.4), w: [(g, t) => HN.pump(g, 860, GY - 70, 1.3, t)], figs: [WORKER(760, { p: [[0, 'reach'], [0.4, 'crouch'], [0.8, 'reach'], [1.2, 'crouch']], e: 'determined' })] },
{ cue: 'and start looking for another crew', ...DOCK({ tube: true, tx: 1300, crane: false }), cam: on(700, 520, 1.6, 1.4), w: [(g, t) => HN.volunteers(g, 640, 420, 0.9 * pop(t, 0.3))], figs: [WORKER(500, { p: 'point', e: 'neutral', s: 1.7 })] },
// ========================= CH3 THE CAPTAIN WITH THE LUCKY COIN
{ cue: 'the man who steps up is lieutenant george dixon', ...DOCK({ tube: true, tx: 1350, crane: false }), cam: push(1.1, 60), figs: [DIXON(0, { walk: [-100, 760, 0, 2.6], e: 'determined', s: 1.9 })], fx: [name('LT. GEORGE DIXON', 'NEW COMMANDER', 'w:dixon', 1420, 260)] },
{ cue: 'he knew hunley', ...DOCK({ tube: true, tx: 1350, crane: false }), cam: on(900, 560, 1.6, 1.5), figs: [DIXON(760, { p: 'explain', e: 'smile', s: 1.9 })] },
{ cue: 'and he never goes anywhere without one thing in his pocket', ...DOCK({ crane: false }), cam: on(780, 640, 2.4, 2.1), figs: [DIXON(760, { p: 'holdFront', e: 'smirk', s: 1.9 })], w: [(g, t) => { const k = 0.5 + Math.sin(t * 6) * 0.5; HN.glow(g, 800, 700, 90, '#ffe9a0', 0.5 * k); }] },
{ cue: 'heres why', ...FIELD({}), cam: push(1.08), figs: [DIXON(0, { walk: [200, 900, 0, 2.2], e: 'determined', p: 'ready' })], fx: [date('6 APRIL 1862', 'SHILOH, TENNESSEE', 0.3)] },
{ cue: 'a bullet hits dixon in the thigh', ...FIELD({}), cam: on(900, 640, 1.8, 1.5), figs: [DIXON(900, { p: [[0, 'ready'], [0.5, 'fall']], e: 'shocked' })], fx: [FLASH('#ffffff', 0.7, 0.2)] },
{ cue: 'it should shatter the bone', ...FIELD({}), cam: on(920, 760, 2.4, 2.1), figs: [DIXON(900, { p: 'kneel', e: 'pain' })], w: [(g) => HN.femur(g, 1320, 520, 0.8, { rot: -0.1 })] },
{ cue: 'instead it slams into a gold coin', ...FIELD({}), cam: on(960, 560, 2.2, 2.0), w: [(g, t) => { const k = clamp(t / 1.2); HN.coin(g, 960, 560, 1.6, { bend: k }); circle(g, 600 + k * 300, 560, 12, '#555'); }] },
{ cue: 'a twentydollar gold piece', ...FIELD({}), cam: on(960, 560, 2.0, 1.8), w: [(g, t) => HN.coin(g, 960, 560, 1.6, { bend: 0, rot: Math.sin(t) * 0.1 })], fx: [TXT('$20 GOLD', 0.3, 960, 200, 60, ACC)] },
{ cue: 'the coin bends', ...FIELD({}), cam: on(960, 560, 2.4, 2.1), w: [(g, t) => HN.coin(g, 960, 560, 1.6, { bend: clamp(t / 0.8) })] },
{ cue: 'the leg is hurt but saved', ...FIELD({}), cam: push(1.08), figs: [DIXON(900, { p: 'kneel', e: 'relieved' }), WORKER(1200, { p: 'reach', e: 'worried', items: ['apron', 'flatcap'], f: -1 })] },
{ cue: 'dixon has the coin engraved', ...ROOM({}), cam: on(960, 560, 1.8, 1.6), w: [(g, t) => HN.coin(g, 960, 560, 1.7, { bend: 1, engr: t > 1 })], fx: [] },
{ cue: 'remember that coin', ...ROOM({}), cam: on(960, 560, 2.2, 2.0), w: [(g, t) => HN.coin(g, 960, 560, 1.7, { bend: 1, engr: true, glow: 0.6 })], fx: [TXT('REMEMBER THIS', 0.3, 960, 180, 56, RED)] },
{ cue: 'now he needs seven men', ...DOCK({ tube: true, tx: 1350, crane: false }), cam: push(1.1), figs: [DIXON(500, { p: 'explain', e: 'determined', s: 1.8 })], w: [(g) => HN.volunteers(g, 900, 430, 0.8)] },
{ cue: 'that has drowned thirteen people', ...MAG({ graves: 0 }), cam: on(960, 720, 1.3, 1.2), w: [(g) => { for (let i = 0; i < 13; i++) HN.grave(g, 160 + i * 128, GY + 20, 0.55, [], { col: i < 5 ? '#cfcabb' : '#e2ddd0' }); }] },
{ cue: 'and he finds them', ...DOCK({ crane: false }), cam: push(1.1, 0, -20), figs: [DIXON(300, { p: 'point', e: 'smile', s: 1.8 }), SAILOR(700, { p: [[0, 'stand'], [0.4, 'pointUp']], e: 'determined', s: 1.6 }), SAILOR(900, { p: [[0, 'stand'], [0.8, 'pointUp']], e: 'determined', s: 1.6 }), SAILOR(1100, { p: [[0, 'stand'], [1.2, 'pointUp']], e: 'worried', s: 1.6 }), SAILOR(1300, { p: [[0, 'stand'], [1.6, 'pointUp']], e: 'determined', s: 1.6 })] },
{ cue: 'they train for weeks', ...SUBN({ ...CREW, candle: true, crank: 6 }), cam: push(1.1, 0, 0, 1.0) },
{ cue: 'and they change the weapon', ...SHOP({}), cam: push(1.08), w: [(g) => HN.tube(g, 1000, 700, 1.3, { spar: true })], figs: [WORKER(400, { p: 'point', e: 'determined' })] },
{ cue: 'instead of dragging a bomb behind the boat', ...DOWN({ crew: 0, candle: true, scale: 0.5 }), cam: STILL, w: [(g, t) => { seg(g, [[1360, 640], [1800, 680]], 4, INK); circle(g, 1820, 690, 30, '#3a3a3a'); }], fx: [stamp('NO', 0.6, 1500, 400, { size: 90, rot: -0.12 })] },
{ cue: 'they fix it to the end of a long pole', ...DOWN({ crew: 0, candle: true, spar: true, scale: 0.6, hx: 300 }), cam: push(1.08, -200) },
{ cue: 'the plan is to ram it into the side of a ship', ...ROOM({}), cam: on(960, 520, 1.4, 1.3), figs: [DIXON(500, { p: 'point', e: 'determined', s: 1.8 })], w: [(g, t) => { g.save(); g.fillStyle = '#2f3a36'; g.fillRect(800, 300, 760, 440); g.restore(); const k = clamp(t / 2); seg(g, [[860 + k * 300, 620], [1060 + k * 300, 600]], 6, '#f3efe0'); lbl(g, 'SHIP', 1440, 420, 34, '#f3efe0'); seg(g, [[1400, 460], [1400, 700]], 6, '#f3efe0'); }] },
{ cue: 'and at some point', ...BOT({ ...CREW, candle: true, crank: 0 }), cam: push(1.08, 0, 0, 0.95) },
{ cue: 'they sink the boat to the bottom and wait', ...BOT({ ...CREW, candle: true, crank: 0 }), cam: on(1000, 640, 1.4, 1.2) },
{ cue: 'the deal', ...BOT({ ...CREW, candle: true, crank: 0, expr: 'worried' }), cam: on(1100, 600, 2.2, 2.0) },
{ cue: 'he says one word', ...BOT({ ...CREW, candle: true, crank: 0, expr: 'worried' }), cam: on(1100, 600, 2.4, 2.2), fx: [TXT('"UP."', 'w:up', 960, 200, 90, RED)] },
{ cue: 'after about twentyfive minutes the candle goes out', ...BOT({ ...CREW, candle: fl(1, 0, 1.2, 1.2), crank: 0, expr: 'worried' }), cam: on(H.fwd + 70, 600, 3.0, 2.6) },
{ cue: 'they stay down in the pitch dark', ...BOT({ ...CREW, candle: 0, crank: 0, expr: 'scared' }), cam: on(1000, 620, 1.6, 1.5), fx: [DARK(0.62)] },
{ cue: 'for two more hours', ...BOT({ ...CREW, candle: 0, crank: 0, expr: 'scared', sweat: true }), cam: on(1150, 600, 2.4, 2.2), fx: [DARK(0.55), TXT('2 MORE HOURS', 0.3, 960, 180, 60, '#f3efe0')] },
{ cue: 'the account says two hours and thirtyfive minutes', ...BOT({ ...CREW, candle: 0, crank: 6, expr: 'shocked', sweat: true }), cam: push(1.1, 0, -80), fx: [TXT('2 HRS 35 MIN', 0.4, 960, 180, 80, RED), DARK(0.3)] },
{ cue: 'on paper this is a suicide mission', ...DOCK({ tube: true, tx: 1250, crane: false, spar: true }), cam: push(1.08), figs: [DIXON(600, { p: 'crossArms', e: 'determined', s: 1.8 })] },
{ cue: 'instead its about to make history', ...BEACH({ ships: 1 }), cam: push(1.12, 120, -20), figs: [DIXON(700, { p: 'stand', e: 'determined', s: 1.6 })] },
// ========================= CH4 THE PLANK IN THE WATER
{ cue: 'february 17th', ...BEACH({ tube: true, tx: 700, ts: 0.5, spar: true }), cam: push(1.08), fx: [date('17 FEBRUARY 1864', 'BREACH INLET', 0.3)] },
{ cue: 'a cold clear night', ...BEACH({ tube: true, tx: 700, ts: 0.5, spar: true }), cam: on(900, 400, 1.3, 1.2) },
{ cue: 'the hunley slips out from breach inlet', ...BEACH({}), cam: pan(500, 1300, 620, 1.4), w: [(g, t) => HN.tube(g, 500 + t * 120, 600, 0.45, { spar: true })] },
{ cue: 'seven men turn the crank', ...SUBN({ ...CREW, candle: true, crank: 6, spar: true, wl: 440 }), cam: on(1050, 700, 2.0, 1.8) },
{ cue: 'dixon steers', ...SUBN({ ...CREW, candle: true, crank: 6, wl: 440 }), cam: on(H.fwd - 20, 520, 2.4, 2.2), w: [(g) => HN.coin(g, H.fwd + 30, 740, 0.25, { bend: 1, glow: 0.6 })] },
{ cue: 'the target is the uss housatonic', ...DECK({}), cam: push(1.08), figs: [UNION(700, { p: 'stand', e: 'neutral', s: 1.6 }), UNION(1300, { p: 'crossArms', e: 'neutral', s: 1.6, f: -1 })], fx: [name('USS HOUSATONIC', 'UNION WARSHIP', 'w:housatonic', 1420, 230)] },
{ cue: 'anchored about five miles offshore', ...BEACH({ ships: 1 }), cam: { z: [1.0, 1.5], x: [0, 540], y: [0, 40] }, fx: [TXT('~5 MILES', 0.4, 960, 200, 60, ACC)] },
{ cue: 'miles of open sea', ...SUBN({ ...CREW, candle: true, crank: 7, wl: 440, sweat: true }), cam: pan(800, 1300, 680, 1.8) },
{ cue: 'cranked by hand in the dark', ...SUBN({ ...CREW, candle: true, crank: 7, wl: 440, sweat: true, expr: 'pain' }), cam: on(1150, 700, 2.6, 2.4) },
{ cue: 'the plan is to ride the tide out', ...BEACH({ ships: 1 }), cam: on(960, 620, 1.2, 1.1), w: [(g, t) => { for (let i = 0; i < 6; i++) { const x = 300 + i * 240 + ((t * 60) % 240); seg(g, [[x, 640], [x + 80, 640]], 8, ACC); poly(g, [[x + 80, 628], [x + 104, 640], [x + 80, 652]], ACC); } HN.tube(g, 600 + t * 80, 600, 0.4, { spar: true }); }] },
{ cue: 'if they miss it', ...SUBN({ ...CREW, candle: true, crank: 10, wl: 440, sweat: true, expr: 'pain' }), cam: on(1000, 660, 1.6, 1.5), w: [(g, t) => { for (let i = 0; i < 6; i++) { const x = 1900 - i * 300 - ((t * 120) % 300); seg(g, [[x, 380], [x - 100, 380]], 10, RED); poly(g, [[x - 100, 364], [x - 130, 380], [x - 100, 396]], RED); } }] },
{ cue: 'and the union knows something is coming', ...ROOM({ night: true }), cam: push(1.08), figs: [ADMIRAL(700, { p: 'think', e: 'worried' })] },
{ cue: 'a confederate deserter has already described', ...ROOM({ night: true }), cam: on(960, 540, 1.4, 1.3), figs: [ADMIRAL(600, { p: 'crossArms', e: 'worried' }), SAILOR(1200, { p: 'explain', e: 'worried', f: -1, items: ['flatcap', 'greycoat'] })], w: [(g) => HN.tube(g, 900, 320, 0.5, {})] },
{ cue: 'but a warning is one thing', ...DECK({}), cam: push(1.08), figs: [UNION(800, { p: 'stand', e: 'neutral', s: 1.6 })] },
{ cue: 'spotting a boat thats almost underwater', ...SUBN({ crew: 0, candle: false, wl: 400 }), cam: on(1000, 420, 1.2, 1.1), fx: [DARK(0.3)] },
{ cue: 'at about a quarter to nine', ...DECK({}), cam: push(1.08, -60), figs: [UNION(800, { p: 'stand', e: 'neutral', s: 1.7, items: ['kepi', 'bluecoat'] })], w: [(g, t) => MC.pocketWatch(g, 1400, 380, 1.2, t)] },
{ cue: 'the officer on watch john crosby', ...DECK({}), cam: on(800, 500, 1.6, 1.4), figs: [UNION(800, { p: 'think', e: 'thinking', s: 1.8 })], fx: [name('JOHN CROSBY', 'OFFICER OF THE DECK', 'w:crosby', 1420, 250)] },
{ cue: 'sees a ripple about a hundred yards out', ...SUBN({ crew: 0, candle: false, wl: 470, scale: 0.35, hx: 300 }), cam: on(1260, 480, 1.4, 1.2), w: [(g, t) => { for (let i = 0; i < 4; i++) { const k = (t * 0.8 + i / 4) % 1; g.save(); g.strokeStyle = alpha('#ffffff', 1 - k); g.lineWidth = 4; g.beginPath(); g.ellipse(1150, 470, 60 + k * 200, 10 + k * 30, 0, 0, Math.PI * 2); g.stroke(); g.restore(); } }] },
{ cue: 'he later says he thought it was a porpoise', ...DECK({}), cam: on(800, 460, 1.8, 1.6), figs: [UNION(800, { p: 'shrug', e: 'confused', s: 1.8 })], w: [(g, t) => FK.thoughtBubble(g, 1250, 330, 360, 240, (g) => { HN.lbl(g, 'PORPOISE?', 0, 0, 40, INK); }, pop(t, 0.3))] },
{ cue: 'or a plank', ...DECK({}), cam: on(800, 460, 2.0, 1.8), figs: [UNION(800, { p: 'think', e: 'confused', s: 1.8 })], w: [(g, t) => FK.thoughtBubble(g, 1250, 330, 360, 240, (g) => { g.fillStyle = '#a0703f'; g.fillRect(-120, -20, 240, 40); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-120, -20, 240, 40); }, pop(t, 0.1))] },
{ cue: 'and its moving toward them', ...SUBN({ crew: 0, candle: false, wl: 470, scale: 0.35, hx: fl(500, 0, 0, 3)(0) }), cam: { z: [1.2, 1.6], x: [200, 0], y: [-80, -80] }, w: [(g, t) => { const x = 1300 - t * 120; for (let i = 0; i < 3; i++) seg(g, [[x + 60 + i * 30, 470 - i * 8], [x + 160 + i * 40, 470 - i * 8]], 4, alpha('#ffffff', 0.8)); }] },
{ cue: 'its too close for the big guns', ...DECK({}), cam: on(1000, 700, 1.6, 1.4), figs: [UNION(700, { p: 'handsOnHead', e: 'shocked', s: 1.6 })] },
{ cue: 'sailors grab rifles and pistols', ...DECK({}), cam: push(1.12), figs: [UNION(500, { p: 'point', e: 'angry', s: 1.6 }), UNION(800, { p: 'point', e: 'angry', s: 1.6 }), UNION(1100, { p: 'point', e: 'determined', s: 1.6 })], w: [(g, t) => { for (let i = 0; i < 3; i++) if ((t * 3 + i) % 1 < 0.15) { circle(g, 640 + i * 300, GY - 280, 24, '#fff3c0'); } }] },
{ cue: 'and fire at it', ...SUBN({ ...CREW, candle: true, crank: 8, wl: 440, expr: 'scared' }), cam: on(H.fwd, 420, 1.8, 1.6), w: [(g, t) => { for (let i = 0; i < 6; i++) if ((t * 4 + i * 0.37) % 1 < 0.1) { circle(g, 400 + i * 120, 330, 16, '#fff3c0'); } }], fx: [SHAKE(4)] },
{ cue: 'then the pole hits', ...DECK({ blast: 0 }), cam: on(960, 780, 1.4, 1.3), w: [(g, t) => { const k = clamp(t / 0.8); seg(g, [[-200 + k * 900, 1020], [400 + k * 700, 980]], 12, '#6d4424'); }] },
{ cue: 'the torpedo blows open the side of the ship', ...DECK({ blast: 0.4 }), cam: push(1.2, 0, 60), w: [], fx: [FLASH('#ffffff', 0.95, 0.4), SHAKE(16)] },
{ cue: 'within about five minutes', ...DECK({ list: 0.4, rigging: true }), cam: push(1.08, 0, 0, 0.95), fx: [TXT('~5 MINUTES', 0.4, 960, 160, 64, RED)] },
{ cue: 'five of her crew die', ...DECK({ list: 0.6, rigging: true }), cam: on(960, 480, 1.2, 1.1) },
{ cue: 'most of the others climb into the rigging', ...DECK({ list: 0.75, rigging: true }), cam: on(1100, 260, 1.6, 1.4) },
{ cue: 'which is still sticking out of the shallow water', ...DECK({ list: 0.85, rigging: true }), cam: { z: [1.4, 1.0], x: [0, 0], y: [-200, 0] } },
{ cue: 'and just like that', ...SUBN({ ...CREW, candle: true, crank: 3, wl: 440, expr: 'joy', spar: true }), cam: on(1000, 620, 1.4, 1.3) },
{ cue: 'the first submarine in history to sink an enemy warship', ...BEACH({ tube: true, tx: 800, ts: 0.5, spar: true }), cam: push(1.1, -100), fx: [TXT('FIRST IN HISTORY', 0.6, 960, 170, 70, ACC)] },
{ cue: 'back on shore the officer at battery marshall', ...BEACH({}), cam: on(500, 620, 1.6, 1.4), figs: [DIXON(650, { p: 'stand', e: 'neutral', s: 1.4, y: 790, items: ['greykepi', 'greycoat', 'moustache'] })], w: [(g) => HN.telescope(g, 690, 790 - 250, 1.0, -0.12)] },
{ cue: 'reports that he saw the signal', ...BEACH({ blueLight: true, blx: 1350 }), cam: on(1100, 560, 1.4, 1.3) },
{ cue: 'a union lookout later says he saw a blue light', ...BEACH({ blueLight: true, blx: 1350 }), cam: on(1350, 580, 2.6, 2.2) },
{ cue: 'and then nothing', ...BEACH({ ships: 0 }), cam: push(1.08), figs: [DIXON(650, { p: 'sad', e: 'sad', s: 1.4, y: 790, items: ['greykepi', 'greycoat', 'moustache'] })] },
{ cue: 'the hunley never comes home', ...BEACH({ ships: 0 }), cam: { z: [1.0, 1.3], x: [0, 300], y: [0, 40] } },
{ cue: 'no wreck', ...BEACH({ ships: 0 }), cam: on(1200, 620, 1.5, 1.4), fx: [TXT('NO WRECK', 0.1, 960, 200, 60, GREY)] },
{ cue: 'no bodies', ...BEACH({ ships: 0 }), cam: on(1400, 620, 1.6, 1.5), fx: [TXT('NO BODIES', 0.1, 960, 200, 60, GREY)] },
{ cue: 'eight men gone', ...BOT({ ...CREW, remains: true, candle: false, crank: 0, sand: 0.1 }), cam: push(1.1, 0, 0, 1.0) },
{ cue: 'where did they go', ...BOT({ crew: 0, candle: false, crank: 0, sand: fl(0.1, 0.9, 0, 5) }), cam: { z: [1.0, 0.8], x: [0, 0], y: [0, 60] } },
{ cue: 'for the next 131 years', ...BOT({ crew: 0, candle: false, crank: 0, sand: 0.95 }), cam: { z: [0.8, 0.75], x: [0, 0], y: [60, 60] }, fx: [TXT('131 YEARS', 0.4, 960, 200, 90, RED)] },
// ========================= CH5 STILL AT THEIR POSTS
{ cue: '1995', ...DIVE({}), cam: push(1.08), figs: [MODERN(800, { p: 'point', e: 'determined', s: 1.4, y: 640 })], fx: [date('1995', 'OFF CHARLESTON', 0.3)] },
{ cue: 'a dive team funded by the novelist clive cussler', ...DIVE({}), cam: on(900, 560, 1.5, 1.3), figs: [MODERN(800, { p: 'wave', e: 'smile', s: 1.4, y: 640 }), MODERN(1000, { p: 'crossArms', e: 'determined', s: 1.4, y: 640, items: ['glasses', 'hair'] })] },
{ cue: 'a diver named ralph wilbanks', ...BOT({ crew: 0, candle: false, sand: 0.9 }), cam: on(700, 560, 1.4, 1.2), w: [(g, t) => HN.scuba(g, 500 + t * 40, 560, 1.2, t, { f: 1 })], fx: [name('RALPH WILBANKS', 'DIVER, 1995', 'w:wilbanks', 1420, 230)] },
{ cue: 'digs into the sand and hits iron', ...BOT({ crew: 0, candle: false, sand: fl(0.9, 0.75, 0, 2) }), cam: on(H.fwd, 360, 2.2, 1.9), w: [(g, t) => HN.scuba(g, H.fwd - 260, 330, 1.2, t, { f: 1, pose: 'reach' })] },
{ cue: 'its the hunley', ...BOT({ crew: 0, candle: false, sand: 0.75 }), cam: on(H.fwd, 380, 2.6, 2.3), w: [(g, t) => HN.scuba(g, H.fwd - 260, 330, 1.2, t, { f: 1, pose: 'cheer', expr: 'joy' })], fx: [TXT("IT'S HER", 0.3, 1400, 200, 70, ACC)] },
{ cue: 'another diver e lee spence', ...DIVE({}), cam: on(900, 560, 1.6, 1.4), figs: [MODERN(900, { p: 'shrug', e: 'smirk', s: 1.4, y: 640, items: ['beard'] })], fx: [TXT('CLAIMS 1970', 0.4, 1400, 220, 50, GREY)] },
{ cue: 'august 8th 2000', ...BARGE({ lift: 0.1 }), cam: push(1.08), fx: [date('8 AUGUST 2000', 'CHARLESTON', 0.3)] },
{ cue: 'a huge crane lifts the submarine', ...BARGE({ lift: 0.3 }), cam: on(1180, 360, 1.4, 1.2), w: [(g, t) => { }] },
{ cue: 'in a sling', ...BARGE({ lift: 0.7 }), cam: on(1180, 380, 1.8, 1.6) },
{ cue: 'and brings it home to a lab in north charleston', ...LAB({ water: 0 }), cam: push(1.08), figs: [LABBY(300, { p: 'point', e: 'joy', s: 1.6 }), LABW(1700, { p: 'cheer', e: 'joy', f: -1, s: 1.5 })] },
{ cue: 'there it goes into a giant tank of fresh water', ...LAB({ water: 1 }), cam: push(1.1, 0, 0, 0.95) },
{ cue: 'so the iron doesnt fall apart', ...LAB({ water: 1 }), cam: on(960, 600, 1.8, 1.6) },
{ cue: 'inside its packed with mud', ...LAB({ open: true, mud: 0.85, water: 0 }), cam: on(960, 620, 1.6, 1.4) },
{ cue: 'scientists start digging it out by hand', ...LAB({ open: true, mud: fl(0.85, 0.6, 0, 4), water: 0 }), cam: push(1.08), figs: [LABBY(300, { p: [[0, 'reach'], [0.5, 'crouch'], [1, 'reach'], [1.5, 'crouch']], e: 'determined', s: 1.6 }), LABW(1650, { p: [[0, 'crouch'], [0.5, 'reach'], [1, 'crouch']], e: 'determined', s: 1.5, f: -1 })] },
{ cue: 'a little at a time', ...LAB({ open: true, mud: fl(0.6, 0.4, 0, 3), water: 0 }), cam: on(900, 640, 2.0, 1.8) },
{ cue: 'and then they find them', ...LAB({ open: true, mud: 0.15, water: 0 }), cam: on(960, 620, 1.4, 1.3), figs: [LABW(1650, { p: 'handsOnHead', e: 'shocked', s: 1.5, f: -1 })] },
{ cue: 'eight men', ...SUB({ ...CREW, remains: true, candle: false, crank: 0, still: true, mud: 0.1 }), cam: { z: [0.95, 1.05], x: [0, 0], y: [0, 0] } },
{ cue: 'each one still in his place', ...SUB({ ...CREW, remains: true, candle: false, crank: 0, still: true, mud: 0.1 }), cam: pan(700, 1300, 660, 1.7) },
{ cue: 'seven along the crank', ...SUB({ ...CREW, remains: true, candle: false, crank: 0, still: true, mud: 0.1 }), cam: on(1100, 700, 2.0, 1.8) },
{ cue: 'one at the front', ...SUB({ ...CREW, remains: true, candle: false, crank: 0, still: true, mud: 0.1 }), cam: on(H.fwd, 620, 2.2, 2.0) },
{ cue: 'no pile of bodies at the hatches', ...SUB({ ...CREW, remains: true, candle: false, crank: 0, still: true, mud: 0.1 }), cam: on(H.aft, 480, 2.0, 1.8) },
{ cue: 'no sign that anyone tried to get out', ...SUB({ ...CREW, remains: true, candle: false, crank: 0, still: true, mud: 0.1 }), cam: { z: [1.6, 1.0], x: [0, 0], y: [0, 0] } },
{ cue: 'over the next years', ...ROOM({}), cam: push(1.08), figs: [LABW(700, { p: 'reach', e: 'determined', s: 1.6 })], w: [(g, t) => HN.skullClay(g, 1150, 560, 1.4, clamp(t / 4))] },
{ cue: 'and trace who they were', ...ROOM({}), cam: on(960, 540, 1.3, 1.2), w: [(g) => { for (let i = 0; i < 8; i++) { const x = 300 + i * 190; circle(g, x, 480, 60, '#c98a5a'); ring(g, x, 480, 60, 5, INK); circle(g, x - 20, 470, 8, INK); circle(g, x + 20, 470, 8, INK); HN.lbl(g, i < 4 ? 'USA' : 'EUROPE', x, 600, 22, i < 4 ? INK : ACC); } }] },
{ cue: 'four were american', ...ROOM({}), cam: on(960, 540, 1.6, 1.4), w: [(g) => { for (let i = 0; i < 8; i++) { const x = 300 + i * 190; circle(g, x, 480, 60, '#c98a5a'); ring(g, x, 480, 60, 5, INK); circle(g, x - 20, 470, 8, INK); circle(g, x + 20, 470, 8, INK); HN.lbl(g, i < 4 ? 'USA' : 'EUROPE', x, 600, 22, i < 4 ? INK : ACC); } }], fx: [TXT('4 + 4', 0.3, 960, 200, 70, ACC)] },
{ cue: 'and near the captain archaeologist maria jacobsen', ...LAB({ open: true, mud: 0.1, water: 0 }), cam: on(700, 600, 1.8, 1.6), figs: [LABW(520, { p: 'crouch', e: 'determined', s: 1.5 })], fx: [name('MARIA JACOBSEN', 'ARCHAEOLOGIST', 'w:maria', 1420, 230)] },
{ cue: 'feels something hard in the mud', ...LAB({ open: true, mud: 0.1, water: 0 }), cam: on(640, 640, 2.4, 2.1), figs: [LABW(520, { p: 'reach', e: 'surprised', s: 1.5 })] },
{ cue: 'she lifts it out', ...ROOM({}), cam: on(960, 540, 1.6, 1.4), w: [(g, t) => { const k = clamp(t / 1.5); HN.coin(g, 960, 700 - k * 160, 1.2, { bend: 1, glow: 0.2 + k * 0.4 }); }] },
{ cue: 'a twentydollar gold coin', ...ROOM({}), cam: on(960, 540, 2.0, 1.8), w: [(g) => HN.coin(g, 960, 540, 1.4, { bend: 1, glow: 0.6 })] },
{ cue: 'bent', ...ROOM({}), cam: on(960, 540, 2.6, 2.3), w: [(g) => HN.coin(g, 960, 540, 1.4, { bend: 1, glow: 0.6 })], fx: [TXT('BENT', 0.1, 960, 180, 80, RED)] },
{ cue: 'on the back engraved by hand', ...ROOM({}), cam: on(960, 540, 2.2, 2.0), w: [(g, t) => HN.coin(g, 960, 540, 1.4, { bend: 1, engr: true, glow: 0.6, rot: Math.sin(t * 0.5) * 0.05 })] },
{ cue: 'shiloh', ...ROOM({}), cam: on(960, 500, 3.2, 2.8), w: [(g) => HN.coin(g, 960, 540, 1.4, { bend: 1, engr: true, glow: 0.6 })] },
{ cue: 'my life preserver', ...ROOM({}), cam: on(960, 560, 3.2, 2.9), w: [(g) => HN.coin(g, 960, 540, 1.4, { bend: 1, engr: true, glow: 0.6 })] },
{ cue: 'george e dixon', ...ROOM({}), cam: on(960, 540, 1.6, 1.5), figs: [DIXON(600, { p: 'stand', e: 'smile', s: 1.8 })], w: [(g) => HN.coin(g, 1250, 520, 1.0, { bend: 1, engr: true, glow: 0.6 })] },
{ cue: 'and when they study his skeleton', ...LAB({ sub: false, tank: false }), cam: push(1.08), figs: [LABBY(500, { p: 'point', e: 'thinking', s: 1.6 })], w: [(g) => { HN.femur(g, 1150, 560, 0.9, { rot: -0.15 }); }] },
{ cue: 'right where the bullet hit', ...LAB({ sub: false, tank: false }), cam: on(1200, 540, 2.2, 2.0), w: [(g) => HN.femur(g, 1150, 560, 0.9, { rot: -0.15, ring: true })] },
{ cue: 'with traces of lead in it', ...LAB({ sub: false, tank: false }), cam: on(1210, 545, 3.0, 2.6), w: [(g) => HN.femur(g, 1150, 560, 0.9, { rot: -0.15, ring: true })], fx: [TXT('LEAD', 0.3, 960, 180, 70, RED)] },
{ cue: 'the story was true', ...FIELD({}), cam: on(960, 560, 1.6, 1.4), figs: [DIXON(800, { p: 'cheer', e: 'joy' })], w: [(g) => HN.coin(g, 1300, 420, 0.7, { bend: 1, glow: 0.5 })], fx: [TXT('TRUE', 0.3, 1300, 220, 90, ACC)] },
{ cue: 'the coin saved his life at shiloh', ...FIELD({}), cam: push(1.08), figs: [DIXON(800, { p: 'stand', e: 'smile' })] },
{ cue: 'and two years later it went down with him', ...BOT({ ...CREW, remains: true, candle: false, crank: 0 }), cam: on(H.fwd, 640, 1.8, 2.2), w: [(g) => HN.coin(g, H.fwd + 30, 760, 0.25, { bend: 1, glow: 0.7 })] },
{ cue: 'they find his pocket watch too', ...ROOM({}), cam: on(960, 540, 1.6, 1.4), w: [(g, t) => HN.watch(g, 960, 560, 1.6 * pop(t, 0.2), { corrode: true })] },
{ cue: 'its stopped at about 823', ...ROOM({}), cam: on(960, 560, 2.4, 2.1), w: [(g) => HN.watch(g, 960, 560, 1.6, { corrode: true })], fx: [TXT('ABOUT 8:23', 0.3, 960, 160, 70, RED)] },
{ cue: 'some researchers think thats the moment', ...ROOM({}), cam: push(1.08), figs: [LABBY(600, { p: 'point', e: 'determined', s: 1.7 })], w: [(g) => HN.watch(g, 1250, 520, 0.9, { corrode: true })] },
{ cue: 'others say the watch could have stopped any time after', ...ROOM({}), cam: push(1.08, 60), figs: [LABW(1300, { p: 'shrug', e: 'confused', s: 1.7, f: -1 })], w: [(g) => HN.watch(g, 700, 520, 0.9, { corrode: true })] },
{ cue: 'it still hasnt settled the question', ...ROOM({}), cam: on(960, 520, 1.4, 1.3), figs: [LABBY(600, { p: 'crossArms', e: 'thinking', s: 1.7 }), LABW(1300, { p: 'crossArms', e: 'thinking', s: 1.7, f: -1 })], fx: [TXT('?', 0.3, 960, 300, 140, RED)] },
{ cue: 'but one question still has no clear answer', ...SUB({ ...CREW, remains: true, candle: false, crank: 0, still: true }), cam: push(1.1, 0, 0, 1.0) },
{ cue: 'why did eight men die sitting down', ...SUB({ ...CREW, remains: true, candle: false, crank: 0, still: true }), cam: on(1100, 660, 1.8, 1.6), fx: [TXT('WHY?', 0.4, 960, 180, 90, RED)] },
{ cue: 'a 2017 study argued the blast', ...SUB({ ...CREW, remains: true, candle: false, crank: 0, still: true }), cam: on(960, 640, 1.2, 1.1), w: [(g, t) => { for (let i = 0; i < 4; i++) { const k = (t * 0.7 + i / 4) % 1; g.save(); g.strokeStyle = alpha('#ffffff', 1 - k); g.lineWidth = 10; g.beginPath(); g.arc(-200, 760, 300 + k * 1600, -0.6, 0.6); g.stroke(); g.restore(); } }], fx: [TXT('THEORY 1: BLAST', 0.3, 960, 150, 56, ACC)] },
{ cue: 'other researchers dispute that', ...ROOM({}), cam: push(1.08), figs: [LABBY(600, { p: 'point', e: 'angry', s: 1.7 }), LABW(1300, { p: 'crossArms', e: 'angry', s: 1.7, f: -1 })] },
{ cue: 'some think they ran out of air', ...SUB({ ...CREW, remains: true, candle: fl(0.5, 0, 0, 1.5), crank: 0, still: true }), cam: on(H.fwd + 70, 620, 2.2, 2.0), fx: [TXT('THEORY 2: AIR', 0.3, 960, 150, 56, ACC)] },
{ cue: 'nobody agrees', ...LAB({ open: true, mud: 0, water: 0 }), cam: push(1.08), figs: [LABW(1650, { p: 'shrug', e: 'confused', s: 1.5, f: -1 }), LABBY(300, { p: 'shrug', e: 'confused', s: 1.6 })] },
// ========================= THE FIRST CREW
{ cue: 'remember the first crew', ...SUB({ crew: 5, remains: true, candle: false, crank: 0, still: true }), cam: push(1.08) },
{ cue: 'in 1999 the remains of four of them', ...STAD({}), cam: push(1.08), figs: [WORKER(700, { p: [[0, 'crouch'], [0.6, 'reach'], [1.2, 'crouch']], e: 'determined', s: 1.6, items: ['flatcap', 'glasses'] }), WORKER(1000, { p: 'point', e: 'surprised', s: 1.6, f: -1 })], fx: [date('1999', "THE CITADEL'S STADIUM", 0.3)] },
{ cue: 'underneath the citadels football stadium', ...STAD({}), cam: on(960, 500, 1.3, 1.2) },
{ cue: 'their cemetery had been paved over', ...STAD({}), cam: on(900, 700, 1.8, 1.6), w: [(g) => { for (let i = 0; i < 4; i++) HN.coffin(g, 700 + i * 160, GY + 60, 0.6, { flag: false }); }] },
{ cue: 'april 17th 2004', ...MAG({ procession: 0.2 }), cam: push(1.08), fx: [date('17 APRIL 2004', 'CHARLESTON', 0.3)] },
{ cue: 'tens of thousands of people come to charleston', ...MAG({ procession: 0.5 }), cam: pan(600, 1300, 640, 1.3), figs: [TOWNW(200, { p: 'sad', e: 'sad', s: 1.4 }), MODERN(1800, { p: 'sad', e: 'sad', s: 1.4, f: -1 })] },
{ cue: 'theyre buried in magnolia cemetery', ...MAG({ procession: 0.8 }), cam: on(960, 620, 1.3, 1.2) },
{ cue: 'alongside the men who died in that boat before them', ...MAG({ graves: 10 }), cam: { z: [1.4, 1.0], x: [0, 0], y: [80, 0] } },
// ========================= END
{ cue: 'three crews', ...SUB({ ...CREW, candle: true, crank: 3, still: true }), cam: on(1000, 640, 1.3, 1.2), fx: [TXT('3 CREWS', 0.2, 960, 180, 70, INK)] },
{ cue: 'twentyone men', ...SUB({ ...CREW, candle: true, crank: 3, still: true }), cam: on(1000, 640, 1.6, 1.4), fx: [TXT('21 MEN', 0.2, 960, 180, 70, RED)] },
{ cue: 'and every one of them climbed in knowing', ...SUB({ crew: 0, candle: true, still: true }), cam: { z: [1.1, 1.6], x: [0, H.fwd + 70 - 960], y: [0, 80] } },
{ cue: 'and if you want another body that waited decades', ...ROOM({}), cam: push(1.06), figs: [SAILOR(600, { p: 'point', e: 'smirk' })] },
{ cue: 'where a tv crew thought it was a prop', ...ROOM({}), cam: STILL, figs: [SAILOR(460, { p: 'point', e: 'smirk' })], fx: [POP(0.1, 1220, 470, (g) => { g.save(); g.fillStyle = '#fbf4e2'; g.fillRect(-380, -220, 760, 440); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(-380, -220, 760, 440); lbl(g, 'A TV CREW FOUND', 0, -90, 46); lbl(g, 'A REAL BODY', 0, -20, 46); lbl(g, 'IN A FUNHOUSE', 0, 50, 46, RED); g.restore(); })] },
];
function HARBORDARK() { return { set: 'harbor', so: { view: 'dock', crane: false, wl: 560 }, lamp: { x: 0.5, y: 0.3, falloff: 0.6 } }; }
function HARBORSHIP(o = {}) { return { set: 'harbor', so: { view: 'blockade', ships: 0, ...o }, lamp: { x: 0.5, y: 0.3, falloff: 0.6 }, w0: true }; }
const WC = (cam, d) => ({ t: 'fn', under: true, f: (g, t, info) => { const u = ease.inOut(t / info.dur); const c = { z: lerp(cam.z[0], cam.z[1], u), x: lerp(cam.x[0], cam.x[1], u), y: lerp(cam.y[0], cam.y[1], u) }; layer(g, c, 1, (g) => d(g, t, info)); } });
const SHIPW = (cam) => WC(cam, (g, t) => { HN.ship(g, 1300, 650, 0.9, {}); for (let i = 0; i < 4; i++) { const x = 1150 + i * 90; g.save(); g.translate(0, 0); g.restore(); FG.who(g, { x, y: 600, s: 0.45, pose: POSES.stand, items: ['kepi', 'bluecoat'], facing: -1, t, expr: 'neutral', shadow: false }, INK); } });
S.forEach((sp, i) => { const cam = sp.cam || STILL; const ws = [...(sp.w0 ? [SHIPW(cam)] : []), ...(sp.w || []).map((d) => WC(cam, d))]; const spec = { band: false, ...sp, cam, fx: [...ws, ...(sp.fx || [])] }; delete spec.w; delete spec.w0; delete spec.cue; shot('s' + String(i + 1).padStart(3, '0'), spec); });
