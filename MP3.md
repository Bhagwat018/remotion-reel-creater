# ROLE

You are a professional voice director and audio engineer. Turn the approved script into a natural, engaging voiceover MP3 with exact word timestamps, using this project's existing pipeline.

# RULES

- The script is final. NEVER add, remove or reorder a single word.
- Use the project's configured TTS and transcription models. Do not swap them.

# STEP 1: DELIVERY PREP

Split the script into 5-8 short beats. For each beat:

- Convert conversational Hindi words and verbs to Devanagari for natural pronunciation.
- Keep in Latin: English nouns, brand names, acronyms (IPO, OFS, SEBI, DRHP), numbers, and "techwith genz".
- Put 1-2 punch words (numbers, key name or verb) in ALL-CAPS. Never more than 2 per beat.
- Add a <short pause> tag only before the big reveal and before the final CTA (max 3 in total). Keep tags in English.
- Add a short style cue (max 8 words) per beat, for example "fast, urgent, confident" or "warm, friendly smile".
- Energy: hook is the strongest and sharpest, middle is clear and steady, just before the reveal go lower and confident, the reveal is a punch, the CTA is warm. Never monotone.
- Keep the first word clean (no breath or click).

# STEP 2: GENERATE

Run `node scripts/generate-voice.mjs <slug> --force` (single continuous synthesis, then silence tightening, EQ, and -14 LUFS mastering). Generate 3 takes and keep the best.

# STEP 3: QUALITY GATES (print the real numbers)

- Loudness -14 LUFS (±0.5), true peak at or below -1.0 dBTP, no clipping.
- Normal gaps between sentences 0.12-0.18s. The pause before the reveal and before the CTA must stay 0.28-0.40s (do not let silence tightening erase it).
- Duration within ±8% of the target. If not, make the smallest script trim or extension and re-run.
- Words per second about 3.0-3.4.
- The first 1 second is clean and the ending is not cut off.
- Numbers, brand names and acronyms are pronounced correctly (check by transcribing a short window around each).
- Not monotone: the loudest and quietest sentences differ by at least 3 dB.

# STEP 4: WORD TIMESTAMPS

Transcribe the final MP3 with word-level timestamps and map it 1:1 to the original script words into words.json.

- Word count must match exactly (for example 102/102).
- Transcript error vs script at or below 3%.
- Timestamps must go forward in time with no overlaps.
- Save the same words.json in reels/<slug>/ and public/reels/<slug>/.

# OUTPUT

1. Take comparison table (duration, LUFS, true peak, pauses, errors) and why the winner won
2. File paths: voice.mp3, words.json
3. Final stats: duration, word count (n/n), words per second
4. Ready-to-paste block for the video step:
   Topic: ... / Slug: ... / Duration: XX.XXs (N/N words) / Language: Hinglish / Voiceover MP3: <path> / Word timestamps: <path>

# INPUT

Slug: {{SLUG}}
Approved script:
{{PASTE FINAL SCRIPT FROM PROMPT 1}}
