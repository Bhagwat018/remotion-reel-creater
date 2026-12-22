#!/usr/bin/env node
/**
 * Polls a Google Sheet (linked to a Google Form) for new Instagram Reel URLs
 * and spawns a brand-new Antigravity conversation for each new URL.
 *
 * Usage:
 *   node scripts/poll-form-reels.mjs --sheet="https://docs.google.com/spreadsheets/d/<ID>/edit" --once
 *   node scripts/poll-form-reels.mjs --sheet="<ID_OR_URL>" --interval=60
 *
 * Env vars:
 *   GOOGLE_SHEET_URL          Google Sheet URL or ID (optional if --sheet is passed)
 *   ANTIGRAVITY_LS_ADDRESS    Set automatically inside Antigravity shell
 *   ANTIGRAVITY_CSRF_TOKEN    Set automatically inside Antigravity shell
 *   ANTIGRAVITY_PROJECT_ID    Set automatically inside Antigravity shell
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const stateFile = path.join(rootDir, ".reel-queue-processed.json");

function parseArgs(argv) {
  const args = { once: false, dryRun: false, interval: 60, sheet: "" };
  for (const arg of argv.slice(2)) {
    if (arg === "--once") args.once = true;
    else if (arg === "--dry-run") args.dryRun = true;
    else if (arg.startsWith("--interval=")) args.interval = Math.max(15, Number(arg.split("=")[1]) || 60);
    else if (arg.startsWith("--sheet=")) args.sheet = arg.slice("--sheet=".length).trim();
  }
  return args;
}

function toCsvExportUrl(sheetInput) {
  if (!sheetInput) return "";
  if (sheetInput.includes("/export?format=csv")) return sheetInput;
  const match = sheetInput.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  const id = match ? match[1] : sheetInput;
  return `https://docs.google.com/spreadsheets/d/${id}/export?format=csv`;
}

function parseCsvRows(csvText) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && next === "\n") i++;
      row.push(field.trim());
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((c) => c.length > 0)) rows.push(row);
  }
  return rows;
}

function loadProcessed() {
  if (!fs.existsSync(stateFile)) return { urls: {} };
  try {
    return JSON.parse(fs.readFileSync(stateFile, "utf8"));
  } catch {
    return { urls: {} };
  }
}

function saveProcessed(state) {
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2) + "\n", "utf8");
}

function extractInstagramUrl(row) {
  for (const cell of row) {
    const m = cell.match(/https?:\/\/(?:www\.)?instagram\.com\/[^\s,]+/i);
    if (m) return m[0].replace(/\/+$/, "");
  }
  return null;
}

function getReelShortId(url) {
  const clean = url.split("?")[0].replace(/\/+$/, "");
  return clean.split("/").slice(-1)[0] || "Instagram";
}

async function startConversationForReel(url, notes, dryRun) {
  const lsAddress = process.env.ANTIGRAVITY_LS_ADDRESS;
  const csrfToken = process.env.ANTIGRAVITY_CSRF_TOKEN;
  const projectId = process.env.ANTIGRAVITY_PROJECT_ID;

  const promptText = [
    `Instagram reel URL: ${url}`,
    notes ? `Notes: ${notes}` : null,
    `Follow Voiceover.md -> MP3.md -> MP4.md directly. Keep responses brief, avoid redundant reads, render final MP4, and reply with the MP4 path + schedule summary.`,
  ]
    .filter(Boolean)
    .join("\n");

  if (dryRun) {
    console.log(`[DRY-RUN] Would create conversation for: ${url}`);
    return { conversation: { id: "dry-run" } };
  }

  if (!lsAddress || !csrfToken) {
    throw new Error(
      "Missing ANTIGRAVITY_LS_ADDRESS or ANTIGRAVITY_CSRF_TOKEN. Run this script from Antigravity or a scheduled automation."
    );
  }

  const body = {
    title: `Reel: ${getReelShortId(url)}`,
    tags: ["reel-queue"],
    model: "flash",
    prompt: [{ text: promptText }],
  };
  if (projectId) body.projectId = projectId;

  const res = await fetch(`http://${lsAddress}/product.v1.ConversationService/CreateConversation`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Connect-Protocol-Version": "1",
      "x-antigravity-csrf-token": csrfToken,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`CreateConversation failed (${res.status}): ${errText}`);
  }
  return res.json();
}

async function checkOnce(csvUrl, dryRun) {
  const res = await fetch(csvUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch Google Sheet CSV (${res.status}). Make sure the Sheet is shared as 'Anyone with the link can view'.`);
  }
  const csvText = await res.text();
  const rows = parseCsvRows(csvText);
  if (rows.length <= 1) {
    console.log("No data rows found yet.");
    return;
  }

  const state = loadProcessed();
  let triggered = 0;

  // Skip header row (index 0)
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const url = extractInstagramUrl(row);
    if (!url || state.urls[url]) continue;

    const notes = row.filter((c) => !c.includes("instagram.com") && !/^\d{1,2}\/\d{1,2}\/\d{4}/.test(c)).join(" | ");
    console.log(`New reel URL found: ${url}`);
    const created = await startConversationForReel(url, notes, dryRun);
    if (!dryRun) {
      state.urls[url] = {
        processedAt: new Date().toISOString(),
        conversationId: created?.conversation?.id || null,
      };
      saveProcessed(state);
    }
    triggered++;
  }

  if (triggered === 0) {
    console.log("No new Instagram URLs in sheet.");
  }
}

async function main() {
  const args = parseArgs(process.argv);
  const sheetInput = args.sheet || process.env.GOOGLE_SHEET_URL || "";
  const csvUrl = toCsvExportUrl(sheetInput);

  if (!csvUrl) {
    console.error("Error: Provide --sheet=<GOOGLE_SHEET_URL_OR_ID> or set GOOGLE_SHEET_URL.");
    process.exit(1);
  }

  console.log(`Watching Google Sheet CSV: ${csvUrl}`);
  await checkOnce(csvUrl, args.dryRun);

  if (!args.once) {
    console.log(`Polling every ${args.interval}s... (Ctrl+C to stop)`);
    setInterval(() => {
      checkOnce(csvUrl, args.dryRun).catch((err) => console.error("Poll error:", err.message));
    }, args.interval * 1000);
  }
}

main().catch((err) => {
  console.error("Fatal:", err.message);
  process.exit(1);
});
