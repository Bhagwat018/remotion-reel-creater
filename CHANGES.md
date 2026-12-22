# refstyle upgrade

1. scripts/gen-contracts.mjs   -> reads RefSceneRenderer.tsx, writes src/theme/refstyle/contracts.json
2. scripts/validate-reel.mjs   -> node scripts/validate-reel.mjs reels/<slug>/reel.json   (run BEFORE snap-timing/render)
3. scripts/lint-video.mjs      -> node scripts/lint-video.mjs out/<slug>.mp4              (run AFTER render)
4. New components: BigNumber, OfsSplitCard, ChecklistCard. Bigger: MarginSqueezeCurveCard, Stamp, WarningSign, CoinFlow(coinSize).
5. tokens.ts: REF_SAFE + REF_SLOTS (tag/hero/stamp/caption). Use "slot" in reel.json instead of hand-tuned y.
6. RefSceneRenderer: slot support, new element cases, HeroGlyph/WarningSign/Stamp/CoinFlow prop pass-through, hook-in-IIFE fixed.
7. reels/z2-demo-ipo-trap/reel.v2.json -> redesigned scenes (meta untouched). Copy over reel.json to use.
Run gen-contracts.mjs again whenever you add a component case to the renderer.
