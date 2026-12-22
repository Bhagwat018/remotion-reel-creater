#!/usr/bin/env node
/**
 * Priority-based 4-slot/day Reel Schedule Manager (IST).
 * Rolling window: Today + Upcoming 2 Days (and beyond if overflow).
 *
 * Peak Slots (IST): 08:30, 12:30, 18:30, 21:30
 * Priorities:
 *   P0 = Urgent / Time-Sensitive (e.g. IPO closing today, breaking news)
 *   P1 = Timely / Trending
 *   P2 = Evergreen
 *
 * Usage:
 *   node scripts/schedule-manager.mjs --add --slug=<slug> --priority=P0 --reason="IPO closing today" --title="..." --caption="..." --hashtags="..."
 *   node scripts/schedule-manager.mjs --list
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const queueFile = path.join(rootDir, "schedule-queue.json");

const PEAK_SLOTS_IST = ["08:30", "12:30", "18:30", "21:30"];
const PRIORITY_RANK = { P0: 0, P1: 1, P2: 2 };

function parseArgs(argv) {
  const args = { add: false, list: false, slug: "", priority: "P2", reason: "", title: "", caption: "", hashtags: "" };
  for (const arg of argv.slice(2)) {
    if (arg === "--add") args.add = true;
    else if (arg === "--list") args.list = true;
    else if (arg.startsWith("--slug=")) args.slug = arg.slice(7).trim();
    else if (arg.startsWith("--priority=")) args.priority = arg.slice(11).trim().toUpperCase();
    else if (arg.startsWith("--reason=")) args.reason = arg.slice(9).trim();
    else if (arg.startsWith("--title=")) args.title = arg.slice(8).trim();
    else if (arg.startsWith("--caption=")) args.caption = arg.slice(10).trim();
    else if (arg.startsWith("--hashtags=")) args.hashtags = arg.slice(11).trim();
  }
  if (!["P0", "P1", "P2"].includes(args.priority)) args.priority = "P2";
  return args;
}

function loadQueue() {
  if (!fs.existsSync(queueFile)) return { items: [] };
  try {
    return JSON.parse(fs.readFileSync(queueFile, "utf8"));
  } catch {
    return { items: [] };
  }
}

function saveQueue(data) {
  fs.writeFileSync(queueFile, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function getIstDateStr(offsetDays = 0) {
  const now = new Date();
  const istMs = now.getTime() + 5.5 * 60 * 60 * 1000 + offsetDays * 86400000;
  return new Date(istMs).toISOString().slice(0, 10);
}

function toIsoFromIst(dateStr, timeStr) {
  return new Date(`${dateStr}T${timeStr}:00+05:30`).toISOString();
}

function generateCandidateSlots(daysAhead = 7) {
  const nowMs = Date.now() + 10 * 60 * 1000; // at least 10 min from now
  const slots = [];
  for (let d = 0; d <= daysAhead; d++) {
    const dateStr = getIstDateStr(d);
    for (const timeStr of PEAK_SLOTS_IST) {
      const iso = toIsoFromIst(dateStr, timeStr);
      if (new Date(iso).getTime() > nowMs) {
        slots.push({ dateStr, timeStr, iso, label: `${dateStr} ${timeStr} IST` });
      }
    }
  }
  return slots;
}

function findNextFreeSlot(items, startAfterIso = null) {
  const taken = new Set(items.map((it) => it.publishAt));
  const candidates = generateCandidateSlots(14);
  for (const s of candidates) {
    if (startAfterIso && s.iso <= startAfterIso) continue;
    if (!taken.has(s.iso)) return s;
  }
  return candidates[candidates.length - 1];
}

function assignSlot(queue, newItem) {
  const existingIdx = queue.items.findIndex((it) => it.slug === newItem.slug);
  if (existingIdx !== -1) {
    return queue.items[existingIdx];
  }

  // P0 Urgent: try today's nearest slot; if today is full with P2, bump the latest P2 today
  if (newItem.priority === "P0") {
    const todayStr = getIstDateStr(0);
    const todaySlots = generateCandidateSlots(0);
    const takenMap = new Map(queue.items.map((it) => [it.publishAt, it]));

    for (const s of todaySlots) {
      if (!takenMap.has(s.iso)) {
        newItem.publishAt = s.iso;
        newItem.slotLabel = s.label;
        queue.items.push(newItem);
        return newItem;
      }
    }

    // Today is full — look for a P2 item today (not yet uploaded) to bump
    const bumpable = queue.items
      .filter((it) => it.slotLabel?.startsWith(todayStr) && it.priority === "P2" && it.youtubeStatus !== "scheduled")
      .sort((a, b) => b.publishAt.localeCompare(a.publishAt));

    if (bumpable.length > 0) {
      const victim = bumpable[0];
      const freedIso = victim.publishAt;
      const freedLabel = victim.slotLabel;
      const nextSlot = findNextFreeSlot(queue.items);
      victim.publishAt = nextSlot.iso;
      victim.slotLabel = nextSlot.label;

      newItem.publishAt = freedIso;
      newItem.slotLabel = freedLabel;
      queue.items.push(newItem);
      return newItem;
    }
  }

  const slot = findNextFreeSlot(queue.items);
  newItem.publishAt = slot.iso;
  newItem.slotLabel = slot.label;
  queue.items.push(newItem);
  return newItem;
}

function printChatSummary(item) {
  console.log("\n=======================================================");
  console.log("📅 REEL SCHEDULED — COPY-PASTE FOR IG & FACEBOOK");
  console.log("=======================================================");
  console.log(`Slug:       ${item.slug}`);
  console.log(`Slot (IST): ${item.slotLabel}`);
  console.log(`Priority:   ${item.priority}${item.reason ? ` (${item.reason})` : ""}`);
  console.log(`MP4:        out/${item.slug}.mp4`);
  console.log(`Cover:      out/${item.slug}-cover.jpg`);
  console.log(`Title:      ${item.title || "(add title)"}`);
  console.log(`Caption:    ${item.caption || "(add caption)"}`);
  console.log(`Hashtags:   ${item.hashtags || "#sharemarket #stockmarketindia #techwithgenz #viralreels"}`);
  console.log("=======================================================\n");
}

function main() {
  const args = parseArgs(process.argv);
  const queue = loadQueue();

  if (args.list) {
    const sorted = [...queue.items].sort((a, b) => a.publishAt.localeCompare(b.publishAt));
    if (sorted.length === 0) {
      console.log("Schedule queue is empty.");
      return;
    }
    console.log("\nUpcoming Reel Schedule (4 slots/day IST):");
    for (const it of sorted) {
      console.log(`- [${it.slotLabel}] (${it.priority}) ${it.slug} | YT: ${it.youtubeStatus || "pending"}`);
    }
    return;
  }

  if (args.add) {
    if (!args.slug) {
      console.error("Error: --slug=<slug> is required with --add");
      process.exit(1);
    }
    const item = assignSlot(queue, {
      slug: args.slug,
      priority: args.priority,
      reason: args.reason,
      title: args.title,
      caption: args.caption,
      hashtags: args.hashtags,
      youtubeStatus: "pending",
      youtubeVideoId: null,
      createdAt: new Date().toISOString(),
    });
    saveQueue(queue);
    printChatSummary(item);
    return;
  }

  console.log("Use --add --slug=<slug> ... or --list");
}

main();
