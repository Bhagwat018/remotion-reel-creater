# Assumptions: `dec-7-ipo-reality`

1. **Source Reference**: Downloaded and analyzed Instagram reel `https://www.instagram.com/reel/Dgbqrk_IOYG/?avpt=MXZ3M2YzZG1tZmJxag==` (`@bhaprath`, uploaded `2026-12-02`, runtime `108.34s`, covering 7 December Week-1 IPOs: Swara Baby Products, Integris Medtech, Monomark Engineering, Matangi Rubber, Foodlink F&B Holdings, A J Packaging, Vishwas Refoils & Consumer).
2. **Real-Time Fact Check & Editorial Pivot (2026-12-09)**: Today's date is December 9, 2026. Repeating the reference reel's December 2 "upcoming IPOs" premise would be outdated and inaccurate. Primary/exchange and financial portal verification across Chittorgarh, Groww, Finology, HDFC Sky, Kotak Neo, InvestorGain, Choice India, Trendlyne, Livemint, and Outlook Money (Dec 3–9, 2026) uncovered a far stronger factual tension:
   - **Matangi Rubber** was subscribed **218.26x** (NII 527.15x, Retail 115.63x) yet listed flat (**0.00% at ₹172** on NSE, ₹173 on BSE) on Dec 8.
   - **Foodlink F&B** (3.10x) listed on Dec 3 with only **+0.52%** (₹192 vs ₹191).
   - **Monomark Engineering** (100% fresh issue, ₹175.50 Cr, 139.82x) listed **today, Dec 9** at **₹80.60 on BSE (+24%)** and ₹77 on NSE (+18.46%).
   - **Swara Baby Products** (planned ₹800 Cr RHP, downsized ~21% to ₹631.71 Cr, subscribed 0.70x) listed **today, Dec 9** virtually flat at **₹112.10 (+0.99% NSE / 0.00% BSE)**.
   - **A J Packaging (NSE SME)** (28.71x) listed Dec 8 at **₹200 (+11.11%)**.
   - **Integris Medtech** (₹1,112.60 Cr — ₹600 Cr fresh + ₹512.60 Cr OFS, 1.97x) has its **allotment today, Dec 9** (listing Dec 11).
   - **Vishwas Refoils & Consumer (BSE SME)** (₹25.78 Cr, 9.65x) lists **tomorrow, Dec 10**.
3. **Target Duration, Language & SEBI-Safe Compliance**:
   - Script follows `Voiceover.md` + `SimpleVoiceover.md` auto-chain (`35-40s` target, Roman Hinglish, consistent `"aap"`, max 1 number per sentence, zero banned buy/sell/apply/avoid/guaranteed advice words, phonetic handle `techwith genz!`).
   - Last 1.5s displays clear educational disclaimer (`"Sirf educational. SEBI-registered adviser nahi. Investment advice nahi."`) and source attribution (`"Source: RHP / NSE / BSE, Dec 2026"`).
4. **Isolated Creative Architecture**:
   - All visual components, theme tokens, motion helpers, and composition live strictly inside `src/custom/dec-7-ipo-reality/` and `reel-work/dec-7-ipo-reality/`. Zero components, palettes, font pairs, or transition combos imported from `banned.json` reels.
5. **Fresh Font Pair & Color Identity**:
   - Heading font: `Montserrat` (700, 800) + Body/Captions font: `Poppins` (500, 600, 700) via `@remotion/google-fonts` — completely unused across all 18 previous reels in `banned.json`.
   - Palette: Warm Alabaster-Sand & Indigo-Coral Market Ticker aesthetic (`#FAF7F2` warm alabaster canvas, `#F2ECE1` sand alt surface, `#12172A` deep midnight ink, `#2B34B8` electric indigo primary, `#E53E30` vermilion alert, `#0B8A5F` jade gain accent, `#D9820B` saffron amber callout).
6. **Audio & SFX Strategy**:
   - Mastered `-14 LUFS` voiceover (`public/reels/dec-7-ipo-reality/voice.mp3`) generated via `scripts/generate-voice.mjs` (`gemini-3.8-flash-tts`, `en-in-commercial-1`).
   - Local crisp UI SFX from `public/sfx/` (`pop.mp3`, `whoosh.mp3`, `ding.mp3`, `click.mp3`, `switch.wav`, `page-turn.wav`, `mouse-click.wav`) synced exactly to component trigger frames. No external/placeholder BGM used since `public/bgm/cyber-beat.ogg` is a 99-byte placeholder.
