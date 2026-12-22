# VIRAL REEL GENERATOR (REMOTION + WORD-SYNC)

Build a broadcast-grade `1080x1920`, `30fps` vertical reel in `refstyle` theme (`broll.enabled: false`, `avatar.enabled: false`).

## 1. AUDIO & TIMING (FIRST)
- **Viral Style Clone (Not Copy)**: Analyze the reference URL's hook, pacing, pauses, and scene rhythm (`yt-dlp`), and match that exact energy in `@techwith.genz` original Hinglish voiceover + visuals.
- **Starting Hook Clip (3–5s)**: Trim a 3–5s muted clip from the source URL (`yt-dlp`) and show it in Scene 1 inside a clean frame while `@techwith.genz` voiceover + data cards explain *"Is video ka asli sach kya hai?"*.
- Use `public/reels/<slug>/voice.mp3` and `words.json`.
- Run `node scripts/snap-timing.mjs <slug>` to snap scene `startSec`/`endSec` to sentence pauses. Never guess durations.

## 2. DESIGN & LAYOUT RULES
- **Background MP4 (`background_reels_slot1/`)**: Check `background_reels_slot1/description.md`, pick the best-matching background MP4 for the script, and layer Remotion components over it (`broll.enabled: true` with that chosen MP4, `avatar.enabled: false`).
- **Components & Theme**: Cream paper (`#ECE5D1`) captions, pure vector `src/theme/refstyle/` components (4–6 per scene, 7–10 scenes, hard cuts). Never use raster images or inline one-offs.
- **Safe Zones**: Foreground starts at `y >= 300px` (top-safe) and leaves `>= 260px` bottom-safe. Captions centered at `y=1515px`, max 8 Roman Hinglish words/scene.
- **Typography**: Max 2 font families; `tabular-nums` for counters; `₹` and Latin/Devanagari must render cleanly; no clipped text (headline 56–72px, hero <= 96px, labels 28–34px).
- **Word-Sync & Motion**: Anchor every element to spoken `at.word` (`words.json`). Include initial element near scene start so zero frames feel empty. Use spring entrances & animated counters.
- **Facts**: Use ONLY numbers/facts from the script. Last scene MUST include a poll/comment prompt + `FollowButton` + `Cursor` (`@techwith.genz`).

## 3. VALIDATE, RENDER & AUDIT
1. `node scripts/validate-reel.mjs <slug>` (or project validate script)
2. Render MP4 (`1080x1920`, H.264, 30fps, AAC) to `out/<slug>.mp4` + cover `out/<slug>-cover.jpg`.
3. Extract frames (`ffmpeg -y -i out/<slug>.mp4 -vf "fps=1/3" /tmp/review_frames/frame_%02d.jpg`) and inspect for overlap, clipping, or empty frames. Fix if needed.
4. Register slot: `node scripts/schedule-manager.mjs --add --slug=<slug> --priority=P0|P1|P2 --reason="..." --title="..." --caption="..." --hashtags="..."`

## 4. FINAL REPLY
Return ONLY: `out/<slug>.mp4`, `out/<slug>-cover.jpg`, and the `schedule-manager.mjs` slot summary.
