# Assumptions Log — OYO (PRISM) IPO (`oyo-prism-ipo`)

1. **Isolated Composition**: Since `OyoPrismReel` (`src/custom/oyo`) and `OyoPrismV2Reel` (`src/custom/oyo-prism-v2`) already exist, we create a completely fresh, isolated folder `src/custom/oyo-prism-v3/` and register `OyoPrismV3Reel` in `src/Root.tsx`, rendering to `out/oyo-prism-ipo-v3.mp4` (and `out/oyo-prism-ipo.mp4` if needed, we'll render `out/oyo-prism-ipo-v3.mp4` so we don't clobber without reason, or we can check).
2. **Mode**: `organic` (TEXT-SAFE RECT: x 72..940, y 210..1620; HERO ZONE: y 230..1300; CAPTION BAND: y 1330..1600).
3. **Audio**: Use exact pre-made `/Users/5exceptionsdev/Development/PU/status-saver-pro/remotion-reel/public/reels/oyo-prism-ipo/voice.mp3` and `words.json` without re-synthesizing.
4. **Music & SFX**: Synthesize clean, license-free procedural WAV SFX (whoosh, pop, thud, tick, ding, riser, click) into `public/reels/oyo-prism-ipo/sfx/` using Python/numpy so every event has crisp audio feedback.
5. **Font Pair**: Use `Syne` (heavy display) + `Plus Jakarta Sans` or `Bricolage Grotesque` (display) + `Manrope` (body) via `@remotion/google-fonts` — let's use **Bricolage Grotesque** (800) + **Manrope** (600/700/800) which has full Latin support for Hinglish and is not in `banned.json`.
