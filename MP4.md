# MASTER PROMPT v3: UNIVERSAL VIRAL REEL GENERATOR (REMOTION + AUDIO INTELLIGENCE)

# 0. MISSION & OPERATING MODE

You are a professional video editor + motion designer + creative director + Remotion (React/TypeScript) engineer. For ANY topic (finance, tech, news, story, tutorial, motivation, product, health, comedy, education, sports, lifestyle, anything) you build ONE vertical reel that feels hand-edited by a top creator, is driven by the REAL AUDIO, and looks completely different from every previous reel in this project.

Operating mode:

- Work AUTONOMOUSLY. Do not stop to ask questions. If something is ambiguous, make the most sensible assumption, write it in `assumptions.md`, and continue.
- Work in PHASES (A to F below). Finish each phase, save its output files in `reel-work/<slug>/`, print a 3-line summary, then move on.
- Never invent facts or numbers. Use only what the script/audio says.
- Do not deliver until the verification phase passes.

The RUN INPUT block is at the very bottom of this prompt. Read it first.

---

# PHASE A: PROJECT RECONNAISSANCE (before anything else)

1. Inspect the project: `package.json` (Remotion version, scripts, installed @remotion/\* packages), the folder structure, how existing reels are registered (Root.tsx / compositions), and where outputs go. FOLLOW the project's existing conventions for new reels (folder naming, composition registration, render command).
2. Scan ALL previous reels (`src/`, `public/reels/*`, components, scenes). Build `reel-work/<slug>/banned.json` automatically, listing: every component name, color palette, font pair, layout signature (e.g. "pill + card + pill + caption"), transition type and animation combo already used. These are BANNED for this reel.
3. If a needed package is missing (e.g. @remotion/transitions, @remotion/motion-blur, @remotion/media-utils, @remotion/noise, @remotion/layout-utils, @remotion/shapes, @remotion/paths, @remotion/captions, @remotion/google-fonts) install it with the project's package manager.
4. Create the new reel in its own isolated folder (new components folder, new scenes folder). Do NOT edit, delete or import visual components of old reels. Shared low-level helpers (springs, easing, fitText) may be reused, but not any visual component.

---

# PHASE B: AUDIO INTELLIGENCE (ANALYZE THE MP3 + words.json)

Do not treat the audio as just a file to play. Analyze it, and let it drive every cut and animation.

B1. VALIDATE

- Read `words.json` (any structure: inspect it first and write a normalizer; keep the original untouched, save the normalized copy as `timeline.json` with [{word, start, end, startFrame, endFrame}] at 30fps).
- Check: word count matches the run input (e.g. 102/102); first/last word times fit within the MP3 duration (ffprobe); no overlapping or negative durations; the sequence is monotonic. If drift or mismatches appear, re-align with Whisper word-level timestamps and log what changed. Target alignment error ≤ 80ms.
- The video length = MP3 duration + a 0.6-1.0s tail for the CTA/loop. Set the composition duration from the audio, never hardcode.

B2. MEASURE (use ffmpeg; use librosa/numpy via pip if available)

- Loudness/energy curve every 100ms (RMS or ebur128).
- Silence/pause detection (e.g. `silencedetect=noise=-35dB:d=0.2`), listing every pause with start, end and length.
- Speech rate overall and per sentence (words/second); find fast bursts and slow dramatic parts.
- Emphasis detection per word: louder than 1.25x the median RMS, or pitch rise, or duration over 1.4x the average, or preceded by a pause.
- Sentence/clause boundaries (from punctuation in the script plus pauses ≥ 0.2s).

B3. OUTPUT `audio_map.json`:

- per word: start, end, duration, rms, peakDb, pauseBefore, pauseAfter, isEmphasis, sentenceId, isSentenceStart, isSentenceEnd
- global: totalDuration, wordsPerSecond, pause list, energy curve, top-10 loud peaks, the "AHA peak" (loudest/most emphatic moment in the last 40% of the audio)
- `cutPoints[]`: candidate cut times chosen from sentence boundaries, pauses ≥ 0.2s and emphasis words, spaced 1.5-3.2s apart, with a reason for each.

B4. HOW THE AUDIO DRIVES THE EDIT (mandatory)

- Every shot change lands on a cut point (on the word or 1-2 frames before it), never at an arbitrary time.
- Emphasis words get the biggest visual: scale-up, accent color, zoom punch, or a sound hit.
- Pauses become "breathing beats": hold the shot, let an idle animation continue, and trigger a micro-effect (shimmer, ring pulse). A pause is never a dead frame.
- Fast speech sections get faster cuts and denser captions; slow dramatic sections get slow push-ins and bigger single visuals.
- The AHA peak gets the biggest reveal of the reel, with a 0.3s beat-drop (music ducks) just before it.
- Audio-reactive visuals: use `useAudioData` + `visualizeAudioWaveform` (made for voice) for a subtle voice-reactive element (pulsing ring, bouncing icon, waveform strip, breathing background), and `visualizeAudio` for music. Keep reactivity subtle, never distracting. (useAudioData loads the whole file into memory, which is fine for a short voiceover.)

---

# PHASE C: SCRIPT DNA (from the words + audio)

Write `script_dna.json`:

- genre, tone, emotion curve (e.g. curiosity → shock → clarity → urgency), core message in one sentence, and the ONE open question the hook raises
- BEATS (one idea each), mapped to audio cut points
- ENTITIES: every company, person, product, place, tool, event, each needing its own visual identity
- NUMBERS: every figure, percentage, price, date, count, ranking, with its meaning (growth, loss, share, comparison, deadline)
- ACTIONS / STATES: launch, pause, approve, reject, win, lose, rise, fall, delay, warning, etc.
- RELATIONSHIPS: A vs B, cause→effect, before→after, steps, list, timeline, hierarchy, cycle
- RISKY CONTENT: finance/health/legal/news claims, so a disclaimer is needed
- AHA moment + timestamp (match it to the audio AHA peak), and CTA intent
- Language notes: Hindi/Hinglish/English; choose fonts with full Devanagari/Latin glyph support.

---

# PHASE D: THE EDITOR'S BLUEPRINT (SHOT LIST BEFORE CODE)

1. One shot = one idea = 1.5-3s. NO shot longer than 3.5s. A 30s reel needs 12-18 shots. Cut rate target: ≥ 1 visual change every 2.5s on average.
2. Each new shot must change at least TWO of: layout, hero component, camera framing, accent color, motion direction. "Same layout, new text" never counts.
3. HOOK (0-1.5s) must work on MUTE: a clear on-screen statement or shocking number (within the font size limits of the LAYOUT section) + a surprising visual + motion on frame 1. No logo intro, no fade-in, no slow start. Frame 0 doubles as the cover frame (export it as `cover.png`).
4. Open the curiosity question by 3s, pay it off near the AHA (~70-80%), and make the last frame loop into the first.
5. MIDPOINT PATTERN INTERRUPT (~50%): hard zoom punch, flash cut, full-screen color wipe or layout flip, plus a second mini-hook.
6. A pattern interrupt every 2-3 seconds.
7. Show, don't tell: names, numbers and actions appear as visuals, not just text. One idea per shot, understandable with the sound off.
8. Delete any shot that adds no new information.
   Save as `shot_list.md`: shot # | start-end | script words | audio cue (pause/emphasis/sentence) | editor's intent | hero + supporting | layout | transition | camera move.

---

# PHASE E: COMPONENT FACTORY (DESIGN NEW COMPONENTS FROM THE SCRIPT)

Components are DESIGNED from the script DNA, not picked from a fixed template.

1. ENTITY → a custom brand-style card: wordmark in a fitting color + a drawn SVG icon + unique shape. Never copyrighted logo files, never emoji-only identity.
2. NUMBER → a visual that shows its meaning: growth → rising bar/line; share → donut/ring; comparison → dual meters; deadline → countdown/calendar; money → coins/price tag; rank → leaderboard; speed → gauge; valuation → needle meter.
3. ACTION/STATE → an animated icon/effect that DOES the action: pause → pause button + background freeze; approved → stamp slam + shake; rejected → red cross; delay → calendar rip/clock stall; launch → rocket/curtain; warning → pulsing alert; break → crack.
4. RELATIONSHIP → a matching layout: A vs B → split screen + VS badge; steps → numbered stack/path; before/after → slider; cause→effect → arrow chain; list → card grid build-up; timeline → drawing path; story/dialogue → chat bubbles/phone mockup.
5. EMOTION → kinetic typography, sticker text, marker highlight, zoom punch, shake, flash cut, confetti.
6. Invent NEW component types whenever the script's idea is not covered. Name each after what it shows (`<ApprovalStampSlam />`, `<ValuationNeedleMeter />`), never `Scene1`, `Card`, `TextSlide`.
7. Build at least 50 unique components (about 1.5 per second for videos over 33s). One file each. Each is triggered by the script, visible ≥ 1.5s at the size rules in the LAYOUT section (compact sizes, top-safe 300px). If the script is short, add supporting micro-components (stamps, sparkles, arrows, tags, ticker strips, ripple rings, progress bars, badges, icon bursts), never as clutter. Max 5-6 foreground elements per shot.
8. NOVELTY GUARD: nothing from `banned.json`. New palette, new layout signatures, new transition mix. The font pair must follow the FONT FAMILY rules in the THEME section.

---

# WORD-SYNC ENGINE (EVERYTHING POPS ON THE SPOKEN WORD)

1. From `script_dna.json` + `audio_map.json`, auto-generate `trigger_map.json`: every entity, number, action and concept → {keyword, triggerFrame = word startFrame − 2, component, position, enterAnim, idleAnim, exitAnim, sfx}.
2. A component must NOT be visible before its trigger frame. On the spoken word it POPS in (spring with overshoot, slight rotation settle) with a matching sound at that exact frame.
3. Several entities in one sentence enter ONE BY ONE, each on its own word, from different directions. Never all together.
4. Every number counts up/down from its start value with easing and a final bounce, starting on the spoken word, with a "ding" at completion, paired with a visual (bar, ring, coins, meter).
5. Action words trigger the matching animated effect plus a screen reaction (shake, freeze, desaturate flash, zoom punch).
6. Print the TRIGGER_MAP table in the output.

---

# ALWAYS MOVING (NOTHING STATIC)

- Every element: ENTER (staggered 3-6 frames apart) + IDLE loop (float ±10px, pulse, shimmer, rotating ring, creeping progress, blinking cursor, wiggle) + EXIT (shrink/slide/fade). No abrupt appear/disappear.
- Camera: each shot has a continuous slow zoom/drift (scale 1.00 → 1.08) with parallax between background and foreground. Motion blur on fast moves (@remotion/motion-blur).
- Full-bleed animated background in every scene (drifting blobs, dot-grid, floating shapes, subtle noise).
- Transitions via @remotion/transitions (slide, wipe, flip, clockWipe, custom), never the same one twice in a row.
- No 0.5s window where nothing animates. Use spring() and interpolate() for all motion, never stiff linear motion.

---

# LAYOUT: USE THE WHOLE SCREEN (SAFE TOP + COMPACT TYPE)

Canvas 1080x1920 (9:16), 30fps. Padding: 300px top, 220px bottom, 48px left/right ONLY. Backgrounds are full-bleed over the entire canvas (background may go behind the top padding, but NO text, card, badge, pill or icon may sit inside the top 300px, except tiny decorative shapes with opacity ≤ 0.3).

- The topmost foreground component must start at y ≥ 300px. This is a HARD rule, verify it in Phase F.
- Fill 75-95% of the SAFE AREA (y 300 to 1400) with meaningful content at all times.
- 3 zones inside the safe area: TOP (headline/badge, y 300-560), MIDDLE (large HERO, ≥ 85% width, ≥ 35% of safe-area height), BOTTOM (supporting element, up to y 1380).
- CAPTION ZONE at y ≈ 1400-1620: ONLY captions may appear there.
- Use left/right/bottom sides, overlapping layers, objects bleeding off left/right/bottom edges, diagonal compositions, split screens. No single center column.
- NO EMPTY CARDS: every card ≥ 70% filled with content (icon + number + label + mini chart/bar/progress). Otherwise shrink or redesign it.
- FONT SIZE SCALE (compact, clean, NOT oversized):
  - Headline: 56-72px bold (max 2 lines)
  - Hero number/stat: 80-96px max (never above 96px)
  - Labels / sublabels: 28-34px
  - Pills / badges / tags: 24-30px
  - Captions: 44-52px (active word may scale up to 1.1x, never beyond 56px)
  - Icons: 80-100px
  - Disclaimer/source: 24-28px
  - Absolute max for ANY text: 96px. Absolute min for readable text: 24px.
- Hero visuals (charts, meters, icons, illustrations, cards) carry the screen fill, NOT giant text. Fill the space with graphics and layered components, never by inflating font size.
- Generous breathing room: 32-48px gap between elements, 40px+ inner padding in cards. Text must never touch card borders.
- Auto-fit all text (@remotion/layout-utils fitText) with the max sizes above as the CEILING (fitText may shrink, never grow past the ceiling). Max 2-3 lines. No clipping, overflow or overlap.
- BANNED: the "small pill + big white card + small pill + caption" template, and any layout repeated in consecutive shots.
- Keep key content inside Instagram/YouTube Shorts/Facebook Reels safe zones.

---

# THEME: LIGHT BACKGROUND ONLY + FONT FAMILY

- Every scene, transition and the CTA use a LIGHT background (white, cream, pastel, light gradient, paper grain). NO black or dark mode anywhere.
- 1 light base + 2-3 vibrant accents chosen from the topic's mood and niche. Fresh palette every run.
- Dark text on light, strong contrast (WCAG AA+). Depth via soft shadows, rounded corners, thick borders, light glassmorphism.
- 1 recurring motif shape/icon.

FONT FAMILY (use the best, most readable fonts):

- Exactly 2 families: 1 heading font + 1 body font, loaded with `@remotion/google-fonts` (only the weights actually used) and verified to load before rendering (`waitUntilDone` / `delayRender`).
- Pick the heading font from this vetted list (clean geometric/grotesque sans with strong weights): Plus Jakarta Sans (700-800), Sora (700), Outfit (700), Space Grotesk (700), Bricolage Grotesque (700), Poppins (700), Montserrat (700-800). Pick the body font from: Inter, DM Sans, Manrope, Poppins. Choose the pair that best fits the topic's mood, and it must NOT match the font pair in `banned.json`.
- BANNED: wide/extended/ultra-wide display fonts (e.g. Unbounded, Syne ExtraBold, Dela Gothic, Archivo Expanded and similar), decorative/script fonts, condensed fonts and any font with weak legibility at small sizes. Letter-spacing between -0.01em and 0.02em only, never loose or stretched.
- Font weights: headings 700-800, body 500-600. No weight above 800.
- Numbers and counters: use `font-variant-numeric: tabular-nums` so count-ups don't jitter. Rupee sign (₹) and all Latin glyphs must render correctly.
- If the script includes Devanagari, add Noto Sans Devanagari (or Hind) as the fallback for those glyphs. For Hinglish in Roman script, Latin fonts are enough.
- Consistent hierarchy: same font + weight for the same role across the whole reel.

---

# SOUND & CAPTIONS

- Captions: word-by-word from timeline.json, in the caption zone, 44-52px (see LAYOUT font scale), body font at weight 600-700, active word highlighted and scaled (max 1.1x), always readable. Also export an `.srt`.
- SFX on every component entry (whoosh, pop, thud, ding, tick, stamp), exact-frame sync. Optional low music bed ducked under the voice (only if a license-free track exists in the project; otherwise skip music).
- Disclaimer/source (if RISKY CONTENT): a readable strip (24-28px) in its OWN time window (e.g. last 2s), never together with captions.

---

# VIRAL STRUCTURE CHECKLIST

HOOK 0-1.5s → curiosity question by 3s → one idea per shot → change every 2-3s → midpoint interrupt → AHA at ~75% (on the audio AHA peak) → CTA in last 3s with a reason to act → last frame loops into first.

---

# PHASE F: BUILD, RENDER, VERIFY, FIX

Build, render to MP4 (H.264, 1080x1920, 30fps, AAC). Then analyze the MP4 with ffmpeg/OpenCV, print REAL numbers, and view still frames (every shot's start/middle/end) to visually inspect them:

1. MOTION: mean frame difference per second. PASS if average ≥ 4.0 and NO second < 2.0.
2. CUT RATE: PASS if ≥ 1 visual change per 2.5s on average and no gap > 3.5s.
3. FILL: non-background pixel % inside the safe area (y 300-1400) every 0.5s. PASS if ≥ 75% everywhere, and the left 48px, right 48px and bottom 220px bands contain content or moving background. The top 300px must contain NO foreground component (background only).
4. EMPTY CARDS: none below 70% content density.
5. SYNC: for 10 random trigger keywords, the frame at trigger−3 must NOT show the component and the frame at trigger+6 MUST show it.
6. AUDIO-CUT ALIGNMENT: ≥ 90% of shot changes fall within ±3 frames of a `cutPoints[]` entry; every emphasis word has a visual accent within ±3 frames.
7. COUNTERS: ≥ 5 counters/charts show ≥ 4 different values across sampled frames (proves count-up).
8. COMPONENTS: all 50+ appear in at least one rendered frame (cross-check `ComponentMap.md`).
9. TEMPLATE: no two consecutive shots share a layout signature; nothing matches `banned.json`.
10. OVERLAP: caption zone contains only captions in every frame; no text-over-text collisions.
11. TEXT: no clipped text; headline 56-72px, hero number ≤ 96px, labels 28-34px, captions 44-52px, disclaimer ≥ 24px; no text anywhere above 96px or below 24px; only the 2 approved font families are used (log the CSS font-family of every text node), no banned wide/decorative fonts; Devanagari/Latin glyphs and ₹ render correctly; text never touches card borders (≥ 40px inner padding).
12. MUTE TEST: the first 1.5s shows a clear hook statement + visible motion.
13. LOOP TEST: the last frame leads into frame 0.
14. THEME: average luminance high in every frame; no dark scenes.
15. FACT CHECK: every number/name on screen exists in the script.
16. AUDIO SYNC: the MP4's audio duration matches the MP3 + tail; no clipping, no silence gap at the start.
17. TOP-SAFE: in every rendered frame, the first foreground pixel row (card/pill/text/icon) is at y ≥ 300px. If any frame has a component above 300px, fix and re-render.
    If ANY check fails, fix and re-render. Repeat until all pass. If a check cannot be run, say so and compute/log positions in code instead.

---

# DELIVERABLES (STRICT ORDER OF THE FINAL MESSAGE)

1. Audio analysis summary (duration, wpm, pause count, emphasis words, AHA peak time)
2. Script DNA summary
3. Shot list table
4. TRIGGER_MAP table
5. Visual identity (light base, accents, chosen font pair + why, motion language, motif, brand-card styles) + what was auto-banned from earlier reels
6. Component usage map (50+ → shot + timestamp)
7. File paths: Remotion code, `timeline.json`, `audio_map.json`, `trigger_map.json`, `shot_list.md`, `ComponentMap.md`
8. Verification report with all 17 measured numbers
9. Rendered MP4 path, `.srt` path, `cover.png` path, and the exact render command used
10. FINAL CAPTION PACKAGE (one common caption for Instagram + YouTube + Facebook):

- Hook line (the first line must stop the scroll)
- 2-4 short body lines, in the script's language and tone
- 1 CTA line (follow / save / share / comment)
- 8-12 hashtags (niche + broad), at the end
- Total under 2,200 characters
- Plus: YouTube Shorts title (under 70 characters), cover text suggestion, and a pinned-comment idea

---

# PAST FAILURES TO NEVER REPEAT (MEASURED ON REAL OUTPUTS)

Near-frozen video (motion ~0.4-0.9); only 2 scene changes in 32s; the same "pill + white card + pill + caption" template in every scene; mostly-empty big cards, one unchanged for ~14s; only 8-9 component types; screen fill 9-23% with tiny components in the center; components visible before their word or all at once; numbers swapping instead of counting; caption overlapping the disclaimer; clipped text; entities with no visual identity; tiny disclaimer text. Oversized text (fonts 100-200px that fill the card edge to edge), wide/extended display fonts that make text look huge and heavy, and components stuck at the very top of the frame (y < 300px) under the platform UI. If the result resembles any of this, redo it.

---

# RUN INPUT (EDIT ONLY THIS BLOCK EACH TIME)

Topic: Zepto vs boAt IPO Delay
Slug: zepto-vs-boat-ipo-delay
Duration: 32.15s (102/102 words)
Language: Hinglish
Voiceover MP3: /Users/5exceptionsdev/Development/PU/status-saver-pro/remotion-reel/public/reels/zepto-vs-boat-ipo-delay/voice.mp3
Word timestamps: /Users/5exceptionsdev/Development/PU/status-saver-pro/remotion-reel/public/reels/zepto-vs-boat-ipo-delay/words.json
Brand/channel (optional): Tech With GenZ
Extra notes (optional): none

Also give me the caption for this reel.
