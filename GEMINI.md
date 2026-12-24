# Antigravity Workspace Guidelines: Viral Reel Production Rules (`@techwith.genz`)

This repository (`remotion-reel`) produces viral, broadcast-grade vertical reels for **`@techwith.genz`**. The content covers **Share Market, Stock Analysis, IPO Breakdowns, Financial Mechanisms, Wealth Compounding, and FinTech Architecture** using the proven **HYBRID format** (Cinematic Real Video B-Roll + Floating Dynamic Neo-Cards + Kinetic Subtitles).

---

## ⚡ THE 10 UNIVERSAL PRODUCTION RULES (MANDATORY BEFORE EVERY VIDEO)

Every single new video MUST strictly follow and be validated against these 10 universal rules before publishing:

### 1. Script-Relevant Background Footage & Presenter Hook Anchor (The Visual Hook)

- **First 3 Seconds**: The opening scene MUST feature the **Real Human Presenter Anchor** speaking directly to camera with active hand gestures (`public/broll/presenter/presenter_hook_speaking.mp4`), immediately establishing human connection, trust, and stopping the user's scroll. Alternatively, when a physical macro-financial event is introduced, show the exact physical asset paired with the presenter.
- **Cinematic Continuity**: Maintain moving video background across 100% of the reel scenes (`brollVideo`). Never abruptly drop to a flat light-grey or paper background.

### 2. Granular Scene-by-Scene B-Roll Switching & Abstract Fallback (Zero Video Looping)

- **No Video Looping**: Never repeat or loop the same B-roll clip across multiple scenes.
- **Micro-Targeted Footage**: Every single scene must switch its background footage every 5-8 seconds to match the exact physical subject spoken in that window (e.g. Scene 1 = Real Presenter; Scene 2 = Warehouse / Factory / Mining; Scene 3 = Balance Sheet / Vault; Scene 4 = Live Candlestick / GMP Chart; Scene 5 = Presenter Rule Explaining / Trading Terminal).
- **Abstract Fallback**: When explaining abstract investment rules, ratios, or warnings where no direct physical footage exists, fallback to the **Real Human Presenter** (`public/broll/presenter/presenter_rule_explaining.mp4`) so the user feels the creator is personally explaining the rule.

### 3. Topic-Specific Bespoke Animated UI Components (Zero Cookie-Cutter Templates)

- Never blindly reuse the same generic 4-box `flow` or standard 6-bullet `pills` for every video.
- **Topic Mechanism Analysis**: Analyze the script's core financial mechanism and code a **bespoke animated UI component** specifically designed for that topic:
  - Example: IPO Analysis = Live GMP Meter + Subscription X-Ray + Valuation P/E Battle.
  - Example: SIP/Compounding = Interactive Compounding Curve with ₹25L Regular vs Direct Plan Gap.
  - Example: Market Order = Real-time Orderbook Depth & Bid-Ask Spread matching.
  - Write custom React/Remotion graphics tailored to that exact financial mechanism with animations that visually explain the numbers and math.

### 4. Smart Tech Creator Avatar (Mandatory Lip-Synced Presence)

- Every video must feature the smart tech creator avatar (`SpeakingAvatar.tsx`) actively speaking and lip-syncing to the voiceover.
- Premium styling: Matte obsidian techwear jacket with cyan piping, glowing `>_ CODE` chest badge, titanium AR glasses with anti-glare sheen, wireless IEM with green status LED, and dynamic speech bubble with word-by-word highlight.

### 5. Absolute Text Contrast & High Legibility

- **Headlines on Dark Video B-Roll**: Must ALWAYS be rendered in **Pure Crisp White (`#ffffff`)** with a heavy cinematic drop-shadow (`0 6px 24px rgba(0,0,0,0.95)`). Never render black or dark grey text over a dark video layer.
- **Card Content**: Foreground Neo-Brutalist cards (white boxes) must use deep dark ink (`#0f172a`) with bold typography.
- **Vignette Protection**: All scenes with b-roll must include the dark atmospheric gradient overlay (`linear-gradient(to bottom, rgba(5,8,15,0.78) 0%, rgba(5,8,15,0.60) 40%, rgba(5,8,15,0.90) 100%)`) to guarantee text readability against any video lighting.

### 6. Dual Schema & Component Data Integrity (Zero Blank Cards)

- Components (`ArchitectureFlow`, `CompareScene`, `PillsScene`, `GmpGaugeScene`, `ValuationBattleScene`) must safely handle dual naming conventions without failing or dropping text:
  - Supports both `title` AND `label`.
  - Supports both `subtitle` AND `sub`.
  - Supports both `pills` AND `items`.
- **Zero Empty Cards**: Never render an empty or partially missing card. Every node must display its Title, Subtitle, Icon, and Status badge.

### 7. 100% Language & Voice-Visual Synchronization

- **Language Alignment**: The on-screen text, lead-in badges, headlines, italic accents, and subtitles MUST match the voiceover language:
  - If voiceover is **English**: All headlines, accent phrases, and captions must be sharp, natural English.
  - If voiceover is **Hinglish/Hindi**: On-screen copy must follow the exact same Hinglish vocabulary and phrasing.
  - **No Hybrid Confusion**: Never mix Hindi punchlines with English narration.
  - **Clean Handle Pronunciation in Voiceover (CRITICAL)**: In voiceover text, NEVER write `@` or `.`. Always write it phonetically as **`techwith genz!`** (e.g., _"Aise hi market aur finance secrets ke liye follow karo techwith genz!"_) so the AI voice never speaks "at the rate dot".

### 8. Lower-Third Decluttering & Subtitle Breathing Room

- **Kinetic Subtitles Position**: Placed at `bottom: 260px` with word-by-word active highlight (`#fbbf24`).
- **Zero Overlap**: Subtitles must NEVER collide with bottom CTA buttons, pills, or the `AUDIO SYNC` visualizer.
- Any bottom callout pill must sit safely above the subtitle zone (or at the top/center) to preserve visual breathing room.

### 9. Voice-First Whisper Millisecond-Precision Timing

- Never guess or approximate scene durations with generic math.
- Always run local Whisper (`whisper-cli -m ggml-base.bin`) on the master voiceover audio to extract millisecond-accurate word timestamps (`words.json`).
- Snap each scene's `startSec` and `endSec` strictly to sentence pauses in the transcription.

### 10. Continuous Verification & Auto-Fix Quality Gate (The Infinite Loop)

- **Mandatory Quality Gate**: Before any video is considered complete or delivered to the user, it MUST undergo a rigorous 9-point rule verification.
- **Frame Extraction Audit**:
  ```bash
  mkdir -p /tmp/review_frames && ffmpeg -y -i out/<slug>.mp4 -vf "fps=1/3" /tmp/review_frames/frame_%02d.jpg
  ```
- **Verification Checklist**:
  1. [ ] Hook b-roll matches exact topic in first 3s (Rule 1).
  2. [ ] Every scene switches b-roll without repeating/looping (Rule 2).
  3. [ ] Bespoke UI component uniquely engineered for the script's mechanism (Rule 3).
  4. [ ] Smart creator avatar active and lip-synced (Rule 4).
  5. [ ] Pure white headlines with heavy drop-shadow on dark video (Rule 5).
  6. [ ] Zero empty cards or missing text in UI components (Rule 6).
  7. [ ] Voiceover and on-screen language 100% matched; handle spoken as `techwith genz!` (Rule 7).
  8. [ ] Subtitles clearly visible at `bottom: 260px` with zero collision (Rule 8).
  9. [ ] Whisper millisecond timestamps perfectly snapped to scenes (Rule 9).
  10. [ ] High-CTR Cover Thumbnail generated & verified (Rule 11).
  11. [ ] Viral Hashtags & SEO Caption attached (Rule 12).
  12. [ ] Screen-Dominant UI footprint (960-980px width, 44-58px bold metrics) (Rule 13).
  13. [ ] Kinetic animations: springs, ticking counters, pulsing badges (Rule 14).
  14. [ ] Pure vector SVGs / custom code graphics over plain emojis (Rule 15).
  15. [ ] Direct 1:1 script-to-visual physical mechanism mapping (Rule 16).
  16. [ ] Interactive community poll ticker & FinTech outro architecture (Rule 17).
  17. [ ] Deep navy/slate glassmorphism with top laser accent lines & telemetry tags (Rule 18).
  18. [ ] Real Human Presenter Anchor in Scene 1 & Abstract Rule Fallback (Rule 19).
  19. [ ] Mandatory Hybrid Master Plan artifact formulated & verified before execution (Rule 20).
- **THE LOOP**: If ANY of the above checks fail or show visual/audio defects:
  - **DO NOT deliver the video.**
  - **Loop back immediately**: Refactor code / update JSON / fetch correct b-roll -> re-render MP4 -> re-run Rule 10 Verification.
  - **Repeat the loop continuously** until the video passes 100% of all rules. Only deliver when certified viral-ready and broadcast-grade.

### 11. High-CTR Cover Thumbnail Guarantee (Zero Blank/White Frame 0)

- **Never Upload with Blank Cover**: Instagram defaults to Frame 0 which is often dark, blurred, or plain white. This kills feed CTR.
- **Custom Rendered Cover Image**: Always extract or render a high-impact cover frame (`out/<slug>-cover.jpg`) at 1-2 seconds with the big bold hook headline, neon badge, and dark cinematic background.
- **Automated Cover Upload in Browser**: In `post-reel-browser.mjs`, always upload the custom cover image file explicitly AND seek the video scrubber to 20% mark as fallback so Instagram feed always shows a visually striking cover.

### 12. Viral Algorithmic Hashtags & SEO-Engineered Caption

- **High-Reach Hashtag Mix**: Every post MUST include a strategic 3-tier hashtag stack:
  1. _Broad Mega Reach (1M+)_: `#sharemarket #stockmarketindia #nifty50 #investing #business`
  2. _Niche Topic Targeted (100k-500k)_: `#ipo #anthropic #claudeai #techwithgenz #stockanalysis`
  3. _Viral Trending Audio/Format_: `#viralreels #reelsindia #fintech #moneytips #wealth`
- **Engaging Caption Hook**: First 2 lines of caption must ask a controversial/curiosity question (e.g. _"Kya aap is \$1.5 Trillion AI Bubble me invest karoge? 👇"_), followed by 3 bullet takeaways and a clear CTA to follow `@techwith.genz`.

### 13. Screen-Dominant Visual Presence & Big Bold UI Elements (User Rule)

- **Large Screen Footprint**: Foreground UI components must NEVER look shrunken, timid, or cramped. Fill the screen space generously (`maxWidth: 960-980px`, occupying 88-94% of horizontal width).
- **Massive Typography & Metrics**: Primary numbers, valuations, prices, and multipliers must be rendered BIG and BOLD (42px to 58px font size with heavy weights 900+).
- **Heavy Contrast & Glowing Borders**: 3-4px solid borders with vibrant glowing neon shadows (`box-shadow: 0 14px 40px rgba(...)`) so elements pop vividly against the moving cinematic video background.

### 14. Rich Bespoke Geometry & Kinetic Animation Engineering (User Rule)

- **Beyond Plain Rectangles**: Never render plain flat boxes. Use modern futuristic geometry:
  - Angled chamfered corners, HUD bracket accents, and layered pill headers.
  - Dynamic dual-meter gauges, circular progress rings, and segmented risk ladders.
  - Floating metric pods with glowing status nodes and colored laser connectors.
- **Rich Kinetic Animations**: Every scene must feature living animations:
  - Spring-interpolated scale & slide entrances (`damping: 12, stiffness: 140`).
  - Animated number counters ticking from 0 to target value using `interpolate(frame, ...)`.
  - Sinusoidal breathing pulses on danger/warning badges (`Math.sin(frame * 0.2)`).
  - Shimmering gradient flows and kinetic status indicators.

### 15. Pure Vector/SVG Graphic Engineering (Zero Raw Text Emojis as Primary Visuals)

- **No Reliance on Flat Text Emojis**: Plain Unicode emojis (🏠, ❄️, 🚜, 💰, 💣) look amateurish and render inconsistently across platforms.
- **Bespoke Code-Driven Vector Graphics**: All primary mechanism icons must be custom-coded React SVGs or styled Lucide vectors with neon drop shadows:
  - Example (AC & Electricity): Custom SVG air conditioner with sine-wave cool breeze (`acBreezeWave`) + blinking green LED.
  - Example (Power Grid): High-voltage laser conduit line with moving charge packets (`(frame * 14) % 180`).
  - Example (Mining & Fleets): Custom excavator silhouette with hydraulic boom arm and treads; customized forklifts and reach trucks.
  - Example (Balance Sheet): Titanium security shield with glowing verified checkmark; holographic vault door with spinning combination wheel (`frame * 1.8 deg`).
  - Example (Client Brands): Authentic vector brand badges (e.g. Zepto pink lightning, Blinkit yellow quick-basket, Amazon orange fulfillment curve).

### 16. Script-Driven Mechanism Visualization (Direct 1:1 Physical Concept Mapping)

- **Visual Math & Financial Logic**: Every core concept spoken in the script must be translated into an **interactive visual mechanism that visually explains the numbers and reality**:
  - _Desh ki 25% power supply spoken_ ➔ Circular SVG radar gauge with animated ticks + 4-bulb visual matrix (1 glowing amber/cyan bulb vs 3 dim bulbs).
  - _SME 10x lot size spoken_ ➔ 10X capital jump scale (₹15,000 retail lot vs ₹1,47,000 SME lot with pulsing shockwave badge).
  - _Thin GMP & heavy debt spoken_ ➔ Sub-zero frozen thermometer meter + extreme Risk-Reward Asymmetry scale (₹1.47L risk vs ₹14k reward).
  - _1-Day Gain vs Long-Term Dividend spoken_ ➔ Dual strategy split (Red HUD "Strict Avoid" vs Green HUD "Solid Compounder").

### 17. Interactive Community Poll Ticker & FinTech Outro Architecture

- **Never Use Flat Static Outros**: The closing CTA scene must look like a high-tech financial terminal.
- **Animated Community Poll Engine**: Include an interactive audience poll with animated voting bars growing dynamically from 0% to the target percentage:
  - Example: `👍 Yes (Long-Term Dividend Play): 68%` vs `👎 No (Avoid Poor Gain): 32%`.
  - Example: `⚠️ Apply Karunga (Risk Seeker): 18%` vs `🛡️ Avoid (Capital Safe): 82%`.
- **Glowing Cyber Follow HUD**: Sleek `@techwith.genz` branding with pulsing neon radar circle and bold action button.

### 18. Atmospheric Deep Navy/Slate Glassmorphism & Top Laser Accent Lines

- Foreground cards must use deep obsidian/slate glassmorphism (`backgroundColor: "rgba(10, 15, 30, 0.96)"`) to ensure 100% text legibility over any video lighting.
- Every major HUD container must feature a **top laser accent line** with a vibrant multi-color gradient (e.g. `linear-gradient(90deg, #06b6d4, #f59e0b, #10b981)`).
- Include high-tech HUD telemetry tags on top of containers: `[ LIVE TELEMETRY // STATUS ]`, `[ 24x7 THERMAL SUPPLY ]`, `[ CRITICAL VALUE PROPOSITION ]`.

### 19. Real Human Presenter Anchor & Abstract Fallback Protocol (User Rule)

- **Scene 1 Opening Hook (Mandatory Human Presence)**: Every video MUST start with the **Real Human Presenter Anchor** speaking to camera with active hand gestures (`public/broll/presenter/presenter_hook_speaking.mp4`). This creates instant human connection, stops the scroll, and provides high personal authority.
- **Abstract / Rule / Disclaimer Fallback**: When a scene covers abstract rules, mathematical formulas, or investment caveats where direct physical footage is unavailable (e.g., SME 30% GMP rule, tax rules, portfolio ratios), **NEVER show generic or irrelevant stock clips**. Instead, use the Real Human Presenter video (`public/broll/presenter/presenter_rule_explaining.mp4` or `presenter_summary_talk.mp4`) so the viewer perceives the creator as directly explaining the script.
- **Presenter Assets Registry**:
  - `public/broll/presenter/presenter_hook_speaking.mp4` (Scene 1 Opening Hook, 10s)
  - `public/broll/presenter/presenter_rule_explaining.mp4` (Rule / Abstract Fallback, 10s)
  - `public/broll/presenter/presenter_summary_talk.mp4` (Summary / Takeaways / Outro, 10s)

### 20. Mandatory Hybrid Master Plan Before Execution (The Iron Law)

- **Zero Blind Coding**: For EVERY single new video or script provided by the user, **NEVER immediately start writing Remotion code, guessing scene durations, or rendering**.
- **Mandatory Master Plan Artifact First**: Formulate and publish a comprehensive **Hybrid Master Plan** (`<slug>_hybrid_master_plan.md`) in the artifact directory detailing:
  1. Spoken Financial Mechanism & 1:1 Physical Concept Mapping (Rule 16).
  2. Scene-by-Scene Visual Layer Breakdown: Scene 1 Presenter Anchor + Scenes 2-4 Micro-Targeted B-Roll + Scene 5 Fallback/Terminal (Rules 1, 2, 19).
  3. Bespoke React Vector SVG Design & Metric Layout (Rules 13, 14, 15).
  4. Whisper Millisecond Voiceover Synchronization Plan (Rule 9).
  5. Interactive Community Poll & FinTech Outro Architecture (Rule 17).
- Only after the Master Plan is established and aligned may production code and rendering proceed.

---

### 21. Reference-Style Hybrid Reels (Default Look — Overrides Dark/B-Roll Rules)

- **Default theme = `"refstyle"`** (light sage-grey background `#C0CDC9 -> #E2E6E0 -> #CCD5D0`, cream paper `#ECE5D1` tilted caption card, pastel sticky tags, clean 3D-ish vector objects, animated SVG charts). See [HYBRID_PLAN.md](reels/_style/HYBRID_PLAN.md) sections 3-4.
- **Do NOT use** B-roll (`yt-dlp`), presenter/avatar, dark navy cards, or one-off bespoke React scenes unless the user explicitly asks (`broll.enabled` / `avatar.enabled` default `false`). Missing visuals => add a reusable component to `src/theme/refstyle/`, never inline one-offs.
- **Order of work**: master plan (table in sec. 5) -> voiceover + whisper `words.json` -> `node scripts/snap-timing.mjs <slug>` -> `reel.json` (word-anchored) -> `validate` -> `render` -> frame audit (max 4 loops) -> upload.
- Every on-screen element must be anchored to a spoken word (`at.word`) so visuals land with the voice, with an initial element near scene start so zero frames feel empty.
- Use only numbers and facts that appear in the script. Never invent figures.
- Captions: Hinglish (Roman), max 8 words, one per scene (two sequential allowed in CTA), in tone colour. Caption centre `y=1515px` at `1080x1920`, `>=260px` bottom safe zone.
- Voiceover text must not contain `@` or `.`; closing line says `techwith genz`. On-screen handle is `@techwith.genz`.
- Max 6 elements per scene, 7-10 scenes per reel, hard cuts between scenes.
- Last scene must contain a poll/comment prompt and the follow CTA (`FollowButton` + `Cursor`).
- Never declare done before looking at extracted frames (`fps=1/3` plus `start+1.5s` and `end-0.2s` per scene).

---

### 22. Mandatory Hinglish Voice & MP3 Mastering Protocol (Supersedes Legacy Whisper for Hinglish)

Every MP3 voiceover generated for `@techwith.genz` reels (`node scripts/generate-voice.mjs <slug> --force`) MUST follow this exact verified standard:

1. **Default Voice (`en-in-commercial-1`)**:
   - Always use `gemini-3.8-flash-tts` with **`"en-in-commercial-1"`** (`meta.voice: "en-in-commercial-1"`, `meta.voiceSpeed: 1.0`), which is the default when `GEMINI_API_KEY` is configured. Never switch to Sarvam/Edge/generic voices unless explicitly requested via `--voice=...`.
2. **Script Fidelity & Phonetic Handle Rule**:
   - Store clean Roman Hinglish in `voiceover.text` (`reel.json`) with **zero `@` or `.`** and closing handle **`techwith genz!`** (`normalizeHinglishPhonetics` keeps financial units/acronyms natural).
3. **LLM Delivery Engineering (`prepareGeminiDeliveryBeats`)**:
   - Run the resilient Flash pre-pass (`callGeminiWithModelFallback`: `gemini-3.6-flash` → `gemini-3.5-flash-lite` → `gemini-3.8-flash` with `503/429` retry) to split `voiceover.text` into 5–8 beats:
     - Convert conversational Hindi grammar/verbs to **Devanagari**, keep English nouns, acronyms (`PAN`, `IPO`, `SEBI`, `Demat`, `HNI`, `QIB`, `NII`), numbers, and `techwith genz` in **Latin script**.
     - Preserve words **1:1 verbatim** (validated `0.78x–1.25x` word count check, no filler words, no `@`/`.`).
     - Apply selective **ALL-CAPS** on 1–2 punch words per beat, max `2–3` `<short pause>` tags before big pivots/CTAs, and per-beat `speech_metadata.style` cues.
4. **Single Continuous Synthesis Call (`24 kHz` WAV)**:
   - Synthesize ALL beats in **one continuous `gemini-3.8-flash-tts` Interactions request** (`response_format: { type: "audio", mime_type: "audio/wav", sample_rate: 24000 }`)—never stitch separate sentence MP3s with `adelay` in continuous Hinglish mode.
5. **Conservative Silence Tightening (`tightenSilenceGaps`)**:
   - Use `silencedetect=noise=-38dB:d=0.35` and clamp ONLY long internal pauses (`> 0.36s`) down to `~0.16s` breathing gaps (`0.08s` safety tails on both sides so consonants and natural flow are never clipped). Do NOT add unrequested `atempo` speedups or aggressive `<0.25s` cutting.
6. **Broadcast Studio EQ & 2-Pass `-14 LUFS` Mastering (`masterBroadcastClean14`)**:
   - Encode mono `44100 Hz`, `192 kbps` MP3 using the exact verified filter chain:
     - `highpass=f=80`
     - `equalizer=f=160:width_type=o:width=1.4:g=1.8` (chest warmth)
     - `equalizer=f=3200:width_type=o:width=1.4:g=1.5` (articulation clarity)
     - `equalizer=f=6500:width_type=o:width=0.9:g=-3.0` (gentle de-esser notch)
     - `compand=attacks=0.02:decays=0.22:points=-80/-80|-45/-30|-20/-15|0/-10:soft-knee=6`
     - 2-pass `loudnorm=I=-14:TP=-1.0:LRA=11` (`linear=true` using pass-1 measurements).
   - Do NOT add `aexciter` artificial air boost or `deesser` / de-box EQ shifts unless explicitly requested.
7. **Audio-Locked Hinglish Alignment (`alignWordsWithGeminiTranscribe`)**:
   - Transcribe the final `voice.mp3` with `gemini-3.5-transcribe` (`verbatim`, `timestamp_granularities: ["word"]`, `language_codes: ["hi-IN", "en-IN"]`) and map every canonical Roman token onto acoustic `word_info` offsets via `callGeminiWithModelFallback` (`1:1` direct ASR fallback + monotonic bounds & interpolation), writing identical synced `voice.mp3` and `words.json` into both `reels/<slug>/` and `public/reels/<slug>/`.
8. **Mandatory Pre-Render Audio Verification Gate**:
   - Before running `snap-timing.mjs` and rendering:
     1. Confirm `ffprobe` duration + `ebur128` loudness (`I ≈ -14.0` to `-14.9 LUFS`, True Peak `<= -1.0 dBFS`).
     2. Confirm `words.json` has `nonMono === 0`, `badBounds === 0`, and 100% Roman token match.
     3. Listen directly to `voice.mp3` via `read_file` to verify crisp Indian acronyms (`SEBI`, `PAN`, `Demat`, `HNI`, `techwith genz!`) and smooth natural cadence.

---

### 23. Pre-Made MP3 & Rich-Component RefStyle Production Standard (Zero Background Videos) [USER MANDATE]

Whenever the user provides a pre-made `voice.mp3` path (or requests a new `@techwith.genz` reel under the default non-video look), ALWAYS strictly follow these mandatory rules:

1. **Pre-Made MP3 Reuse & Audio Integrity**:
   - **Never overwrite or re-synthesize** a user-supplied `voice.mp3` (e.g., `public/reels/<slug>/voice.mp3`). Sync `reels/<slug>/voice.mp3` and `public/reels/<slug>/voice.mp3`.
   - Listen directly to the supplied `voice.mp3` (`read_file`) and inspect its `words.json` timestamps (`public/reels/<slug>/words.json`). Only run alignment/transcription if `words.json` does not exist yet.
   - Ensure `voiceover.text` in `reel.json` matches the actual spoken words in `voice.mp3` / `words.json` cleanly (zero `@` or `.`, closing `techwith genz`).
2. **Strict Pure RefStyle Aesthetic (`broll.enabled: false`, `avatar.enabled: false`, Zero Images/Videos)**:
   - **Do NOT put background videos OR generated/raster images** in reels unless explicitly requested. Keep the pure clean `refstyle` light sage-grey gradient background (`theme: "refstyle"`, `#C0CDC9 -> #E2E6E0 -> #CCD5D0`) shown to be most aesthetic.
3. **Pure Vector Components Only & Per-Video Bespoke Vector Components ("Jayda se Jayda Components" Standard)**:
   - Avoid sparse scenes with only 1–2 tags AND avoid raster picture boxes. Every scene MUST combine **4 to 6 rich, pure-vector `refstyle` components** from `src/theme/refstyle/` (`StickyTag`, `PriceCard`, `ChartCard` + `LineChart`, `PieBar3D`, `GaugeMeter`, `OrderBookTower`, `ClientGrid`, `CompareRows`, `WarningSign`, `Stamp`, `HeroGlyph`, `Arrow`, `Coin` / `CoinFlow`, `Icon`, plus `FollowButton` + `Cursor` on CTA).
   - **Build New Topic-Compatible Components for Each Video**: Whenever a video's scenes have unique financial or operational concepts, create new reusable pure-vector components inside `src/theme/refstyle/` (exported via `index.ts`, wired in `RefSceneRenderer.tsx`, bbox-registered in `validate-reel.mjs`) so every reel looks bespoke, fresh, and crystal clear even on mute.
4. **Word-Anchored Pipeline Verification**:
   - Master Plan artifact (`<slug>_hybrid_master_plan.md`) -> word-anchored `reel.json` -> `node scripts/snap-timing.mjs <slug>` -> `node scripts/validate-reel.mjs <slug>` -> `node scripts/render-reel.mjs <slug>` -> Rule 10 frame audit (`fps=1/3`) -> zero clipping/overlap confirmed before delivery.

---

## 🛠️ Step-by-Step Production Protocol

```bash
# 0. Formulate and publish the Hybrid Master Plan Artifact (<slug>_hybrid_master_plan.md)
# Ensure Scene 1 Presenter Anchor, topic b-roll, and bespoke SVG mechanisms are mapped.

# 1. Download topic-specific cinematic b-roll (trading, stocks, economy)
/opt/homebrew/bin/yt-dlp "ytsearch1:<market topic> cinematic 4k slow motion" \
  -f "bestvideo[height<=720][ext=mp4]" -o "public/broll/<name>.%(ext)s" \
  --download-sections "*0-10" --force-overwrites --no-playlist

# 2. Build bespoke UI components tailored to topic mechanism
# src/scenes/...

# 3. Build reel JSON with exact scene alignment & schema
# reels/<slug>/reel.json
# Ensure Scene 1 uses "broll/presenter/presenter_hook_speaking.mp4"

# 4. Generate voiceover (Gemini 3.8 TTS en-in-commercial-1 + 2-pass -14 LUFS + Gemini 3.5 Transcribe)
node scripts/generate-voice.mjs <slug> --force && node scripts/snap-timing.mjs <slug>

# 5. Validate schema and timing
node scripts/validate-reel.mjs <slug>

# 6. Render broadcast MP4
node scripts/render-reel.mjs <slug>

# 7. EXECUTE RULE 10: Verification Audit & Auto-Improvement Loop
ffmpeg -y -i out/<slug>.mp4 -vf "fps=1/3" /tmp/review_frames/frame_%02d.jpg
# Inspect all extracted frames against all 20 rules. If ANY check fails -> Fix code/JSON -> Re-render -> Re-verify.
# Loop until 100% of rules pass!

# 8. Publish to Instagram (when user requests)
node scripts/post-reel-browser.mjs out/<slug>.mp4 "<Caption with Hashtags>"
```

---

## 🎬 PART B: VIRALPOD PRODUCTION & COMPLIANCE RULES (`@viralpod.in`)

This repository also houses **`clip-engine/`**, a dedicated, isolated curation and clipping engine for **`@viralpod.in`** (Gaming, GTA 6, Reality TV, Bigg Boss, Podcasts, and Indian Pop-Culture).

### The 10 Mandatory ViralPod Rules:

1. **Transformative 40/60 Split-Screen Meta Layout (`--layout split4060` - 77% Screen Fill)**:
   - Zero raw reuploads.
   - _Top Padding Buffer (0-160px) [USER MANDATE]_: Clean 160px dark padding giving maximum breathing room for UI headers.
   - _Top 40% (160-800px, 640px height)_: Streamer webcam cropped tightly (2.8x face width) with 60px side vignette. Clean and unobstructed (zero text over the streamer's head).
   - _Middle Text Banner (800-920px, 120px height) [USER MANDATE]_: Solid dark middle bar with **Simple Crisp White Text, ZERO SHADOW, ZERO NEON GLOW** (`fill=(255, 255, 255)`). Clean typography positioned in the exact middle of the reel between webcam and gameplay.
   - _Bottom 60% (920-1640px, 720px height) [USER MANDATE - 10% ZOOM]_: **10% Zoomed 1080x720 Gameplay** to eliminate dead black voids below the video and fill 75%–80% of screen. Zero character or action cut-offs!
   - _Lower-Third Subtitles (1640-1920px, 280px height)_: Kinetic karaoke subtitles in pop yellow (`#FFE500`) with zero gameplay collision + single clean attribution pill at `y = 1840px` (zero duplicate pills).
   - _Outro Retention Card (Last 2.8s)_: Interactive community poll (`GTA 6 WORTH THE 12-YEAR WAIT? 👇`) + follow button (`FOLLOW @viralpod.in`).
1. **Optimal 30–55s Climax Window**: Start 3–5s before the reaction/punchline moment; cut within 2s after climax.
1. **Mandatory Copyright Armor in Caption**:
   - Creator credit: `🎥 Video Credit: Original gameplay/stream belongs to @[creator_handle]`
   - Fair use notice: `⚖️ Fair Use Notice: Content curated for entertainment, reaction & commentary purposes.`
   - 1-Hour takedown promise: `📩 DM for credit or removal. Prompt removal guaranteed within 1 hour!`
1. **Creator Tagging Protocol**: Always tag the creator's official Instagram handle in upload metadata.
1. **Strict Source Safety Tiering**:
   - Tier 1 & 2: Independent YouTubers, Streamers, Podcasters (🟢 95% SAFE).
   - Tier 3: Reality TV (Bigg Boss, Shark Tank) (🟡 Max 35s, masked watermarks).
   - Tier 4: Live Cricket / IPL, Full Bollywood Songs, OTT Movies (🔴 FORBIDDEN - Automated Strike Risk).
1. **High-CTR Custom Cover Guarantee**: Always extract custom cover at 1.5s with bold readable typography and upload it explicitly in Instagram publishing.
1. **Immediate 1-Hour Removal Guarantee**: If any creator/agency DMs to remove a clip, delete permanently within 1 hour with zero argument.
1. **Mandatory Post-Render Video Review & Auto-Fix Quality Loop (The Iron Gate)**:
   - **Immediately upon render completion**: Extract 5s interval review frames (`ffmpeg -y -i out.mp4 -vf "fps=1/5" /tmp/review/frame_%02d.jpg`) AND open video in desktop player (`open out.mp4`).
   - Audit: (1) Character 100% un-cropped in bottom gameplay; (2) Facecam tightly framed with zero background leak; (3) Subtitles completely in lower-third black zone; (4) Outro poll and CTA active in last 2.8s; (5) Audio broadcast normalized (-14 LUFS).
   - **THE AUTO-FIX LOOP**: If ANY defect, cut-off, or collision is detected -> **DO NOT POST** -> Refactor code/crops -> Re-render -> Re-audit -> Only publish when certified 100% flawless!
1. **Strict Operating Window & 4-Reel Daily Cadence (12:00 PM – 8:20 PM IST)**:
   - System is **ONLY ACTIVE between 12:00 PM and 8:20 PM IST** (100% dormant from 8:20 PM to 12:00 PM next day).
   - Daily 4-Reels Distribution:
     - Reel 1: `12:30 PM IST` (Lunch Peak)
     - Reel 2: `03:15 PM IST` (Afternoon Break)
     - Reel 3: `05:45 PM IST` (Evening Commute Peak)
     - Reel 4: `07:50 PM IST` (Prime Pre-Dinner Binge Window)
   - Daily Account Audit & Performance Scrape: Runs at `08:10 PM IST` right before the 8:20 PM cutoff.
1. **Curated "OG / GOAT" Meme Stinger Cutaways (`--meme-insert`)**:
   - Trigger 1.2s–1.8s iconic meme reaction cutaways at climax/glitch timestamps (`clip-engine/assets/memes/`): CJ "here we go again", FlightReacts scream, IShowSpeed serious/bark, GTA Wasted screen.
   - Spliced seamlessly into the top 40% window to lock viewer retention and eliminate drop-off.
1. **Multi-Game Peak Gameplay & Streamer Moments Mandate (Beyond GTA: Minecraft, Horror, Simulators & Story Games) [USER MANDATE]**:
   - **Expanded Game Diversity**: Content is not restricted to GTA alone. Diverse viral games from top creators are actively curated:
     - _Minecraft Epic Moments & Fails_: Warden scares, Wither/Ender Dragon battles, hilarious deaths, redstone traps.
     - _Horror Games & Jumpscares_: Fears to Fathom, Poppy Playtime, Granny, Resident Evil, Resident horror indie games with peak streamer screams.
     - _Simulator & Comedy Games_: Internet Cafe Simulator, Ranch Sim, Supermarket Sim, funny NPC glitches.
     - _AAA Story Games & RPGs_: Spider-Man, God of War, Hitman, RDR2 crazy action and fails.
     - _GTA Universe Gameplay_: Stunts, high-speed chases, modded races, funny roleplay.
   - Every reel MUST showcase **active playable video game action in the bottom 60%** with genuine streamer excitement/reaction in top 40%!
1. **Zero Duplicate & Re-Upload Mandate (100% Unique & Fresh Content Every Reel) [USER MANDATE]**:
   - Strictly FORBIDDEN to re-upload, re-queue, or re-render previously published clips or video moments. Every single reel MUST be completely fresh, unseen, and unique.
   - Maintain `clip-engine/data/posted_history.json` as the single source of truth for all historical Instagram posts on `@viralpod.in`.
   - Before scouting, rendering, or queuing, cross-check against `posted_history.json` and automatically block any duplicated video IDs or timestamps.

---

### 24. Baked-In Frame 0–3 Cover Thumbnail Standard (All Future Reels) [USER MANDATE]

- **Bake Cover Into Frame 0–3 (`0.13s`)**: Do NOT generate or carry a separate `-cover.jpg` thumbnail file. Instead, set `"coverIntro": true` in `meta` so `Reel.tsx` renders the `CoverThumbnail` at **Frame 0–3 (`0.13s`)** directly inside the MP4 — zero impact on audio/viewing flow, and Instagram/YouTube Shorts automatically extract it as the cover.
- **Data-Packed Hero-Title Cover**: Every future reel MUST populate `meta.coverHeroTitle` (the IPO/topic name in **large, bold, highlighted uppercase letters** in the center), `meta.coverBadge`, `meta.coverAlert`, and `meta.coverFooter` (no generic `"Important Investing Rule"` placeholders).
- **Vary Style & Position Per Reel**: Adapt highlight colors, badge placement, tilt, and visual hierarchy per topic so every reel's opening cover frame looks fresh and distinct.

---

### 25. Minimum 30–40 Second Informative Runtime (All Future Reels) [USER MANDATE]

- **Minimum Duration**: Every future reel MUST be **at least 30–40 seconds** long (~90–125 spoken words) so the viewer gets genuine, actionable information and context — never rush a reel into 18–22 seconds.

---

### 26. Universal Multi-Platform & SEBI-Safe Production Standard (IG + FB + YT Shorts) [USER MANDATE]

Every reel is made **ONCE** and published **UNCHANGED** on Instagram, Facebook, and YouTube Shorts (same `.mp4`, same `social.json`). Never create per-platform variants.

1. **One Universal Video (`9:16`, `1080x1920`, `30fps`, `H.264 + AAC`, `20–35s`)**:
   - **Brand Text**: Always `"Tech With GenZ"` (no `@handle`, no platform name, no `"follow on Instagram/YouTube"`). Top watermark = `"Tech With GenZ"`, `FollowButton` = `"Follow Tech With GenZ"`.
   - **Allowed CTAs**: `"Ye checklist apne dost ko bhejo"`, `"Aap kaunsa IPO explain karwana chahte ho? Comment karo"`. No `"link in bio"`, `"subscribe"`, or `"like and follow on IG"`.
   - **Safe Canvas**: Keep all captions and text inside `y = 270..1250`.
   - **Last 1.5s Disclaimer**: Small, readable on-screen line: `"Sirf educational. SEBI-registered adviser nahi. Investment advice nahi."`
   - **Source Line**: Every number on screen must carry a source line at least once (e.g., `"Source: RHP / NSE, [date]"`). Never show unverified numbers.

2. **SEBI-Safe Content (Education Only — Never Advice)**:
   - **BANNED** in voiceover, on-screen text, caption, title, hashtags, comments, filenames:
     - `apply karo`, `mat karo apply`, `avoid`, `subscribe karo` (as advice), `buy`, `sell`, `hold`, `invest karo`, `target`, `listing gain pakka`, `double`, `multibagger`, `guaranteed`, `sure shot`, `safe IPO`, `best IPO`, `jackpot`, `"yeh IPO accha/bura hai"`, any verdict stamp (`AVOID` / `APPLY` / `BUY` / `SKIP`).
     - GMP as a promise (`"GMP 80 hai, profit pakka"`). GMP may appear ONLY as: `"GMP ek unofficial grey-market number hai, iski koi guarantee nahi"` and never as a reason to act.
     - Price/listing/return predictions, past-performance claims, affiliate/broker/demat links, referral codes, or attacking individuals.
   - **REQUIRED REPLACEMENTS**:
     - `"AVOID" / "APPLY"` pill ➔ `"RED FLAG" / "CHECKPOINT"` (fact + why it matters).
     - Verdict card ➔ `"Checklist result: 2 of 3 checkpoints mein dikkat dikhi"` + `"Decision aapka, research aapki."`
     - `"Apply karo?"` ➔ `"Apply karne se pehle ye 3 cheezein khud check karo."`
     - `"Send to dost jo apply karta hai"` ➔ `"Ye checklist ek dost ko bhejo."`

3. **One Packaging File (`reels/<slug>/social.json`)**:
   - Output `reels/<slug>/social.json` with exact fields: `title` (`<= 100` chars, no banned words), `caption` (2–3 short Hinglish lines: hook, 2 facts, 1 question), `disclaimer`, `source_line`, `hashtags` (max 5, same everywhere), `pinned_comment`. No `@handles` or platform names inside `caption`.

4. **Pre-Render & Post-Render Self-Check Gate**:
   - Scan `voiceover.text`, all on-screen strings in `reel.json`, and `social.json` for BANNED words and `@handles`.
   - Confirm last-frame disclaimer + source line exist, `title <= 100` chars, `<= 5` hashtags.
   - Run `node scripts/validate-reel.mjs reels/<slug>/reel.json`, render MP4, then run `node scripts/lint-video.mjs out/<slug>.mp4`. Report PASS/FAIL for each check before delivering.

---

### 27. Lead Publisher & Scheduler Protocol (`publisher/PUBLISHING_RULES.md`) [USER MANDATE]

- Whenever the user asks to publish or schedule reels on YouTube (or prepare them for Instagram/Facebook), the Agent acts as Lead Publisher and follows [publisher/PUBLISHING_RULES.md](publisher/PUBLISHING_RULES.md): SEBI-safe `lint.mjs` check, `containsSyntheticMedia: true`, custom thumbnail (`thumbnails.set`), topic-based playlist (`playlistItems.insert`), first comment (`commentThreads.insert`), and IST `publishAt` scheduling via `publisher/`.

/Users/5exceptionsdev/Development/PU/status-saver-pro/remotion-reel/out/airplane-lightning-v35-dynamic.mp4

/Users/5exceptionsdev/Development/PU/status-saver-pro/remotion-reel/out/car-airbag-30ms-v35-clean.mp4

/Users/5exceptionsdev/Development/PU/status-saver-pro/remotion-reel/out/newyear-skyshot-fireworks-v3.mp4

/Users/5exceptionsdev/Development/PU/status-saver-pro/remotion-reel/out/petrol-pump-v3-cinema-hybrid.mp4

/Users/5exceptionsdev/Development/PU/status-saver-pro/remotion-reel/out/induction-cooktop-magnetic-science.mp4

/Users/5exceptionsdev/Development/PU/status-saver-pro/remotion-reel/out/demo1-hybrid-cinema-3d.mp4

/Users/5exceptionsdev/Development/PU/status-saver-pro/remotion-reel/out/electric-geyser-thermostat-science (1).mp4
