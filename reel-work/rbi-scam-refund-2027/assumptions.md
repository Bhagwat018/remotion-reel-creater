# Assumptions & Fact Verification: `rbi-scam-refund-2027`

1. **Source Reference Analyzed**: Instagram Reel `https://www.instagram.com/reel/DgsA-PvJhjQ/` (`@genzfinancer`, uploaded `2026-12-08`, duration `103.82s`, 3,764 likes). Downloaded to `out/spy/DgsA-PvJhjQ.mp4` + audio `out/spy/DgsA-PvJhjQ.mp3` + metadata `out/spy/DgsA-PvJhjQ.info.json`.
2. **Primary-Source Fact Verification (`Voiceover.md` Step 1 — 8 Searches)**:
   - **Regulatory Status**: On June 24, 2026, RBI finalized and issued seven Amendment Directions for Fraudulent Electronic Banking Transactions, coming into force from **1 January 2027** (replacing the narrower 2017 unauthorised-EBT-only framework). Sources: `rbi.org.in`, `corplawupdates.in`, `indianexpress.com`.
   - **Macro Loss Scale**: MHA / I4C data tabled in Parliament reported **₹22,845.73 crore** lost to cyber financial frauds in 2024 (and ~₹22,495 crore in 2025). Voiceover cites exact **22,845 crore** from the Parliament/MHA primary figure. Sources: `pib.gov.in`, `newindianexpress.com`.
   - **Scenario 1 (Customer Fault: OTP / Scam Link / Fake App)**: For bona fide individual victims with gross loss up to **₹50,000**, compensation is **85% of net loss or ₹25,000 (whichever is lower)**, available **once in a lifetime**, provided reported within **5 calendar days** to both the **bank** and **1930 / cybercrime.gov.in**. Gross losses above ₹50,000 do not qualify under this small-value relief scheme. Burden of proving customer liability rests on the bank. Sources: `rbi.org.in`, `economictimes.com`, `businesstoday.in`, `rmaindia.org`.
   - **Scenario 2 (Bank Fault)**: Full refund / zero customer liability, even if reported late. Sources: `rbi.org.in`, `indiatimes.com`.
   - **Scenario 3 (Third-Party Breach: Payment Gateway / App / Telecom)**: Full refund / zero liability if reported to the bank within **5 calendar days**. Sources: `rbi.org.in`, `bajajbroking.in`, `corplawupdates.in`.
3. **Target Duration & Voiceover Compliance (`Voiceover.md` + `SimpleVoiceover.md` + Rule 25/26)**:
   - Ultra-simple everyday Roman Hinglish (`130 words`, consistent `"aap"`, max 1 number per sentence, max 10 words per sentence, zero jargon).
   - Handle written phonetically as `techwith genz!` (no `@` or `.`).
   - Educational framing only (`Ye sirf jankari hai, koi salah nahi.`), no investment/legal advice, no banned words.
4. **Isolated Visual Architecture (`MP4.md` v3)**:
   - Built solely in `src/custom/rbi-scam-refund-2027/` and `reel-work/rbi-scam-refund-2027/`, avoiding all components, fonts, palettes, and transition mixes in `banned.json`.
   - Font pair chosen (vetted & unused in `banned.json`): **Plus Jakarta Sans** (700, 800) for headings + **DM Sans** (500, 600, 700) for body/captions. (Wait: let's double-check `banned.json` before finalizing fonts in Phase A!)
   - No license-free BGM track exists in `public/bgm/` (`cyber-beat.ogg` is 99 bytes), so audio uses `-14 LUFS` mastered voiceover + verified local SFX from `public/sfx/`.
