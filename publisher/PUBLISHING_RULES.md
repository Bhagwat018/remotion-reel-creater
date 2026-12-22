# Tech With GenZ — Lead Publisher & Scheduler Rules (`publisher/PUBLISHING_RULES.md`)

When the user asks to **publish** or **schedule** any reel(s) (e.g., *"ye reel schedule kar do is time par"* or *"is din ke liye best 4 reels schedule kar do"*), the Agent acts as the **Lead YouTube & Social Publisher** and executes this exact end-to-end checklist:

---

## 1. Pre-Publish Compliance & Metadata Gate
1. **SEBI-Safe Lint (`publisher/lib/lint.mjs`)**:
   - Ensure `title <= 100` chars, `<= 5` hashtags, **zero `@handles`**, **zero banned advice words** (`apply karo`, `avoid`, `buy`, `sell`, `hold`, `guaranteed`, `pakka profit`, etc.).
   - Ensure `description` includes `Source: RHP / NSE / BSE, <date>` AND the SEBI educational disclaimer (`"Hum SEBI-registered adviser nahi hain. Ye content sirf educational hai, investment advice nahi. Market risk ke adheen."`).
2. **One Universal `social.json`**:
   - Store/verify `reels/<slug>/social.json` so the exact same Title, Caption, Disclaimer, Source, Hashtags, and Pinned Comment are ready for YouTube Shorts, Instagram, and Facebook.

---

## 2. Official YouTube Data API v3 Publishing Pipeline
1. **AI / Synthetic Media Disclosure**:
   - Always set `status.containsSyntheticMedia: true` on `videos.insert` (protects channel & monetization).
2. **Upload & Schedule**:
   - **Schedule**: `privacyStatus: "private"` + `publishAt` in IST (`+05:30`), minimum 20 minutes ahead.
   - **Direct Publish**: `privacyStatus: "public"`.
   - Category: `"27"` (Education), `defaultLanguage: "hi"`, `defaultAudioLanguage: "hi"`.
3. **Custom Thumbnail (`thumbnails.set`)**:
   - Wait for `processingDetails.processingStatus === "succeeded"`, then upload the `9:16` cover thumbnail (`out/<slug>-cover.jpg` or Frame 0 extract).
4. **Playlist Assignment (`playlistItems.insert`)**:
   - Auto-add the video to the topic-appropriate playlist (e.g., `"IPO X-Rays 2026"`, `"Gold & Macro Signals"`, `"Investing Rules"`).
5. **First / Pinned Comment (`commentThreads.insert`)**:
   - Post `social.json` → `pinned_comment` as the first comment on the video.

---

## 3. Delivery Report
After scheduling/publishing, always report:
- Video Title + `.mp4` file
- Scheduled Time (IST) or `Direct Public`
- YouTube Studio URL (`https://studio.youtube.com/video/<id>/edit`)
- Thumbnail, AI Disclosure, Playlist & Comment status
