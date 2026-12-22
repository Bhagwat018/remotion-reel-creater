#!/usr/bin/env node
/**
 * Schedules pending reels from schedule-queue.json onto YouTube Shorts
 * using YouTube Data API v3 (OAuth2 refresh token).
 *
 * Required env vars (in .env or shell):
 *   YOUTUBE_CLIENT_ID
 *   YOUTUBE_CLIENT_SECRET
 *   YOUTUBE_REFRESH_TOKEN
 *
 * Usage:
 *   node scripts/youtube-schedule.mjs --slug=<slug>
 *   node scripts/youtube-schedule.mjs --all
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const queueFile = path.join(rootDir, "schedule-queue.json");

function parseArgs(argv) {
  const args = { all: false, slug: "" };
  for (const arg of argv.slice(2)) {
    if (arg === "--all") args.all = true;
    else if (arg.startsWith("--slug=")) args.slug = arg.slice(7).trim();
  }
  return args;
}

async function getAccessToken() {
  const clientId = process.env.YOUTUBE_CLIENT_ID;
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET;
  const refreshToken = process.env.YOUTUBE_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error(
      "Missing YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, or YOUTUBE_REFRESH_TOKEN in environment/.env."
    );
  }

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
  });

  if (!res.ok) {
    throw new Error(`OAuth token refresh failed (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  return data.access_token;
}

async function uploadAndScheduleVideo(accessToken, item) {
  const videoPath = path.join(rootDir, "out", `${item.slug}.mp4`);
  if (!fs.existsSync(videoPath)) {
    throw new Error(`Video file not found: ${videoPath}`);
  }

  const title = (item.title || item.slug).slice(0, 95);
  const description = [item.caption || "", "", item.hashtags || "#Shorts #sharemarket #techwithgenz"].join("\n").trim();

  const metadata = {
    snippet: {
      title: title.includes("#Shorts") ? title : `${title} #Shorts`,
      description,
      tags: ["Shorts", "sharemarket", "stockmarketindia", "techwithgenz", "finance"],
      categoryId: "22",
    },
    status: {
      privacyStatus: "private",
      publishAt: item.publishAt,
      selfDeclaredMadeForKids: false,
    },
  };

  // Step 1: Initiate resumable upload
  const initRes = await fetch(
    "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": "video/mp4",
      },
      body: JSON.stringify(metadata),
    }
  );

  if (!initRes.ok) {
    throw new Error(`YouTube resumable init failed (${initRes.status}): ${await initRes.text()}`);
  }

  const uploadUrl = initRes.headers.get("location");
  if (!uploadUrl) throw new Error("Missing upload Location header from YouTube API.");

  // Step 2: Upload MP4 bytes
  const videoBytes = fs.readFileSync(videoPath);
  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      "Content-Type": "video/mp4",
      "Content-Length": String(videoBytes.length),
    },
    body: videoBytes,
  });

  if (!uploadRes.ok) {
    throw new Error(`YouTube video upload failed (${uploadRes.status}): ${await uploadRes.text()}`);
  }

  return uploadRes.json();
}

async function main() {
  const args = parseArgs(process.argv);
  if (!fs.existsSync(queueFile)) {
    console.log("No schedule-queue.json found. Run schedule-manager.mjs --add first.");
    return;
  }

  const queue = JSON.parse(fs.readFileSync(queueFile, "utf8"));
  const targets = queue.items.filter((it) => {
    if (args.slug) return it.slug === args.slug;
    if (args.all) return it.youtubeStatus !== "scheduled";
    return false;
  });

  if (targets.length === 0) {
    console.log("No matching pending reels to schedule on YouTube.");
    return;
  }

  const accessToken = await getAccessToken();

  for (const item of targets) {
    console.log(`Uploading & scheduling ${item.slug} for ${item.slotLabel}...`);
    const result = await uploadAndScheduleVideo(accessToken, item);
    item.youtubeStatus = "scheduled";
    item.youtubeVideoId = result.id;
    fs.writeFileSync(queueFile, JSON.stringify(queue, null, 2) + "\n", "utf8");
    console.log(`✅ Scheduled on YouTube: https://youtube.com/shorts/${result.id} (${item.slotLabel})`);
  }
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
