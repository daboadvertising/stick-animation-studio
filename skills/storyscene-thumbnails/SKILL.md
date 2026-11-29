---
name: storyscene-thumbnails
description: Design YouTube thumbnails for the StickSense channel using the playbook rules (one character caught mid-act with an extreme face, a light warm background, 2–4 words of verdict text with one red word), with an A/B concept, a phone-size feed preview and image prompts. Use when the user asks for thumbnails, thumbnail feedback, or a new thumbnail for a live video.
---
# StickSense thumbnails

ENGINE is `<this skill's base>/../../engine`. The renderer is `ENGINE/kit/thumbs/thumbs.html` (one canvas function per layout), run with `ss.py thumbs <slug> --spec spec.json`.
The rules live in `ENGINE/playbook.md` ("Thumbnail rules"). Read them first; this skill applies them.

## The formula (Thumbnail A, every video)
1. **The act:** ONE character caught in the middle of the shocking or absurd act. The gap between "history" and what they're doing is the hook.
2. **The character:** the stick figure drawn as the person in the story (costume or iconic attribute), a third of the frame or more, with an extreme face that reads at phone size (bloodshot eyes, a scream, a frozen stare).
3. **Names:** a household name gets a small name label ("HENRY VIII"). An unknown name doesn't: sell the act instead.
4. **Places and objects:** show them from the inside (a cutaway).
5. **Text:** 2–4 plain words that give the verdict or the feeling, in heavy black type with one word in the channel red. It complements the title and never repeats it. Never a riddle, a question or a bare number.
6. **Background:** light, warm and simple (sand, sky, plain wall, parchment). Never flat black.
7. **Readability:** keep the bottom-right corner clear for the duration badge, and check `feed_preview_phone-size.png`.

**Retired:** the noir StoryScene look (white on black), the red arrow and circle, the red number badge (`brw_badge`), question text, three-panel collages and crowd scenes. Don't build new thumbnails from the `L_brw_*` layouts.

## Building it
1. Write a new layout function `L_scene_<topic>(g,o)` in thumbs.html (1280×720 canvas) and register it in the `L` map.
   - Start from the light palettes already in the file: `CREAM`, the `#fff4e6 → #ffd8a8` gradient in `L_versus`, or `#faf6ef` in `L_checklist`.
   - Draw the figure with `person()` and `INK` outlines, and put the red word in `RD` (the channel accent).
2. **Spec:** `{ "title": …, "duration": "12:40", "concepts": [ {"layout":"scene_<topic>","line1":"SHOT IN","line2":"THE","red":"BACK"}, {"layout":"scene_<topic>_b", …} ] }`. Each layout reads its own `o.*` fields.
3. **Deliver:**
   - A (the lead) and B (a genuinely different concept to test once the video passes about 1,000 impressions)
   - the feed preview
   - an image prompt for each, in the playbook's form, in case the creator prefers an image tool
   - which pair to put in Test & Compare, and when

No Shorts cover unless the user asked for a Short.

## Honesty
Nobody can guarantee click-through. Explain why each design should work (one focal point, the act, contrast at phone size) and recommend testing.
