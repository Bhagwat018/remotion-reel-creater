import express from "express";
import multer from "multer";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const app = express();
const PORT = Number(process.env.WEB_PUBLISHER_PORT || 3088);
const PIN = String(process.env.WEB_PUBLISHER_PIN || "2026");
const ROOT_DIR = path.resolve("..");
const UPLOAD_DIR = path.resolve("uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const upload = multer({ dest: UPLOAD_DIR, limits: { fileSize: 250 * 1024 * 1024 } });
app.use(express.json());
app.use(express.static(path.resolve("public")));
app.use("/uploads", express.static(UPLOAD_DIR));

function requirePin(req, res, next) {
  const token = req.headers["x-pin"] || req.query.pin;
  if (String(token) !== PIN) return res.status(401).json({ error: "Invalid PIN" });
  next();
}

app.post("/api/auth", (req, res) => {
  if (String(req.body?.pin || "") === PIN) return res.json({ ok: true });
  return res.status(401).json({ ok: false, error: "Wrong PIN" });
});

function getExistingSlotMs() {
  const qPath = path.join(ROOT_DIR, "schedule-queue.json");
  if (!fs.existsSync(qPath)) return [];
  try {
    const q = JSON.parse(fs.readFileSync(qPath, "utf8"));
    return (q.items || [])
      .map((i) => Date.parse(i.slotIso || i.slotIST?.replace(" IST", ":00+05:30") || ""))
      .filter((t) => Number.isFinite(t));
  } catch {
    return [];
  }
}

function isConflictFree(candidateMs, existingMs) {
  const ONE_HOUR = 60 * 60 * 1000;
  return existingMs.every((t) => Math.abs(t - candidateMs) >= ONE_HOUR);
}

app.get("/api/slots", requirePin, (_req, res) => {
  const existing = getExistingSlotMs();
  const now = Date.now();
  const peakHours = [
    { h: 8, m: 30, label: "Morning Peak (8:30 AM)" },
    { h: 12, m: 30, label: "Lunch Peak (12:30 PM)" },
    { h: 18, m: 30, label: "Evening Peak (6:30 PM)" },
    { h: 21, m: 30, label: "Night Peak (9:30 PM)" },
  ];

  const slots = [];
  for (let dayOffset = 0; dayOffset < 5 && slots.length < 4; dayOffset++) {
    const base = new Date(now + dayOffset * 86400000);
    const istStr = base.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    for (const p of peakHours) {
      if (slots.length >= 4) break;
      const iso = `${istStr}T${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")}:00+05:30`;
      const ms = Date.parse(iso);
      if (ms > now + 20 * 60 * 1000 && isConflictFree(ms, existing)) {
        slots.push({
          iso,
          display: `${istStr} ${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")} IST`,
          label: p.label,
        });
      }
    }
  }
  res.json({ slots });
});

app.post("/api/analyze", requirePin, upload.single("video"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No MP4 uploaded" });
    const origName = path.basename(req.file.originalname, ".mp4").replace(/[^a-zA-Z0-9-_]+/g, "-").toLowerCase();
    const mp4Path = `${req.file.path}.mp4`;
    fs.renameSync(req.file.path, mp4Path);

    const rawFramePath = `${req.file.path}-raw.jpg`;
    const coverPath = `${req.file.path}-cover.jpg`;
    execFileSync("ffmpeg", ["-y", "-ss", "3", "-i", mp4Path, "-vframes", "1", "-q:v", "2", rawFramePath], { stdio: "ignore" });

    let ai = {
      title: `${origName.replace(/-/g, " ")} #Shorts`,
      caption: `Dekho iske peeche ki amazing science aur reality check! Follow @techwith.genz`,
      pinnedComment: `Aapka kya opinion hai? Comment mein batao! 👇`,
      hashtags: `#techwithgenz #science #engineering #facts #viralreels #shorts`,
      thumbLine1: origName.replace(/-/g, " ").toUpperCase().slice(0, 22),
      thumbLine2: "SCIENCE EXPLAINED!",
      thumbBadge: "FULL BREAKDOWN • @TECHWITH.GENZ",
    };

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      const prompt = `You are a viral Hinglish Instagram Reels & YouTube Shorts copywriter for @techwith.genz.
Video slug/topic: "${origName}".
Return ONLY valid JSON with:
- "title": catchy YouTube Shorts title with 1-2 emojis and #Shorts (max 90 chars)
- "caption": engaging Hinglish caption (2-3 lines) ending with "Follow @techwith.genz"
- "pinnedComment": short engaging question for comments
- "hashtags": 6-8 relevant hashtags, ALL STRICTLY LOWERCASE (e.g. "#techwithgenz #science #facts #viralreels #shorts")
- "thumbLine1": 2-4 words ALL CAPS white top hook line (e.g. "WHY PEN INK")
- "thumbLine2": 2-4 words ALL CAPS yellow punch line (e.g. "NEVER LEAKS!")
- "thumbBadge": short 4-6 words ALL CAPS bottom pill (e.g. "0.7MM BALL + LIFE-SAVING CAP")`;

      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" },
          }),
        }
      );
      if (resp.ok) {
        const data = await resp.json();
        const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (txt) {
          const parsed = JSON.parse(txt);
          ai = {
            title: parsed.title || ai.title,
            caption: parsed.caption || ai.caption,
            pinnedComment: parsed.pinnedComment || ai.pinnedComment,
            hashtags: String(parsed.hashtags || ai.hashtags).toLowerCase(),
            thumbLine1: String(parsed.thumbLine1 || ai.thumbLine1).toUpperCase(),
            thumbLine2: String(parsed.thumbLine2 || ai.thumbLine2).toUpperCase(),
            thumbBadge: String(parsed.thumbBadge || ai.thumbBadge).toUpperCase(),
          };
        }
      }
    }

    const esc = (s) => String(s || "").replace(/[':\\,%]/g, " ").trim();
    const vf = [
      `scale=900:1100:force_original_aspect_ratio=increase`,
      `crop=900:1100`,
      `pad=1080:1920:90:430:color=#070b14`,
      `drawbox=x=84:y=424:w=912:h=1112:color=#fbbf24:t=6`,
      `drawtext=text='${esc(ai.thumbLine1)}':fontcolor=white:fontsize=72:x=(w-text_w)/2:y=150:shadowcolor=black:shadowx=0:shadowy=4`,
      `drawtext=text='${esc(ai.thumbLine2)}':fontcolor=#fbbf24:fontsize=78:x=(w-text_w)/2:y=250:shadowcolor=black:shadowx=0:shadowy=4`,
      `drawbox=x=90:y=1640:w=900:h=96:color=#0f172a@0.95:t=fill`,
      `drawbox=x=90:y=1640:w=900:h=96:color=#22d3ee:t=4`,
      `drawtext=text='${esc(ai.thumbBadge)}':fontcolor=white:fontsize=34:x=(w-text_w)/2:y=1672`,
    ].join(",");

    try {
      execFileSync("ffmpeg", ["-y", "-i", rawFramePath, "-vf", vf, "-frames:v", "1", "-q:v", "2", coverPath], {
        stdio: "ignore",
      });
    } catch {
      fs.copyFileSync(rawFramePath, coverPath);
    }

    res.json({
      slug: origName,
      mp4File: path.basename(mp4Path),
      coverUrl: `/uploads/${path.basename(coverPath)}`,
      coverFile: path.basename(coverPath),
      ...ai,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/publish", requirePin, async (req, res) => {
  try {
    const { slug, mp4File, coverFile, title, caption, hashtags, mode, scheduleIso } = req.body;
    const mp4Path = path.join(UPLOAD_DIR, path.basename(mp4File));
    const coverPath = path.join(UPLOAD_DIR, path.basename(coverFile));
    if (!fs.existsSync(mp4Path)) return res.status(400).json({ error: "Video file not found" });

    if (mode === "schedule") {
      const ms = Date.parse(scheduleIso);
      if (!Number.isFinite(ms)) return res.status(400).json({ error: "Invalid schedule time" });
      if (!isConflictFree(ms, getExistingSlotMs())) {
        return res.status(409).json({ error: "Slot conflict! Minimum 1-hour gap required from existing reels." });
      }
    }

    const releaseMp4 = `${slug}.mp4`;
    const releaseCover = `${slug}-cover.jpg`;
    const tmpMp4 = path.join(UPLOAD_DIR, releaseMp4);
    const tmpCover = path.join(UPLOAD_DIR, releaseCover);
    fs.copyFileSync(mp4Path, tmpMp4);
    if (fs.existsSync(coverPath)) fs.copyFileSync(coverPath, tmpCover);

    execFileSync("gh", ["release", "upload", "reel-assets", tmpMp4, tmpCover, "--clobber"], {
      cwd: ROOT_DIR,
      stdio: "inherit",
    });

    const lowerTags = String(hashtags || "").toLowerCase();
    execFileSync(
      "gh",
      [
        "workflow",
        "run",
        "web-reel-publisher.yml",
        "-f",
        `slug=${slug}`,
        "-f",
        `title=${title}`,
        "-f",
        `caption=${caption}\n\n${lowerTags}`,
        "-f",
        `mode=${mode === "schedule" ? "schedule" : "now"}`,
        "-f",
        `publish_at=${mode === "schedule" ? scheduleIso : ""}`,
      ],
      { cwd: ROOT_DIR, stdio: "inherit" }
    );

    res.json({ ok: true, message: mode === "schedule" ? `Scheduled for ${scheduleIso}` : "Publishing live now!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`🚀 TechWithGenZ Web Publisher running at http://127.0.0.1:${PORT}`);
});
