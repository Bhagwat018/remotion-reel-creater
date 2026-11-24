import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const userDataDir = path.join(rootDir, ".instagram-session-viralpod");

async function main() {
  console.log("🚀 Launching browser with viralpod session...");
  const context = await chromium.launchPersistentContext(userDataDir, {
    headless: true,
    viewport: { width: 1280, height: 900 },
  });

  const page = await context.newPage();
  console.log("🌐 Navigating to https://www.instagram.com/gta6gamingofficial_ ...");
  await page.goto("https://www.instagram.com/gta6gamingofficial_/", {
    waitUntil: "networkidle",
    timeout: 45000,
  });

  await page.waitForTimeout(4000);
  await page.screenshot({ path: "/tmp/gta6gamingofficial_home.jpg", fullPage: false });
  console.log("📸 Saved home screenshot: /tmp/gta6gamingofficial_home.jpg");

  // Go to reels tab
  console.log("🌐 Navigating directly to reels tab: https://www.instagram.com/gta6gamingofficial_/reels/ ...");
  await page.goto("https://www.instagram.com/gta6gamingofficial_/reels/", {
    waitUntil: "networkidle",
    timeout: 45000,
  });
  await page.waitForTimeout(4000);
  await page.screenshot({ path: "/tmp/gta6gamingofficial_reels.jpg", fullPage: false });
  console.log("📸 Saved reels screenshot: /tmp/gta6gamingofficial_reels.jpg");

  // Extract reels information
  const reelsInfo = await page.evaluate(() => {
    const items = [];
    // Links to reels
    const links = document.querySelectorAll('a[href*="/reel/"]');
    for (const a of links) {
      const href = a.href;
      const text = a.innerText || "";
      // Search for play count in the text or aria-label
      const aria = a.getAttribute("aria-label") || "";
      items.push({ href, text, aria });
    }
    return items;
  });

  console.log(`📊 Found ${reelsInfo.length} reels links on the page`);
  console.log("Reels:", JSON.stringify(reelsInfo, null, 2));

  // Let's also inspect the top 3 individual reels to get their captions, text, comments, views
  const details = [];
  const uniqueHrefs = [...new Set(reelsInfo.map((r) => r.href))].slice(0, 5);

  for (let i = 0; i < uniqueHrefs.length; i++) {
    const reelUrl = uniqueHrefs[i];
    console.log(`\n🔍 Inspecting Reel ${i + 1}: ${reelUrl}`);
    try {
      await page.goto(reelUrl, { waitUntil: "networkidle", timeout: 30000 });
      await page.waitForTimeout(3000);
      const shotPath = `/tmp/gta6_reel_${i + 1}.jpg`;
      await page.screenshot({ path: shotPath });

      const reelData = await page.evaluate(() => {
        // Caption
        const h1 = document.querySelector("h1");
        const titleText = h1 ? h1.innerText : "";
        // Spans or descriptions
        const allText = document.body.innerText;
        // Find play count or like count
        const likeSpans = Array.from(document.querySelectorAll("span")).map((s) => s.innerText);
        return {
          titleText,
          pageTextSnippet: allText.slice(0, 1000),
        };
      });

      details.push({
        url: reelUrl,
        screenshot: shotPath,
        ...reelData,
      });
    } catch (e) {
      console.error(`Failed to inspect ${reelUrl}:`, e.message);
    }
  }

  fs.writeFileSync("/tmp/gta6_analysis_data.json", JSON.stringify(details, null, 2));
  console.log("💾 Saved analysis data to /tmp/gta6_analysis_data.json");

  await context.close();
}

main().catch((err) => {
  console.error("❌ Fatal Error:", err);
  process.exit(1);
});
