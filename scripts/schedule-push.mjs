#!/usr/bin/env node
/**
 * Local Mac -> 3-Platform Cloud Scheduler:
 *   1. Assigns next peak IST slot in schedule-queue.json
 *   2. Schedules YouTube Shorts + Facebook Page Reel directly
 *   3. Uploads MP4 to GitHub Release (reel-assets) for Instagram
 *   4. Pushes schedule-queue.json to main so GitHub Actions publishes IG on time
 *
 * Usage:
 *   node --env-file=.env scripts/schedule-push.mjs --slug=<slug> --priority=P1 --reason="..." --title="..." --caption="..." --hashtags="..."
 */

import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";
import { getClientConfig, getValidAccessToken, uploadScheduledShort } from "../publisher/lib/youtube.mjs";
import { getMetaConfig, scheduleFacebookReel } from "../publisher/lib/meta.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const args = { slug: "", priority: "P1", reason: "", title: "", caption: "", hashtags: "#techwithgenz #Shorts" };
  for (const a of argv.slice(2)) {
    if (a.startsWith("--slug=")) args.slug = a.slice(7).trim();
    else if (a.startsWith("--priority=")) args.priority = a.slice(11).trim().toUpperCase();
    else if (a.startsWith("--reason=")) args.reason = a.slice(9).trim();
    else if (a.startsWith("--title=")) args.title = a.slice(8).trim();
    else if (a.startsWith("--caption=")) args.caption = a.slice(10).trim();
    else if (a.startsWith("--hashtags=")) args.hashtags = a.slice(11).trim();
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv);
  if (!args.slug) {
    console.error("Error: --slug=<slug> is required");
    process.exit(1);
  }

  const mp4Path = path.join(rootDir, "out", `${args.slug}.mp4`);
  if (!fs.existsSync(mp4Path)) {
    console.error(`Error: MP4 not found at ${mp4Path}`);
    process.exit(1);
  }

  // 1. Book slot in schedule-queue.json
  execSync(
    `node scripts/schedule-manager.mjs --add --slug="${args.slug}" --priority="${args.priority}" --reason="${args.reason}" --title="${args.title.replace(/"/g, '\\"')}" --caption="${args.caption.replace(/"/g, '\\"')}" --hashtags="${args.hashtags}"`,
    { cwd: rootDir, stdio: "inherit" }
  );

  const queuePath = path.join(rootDir, "schedule-queue.json");
  const queue = JSON.parse(fs.readFileSync(queuePath, "utf8"));
  const item = queue.items.find((i) => i.slug === args.slug);
  const fullCaption = `${item.caption}\n\n${item.hashtags}`.trim();

  // 2. Schedule YouTube Shorts
  if (item.youtubeStatus !== "scheduled") {
    const credDir = path.join(rootDir, "publisher/credentials");
    const ytRes = await uploadScheduledShort({
      accessToken: await getValidAccessToken(credDir, getClientConfig(credDir)),
      filePath: mp4Path,
      title: item.title,
      description: fullCaption,
      tags: ["Shorts", "techwithgenz", "science", "finance"],
      publishAtIso: item.publishAt,
    });
    item.youtubeStatus = "scheduled";
    item.youtubeVideoId = ytRes.id || null;
    console.log(`✅ YouTube Scheduled (${item.slotLabel})`);
  }

  // 3. Schedule Facebook Page Reel
  if (item.facebookStatus !== "scheduled") {
    const metaCfg = getMetaConfig();
    const fbRes = await scheduleFacebookReel({
      accessToken: metaCfg.accessToken,
      pageId: metaCfg.pageId,
      fileBytes: fs.readFileSync(mp4Path),
      description: fullCaption,
      publishAtIso: item.publishAt,
    });
    item.facebookStatus = "scheduled";
    item.facebookVideoId = fbRes.videoId;
    console.log(`✅ Facebook Scheduled: ${fbRes.videoId} (${item.slotLabel})`);
  }

  // 4. Upload MP4 to GitHub Release for Instagram cloud publishing
  execSync(`gh release view reel-assets >/dev/null 2>&1 || gh release create reel-assets --title "Reel Assets" --notes "Hosted MP4s for Instagram"`, {
    cwd: rootDir,
    stdio: "inherit",
  });
  execSync(`gh release upload reel-assets "${mp4Path}" --clobber`, { cwd: rootDir, stdio: "inherit" });
  item.instagramStatus = "pending";
  item.instagramVideoUrl = `https://github.com/Bhagwat018/remotion-reel-creater/releases/download/reel-assets/${args.slug}.mp4`;

  fs.writeFileSync(queuePath, JSON.stringify(queue, null, 2) + "\n");

  // 5. Push schedule-queue.json to main
  execSync(`git add schedule-queue.json && git commit -m "chore: schedule ${args.slug} for ${item.slotLabel}" && git push origin HEAD:main`, {
    cwd: rootDir,
    stdio: "inherit",
  });
  console.log(`🚀 All set! You can turn off your Mac — Instagram will auto-publish at ${item.slotLabel}.`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
