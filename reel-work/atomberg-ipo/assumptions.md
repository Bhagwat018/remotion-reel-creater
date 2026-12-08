# Assumptions for atomberg-ipo

1. **Isolated Custom Composition**: Built in `src/custom/atomberg-ipo/` and registered as `AtombergIpoReel` in `src/Root.tsx`, without touching any existing reel's visual components.
2. **Duration**: `voice.mp3` is `39.69s` (1191 frames at 30fps). Adding a `0.81s` (24 frames) CTA/loop tail gives `40.50s` = `1215 frames` at 30fps.
3. **Font Pair**: `Space Grotesk` (700) for headings + `DM Sans` (500, 600, 700) for body/captions, loaded via `@remotion/google-fonts`.
4. **Palette**: Light theme only (`#F7FAF8` alabaster-mint base, `#0D9488` electric teal, `#D97706` amber gold, `#DC2626` crimson alert, `#0F172A` deep slate ink).
5. **Music**: No external BGM file is added unless a license-free track is explicitly referenced; audio-reactive visuals use `useAudioData` + `visualizeAudioWaveform` on `public/reels/atomberg-ipo/voice.mp3`, plus `@remotion/sfx` on key component pops.
