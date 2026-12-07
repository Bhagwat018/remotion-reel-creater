# Assumptions for `phonepe-ipo-pause`

1. **Topic & Slug**: The top of the request specifies `PhonePe IPO Pause (phonepe-ipo-pause) — 33.11s (103/103 words)` with `public/reels/phonepe-ipo-pause/voice.mp3` and `words.json`. The bottom `RUN INPUT` block (`zepto-vs-boat-ipo-delay`) is an unedited template example; we proceed with `phonepe-ipo-pause` using the provided `voice.mp3` and `words.json`.
2. **Isolated Folder**: Because `src/custom/phonepe/` already exists in the repo, we create our new reel in `src/custom/phonepe-v2/` and register `PhonePeIpoPauseV2Reel` in `src/Root.tsx` without touching or importing any visual components from `src/custom/phonepe/` or any other reel.
3. **Channel / Brand**: `@techwith.genz` (Tech With GenZ), Hinglish language.
4. **Light Theme**: Strictly light background only (fresh Mint-Ivory / Crisp Paper & Electric Indigo-Teal-Amber palette, distinct from PhonePe v1 purple `#5F259F` and RefStyle sage `#C0CDC9`).
