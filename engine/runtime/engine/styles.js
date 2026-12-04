// Stick Animation Studio runtime: styles.js (MIT)
// A style supplies figure colours, UI tokens and a light post grade. The kit reads S().ink, S().feature and S().ui.accent.
const UI = { card: '#ffffff', cardLine: '#d9d3c7', text: '#2a2a2a', sub: '#8a8478', cream: '#1c1c1c', blueprint: '#2b2b2b', bpBg: '#f6f3ee', good: '#f07a1a' };
const base = (name, accent, grade) => ({ name, ink: '#141414', inkFar: '#3a3a3a', feature: '#ffffff', rimWidth: 0, ui: { ...UI, accent, gold: accent }, grade: { vignette: 0, grain: 0, ...grade }, mood: {} });
export const STYLES = {
  // noir: the kit remaps each finished shot to black / white / channel accent
  noir: base('Noir', '#e8141e', { vignette: 0.12 }),
  // pictogram (a.k.a. classic): off-white backgrounds, black figures, orange accent
  pictogram: base('Pictogram', '#f07a1a', { vignette: 0.08, grain: 0.012 }),
};
// lamplit (channel default since 2026-12-04, from the vidIQ Newton thumbnail): the classic sets and figures, graded per shot by
// kit/lib/lamplit.js lampGrade into a warm lamp-lit room (amber wood, white whites, near-black figures, dark brown edges).
STYLES.lamplit = { ...base('Lamplit', '#f07a1a', { vignette: 0, grain: 0.01 }), ink: '#0e0c0d', lamp: { x: 0.24, y: 0.5, glow: 0.42, falloff: 0.85, mix: 1 } };
STYLES.classic = STYLES.pictogram;
export const STYLE_IDS = Object.keys(STYLES);
