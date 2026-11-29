# StickSense channel playbook

This file is the channel-specific source of truth for the `script-gen` and `storyscene-thumbnails` skills.
When the channel's lane, numbers or rules change, edit this file rather than the skills.
Last updated: 29 Nov 2026.

## Lane (locked)
**Strange True History:** real events that sound made up. Trials, heists, murders, mysteries, disasters, impostors, bizarre habits and odd turning points.
Every video must make the viewer think "wait, that really happened?"
If the creator asks for an off-lane topic, say so and offer the closest on-lane version.

## Audience
Mostly men aged 25–34. They arrive from the YouTube homepage and suggested videos, not from search. They know nothing about the topic and owe us nothing.

## Voice
A curious friend telling the best story they know: plain words, short sentences, present tense inside scenes, dry humour allowed, no lecturing. Facts are sacred.
Never use numbered-list narration ("Number one… number two…"), countdowns, or the phrase "Hold that thought".

## Long-form only
Every video is 10 minutes or longer, 16:9. No Shorts unless the creator asks for one.

## Numbers
- **Baseline (Nov 2026):** CTR 1.1–2.6%; 10–29% of each video watched; 45.5% still watching at 0:30; 0% returning viewers.
- **Targets:** CTR 4%+; 35%+ watched; 65%+ still watching at 0:30; returning viewers above 0% and rising.
- **Topics the audience already responded to** (past Shorts held 59–69% of viewers): Ötzi the Iceman, the dead pope trial, the Mona Lisa theft, the Antikythera shipwreck find.

## What works in this lane (research, Nov 2026)
- The biggest outliers are **theme collections** of strange true stories, 13–17 minutes long: "How every ___ died", "___ that sounds completely fake", "history's craziest ___". Single stories win less often, mainly when they have a famous name and a big reveal.
- On the same channel, in the same art style, results ranged from 1x to 86x the channel's usual views. The idea decides most of that; the thumbnail makes the idea readable in one second.
- Crowded single stories (for example the Cadaver Synod, the dead pope trial) already have many small animated versions with a few hundred views each. Check before choosing one.
- Peer channels to study: The Historian Professor, The Scribble Scholar, Weird History, Serious History. The two with the biggest outliers grow on long-form alone.

## Formats (always 10 minutes or more)
- **A. Theme collection (default):** one strange theme, 6–10 short true stories, 10–15 minutes. Each story is a 60–120 second chapter with its own mini-hook, turn and payoff. Put the second-strongest story first and the strongest last. Move between stories with a one-line bridge that teases the next one, never with numbers.
- **B. Single story:** only with a famous name or object and a big reveal. One story, 10–14 minutes.

## Thumbnail rules
1. **One character caught in the middle of the shocking or absurd act.** The gap between "history" and what they're doing is the hook.
2. **Draw the stick figure as the person in the story** (costume or iconic attribute), a third of the frame or more, with an extreme face that reads at phone size: bloodshot eyes, a scream, a frozen stare.
3. **A household name gets a small name label** ("HENRY VIII"). An unknown name doesn't: sell the act instead.
4. **A place or object is shown from the inside** (a cutaway).
5. **Text:** 2–4 plain words that give the verdict or the feeling, in heavy black type with one word in the channel's red. Never a riddle, a question or a bare number. The text adds to the title and never repeats it.
6. **Background:** light, warm and simple (sand, sky, plain wall, parchment). Never flat black.

**Retired:** the noir StoryScene look (white on black), the red arrow and circle, the red number badge, three-panel collages and crowd scenes. In the research, collages and crowd scenes stayed at 1–2x their channel's usual views, and StickSense's black-template thumbnails got 1.1–1.4% CTR.

**Image prompt form** (for an image tool, when the thumbnail isn't drawn in the renderer):
"Flat 2D cartoon YouTube thumbnail, 1280x720. StickSense style: simple stick-figure character, round white head with thick black outline, minimal shading, warm limited palette. [Side], filling half the frame: [character, costume, expression, the act]. Background: [light, warm setting]. On the [other side], large heavy black sans-serif text on [N] lines: "[TEXT]", with the word "[RED WORD]" in bright red. High contrast, one focal point, readable at small size. No other text, no logos, no borders."

## Channel log
Keep `channel-log.md` in the project files, or at `$STICK_WORKSPACE/channel-log.md` (default `~/stick-studio/channel-log.md`). Add one line per video, 48 hours after it goes live:

`Date | Title | Format (A/B) | Thumbnail act + text | Impressions 48h | CTR | % watched | % at 0:30 | Returning viewers | What we changed`
