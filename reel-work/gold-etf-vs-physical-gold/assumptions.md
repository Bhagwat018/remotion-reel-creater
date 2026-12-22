# Assumptions

1. **Composition Registration**: Registered as `GoldEtfVsPhysicalGoldReel` in `src/Root.tsx` under `src/custom/gold-etf-vs-physical-gold/`, matching the project's existing custom reel convention.
2. **Audio Duration & Tail**: `voice.mp3` is `55.83s` (`1675` frames at 30fps). Adding a `0.8s` (`24` frames) tail for the CTA/loop gives `1699` frames (`56.63s`).
3. **Font Pair**: `Outfit` (700) for headings and `DM Sans` (500, 600, 700) for body/captions, loaded via `@remotion/google-fonts`.
4. **Light Theme**: Warm Ivory `#FAF8F5` base with Deep Emerald `#0D7A5F`, Crimson Coral `#D9383A`, Burnished Amber `#C98A1A`, and Slate Ink `#161B26`.
