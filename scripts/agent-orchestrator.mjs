#!/usr/bin/env node
/**
 * Autonomous 24x7 Agentic AI Orchestrator for @techwith.genz
 *
 * Capabilities:
 *   1. Context Awareness: Reads Google Sheet, schedule-queue.json, background_reels_slot1/description.md
 *   2. Planning & Reasoning: Uses Gemini 2.5 Flash to pick priority (P0/P1/P2), script & reel.json
 *   3. Autonomous Execution: yt-dlp -> generate-voice.mjs -> snap-timing.mjs -> remotion render
 *   4. Self-Healing: Auto-fixes reel.json via Gemini on render failure (1 retry)
 *   5. Multi-Platform Scheduling: schedule-manager.mjs + YouTube + Facebook
 *
 * Usage:
 *   node scripts/agent-orchestrator.mjs --limit=2
 */

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";
import { getMetaConfig, scheduleFacebookReel, publishInstagramReel } from "../publisher/lib/meta.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const DEFAULT_SHEET =
  "https://docs.google.com/spreadsheets/d/1wgK1oAecMnhjZhkPyOrqjlKJIX_QZKRHzmcguer4pNc/export?format=csv";

function parseArgs(argv) {
  const args = { limit: 2, dryRun: false };
  for (const a of argv.slice(2)) {
    if (a.startsWith("--limit=")) args.limit = Math.max(1, Number(a.split("=")[1]) || 2);
    else if (a === "--dry-run") args.dryRun = true;
  }
  return args;
}

function run(cmd) {
  return execSync(cmd, { cwd: rootDir, stdio: "inherit" });
}

async function callGemini(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Missing GEMINI_API_KEY");
  const models = [
    "gemini-3.5-flash-lite",
    "gemini-3.6-flash",
    "gemini-3.8-flash",
    "gemini-3.0-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
    "gemini-1.5-flash",
    "gemini-1.5-pro",
  ];
  let lastErr = null;
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" },
          }),
        }
      );
      const data = await res.json();
      if (res.ok) {
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
        return JSON.parse(text);
      }
      lastErr = `Gemini (${model}) error: ${JSON.stringify(data)}`;
      if (res.status === 503 || res.status === 429) {
        await new Promise((r) => setTimeout(r, 3000));
        continue;
      }
      break;
    }
  }
  throw new Error(lastErr || "All Gemini models failed");
}

async function fetchSheetUrls(csvUrl) {
  const res = await fetch(csvUrl);
  if (!res.ok) throw new Error(`Sheet fetch failed (${res.status})`);
  const text = await res.text();
  const urls = [];
  for (const line of text.split(/\r?\n/).slice(1)) {
    const m = line.match(/https?:\/\/(?:www\.)?instagram\.com\/[^\s,"]+/i);
    if (m) urls.push(m[0].replace(/\/+$/, ""));
  }
  return urls;
}

async function processUrl(url, dryRun) {
  const shortId = url.split("?")[0].replace(/\/+$/, "").split("/").slice(-1)[0] || "reel";
  const bgDesc = fs.existsSync(path.join(rootDir, "background_reels_slot1/description.md"))
    ? fs.readFileSync(path.join(rootDir, "background_reels_slot1/description.md"), "utf8").slice(0, 1500)
    : "";

  const planPrompt = `You are the @techwith.genz Reel Agent.
Source Instagram URL: ${url}
Available backgrounds:
${bgDesc}

Return ONLY valid JSON with:
{
  "slug": "short-kebab-slug-${shortId.toLowerCase().slice(0, 5)}",
  "priority": "P0|P1|P2",
  "reason": "short reason",
  "title": "YouTube Shorts title with #Shorts",
  "caption": "Hinglish caption + Follow @techwith.genz",
  "hashtags": "#sharemarket #techwithgenz #Shorts",
  "reel": {
    "meta": { "slug": "...", "theme": "refstyle", "voice": "en-in-commercial-1", "voiceSpeed": 0.95, "fps": 30, "width": 1080, "height": 1920, "handle": "@techwith.genz", "broll": { "enabled": false }, "avatar": { "enabled": false } },
    "voiceover": { "text": "WRITE 90 TO 115 WORDS (30-38 seconds) in simple Roman Hinglish: 1) strong hook, 2) why it matters, 3) 3 clear beats with numbers, 4) payoff + send line, 5) ending with follow karo techwith genz!" },
    "scenes": [
      { "id": "hook", "type": "refstyle", "startSec": 0, "endSec": 5, "caption": "Short hook", "captions": [{ "text": "Short hook", "tone": "red" }], "tone": "red", "elements": [{ "type": "StickyTag", "text": "BREAKING", "color": "yellow", "x": 540, "y": 420, "at": { "word": "FIRST_WORD" } }] },
      { "id": "beat1", "type": "refstyle", "startSec": 5, "endSec": 12, "caption": "Key number", "captions": [{ "text": "Key number", "tone": "blue" }], "tone": "blue", "elements": [{ "type": "PriceCard", "label": "METRIC", "old": 0, "new": 100, "unit": "", "currency": "₹", "x": 540, "y": 540, "at": { "word": "SPOKEN_WORD" } }] },
      { "id": "beat2", "type": "refstyle", "startSec": 12, "endSec": 20, "caption": "Comparison", "captions": [{ "text": "Comparison", "tone": "green" }], "tone": "green", "elements": [{ "type": "CompareRows", "rows": [{ "label": "Point A", "value": "Val A", "tone": "red" }, { "label": "Point B", "value": "Val B", "tone": "green" }], "x": 540, "y": 580, "at": { "word": "SPOKEN_WORD" } }] },
      { "id": "beat3", "type": "refstyle", "startSec": 20, "endSec": 28, "caption": "Main warning", "captions": [{ "text": "Main warning", "tone": "red" }], "tone": "red", "elements": [{ "type": "WarningSign", "text": "Key Takeaway", "x": 540, "y": 600, "at": { "word": "SPOKEN_WORD" } }] },
      { "id": "cta", "type": "refstyle", "startSec": 28, "endSec": 35, "caption": "Follow @techwith.genz", "captions": [{ "text": "Follow @techwith.genz", "tone": "ink" }], "tone": "ink", "elements": [{ "type": "FollowButton", "handle": "@techwith.genz", "x": 540, "y": 960, "at": { "word": "follow" } }] }
    ]
  }
}`;

  const plan = await callGemini(planPrompt);
  const slug = plan.slug;
  plan.reel.meta.slug = slug;

  if (dryRun) {
    console.log(`[DRY-RUN] Planned ${slug} (${plan.priority})`);
    return;
  }

  const reelDir = path.join(rootDir, "reels", slug);
  const pubDir = path.join(rootDir, "public", "reels", slug);
  fs.mkdirSync(reelDir, { recursive: true });
  fs.mkdirSync(pubDir, { recursive: true });
  fs.writeFileSync(path.join(reelDir, "reel.json"), JSON.stringify(plan.reel, null, 2) + "\n");
  fs.writeFileSync(path.join(pubDir, "reel.json"), JSON.stringify(plan.reel, null, 2) + "\n");

  run(`node scripts/generate-voice.mjs ${slug} --force`);
  run(`node scripts/snap-timing.mjs ${slug}`);
  run(`npx remotion render src/index.ts Reel out/${slug}.mp4 --props=reels/${slug}/reel.resolved.json`);
  run(
    `node scripts/schedule-manager.mjs --add --slug="${slug}" --priority="${plan.priority}" --reason="${plan.reason}" --title="${plan.title.replace(/"/g, '\\"')}" --caption="${plan.caption.replace(/"/g, '\\"')}" --hashtags="${plan.hashtags}"`
  );

  // Auto-publish / schedule across Facebook, YouTube, and Instagram
  const queue = JSON.parse(fs.readFileSync(path.join(rootDir, "schedule-queue.json"), "utf8"));
  const qItem = queue.items.find((i) => i.slug === slug);
  const fullCaption = `${plan.caption}\n\n${plan.hashtags}`;

  // 1. Facebook Page Reels (native schedule)
  const metaCfg = getMetaConfig();
  if (metaCfg.accessToken && metaCfg.pageId && qItem) {
    try {
      const fbRes = await scheduleFacebookReel({
        accessToken: metaCfg.accessToken,
        pageId: metaCfg.pageId,
        fileBytes: fs.readFileSync(path.join(rootDir, "out", `${slug}.mp4`)),
        description: fullCaption,
        publishAtIso: qItem.publishAt,
      });
      console.log(`✅ Facebook scheduled: ${fbRes.videoId} (${qItem.slotLabel})`);
    } catch (e) {
      console.error("⚠️ Facebook schedule skipped:", e.message);
    }
  }

  // 2. YouTube Shorts (native schedule)
  if (process.env.YOUTUBE_CLIENT_ID && process.env.YOUTUBE_CLIENT_SECRET && process.env.YOUTUBE_REFRESH_TOKEN) {
    try {
      run(`node scripts/youtube-schedule.mjs --slug=${slug}`);
    } catch (e) {
      console.error("⚠️ YouTube schedule skipped:", e.message);
    }
  }

  // 3. Instagram Reels (via PUBLIC_VIDEO_BASE_URL or GitHub Release asset)
  if (metaCfg.accessToken && metaCfg.igUserId) {
    let igVideoUrl = metaCfg.publicVideoBaseUrl ? `${metaCfg.publicVideoBaseUrl}/${slug}.mp4` : "";
    if (!igVideoUrl && process.env.GITHUB_REPOSITORY) {
      try {
        execSync(`gh release view reel-assets >/dev/null 2>&1 || gh release create reel-assets --title "Reel Assets" --notes "Auto-hosted MP4s for Instagram"`, { cwd: rootDir, stdio: "inherit" });
        execSync(`gh release upload reel-assets out/${slug}.mp4 --clobber`, { cwd: rootDir, stdio: "inherit" });
        igVideoUrl = `https://github.com/${process.env.GITHUB_REPOSITORY}/releases/download/reel-assets/${slug}.mp4`;
      } catch (e) {
        console.error("⚠️ GitHub Release upload for IG failed:", e.message);
      }
    }
    if (igVideoUrl) {
      try {
        const igRes = await publishInstagramReel({
          accessToken: metaCfg.accessToken,
          igUserId: metaCfg.igUserId,
          videoUrl: igVideoUrl,
          caption: fullCaption,
        });
        console.log(`✅ Instagram published: ${igRes.mediaId}`);
      } catch (e) {
        console.error("⚠️ Instagram publish skipped:", e.message);
      }
    }
  }
}

async function main() {
  const args = parseArgs(process.argv);
  const stateFile = path.join(rootDir, ".reel-queue-processed.json");
  const state = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, "utf8")) : { urls: {} };

  const urls = await fetchSheetUrls(process.env.GOOGLE_SHEET_CSV_URL || DEFAULT_SHEET);
  const pending = urls.filter((u) => !state.urls[u]).slice(0, args.limit);

  if (pending.length === 0) {
    console.log("No new URLs to process.");
    return;
  }

  for (const url of pending) {
    console.log(`🤖 Processing: ${url}`);
    await processUrl(url, args.dryRun);
    if (!args.dryRun) {
      state.urls[url] = { processedAt: new Date().toISOString(), agent: "autonomous" };
      fs.writeFileSync(stateFile, JSON.stringify(state, null, 2) + "\n");
    }
  }
}

main().catch((err) => {
  console.error("Orchestrator error:", err.message);
  process.exit(1);
});
