# Stick Animation Studio (Claude Code plugin)

![Stick Animation Studio demo: four moments from a finished video made with the plugin](docs/demo.gif)

*Frames from "The 5,300-Year-Old Murder: Ötzi the Iceman", a 10-minute video made start to finish with this plugin.*

This free plugin turns Claude into a faceless YouTube studio. You record the voiceover, and Claude does the rest:

**proven ideas → title and thumbnail packaging → 10–15 minute retention-first script (open loops, natural voice) → fact check → aligned, hand-designed stick-figure animation → thumbnails → titles, description and tags.**

## How it works

```mermaid
flowchart LR
    A["Proven idea + packaging<br/>/script-gen"] --> B["Script + fact check<br/>/script-gen"]
    B --> C["You record<br/>the voiceover"]
    C --> D["Align every word<br/>to the audio"]
    D --> E["Claude designs<br/>every shot"]
    E --> F["Preview sheets<br/>and fixes"]
    F --> G["Render video<br/>+ music + SFX"]
    G --> H["Thumbnails, titles,<br/>description"]
```

1. **Script (StickSense Script Gen).** Claude starts from proof (outlier videos in your lane), designs the title and thumbnail before writing a word, then writes a 10–15 minute script in a natural storyteller voice. It uses *open loops* (questions planted early and paid off later) to keep people watching, and it fact-checks every claim, with theories flagged.
2. **Voiceover.** You record the script in your own voice, or with any text-to-speech tool, and hand Claude the MP3.
3. **Alignment.** An offline speech recogniser (PocketSphinx) finds when every word is spoken. The narration is cut into shots of about 5 seconds at sentence boundaries.
4. **Scene design.** Claude writes each shot as a small piece of code: the setting, stick figures with poses and expressions, props, maps, counters and on-screen text. Every animation is timed to the exact word it illustrates (`at: 'w:arrowhead'`). It's not stock footage or AI video: every frame is drawn from code, so it's consistent, sharp and editable.
5. **QC.** Contact sheets show one still per shot. Claude checks them for overlaps, off-screen text and errors, and fixes problems before rendering.
6. **Render.** A headless browser draws every frame on a canvas. ffmpeg encodes the frames in parallel and adds a generated music bed that dips under your voice, sound effects, and a final mix at −14 LUFS (YouTube's loudness target).
7. **Package.** Thumbnails built to the playbook rules (one character caught mid-act, a light warm background, 2–4 words), an A/B concept, a phone-size feed preview, titles, a description with timestamps and sources, tags, an end screen and a publish checklist. A 9:16 hook Short is available if you ask for one.

Your brand comes from one file, `channel.json`: the logo text, accent colour, tagline, voice and house rules. Change it and every video, end card and thumbnail follows.
Your channel strategy comes from `engine/playbook.md`: the lane, audience, numbers, formats and thumbnail rules that Script Gen works from.

## 5-minute quickstart
1. **Install the plugin.** In Claude Code, run:
   ```
   /plugin marketplace add daboadvertising/stick-animation-studio
   /plugin install stick-animation-studio@stick-animation-studio
   ```
2. **Set up the engine:** run `/stick-animation-studio:setup`. It checks Python, Node and ffmpeg, then installs the speech aligner and the built-in renderer (headless Chromium). Everything is included: there's nothing else to download by hand.
   Projects go in `~/stick-studio` (change it with `STICK_WORKSPACE`); finished videos land in `~/stick-studio/deliveries/`.
3. **Brand it:** run `/stick-animation-studio:channel` to set your name, logo split, accent colour, tagline and house rules (saved to `channel.json`).
4. **Make a video:**
   - `/stick-animation-studio:script-gen` runs StickSense Script Gen: start a new video, repackage a live one, review your 48-hour numbers, or build an approved script from its voiceover.
   - `/stick-animation-studio:script` writes the extended script on its own.
   - Record the voiceover, then run `/stick-animation-studio:animate` with your MP3 and the script.
   - `/stick-animation-studio:thumbnails` and `/stick-animation-studio:package` produce the thumbnails, titles, description and tags.
   - Want a Short as well? Ask for one, record the hook, then run `/stick-animation-studio:short`.

## What's inside
| Folder | Contents |
|---|---|
| `skills/` | stick-animation-studio (pipeline), script-gen, extended-script, open-loops, animate, storyscene-thumbnails, shorts-hook (on request), scriptforge (retired) |
| `commands/` | the slash commands above |
| `engine/` | `ss.py` CLI, `runtime/` (our own renderer: canvas engine, stick-figure rig, frame player, Chromium→ffmpeg encoder), `audio.py` (generated music bed, sound effects, ducking, −14 LUFS master), the kit (scene engine and prop libraries: ancient, Bronze Age, Greece, Rome, India, Alps, tech, modern…), the thumbnail renderer, prompts, `playbook.md` (channel strategy), ENGINE_REFERENCE and PROP_INDEX |
| `examples/` | finished shot files and specs to learn from |
| `setup/setup.sh` | environment check and installer |

## Requirements
- Python 3.9+, Node 18+ and ffmpeg
- About 1 GB of disk
- Rendering takes about 3–4 minutes per minute of video on a laptop CPU

## Honest notes
- Scripts use real, documented accounts only. Theories are flagged. Always check the sources before you publish.
- Nobody can guarantee views or click-through. The plugin builds variants for YouTube Test & Compare.

## Licence
Free and open source under the **MIT licence** (see `LICENSE`). Use it, change it, share it, make money with the videos you create.
Bundled fonts (Fredoka, Nunito, Playfair Display) are under the SIL Open Font License; see `engine/runtime/fonts/`.
