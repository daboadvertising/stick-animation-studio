# StickSense locked style: lamp-lit

Locked on 4 December 2026 from the vidIQ version of the Newton **"TOTALLY NORMAL"** thumbnail (Geniuses video). Every new video and thumbnail uses this look. It replaces the Famous Corpses lock of 1 December, which stays available as the named alternative `classic` (palette `palettes.famous_corpses` in `channel.json`).

The values live in `engine/channel.json` (`theme: lamplit`, `palette`, `palettes`, `fonts`). `ss.py new` reads the theme from there, so a new project is lamplit unless you pass `--theme classic` or `--theme noir` on purpose. `ss.py install` writes `PALETTE` and `PALETTES` to `kit/lib/channel.js`; the same lamplit colours are exported as `LAMP` from `kit/lib/lamplit.js`.

## Look
A warm room lit by one lamp: amber wood-panel walls, a darker wooden floor, a window with pale blue sky, a bookshelf of dark saturated books. Light pools behind the main character and falls off to dark brown in the far corners. Characters are near-black bodies with big white eyes and a white smile; wigs, collars and paper are cream. Whites stay white.

## How the engine makes it
- The `lamplit` style (runtime `styles.js`) runs `lampGrade` from `kit/lib/lamplit.js` on every shot after the set and figures are drawn and before overlays (labels, pills, panels, text). So all existing sets (`nstudy`, `nyhotel`, `corpses`, `wars` …) come out lamp-lit without being redrawn, and overlay text keeps its exact colours.
- The grade is a tone curve (cream walls to amber, tan floors to dark wood, whites and blacks kept, blues kept cool) plus one warm lamp light with a dark brown fall-off.
- Per shot: `lamp: { x: 0.7, y: 0.5 }` moves the lamp (0..1 of the frame, default 0.24, 0.5, behind a figure on the left third); `lamp: { falloff: 0.5 }` softens the edges (outdoor shots); `lamp: { mix: 0.6 }` weakens the grade; `lamp: false` turns it off (night, maps, archive cards).
- An `fx` entry with `under: true` is graded with the scene. Use it for big drawn characters and props (for example the Newton `needleHead` close-up) so they sit in the lamp light; keep it off text.
- New set `lamproom`: the reference room (window left, bookshelf top right, side table, wooden floor). Options `window`, `shelf`, `table`, `candles`, `night`.

## Palette (sampled from style/reference-vidiq-newton.png)
| Role | Hex |
|---|---|
| Character body and face | `#0e0c0d` |
| Eyes, smile | `#fdfdfd` |
| Wig / collar cream (lit / shaded) | `#f8ecd2` / `#e8cfa4` |
| Eye veins | `#d8262a` |
| Needle / steel | `#6b7278` |
| Wall: glow / lit / mid / far / corner | `#fcc857` / `#e2ac52` / `#cd9d49` / `#9f7639` / `#4d3d24` |
| Floor: lamp-lit / mid / edge | `#d77603` / `#8b4914` / `#4b2c10` |
| Dark wood (shelf, table legs) | `#2f1501` |
| Window sky (top / low) | `#d5f6fd` / `#80c9d8` |
| Text panel (top / bottom) | `#fdfdf5` / `#f8eee2` |
| Thumbnail text / red word / outline | `#010101` / `#e4130b` / `#ffffff` |
| Name pill / pill text | `#16120b` / `#fff6e6` |
| Scarf / accent | `#f07a1a` |

Fonts: Nunito 900 (thumbnail text, labels), Fredoka (titles), Playfair Display (dates and serif cards).

## Thumbnails (lamp-lit method)
See `examples/lamplit_thumbs.js`.
1. Make a 2-shot project next to the video (copy `config.json` with `"style": "lamplit"`, `scenes/lib` and `plan_head.js`; duration 4).
2. Each shot is one thumbnail: set `lamproom` (or a set from the video), the character on the left half drawn big as an `under: true` fx, the lamp behind it (`lamp: { x: 0.22 }`).
3. Overlays from `lamplit.js`: `tName` (black name pill, household names only), `tPanel` (opaque white rounded panel with a soft shadow, right half), `tWords` (2-4 heavy black words, one red word, white outline).
4. Render stills at 1280x720: `node runtime/render.mjs --project <dir> --scale 0.6667 --sheet`.
5. Check at phone size (336x189) before delivering. No arrows, badges or borders. The `brw_*` layouts are noir and do not match.
