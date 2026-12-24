#!/usr/bin/env node
/**
 * Watches a local folder (e.g. ~/Downloads/ReelDrop or Google Drive mirrored ReelDrop)
 * for new .mp4 files, extracts a cover thumbnail, and runs schedule-push.mjs
 * for YouTube, Facebook, and Instagram (via GitHub Actions).
 *
 * Usage:
 *   node --env-file=.env scripts/watch-downloads.mjs
 *   node --env-file=.env scripts/watch-downloads.mjs --dir="/path/to/ReelDrop"
 */

import fs from "fs";
import path from "path";
import os from "os";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const dirArg = process.argv.slice(2).find((a) => a.startsWith("--dir="));
const onceMode = process.argv.includes("--once");
const watchDir = dirArg ? dirArg.slice(6) : path.join(os.homedir(), "Downloads", "ReelDrop");
const stateFile = path.join(rootDir, ".reel-drop-processed.json");

if (!fs.existsSync(watchDir)) {
  fs.mkdirSync(watchDir, { recursive: true });
}

function loadState() {
  if (!fs.existsSync(stateFile)) return { files: {} };
  try { return JSON.parse(fs.readFileSync(stateFile, "utf8")); } catch { return { files: {} }; }
}

function saveState(state) {
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2) + "\n");
}

const processing = new Set();

function toSlug(filename) {
  return filename
    .replace(/\.mp4$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || `reel-${Date.now()}`;
}

function processFile(filePath) {
  const base = path.basename(filePath);
  const state = loadState();
  if (!base.toLowerCase().endsWith(".mp4") || processing.has(base) || state.files[base]) return;
  processing.add(base);

  const slug = toSlug(base);
  const destMp4 = path.join(rootDir, "out", `${slug}.mp4`);
  const coverJpg = path.join(rootDir, "out", `${slug}-cover.jpg`);

  try {
    console.log(`\n📥 Detected new reel: ${base} -> ${slug}`);
    fs.renameSync(filePath, destMp4);

    // Extract high-CTR cover thumbnail at 3s
    execSync(`ffmpeg -y -ss 3 -i "${destMp4}" -vframes 1 -q:v 2 "${coverJpg}"`, {
      cwd: rootDir,
      stdio: "ignore",
    });

    const cleanTitle = base.replace(/\.mp4$/i, "").replace(/[_-]+/g, " ").trim();
    const title = `${cleanTitle.slice(0, 80)} #Shorts`;
    const caption = `${cleanTitle} — Poora science aur reality check! Follow @techwith.genz`;
    const hashtags = "#science #engineering #facts #techwithgenz #viralreels #Shorts";

    execSync(
      `node --env-file=.env scripts/schedule-push.mjs --slug="${slug}" --priority=P1 --reason="Auto-dropped reel" --title="${title.replace(/"/g, '\\"')}" --caption="${caption.replace(/"/g, '\\"')}" --hashtags="${hashtags}"`,
      { cwd: rootDir, stdio: "inherit" }
    );

    state.files[base] = { slug, processedAt: new Date().toISOString() };
    saveState(state);
  } catch (err) {
    console.error(`❌ Failed processing ${base}:`, err.message);
  }
}

function scanOnce() {
  try {
    for (const f of fs.readdirSync(watchDir)) {
      if (f.toLowerCase().endsWith(".mp4")) {
        processFile(path.join(watchDir, f));
      }
    }
  } catch {}
}

console.log(`👀 Watching folder: ${watchDir}`);
scanOnce();

if (!onceMode) {
  setInterval(scanOnce, 5000);
}
