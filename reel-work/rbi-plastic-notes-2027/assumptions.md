# Assumptions: `rbi-plastic-notes-2027`

1. **Source Reference Analyzed**: Downloaded and analyzed Instagram reel `https://www.instagram.com/reel/DgsFhDbtysw/` (`@harrshit.jain`, Harshit Jain, uploaded `2026-12-08`, duration `50.20s`, `53,804` likes, `80` comments). Comments on Dec 9 (`"Aaj 9 December hai kahan hai plastic note"`, `"Ye me 2025 se sun raha hu"`) show viewer confusion caused by "launching now" framing.
2. **Primary Fact-Check & Status Anchor (Dec 9, 2026)**:
   - On **December 4, 2026** (post-MPC press conference), RBI Governor **Sanjay Malhotra** stated RBI is preparing and aiming for **April 2027 (FY 2027–28)** to introduce polymer (plastic) currency notes in field trials (no fixed calendar day locked yet).
   - Government approved large-scale field trials of **200 crore (2 billion) polymer notes** split evenly into **100 crore ₹10 notes** and **100 crore ₹20 notes** (₹3,000 crore total face value).
   - Polymer BOPP substrate lasts roughly **2.5–4x (~3x)** longer than cotton-paper notes and resists water/sweat/dirt, while shrinking/warping under high heat (>90–120°C such as hot irons).
   - Existing paper ₹10 and ₹20 notes will **not** be banned and will circulate alongside trial notes; RBI issues official security feature guides ahead of rollout to counter fake-note misuse.
   - Reference reel's unverified "launching immediately" framing was replaced with accurate `"Shuruat ki tayari April 2027 se hai"`, and any unverified country counts (e.g. "60 desh") were omitted.
3. **Compliance (`Voiceover.md` + `SimpleVoiceover.md` + `AGENTS.md` Rule 26)**:
   - Ultra-simple everyday Roman Hinglish (`"aap"` used consistently), no jargon, educational-only framing, explicit disclaimer (`Ye sirf jankari hai, koi salah nahi.`), source attribution (`RBI Press Conf Dec 4, 2026 • PIB • BRBNMPL`), zero banned advisory words (`target`, `safe`, `avoid`, `apply`, etc.), and zero `@handles` or platform names inside the video/caption (`Tech With GenZ` on screen, `techwith genz!` phonetically in audio).
4. **Isolated Visual Identity & Novelty Guard (`MP4.md` Phase A)**:
   - Built strictly inside `src/custom/rbi-plastic-notes-2027/` and `reel-work/rbi-plastic-notes-2027/` (zero reuse of `rbi-polymer-notes` or any other reel in `banned.json`).
   - Fresh font pair (`Montserrat` 700/800 heading + `Poppins` 500/600/700 body), unused across all 18 previous reels in `src/custom/`.
   - Fresh light Alabaster-Pearl (`#FAF9F6` -> `#F2EFE9`) palette with Royal Sapphire (`#1E40AF`), Burnt Signal Vermilion (`#C8321A`), Mint-Pine (`#057A55`), and Ochre-Copper (`#B45309`).
5. **Music Bed**: Per `MP4.md` ("only if a license-free track exists in the project; otherwise skip music"), audio uses mastered `-14 LUFS` voiceover + project SFX files in `public/sfx/` (`whoosh.mp3`, `pop.mp3`, `ding.mp3`, `click.mp3`, `page-turn.wav`, `switch.wav`) exact-frame synced to component triggers.
