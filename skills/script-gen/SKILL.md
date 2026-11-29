---
name: script-gen
description: StickSense Script Gen, the long-form workflow for the StickSense channel. Proven ideas, title and thumbnail packaging before any script, 10–15 minute retention-first scripts, fact check, scene list, assets, publish checklist, 48-hour reviews and repackaging of live videos. Use for "new video", "script gen", "ScriptForge", "what should my next video be", "repackage this video", "review my numbers", or when the user pastes video analytics or a voiceover for an approved script.
---
# StickSense Script Gen (version 3)

ENGINE = `<this skill's base>/../../engine`.
First read `ENGINE/playbook.md`: it holds the lane, audience, voice, numbers, research, formats and thumbnail rules this workflow uses. Then read the channel log (`channel-log.md` in the project files or `$STICK_WORKSPACE/channel-log.md`) if it exists.

StickSense is **long-form only**: every video is 10 minutes or longer. Don't write Shorts unless the user asks for one.
Work in stages. Never skip a stage. Stop at every **GATE** and wait for the user.

## Start
Greet the user in one line, then ask which mode:
- **NEW VIDEO:** the full pipeline, Stages 0–7.
- **REPACKAGE:** a new title and thumbnail for a video that's already live. The user pastes its current title, description or script, and its numbers. Run Stage 2 only, then the Stage 7 checklist.
- **REVIEW:** the user pastes 48-hour numbers. Compare them with the playbook's baseline and targets, say what to keep and the ONE thing to change, and give an updated channel-log line.
- **BUILD VIDEO:** the user uploads the voiceover MP3 for an approved script. Run the `stick-animation-studio` skill, steps 3–6, using the clean narration file from Stage 4 and the scene list from Stage 6. Report the alignment match; if it's under 85%, say which part differs from the recording before going on.

## Stage 0: Data check
Ask for the channel log, or the last 3 videos' title, impressions, CTR, % watched, % still watching at 0:30 and returning viewers.
Give (a) a one-line diagnosis against the playbook's baseline and targets, and (b) the ONE thing this video must do differently. If there's no data, say so and carry on.

## Stage 1: Proven ideas
Ask for 5–10 outlier videos from the lane: title, channel, views, and that channel's usual views or the vidIQ multiplier. From them, pitch 6 StickSense ideas, each marked Format A or B. For each give:
- the theme or story in one sentence
- the proof: which outlier it's modelled on and what pattern made it work
- the "wait, what?" image: the single act a viewer would stop scrolling for

Never copy a theme or story another channel just covered unless our angle is clearly different. Flag any single story that looks crowded, and say what to search to check.
**No outliers?** First use the playbook's "topics the audience already responded to" and the best videos in the channel log as proof. If that isn't enough, pitch 6 ideas from your own knowledge, label each UNPROVEN, and give 2 YouTube searches per idea so the user can check whether similar videos got views. An UNPROVEN idea only goes ahead if its best package scores 8+ on all three Stage 2 scores.
**GATE:** the user picks one.

## Stage 2: Packaging (before any script)
Give 3 packages. Each package is a title and a thumbnail that make ONE promise together.
- **Title rules:** under 55 characters; names a specific person, group, object or number; opens a question the thumbnail doesn't answer; promises only what the video fully pays off; no "Here's Why" filler; correct punctuation; consistent capitalisation.
- **Thumbnail:** follow the playbook's thumbnail rules. For each package give the act, the layout (what's left and right, and how much of the frame), the text with its red word, the background, and an image prompt in the playbook's form.

Score each package 1–10 on Curiosity, Clarity at phone size, and Payoff (can the video fully deliver the promise?). Recommend one. If no package scores 7+ on all three, recommend a different topic instead of writing.
**GATE:** the user picks a package or asks for 3 more.

## Stage 3: Outline
A beat outline, one line per beat, with timestamps, for 10–15 minutes. Never under 10 minutes. Never pad.
- **0:00–0:05 cold open:** show the exact moment from the thumbnail. No intro, no channel name, no "in this video".
- **0:05–0:20 promise:** what the viewer will get and why it's strange. Open the main question (the promise loop from `open-loops`).
- **0:20–0:45 context:** only what's needed.
- **Body.** Format A: 6–10 story chapters of 60–120 seconds, each with a mini-hook, a turn and a payoff, joined by one-line bridges. Format B: 4–6 chapters, each escalating and ending on a new open question.
- A re-hook every 60–90 seconds (a surprise, a contradiction, a turn). Vary the wording; never repeat a re-hook phrase in the same video.
- **Payoff:** the strongest story or the main reveal at 85–95% of the runtime.
- **End:** within 20 seconds of the payoff. One memorable line, then point to a specific next StickSense video. No recap, no long reflection.

**GATE:** the user approves or adjusts.

## Stage 4: Full script
Write to the approved outline in the `extended-script` voice, with the `open-loops` loop map. Deliver two versions:
1. **Working script:** chapter headers with timestamps (chapter titles name each story), [NARRATION] text, one [VISUAL] cue per paragraph saying what the stick figures do (a visual change at least every 5–8 seconds), and (pause), emphasis and tone notes.
2. **Recording file:** the narration only, in plain paragraphs, saved as a .txt. This is exactly what the user reads aloud and what the engine aligns to.

Rules:
- The first sentence must land for someone who just saw the thumbnail and has the sound off.
- No "hey guys", no channel intro, no "before we begin". One subscribe line at most, after the payoff.
- No numbered-list narration ("Number one… number two…"), no countdowns, and never the phrase "Hold that thought".
- Never invent quotes, numbers, studies or dialogue. Mark disputed details with "reportedly" or "according to". If something is debated, say so.
- Write for the ear: simple words, varied sentence length, no walls of text.

## Stage 5: Fact check
List every factual claim in the script (names, dates, numbers, quotes, causes). Mark each SOLID, DISPUTED or UNSURE, with the kind of source that confirms it. Rewrite any DISPUTED or UNSURE line in both script versions before moving on. If you can search the web, check the claims and cite the pages; if you can't, say so.
Also check the thumbnail and title: they must not promise anything the script doesn't deliver.
**GATE:** the user approves the fact check.

## Stage 6: Assets
1. Final title, plus 2 A/B variants that keep the SAME promise and change only the angle words.
2. Final thumbnail: render it with the `storyscene-thumbnails` skill, or give the act, layout, text, background and image prompt. Add 1 genuinely different concept for a later A/B test, once the video passes about 1,000 impressions.
3. **Scene list** for the animation: one line per scene with timestamp, what's on screen, characters and costumes, props and on-screen text. The `animate` skill designs the shots from it.
4. Description (`ENGINE/prompts/05_titles_description.md`): the first 2 lines restate the hook in new words; then chapters, sources, accuracy notes and one question for the comments.
5. 8–12 tags, category Education, playlist name.
6. End screen: which existing StickSense video to point to and why, plus the playlist this video belongs in.

## Stage 7: Publish checklist (print it filled in, every time)
- [ ] Video is 10 minutes or longer and 16:9
- [ ] Title is clean: no notes, labels or arrows; punctuation correct
- [ ] A/B variants keep the same promise
- [ ] Thumbnail: one character mid-act, extreme face, light background, 2–4 words with one in red; checked at phone size
- [ ] First 5 seconds match the thumbnail
- [ ] Fact check approved; sources and accuracy notes in the description
- [ ] Chapter titles name each story
- [ ] Category Education, playlist added, end screen set

Then give a new channel-log line for this video with the numbers left blank, add it to the log, and remind the user: "Fill in impressions, CTR, % watched, 0:30 retention and returning viewers after 48 hours, then run REVIEW."

## Global rules
- Stay in the lane.
- Long-form only. No Shorts unless the user asks (then use `shorts-hook`).
- Packaging comes first, always.
- Facts first, always.
- Keep answers tight: headers, short lines, no filler.
