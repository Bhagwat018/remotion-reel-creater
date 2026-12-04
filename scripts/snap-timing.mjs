#!/usr/bin/env node
/**
 * Auto Timing Snap (HYBRID_PLAN Section 7)
 * Resolves scene startSec/endSec and per-element startSec/endSec (from `at.word`)
 * against `words.json` using fuzzy Roman Hinglish matching (startsWith + Levenshtein <= 2).
 * Outputs `reels/<slug>/reel.resolved.json` and `public/reels/<slug>/reel.resolved.json`.
 */

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const args = process.argv.slice(2).filter((a) => a !== "--");
const slug = args[0];

if (!slug) {
  console.error("Usage: node scripts/snap-timing.mjs <slug>");
  process.exit(1);
}

const reelJsonPath = path.join(rootDir, "reels", slug, "reel.json");
const pubReelJsonPath = path.join(rootDir, "public", "reels", slug, "reel.json");
const activeJsonPath = fs.existsSync(reelJsonPath) ? reelJsonPath : pubReelJsonPath;

if (!fs.existsSync(activeJsonPath)) {
  console.error(`❌ reel.json not found for "${slug}"`);
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(activeJsonPath, "utf-8"));

// Support both standard { meta, scenes } and Sec. 6 shorthand top-level keys
const meta = raw.meta
  ? { ...raw.meta }
  : {
      slug: raw.slug || slug,
      theme: raw.theme || "refstyle",
      handle: raw.handle || "@techwith.genz",
      avatar: raw.avatar || { enabled: false },
      broll: raw.broll || { enabled: false },
      voiceover: raw.voiceover,
    };

if (!meta.theme && (raw.theme === "refstyle" || (raw.scenes || []).some((s) => s.type === "refstyle"))) {
  meta.theme = "refstyle";
}
if (!meta.voiceover && raw.voiceover) {
  meta.voiceover = raw.voiceover;
}

const wordsCandidates = [
  path.join(rootDir, "public", "reels", slug, "words.json"),
  path.join(rootDir, "reels", slug, "words.json"),
];
const wordsPath = wordsCandidates.find((p) => fs.existsSync(p));
if (!wordsPath) {
  console.error(`❌ words.json not found for "${slug}". Run: node scripts/generate-voice.mjs ${slug} --force`);
  process.exit(1);
}
const words = JSON.parse(fs.readFileSync(wordsPath, "utf-8"));

const voiceCandidates = [
  path.join(rootDir, "public", "reels", slug, "voice.mp3"),
  path.join(rootDir, "reels", slug, "voice.mp3"),
];
const voicePath = voiceCandidates.find((p) => fs.existsSync(p));
let audioDur = words.length > 0 ? words[words.length - 1].endSec : 30;
if (voicePath) {
  try {
    const out = execSync(
      `ffprobe -i "${voicePath}" -show_entries format=duration -v quiet -of csv="p=0"`
    )
      .toString()
      .trim();
    const parsed = parseFloat(out);
    if (Number.isFinite(parsed) && parsed > 0.5) audioDur = parsed;
  } catch {}
}

function normWord(w) {
  return String(w || "")
    .toLowerCase()
    .replace(/[^\w\u0900-\u097F]/g, "")
    .trim();
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

const SYNONYM_MAP = {
  silver: ["chandi"],
  chandi: ["silver"],
  gold: ["sona"],
  sona: ["gold"],
  dips: ["dip"],
  dip: ["dips"],
  parts: ["part"],
  part: ["parts"],
  rates: ["rate"],
  funds: ["fund"],
  stocks: ["stock"],
  lakh: ["l", "lakhs"],
};

function wordsMatch(candidateRaw, targetRaw) {
  const a = normWord(candidateRaw);
  const b = normWord(targetRaw);
  if (!a || !b) return false;
  if (a === b) return true;
  if (SYNONYM_MAP[b]?.includes(a)) return true;
  // Short words (<= 3 chars like "ek", "par", "do") require exact match to prevent "par" matching "parts"
  if (b.length <= 3 || a.length <= 3) return false;
  if (Math.min(a.length, b.length) >= 5 && Math.abs(a.length - b.length) <= 1 && (a.startsWith(b) || b.startsWith(a))) return true;
  if (a.length >= 6 && b.length >= 6 && levenshtein(a, b) <= 2) return true;
  return false;
}

function findWordIndex(targetWord, nth = 1, minIdx = 0, maxIdx = words.length - 1) {
  let count = 0;
  for (let i = Math.max(0, minIdx); i <= Math.min(words.length - 1, maxIdx); i++) {
    if (wordsMatch(words[i].word, targetWord)) {
      count += 1;
      if (count >= nth) return i;
    }
  }
  return -1;
}

// Split voiceover sentences for fallback heuristic if startWord omitted
const scenes = (raw.scenes || []).map((s) => ({ ...s }));
const sceneWordStartIdx = new Array(scenes.length).fill(0);

let searchCursor = 0;
for (let i = 0; i < scenes.length; i++) {
  const sc = scenes[i];
  if (i === 0) {
    sceneWordStartIdx[i] = 0;
    sc.startSec = 0;
    continue;
  }

  let matchedIdx = -1;
  if (sc.startWord) {
    const sw = typeof sc.startWord === "string" ? { word: sc.startWord } : sc.startWord;
    matchedIdx = findWordIndex(sw.word, sw.nth || 1, searchCursor, words.length - 1);
  } else if (sc.voice) {
    const firstToken = sc.voice.trim().split(/\s+/)[0];
    matchedIdx = findWordIndex(firstToken, 1, searchCursor, words.length - 1);
  } else {
    // Derive from first element anchor OR caption first word
    const anchorCandidates = [];
    for (const el of sc.elements || []) {
      if (el?.at?.word) anchorCandidates.push(el.at);
    }
    if (sc.caption?.text) {
      const capFirst = sc.caption.text.split(/[\s:]+/).find((w) => normWord(w).length >= 3);
      if (capFirst) anchorCandidates.push({ word: capFirst, nth: 1, offset: -0.05 });
    }
    for (const ac of anchorCandidates) {
      const idx = findWordIndex(ac.word, ac.nth || 1, searchCursor, words.length - 1);
      if (idx !== -1) {
        matchedIdx = idx;
        break;
      }
    }
  }

  if (matchedIdx !== -1) {
    sceneWordStartIdx[i] = matchedIdx;
    const rawStart = words[matchedIdx].startSec - 0.05;
    sc.startSec = parseFloat(Math.max(scenes[i - 1].startSec + 0.5, rawStart).toFixed(2));
    searchCursor = Math.min(words.length - 1, matchedIdx + 1);
  } else {
    // Fallback proportional spacing
    const estIdx = Math.min(words.length - 1, Math.max(searchCursor, Math.round((i / scenes.length) * words.length)));
    sceneWordStartIdx[i] = estIdx;
    sc.startSec = parseFloat((words[estIdx]?.startSec ?? (i * audioDur) / scenes.length).toFixed(2));
  }
}

for (let i = 0; i < scenes.length; i++) {
  if (i < scenes.length - 1) {
    scenes[i].endSec = scenes[i + 1].startSec;
  } else {
    scenes[i].endSec = parseFloat((audioDur + 0.4).toFixed(2));
  }
}

function resolveAnchorInScene(anchor, sc, scStartIdx, scEndIdx, fallbackTime) {
  if (!anchor || !anchor.word) {
    return anchor && typeof anchor.rel === "number" ? sc.startSec + anchor.rel : fallbackTime;
  }
  const hitIdx = findWordIndex(anchor.word, anchor.nth || 1, scStartIdx, scEndIdx);
  if (hitIdx !== -1) {
    return words[hitIdx].startSec + (anchor.offset || 0);
  }
  // Secondary broad search in case nth counts globally rather than inside scene window
  const globalIdx = findWordIndex(anchor.word, anchor.nth || 1, 0, words.length - 1);
  if (
    globalIdx !== -1 &&
    words[globalIdx].startSec >= sc.startSec - 0.6 &&
    words[globalIdx].startSec <= sc.endSec + 0.3
  ) {
    return words[globalIdx].startSec + (anchor.offset || 0);
  }
  return typeof anchor.rel === "number" ? sc.startSec + anchor.rel : fallbackTime;
}

const rows = [];

for (let i = 0; i < scenes.length; i++) {
  const sc = scenes[i];
  const scStartIdx = sceneWordStartIdx[i];
  const scEndIdx = i + 1 < scenes.length ? Math.max(scStartIdx, sceneWordStartIdx[i + 1] - 1) : words.length - 1;
  const maxClamp = Math.max(sc.startSec + 0.1, sc.endSec - 0.3);

  sc.elements = (sc.elements || []).map((rawEl, elIdx) => {
    const el = { ...rawEl };
    const fallbackT = sc.startSec + elIdx * 0.3;
    const rawT =
      typeof el.startSec === "number"
        ? el.startSec
        : resolveAnchorInScene(el.at, sc, scStartIdx, scEndIdx, fallbackT);
    const clamped = Math.min(Math.max(rawT, sc.startSec), maxClamp);
    el.startSec = parseFloat(clamped.toFixed(2));
    el.endSec = typeof el.endSec === "number" ? parseFloat(Math.min(el.endSec, sc.endSec).toFixed(2)) : sc.endSec;

    if (el.switchAtWord) {
      const swT = resolveAnchorInScene(
        typeof el.switchAtWord === "string" ? { word: el.switchAtWord } : el.switchAtWord,
        sc,
        scStartIdx,
        scEndIdx,
        el.startSec + 1.1
      );
      el.switchAt = parseFloat(Math.min(Math.max(swT, el.startSec + 0.2), sc.endSec - 0.2).toFixed(2));
    }
    if (el.clickAtWord) {
      const clT = resolveAnchorInScene(
        typeof el.clickAtWord === "string" ? { word: el.clickAtWord } : el.clickAtWord,
        sc,
        scStartIdx,
        scEndIdx,
        el.startSec + 1.1
      );
      el.clickAt = parseFloat(Math.min(Math.max(clT, el.startSec + 0.2), sc.endSec - 0.2).toFixed(2));
    }

    rows.push({
      scene: sc.id,
      start: sc.startSec.toFixed(2),
      end: sc.endSec.toFixed(2),
      element: `${el.type}${el.label ? `(${el.label})` : el.text ? `(${el.text.replace(/\n/g, " ").slice(0, 18)})` : ""}`,
      appear: el.startSec.toFixed(2),
    });
    return el;
  });
}

meta.durationSec = parseFloat((audioDur + 0.4).toFixed(2));
const resolved = { meta, scenes };

const outRoot = path.join(rootDir, "reels", slug, "reel.resolved.json");
const outPub = path.join(rootDir, "public", "reels", slug, "reel.resolved.json");
fs.mkdirSync(path.dirname(outRoot), { recursive: true });
fs.mkdirSync(path.dirname(outPub), { recursive: true });
fs.writeFileSync(outRoot, JSON.stringify(resolved, null, 2), "utf-8");
fs.writeFileSync(outPub, JSON.stringify(resolved, null, 2), "utf-8");

console.log(`\n⏱️  Snap-Timing Summary for "${slug}" (Audio=${audioDur.toFixed(2)}s -> Target=${(audioDur + 0.4).toFixed(2)}s)`);
console.log("----------------------------------------------------------------------------------");
console.log("Scene          | Start  | End    | Element                        | Appear");
console.log("----------------------------------------------------------------------------------");
for (const r of rows) {
  console.log(
    `${r.scene.padEnd(14)} | ${r.start.padStart(6)} | ${r.end.padStart(6)} | ${r.element.padEnd(30)} | ${r.appear.padStart(6)}s`
  );
}
console.log("----------------------------------------------------------------------------------");
const totalLen = scenes[scenes.length - 1]?.endSec || 0;
if (Math.abs(totalLen - (audioDur + 0.4)) > 0.1) {
  console.warn(`⚠️ Total video length (${totalLen}s) differs from audio + 0.4s (${(audioDur + 0.4).toFixed(2)}s)`);
}
console.log(`✅ Saved resolved config -> reels/${slug}/reel.resolved.json\n`);
