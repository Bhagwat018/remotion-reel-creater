# 📜 VIRALPOD MASTER PRODUCTION & COMPLIANCE RULES (`@viralpod.in`)

> **The Official Operating Standard for Curation, Transformation, Copyright Protection & Automated Publishing**

---

## ⚡ THE 8 UNIVERSAL RULES OF VIRALPOD (`@viralpod.in`)

Every single clip generated and published by `clip-engine` MUST strictly follow and be validated against these 8 universal rules:

---

### RULE 1: Mandatory Transformative Framing & Multi-Layout Architecture (Zero Raw Reuploads)

- **Zero Raw Uploads**: Never re-upload unedited horizontal or raw screen clips. Raw clips trigger Instagram's automated video hashing/Content-ID bots within minutes.
- **Strict 1080 × 1920 (9:16) Canvas with 4 Layout Modes**:
  1. **The 40/60 Split Meta Layout (`--layout split4060`) [THE TYRONE & EXPLOSIVE VIRAL STANDARD - SCREEN-DOMINANT 77% FILL]**:
     - _Top Padding Buffer (0 – 160px) [USER MANDATE]_: Clean 160px dark buffer providing maximum breathing room for phone status bar / Instagram UI overlays.
     - _Top 40% (160 – 800px, 640px height)_: Streamer Facecam cropped tightly via OpenCV YuNet deep learning (`2.8x` face width, 44% headroom), zoomed and centered with 60px side feathering so the streamer's reaction and eye contact lock in the viewer. Clean and unobstructed (zero text over the streamer's head).
     - _Middle Text Banner (800 – 920px, 120px height) [USER MANDATE]_: Solid dark middle bar with **Simple Crisp White Text, ZERO SHADOW, ZERO NEON GLOW** (`fill=(255, 255, 255)`). Clean and minimalist typography positioned in the exact middle of the reel between the webcam and gameplay.
     - _Bottom 60% Gameplay (920 – 1640px, 720px height) [USER MANDATE - 10% ZOOM]_: **10% Zoomed 1080 × 720 Action Footage**. Eliminates the dead black void below the video and fills 75%–80% of the screen with active visual content! Center action, characters, crosshairs, and minimap remain 100% visible!
     - _Lower-Third Subtitle Zone (1640 – 1920px, 280px height)_: Deep inky black zone. Kinetic Karaoke Subtitles (pop yellow `#FFE500`, heavy black stroke) placed in the lower third with zero gameplay collision + single clean attribution pill at `y = 1840px` (zero duplicate pills).
     - _Animated Outro Retention Card (Last 2.8s)_: Topic discussion poll (`GTA 6 WORTH THE 12-YEAR WAIT? 👇`) + follow button (`🔥 FOLLOW @viralpod.in FOR DAILY BANGERS`).
  1. **Split-Screen Meta Layout (`--layout split`) [CLASSIC 3-TIER]**:
     - Top Header (0-220px) + Facecam (220-930px) + Laser (932px) + Gameplay (938-1546px) + Subtitles/Outro (1546-1920px).
  1. **Classic 3-Zone Letterbox (`--layout black`)**:
     - _Top Zone (0 – 490px)_: Black header (White Creator + Neon Hook).
     - _Center Zone_: Centered 16:9 gameplay footage.
     - _Bottom Zone (1430 – 1920px)_: Dark matte footer with attribution pill and subtitles.
  1. **Cinematic Blur (`--layout blur`)**:
     - Blurred moving video background + sharpened 16:9 center video.

---

### RULE 2: Optimal Climax Window (30s – 55s Max)

- **Attention Span Lock**: Clips must never exceed 60 seconds. The sweet spot for viral retention and loop rate is **35 to 48 seconds**.
- **Context-Before-Climax**: The clip must start **3 to 5 seconds BEFORE** the screaming, laughing, or surprise moment so the viewer understands the context.
- **Punchline Exit**: The clip must cut within **2 seconds after the reaction climax** to maximize completion rate and re-watch loops.

---

### RULE 3: Mandatory Copyright Armor & Caption Compliance

Every single post description on Instagram and YouTube Shorts MUST include the 4-part legal armor:

```text
[CREATOR NAME] Insane Reaction On [TOPIC]! 😱💀

Dekho [CREATOR NAME] ka reaction jab ye scene samne aaya! 👇 Drop your thoughts in comments!

🎥 Video Credit: Original gameplay/stream belongs to @[creator_handle] (YouTube: [Channel Name]).
⚖️ Fair Use Notice: Content curated for entertainment, reaction & commentary purposes.
📩 DM for credit or removal. Prompt removal guaranteed within 1 hour!
.
.
.
#viral #reels #explore #trending #[creator_tag] #[topic_tag] #viralpod
```

---

### RULE 4: Creator Tagging & Collab Protocol

- During automated or manual posting, **always tag the creator's official Instagram handle** in the reel upload metadata.
- Tagging creators respects fair use, demonstrates transparency, and opens the door for creators to repost or like the reel on their stories (which can bring 20k–50k instant followers).

---

### RULE 5: Source Safety Tiering (Zero Tolerance for Bot-Heavy Media)

| Tier                   | Category / Sources                                                                                                             | Safety Status             | Action Rule                                                                               |
| :--------------------- | :----------------------------------------------------------------------------------------------------------------------------- | :------------------------ | :---------------------------------------------------------------------------------------- |
| **Tier 1 (Safe)**      | Independent YouTubers & Streamers (CarryMinati, Techno Gamerz, Samay Raina, Tanmay Bhat, Total Gaming, Mortal, Kai Cenat, xQc) | 🟢 **95% SAFE**           | **PRIMARY FOCUS**. Independent creators love clipping channels for free distribution.     |
| **Tier 2 (Safe)**      | Independent Podcasters & Interview Shows (BeerBiceps, Raj Shamani, RealHit, Men of Culture, Dostcast)                          | 🟢 **95% SAFE**           | **HIGH VALUE**. Deep conversations and savage quotes drive heavy saves & shares.          |
| **Tier 3 (Caution)**   | TV Reality Shows & Talent Shows (Bigg Boss, Shark Tank India, India's Got Latent)                                              | 🟡 **MEDIUM RISK**        | Max 35s clips. Crop or mask TV broadcaster logos. Always add transformative headers.      |
| **Tier 4 (Forbidden)** | Live Cricket / IPL / BCCI, Full Bollywood Songs (T-Series, Zee), Full OTT Series / Movies (Netflix, Prime)                     | 🔴 **STRICTLY FORBIDDEN** | **NEVER TOUCH**. Broadcasters use automated takedown bots that strike accounts instantly. |

---

### RULE 6: High-CTR Custom Cover Thumbnail Guarantee (Zero Blank Frames)

- **Never rely on Instagram's Frame 0**: Frame 0 is often dark, blurred, or awkward, killing feed CTR.
- **High-Impact Cover Extraction**: Always extract a custom cover frame at **1.5 seconds** (`output/<video_id>-cover.jpg`) featuring the creator's peak facial expression and the glowing header text.
- In `post_reel_viralpod.mjs`, the custom cover image file is uploaded explicitly during the Instagram publishing sequence.

---

### RULE 7: Immediate Removal & Zero-Argument Protocol

- If a creator, their management, or a production house sends a DM or email requesting a clip to be removed:
  - **Action**: Do NOT argue, dispute, or delay.
  - **Timeline**: Delete the reel **permanently within 1 hour**.
  - **Reply**: Send a polite response: _"Done! The clip has been completely removed. Thank you for letting us know."_
  - This 1-hour removal promise is why curation pages survive for years without account strikes.

---

### RULE 8: Mandatory Post-Render Video Review & Auto-Fix Quality Loop (The Iron Gate)

- **Immediate Review Protocol**: Jaise hi koi bhi video render complete ho, **kabhi bhi directly bina dekhe upload mat karo**.
- **Automated Frame Extraction & Desktop Review Audit**:

  ```bash
  # 1. Extract 5-second interval review frames + key climax timestamps
  mkdir -p /tmp/viralpod_review && /opt/homebrew/opt/ffmpeg-full/bin/ffmpeg -y -i clip-engine/output/<reel>.mp4 -vf "fps=1/5" /tmp/viralpod_review/frame_%02d.jpg

  # 2. Open in macOS native video player for real-time 60fps audio/video playback
  open clip-engine/output/<reel>.mp4
  ```

- **The 7-Point ViralPod Quality Audit**:
  1. [ ] **Character Integrity**: Niche wali 16:9 gameplay me character ya action bilkul cut nahi ho raha (Full uncropped 1080x608).
  2. [ ] **Facecam Isolation**: Top frame me streamer ka chehra center me hai aur side vignette se background game leak nahi ho raha.
  3. [ ] **Subtitle Clearance**: Subtitles `y = 1680px` par hain aur gameplay ya character ke upar collide nahi kar rahe.
  4. [ ] **Retention Outro**: Aakhri 2.8s me interactive poll question aur glowing follow button cleanly appear ho raha hai.
  5. [ ] **Audio Broadcast Normalization**: Audio -14 LUFS standard par hai; streamer screams distort ya crackle nahi kar rahe.
  6. [ ] **Custom Cover Thumbnail**: Frame 1.5s ka custom cover (`<reel>-cover.jpg`) high-CTR typography ke sath generated hai.
  7. [ ] **Rule 3 Copyright Armor**: Caption me Creator Tag (`@[handle]`), Fair Use Notice aur 1-Hour DM Removal guarantee attached hai.
- **THE AUTO-FIX LOOP**: Agar upar ke 7 checks me se **KOI BHI DEFECT ya KAMI dikhti hai**:
  - **KABHI BHI POST NA KAREIN.**
  - **Loop back immediately**: Python crop parameters adjust karo / layout code update karo -> re-render MP4 -> re-extract frames -> re-verify.
  - **Repeat the loop continuously** jab tak reel 100% broadcast-grade aur flaw-free na ho jaye. Post sirf tabhi karo jab saare rules certified pass hon!

---

### RULE 9: Strict Operating Window & 4-Reel Daily Cadence (12:00 PM to 8:20 PM IST)

- **Hard Operational Boundary (12:00 PM – 8:20 PM)**:
  - The system is **ONLY ACTIVE between 12:00 PM and 8:20 PM IST**.
  - All automated activities — stream scouting, rendering, frame review, Instagram publishing, and analytics scraping — must complete strictly within this window.
  - From **8:20 PM to 12:00 PM (Next Day)**, the system remains strictly dormant/offline with zero background CPU/battery drain.
- **Daily 4-Reel High-Engagement Schedule**:
  1. 🥪 **Reel 1 (Lunch Peak)**: `12:30 PM IST` (College/Office lunch break mobile scroll)
  2. ☕ **Reel 2 (Afternoon Break)**: `03:15 PM IST` (Mid-afternoon tea & social scroll)
  3. 🚌 **Reel 3 (Evening Commute)**: `05:45 PM IST` (Prime transit/college exit window)
  4. 🍿 **Reel 4 (Prime Evening)**: `07:50 PM IST` (Pre-dinner binge window before 8:20 PM cutoff)
- **Daily Analytics & Self-Optimizing Audit**:
  - Runs at `08:10 PM IST` (10 minutes before shutdown).
  - Scrapes views, likes, comments of all 4 reels posted today.
  - Logs metrics and self-tunes tomorrow's creator queue.

---

### RULE 10: Curated "OG / GOAT" Meme Stinger Cutaways (`--meme-insert`)

- **Attention Span Lock & Dopamine Reset**: Viewers drop off if visual stimulation remains constant for more than 6 seconds. When a crazy glitch, epic fail, or shocking dialogue occurs, trigger a **1.2s to 1.8s OG Meme Stinger Cutaway**.
- **Local Asset Repository (`clip-engine/assets/memes/`)**:
  - `og_cj_here_we_go.mp4`: CJ "Ah shit, here we go again" (GTA San Andreas) - For recurring fails or retries.
  - `og_gta_wasted.mp4`: GTA "WASTED" screen + bass drop - For character death or catastrophic fails.
  - `og_flight_scream.mp4`: FlightReacts high-pitch scream - For insane visual glitches or physics bugs.
  - `og_speed_serious.mp4`: IShowSpeed "Are you serious right now bro?" - For bizarre NPC dialogue or shocking moments.
  - `og_rock_eyebrow.mp4`: The Rock Eyebrow Raise + Vine Boom - For suspicious or hilarious NPC animations.
- **Top 40% Seamless Takeover**: The meme cutaway takes over the Top 40% window (`y = 0..768`) at the climax timestamp, preserving gameplay context below while delivering maximum comedic punch.

---

### RULE 11: Multi-Game Peak Gameplay & Streamer Moments Mandate (Beyond GTA: Minecraft, Horror, Simulators & Story Games) [USER MANDATE]

- **Expanded Game Diversity**: Content is not restricted to GTA alone. Diverse viral games from top creators are actively curated:
  - *Minecraft Epic Moments & Fails*: Warden scares, Wither/Ender Dragon battles, hilarious deaths, redstone traps.
  - *Horror Games & Jumpscares*: Fears to Fathom, Poppy Playtime, Granny, Resident Evil, indie horror games with peak streamer screams.
  - *Simulator & Comedy Games*: Internet Cafe Simulator, Ranch Sim, Supermarket Sim, funny NPC glitches.
  - *AAA Story Games & RPGs*: Spider-Man, God of War, Hitman, RDR2 crazy action and fails.
  - *GTA Universe Gameplay*: Stunts, high-speed chases, modded races, funny roleplay.
- Every reel MUST showcase **active playable video game action in the bottom 60%** with genuine streamer excitement/reaction in top 40%!

---

### RULE 12: Zero Duplicate & Re-Upload Mandate (100% Unique & Fresh Content Every Reel) [USER MANDATE]

- **Strict Deduplication Mandate**: Never re-upload, re-queue, or re-render previously published clips or video moments. Every single reel published to `@viralpod.in` MUST feature completely fresh, unseen, and unique footage.
- **Persistent Audit Database (`clip-engine/data/posted_history.json`)**:
  - The engine tracks every live Instagram shortcode, YouTube source video ID (`video_id`), hook text, and video file name.
  - Before rendering or publishing, `post_reel_viralpod.mjs` and `schedule_manager.py` cross-reference `posted_history.json`.
  - If a clip or source video has already been posted, the engine **strictly BLOCKS** it and halts duplicate execution.
- **Daily Queue Purity**: Every slot (12:30, 15:15, 17:45, 19:50) must feature a distinct creator or a completely new, unseen stream segment. Zero recycled clips allowed!

---

_VIRALPOD MASTER RULES v3.2 — 100% GTA 6 Exclusive Content & Zero Duplicate Mandate Enforced ✅_
