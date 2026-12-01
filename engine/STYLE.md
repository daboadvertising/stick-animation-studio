# StickSense locked style

Locked on 1 December 2026 from **Famous Corpses That Went Missing (Some Still Are)**. Every new video, Short and thumbnail uses this look. The values live in `engine/channel.json` (`theme`, `accent`, `palette`, `fonts`). `ss.py new` reads the theme from there, so a new project is classic unless you pass `--theme noir` on purpose. `ss.py install` also writes the palette to `kit/lib/channel.js` as `PALETTE`, so prop kits can import it instead of hard-coding colours.

## Look
Warm off-white world, solid black stick figures with white faces, orange for highlights and red only for "bad news" marks. Light vignette (0.08) and fine grain (0.012). No noir, no dark backgrounds except night scenes.

## Palette
| Role | Hex |
|---|---|
| Figures, outlines, main text | `#141414` |
| Far figures / shadows | `#3a3a3a` |
| Faces, features | `#ffffff` |
| Accent (pills, counters, highlights, scarf) | `#f07a1a` |
| Red (stamps, strikes, thumbnail keyword) | `#d9483b` |
| Label grey | `#6f695e` |
| Paper / skulls / cards | `#f4efe4` |
| Set background | `#f7f0e2` |
| Sky (top / low) | `#f8e6bf` / `#fbf1da` |
| Ochre walls | `#e9c98c` |
| Cream buildings | `#f3e4c4` |
| Stone | `#d9d1c1` |
| Mid grey | `#9a9488` |
| Grass (light / dark) | `#cdd79c` / `#b9c785` |
| Soil (light / dark) | `#b98f62` / `#8d6a45` |
| Wood | `#a0703f` |
| Marble | `#ece6da` |
| Hospital tile | `#f2e3a6` |
| UI card / card line / UI text | `#ffffff` / `#d9d3c7` / `#2a2a2a` |
| Thumbnail text / keyword / outline | `#141414` / `#d9483b` / `#fffaf0` |

Fonts: Fredoka (titles), Nunito 900 (labels, thumbnail text), Playfair Display (dates and serif cards).

## Thumbnails (classic scene method)
The `brw_*` layouts in `kit/thumbs` are black/red/white and do not match this style; `ss.py thumbs` warns if you use them. Instead:
1. Make a 2-shot project next to the video (copy `config.json`, `scenes/lib` and `plan_head.js`; duration 4).
2. Each shot is one thumbnail: a light warm set from the video, the figure on the left half (scale ~2.9), the key prop labelled, and 2-3 words on the right in Nunito 900, `#141414` with one keyword in `#d9483b`, outlined in `#fffaf0`.
3. Render stills at 1280x720: `node runtime/render.mjs --project <dir> --scale 0.6667 --sheet`.
4. Check at phone size (336x189) before delivering. No arrows, badges or borders.
