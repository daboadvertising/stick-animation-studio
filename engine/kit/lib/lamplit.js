// lamplit.js — the StickSense "lamp-lit" look (locked 2026-12-04 from the vidIQ Newton "TOTALLY NORMAL" thumbnail).
// lampGrade(g, o): the post grade the `lamplit` style runs on every shot's scene (set + figures) before overlays are drawn.
//   It maps the classic cream palette to warm amber wood, keeps whites white and blacks black, leaves blues cool,
//   and lights the frame from one warm lamp (glow) with a dark brown fall-off at the edges.
//   o: { x, y } lamp centre as 0..1 of the frame (default 0.24, 0.5), glow 0..1, falloff 0..1 (edge darkness), mix 0..1 (grade strength).
//   Per shot: shot(id, { lamp: { x: 0.7 } }) moves the lamp; lamp: false skips the grade; fx with under: true are graded with the scene.
// Set: lamproom (warm wood-panel room: window with sky, bookshelf, side table with candles, wooden floor;
//   opts window (default true), shelf (default true), table (default true), night).
// Thumbnail helpers (1920x1080 logical units, render at --scale 0.6667): tPanel (opaque white text panel with a soft shadow),
//   tWords (heavy black words, one in red, white outline), tName (black name pill with cream text).
import { E, layer, seg, circle, ring, rr, alpha, text, FONTS, clamp } from '/engine/core.js';

// Exact colours sampled from style/reference-vidiq-newton.png (1280x720).
export const LAMP = {
  ink: '#0e0c0d', // character body, face
  white: '#fdfdfd', // eyes, smile
  cream: '#f8ecd2', // wig curls (lit), collar #f5eee4
  creamShade: '#e8cfa4', // wig curls (away from the lamp)
  veins: '#d8262a', // red eye veins
  steel: '#6b7278', // needle
  wallGlow: '#fcc857', // wall right behind the character
  wallLit: '#e2ac52', // wall near the lamp
  wall: '#cd9d49', // wall, mid frame
  wallFar: '#9f7639', // wall towards the corners
  wallDark: '#4d3d24', // wall in the far corner
  floorLit: '#d77603', // floor in the lamp light
  floor: '#8b4914', // floor, mid frame
  floorDark: '#4b2c10', // floor at the edge
  woodDark: '#2f1501', // table legs, bookshelf
  sky: '#d5f6fd', // window sky (top) / #80c9d8 lower
  panel: '#fdfdf5', // text panel (top) / #f8eee2 lower
  text: '#010101', // thumbnail text
  red: '#e4130b', // thumbnail keyword
  outline: '#ffffff', // keyword / text outline
  label: '#16120b', // name pill
  labelText: '#fff6e6', // name pill text
};

// ---------------------------------------------------------------- the grade
// Tone curves, input -> output per channel, for warm and neutral pixels (the classic palette) ...
const WARM = {
  r: [[0, 14], [20, 14], [90, 40], [150, 100], [207, 165], [239, 226], [246, 248], [255, 255]],
  g: [[0, 12], [20, 12], [90, 22], [150, 60], [174, 88], [212, 140], [226, 170], [236, 212], [244, 236], [255, 255]],
  b: [[0, 13], [20, 13], [90, 6], [132, 22], [170, 45], [198, 70], [220, 115], [228, 170], [238, 205], [246, 236], [255, 255]],
};
// ... and for cool pixels (sky, water, blue coats): brighter and a little more saturated, never amber.
const COOL = {
  r: [[0, 14], [20, 14], [128, 120], [207, 213], [255, 255]],
  g: [[0, 12], [20, 12], [128, 140], [230, 246], [255, 255]],
  b: [[0, 13], [20, 13], [128, 150], [234, 253], [255, 255]],
};
const lut = (pts) => { const o = new Uint8ClampedArray(256); for (let v = 0, k = 0; v < 256; v++) { while (k < pts.length - 2 && v > pts[k + 1][0]) k++; const [x0, y0] = pts[k], [x1, y1] = pts[k + 1]; o[v] = Math.round(y0 + ((v - x0) / (x1 - x0 || 1)) * (y1 - y0)); } return o; };
const LUT = { wr: lut(WARM.r), wg: lut(WARM.g), wb: lut(WARM.b), cr: lut(COOL.r), cg: lut(COOL.g), cb: lut(COOL.b) };
const lightCache = new Map();
function lightMap(w, h, o) {
  const key = [w, h, o.x, o.y, o.glow, o.falloff].join(); if (lightCache.has(key)) return lightCache.get(key);
  const mul = new Float32Array(w * h), add = new Float32Array(w * h), cx = o.x * w, cy = o.y * h, sp = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const d = Math.hypot((x - cx) / w, ((y - cy) / w) * 1.25), i = y * w + x;
    mul[i] = 1.12 - (0.12 + 0.7 * o.falloff) * sp(0.1, 0.85, d); // lamp light -> dark brown corners
    add[i] = o.glow * Math.exp(-((d / 0.3) ** 2)); // warm bloom around the lamp
  }
  const r = { mul, add }; if (lightCache.size > 8) lightCache.clear(); lightCache.set(key, r); return r;
}
export function lampGrade(g, o = {}) {
  const c = g.canvas, w = c.width, h = c.height; if (!w || !h) return;
  o = { x: 0.24, y: 0.5, glow: 0.42, falloff: 0.85, mix: 1, ...o };
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const img = g.getImageData(0, 0, w, h), d = img.data, { mul, add } = lightMap(w, h, o), m = clamp(o.mix);
  for (let i = 0, p = 0; i < d.length; i += 4, p++) {
    const r = d[i], gg = d[i + 1], b = d[i + 2], k = clamp((b - r) / 40 + 0.35); // 0 warm .. 1 cool
    const lum = (r + gg + b) / 765, hi = lum > 0.975 ? (lum - 0.975) / 0.025 : 0; // whites stay white
    const mx = Math.max(r, gg, b), sat = mx ? (mx - Math.min(r, gg, b)) / mx : 0, lit = clamp((lum - 0.18) / 0.35); // blacks and strong colours take no bloom
    const L = mul[p] + (1 - mul[p]) * hi * 0.85, A = add[p] * (1 - hi) * lit * lit * (1 - sat * 0.8);
    const Lg = L < 1 ? L ** 1.15 : L, Lb = L < 1 ? L ** 1.5 : L; // shadows fall to warm brown, not grey
    let R = (LUT.wr[r] * (1 - k) + LUT.cr[r] * k) * L, G = (LUT.wg[gg] * (1 - k) + LUT.cg[gg] * k) * Lg, B = (LUT.wb[b] * (1 - k) + LUT.cb[b] * k) * Lb;
    R += (255 - R) * A * 0.95; G += (210 - G) * A * 0.75; B += (90 - B) * A * 0.35; // amber bloom
    const dn = ((p * 7919) % 17) / 8 - 1; R += dn; G += dn; B += dn; // fixed dither against banding
    d[i] = r + (R - r) * m; d[i + 1] = gg + (G - gg) * m; d[i + 2] = b + (B - b) * m;
  }
  g.putImageData(img, 0, 0); g.restore();
}

// ---------------------------------------------------------------- set: lamproom
// Drawn in the classic palette; under the lamplit style the grade turns it into the amber lamp-lit room.
const INK = '#141414', WALL = '#efe2c6', SEAM = '#d8c7a0', WOOD = '#a0703f', WOOD2 = '#6d4424', FLOOR = '#cfae84';
const box = (g, x, y, w, h, fill, lw = 6, r = 6) => { rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } };
const cloud = (g, x, y, s = 1) => { for (const [dx, dy, r] of [[-60, 0, 46], [0, -24, 60], [64, 0, 46]]) circle(g, x + dx * s, y + dy * s, r * s, '#ffffff'); };
const BOOKS = ['#b8443a', '#34507e', '#4f7a4a', '#c9a06a', '#6d4424', '#b8443a', '#3f5f8e', '#8a5a32'];
export function lamproom(g, t, cam, o = {}) { const gy = E.H * 0.8, night = !!o.night;
  layer(g, cam, 0.45, (g) => { g.fillStyle = WALL; g.fillRect(-E.W * 3, -E.H * 3, E.W * 9, E.H * 9);
    for (let x = -240; x < 2400; x += 120) { seg(g, [[x, -400], [x, gy]], 4, alpha(SEAM, 0.9)); seg(g, [[x + 6, -400], [x + 6, gy]], 2, alpha('#fbf3e2', 0.8)); }
    if (o.window !== false) { box(g, 70, 120, 380, 450, night ? '#2e3550' : '#cfe6ea', 9, 4); if (!night) { cloud(g, 200, 250, 0.75); } else for (const [x, y] of [[150, 200], [330, 260], [250, 420]]) circle(g, x, y, 4, '#fff6d8');
      seg(g, [[260, 120], [260, 570]], 8, INK); seg(g, [[70, 345], [450, 345]], 8, INK); box(g, 50, 570, 420, 22, WOOD, 6, 3); }
    if (o.shelf !== false) { let x = 1130; BOOKS.concat(BOOKS, BOOKS).slice(0, 22).forEach((c, i) => { const h = 66 + ((i * 37) % 5) * 7; box(g, x, 170 - h, 26, h, c, 4, 2); x += 29; }); box(g, 1110, 170, 680, 20, WOOD2, 6, 3); } });
  layer(g, cam, 0.85, (g) => { g.fillStyle = FLOOR; g.fillRect(-E.W * 2, gy, E.W * 5, E.H * 2); seg(g, [[-E.W, gy], [E.W * 3, gy]], 8, INK);
    for (let x = -600; x < 2600; x += 170) seg(g, [[x, gy], [x - 150, E.H + 60]], 4, alpha('#8d6a45', 0.55));
    if (o.table !== false) { box(g, 1000, gy - 200, 330, 30, WOOD, 6, 4); box(g, 1020, gy - 170, 26, 170, WOOD2, 5, 2); box(g, 1284, gy - 170, 26, 170, WOOD2, 5, 2);
      box(g, 1060, gy - 250, 26, 50, '#f6efe0', 4, 2); box(g, 1100, gy - 236, 22, 36, '#f6efe0', 4, 2); box(g, 1240, gy - 270, 44, 70, '#e8f0ee', 4, 6);
      if (night || o.candles) for (const [x, y] of [[1073, gy - 262], [1111, gy - 248]]) { circle(g, x, y, 26, alpha('#ffd98a', 0.4)); circle(g, x, y, 8, '#ffb347'); } } });
  return { GY: gy }; }

// ---------------------------------------------------------------- thumbnail helpers (use as fx: { t: 'fn', f: (g) => tPanel(g, ...) })
export function tPanel(g, x, y, w, h, r = 46) { g.save(); g.shadowColor = 'rgba(40,20,0,0.45)'; g.shadowBlur = 40; g.shadowOffsetY = 10;
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, LAMP.panel); gr.addColorStop(1, '#f8eee2'); g.fillStyle = gr; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.restore(); }
// lines: [[text, size, 'ink' | 'red']], centred on x; the red word gets the white outline the reference uses.
export function tWords(g, lines, x, y0, lead = 1.12) { let y = y0; for (const [s, size, col] of lines) { g.save(); g.font = `900 ${size}px "Nunito"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.shadowColor = 'rgba(0,0,0,0.25)'; g.shadowBlur = size * 0.08; g.shadowOffsetY = size * 0.03; g.lineWidth = size * 0.2; g.strokeStyle = LAMP.outline; g.strokeText(s, x, y); g.shadowColor = 'transparent';
  g.fillStyle = col === 'red' ? LAMP.red : col === 'ink' || !col ? LAMP.text : col; g.fillText(s, x, y); g.restore(); y += size * lead; } }
export function tName(g, s, x, y, size = 54) { g.save(); g.font = `900 ${size}px "Nunito"`; const w = g.measureText(s).width + size * 1.3; g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 16; g.fillStyle = LAMP.label;
  g.beginPath(); g.roundRect(x - w / 2, y - size * 0.82, w, size * 1.64, size * 0.82); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = LAMP.labelText; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); g.restore(); }
