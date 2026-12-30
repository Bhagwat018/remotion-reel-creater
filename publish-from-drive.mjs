import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { google } from "googleapis";
import { publishYouTubeShort } from "./youtube.mjs";
import { checkMetaTokenHealth, publishFacebookReel, publishInstagramReel } from "./meta.mjs";

const DRY_RUN = String(process.env.DRY_RUN || "false").toLowerCase() === "true";
const CLEANUP_RELEASE_ASSETS =
  String(process.env.CLEANUP_RELEASE_ASSETS || "true").toLowerCase() !== "false";
const RELEASE_TAG = process.env.GITHUB_RELEASE_TAG || "reel-assets";
const ENABLED_PLATFORMS = new Set(
  String(process.env.PLATFORMS || "youtube,facebook,instagram")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
);

function getRequiredEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function parseServiceAccountCredentials(raw) {
  const trimmed = raw.trim();
  if (trimmed.startsWith("{")) {
    return JSON.parse(trimmed);
  }
  const decoded = Buffer.from(trimmed, "base64").toString("utf8");
  return JSON.parse(decoded);
}

function getDriveClient() {
  const credentials = parseServiceAccountCredentials(
    getRequiredEnv("GDRIVE_SERVICE_ACCOUNT_JSON")
  );
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/drive"],
  });
  return google.drive({ version: "v3", auth });
}

async function listFolderChildren(drive, folderId, onlyFolders = false) {
  const mimeClause = onlyFolders
    ? "and mimeType = 'application/vnd.google-apps.folder'"
    : "and mimeType != 'application/vnd.google-apps.folder'";
  const q = `'${folderId}' in parents and trashed = false ${mimeClause}`;

  const res = await drive.files.list({
    q,
    fields: "files(id, name, mimeType, createdTime, size)",
    orderBy: "createdTime asc",
    pageSize: 100,
    supportsAllDrives: true,
    includeItemsFromAllDrives: true,
  });
  return res.data.files || [];
}

async function downloadDriveFile(drive, fileId, destPath) {
  const res = await drive.files.get(
    { fileId, alt: "media", supportsAllDrives: true },
    { responseType: "stream" }
  );

  await new Promise((resolve, reject) => {
    const writer = fs.createWriteStream(destPath);
    res.data.on("error", reject);
    writer.on("error", reject);
    writer.on("finish", resolve);
    res.data.pipe(writer);
  });
}

/**
 * Downloads and joins split binary chunks (*.mp4.part001..N) into a single full-quality .mp4 file.
 */
async function downloadAndJoinChunks(drive, chunkFiles, workDir, outputMp4Path) {
  const outStream = fs.createWriteStream(outputMp4Path);
  let totalBytes = 0;

  try {
    for (let i = 0; i < chunkFiles.length; i++) {
      const chunk = chunkFiles[i];
      const tempChunkPath = path.join(workDir, `__chunk_${i}.bin`);
      await downloadDriveFile(drive, chunk.id, tempChunkPath);
      const buf = fs.readFileSync(tempChunkPath);
      totalBytes += buf.length;
      outStream.write(buf);
      fs.unlinkSync(tempChunkPath);
    }
    await new Promise((resolve, reject) => {
      outStream.on("error", reject);
      outStream.end(resolve);
    });
  } catch (err) {
    outStream.destroy();
    throw err;
  }

  console.log(
    `🧩 Joined ${chunkFiles.length} chunk(s) into ${path.basename(outputMp4Path)} (${(totalBytes / (1024 * 1024)).toFixed(2)} MB full master)`
  );
  return outputMp4Path;
}

async function upsertDriveJson(drive, folderId, filename, data, existingFileId = null) {
  const body = JSON.stringify(data, null, 2);
  if (existingFileId) {
    await drive.files.update({
      fileId: existingFileId,
      media: { mimeType: "application/json", body },
      supportsAllDrives: true,
    });
    return existingFileId;
  }
  try {
    const res = await drive.files.create({
      requestBody: {
        name: filename,
        parents: [folderId],
        mimeType: "application/json",
      },
      media: { mimeType: "application/json", body },
      fields: "id",
      supportsAllDrives: true,
    });
    return res.data.id;
  } catch (err) {
    if (String(err?.message || "").includes("storage quota") || err?.code === 403) {
      console.warn(`⚠️ Skipping ${filename} write (Service Account has no personal Drive storage quota)`);
      return null;
    }
    throw err;
  }
}

async function moveDriveFolder(drive, folderId, fromParentId, toParentId) {
  await drive.files.update({
    fileId: folderId,
    addParents: toParentId,
    removeParents: fromParentId,
    fields: "id, parents",
    supportsAllDrives: true,
  });
}

function runGh(args) {
  return execFileSync("gh", args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function ensureGitHubRelease(repo, tag) {
  try {
    runGh(["release", "view", tag, "--repo", repo]);
  } catch {
    console.log(`📦 [GitHub] Creating release "${tag}" in ${repo}...`);
    runGh([
      "release",
      "create",
      tag,
      "--repo",
      repo,
      "--title",
      "Reel Assets (Auto-Publisher)",
      "--notes",
      "Public HTTPS media assets for Instagram Reels Cloud Auto-Publisher.",
    ]);
  }
}

async function verifyPublicUrl(url) {
  for (let attempt = 1; attempt <= 5; attempt++) {
    const res = await fetch(url, { method: "HEAD", redirect: "follow" });
    if (res.ok) return true;
    await new Promise((r) => setTimeout(r, 2000));
  }
  throw new Error(`Uploaded GitHub Release asset not reachable at ${url}`);
}

async function uploadAssetsToGitHubRelease(repo, tag, localPaths) {
  ensureGitHubRelease(repo, tag);
  const validPaths = localPaths.filter((p) => p && fs.existsSync(p));
  if (validPaths.length === 0) return {};

  console.log(`☁️  [GitHub] Uploading ${validPaths.length} asset(s) to release "${tag}"...`);
  runGh(["release", "upload", tag, ...validPaths, "--repo", repo, "--clobber"]);

  const urls = {};
  for (const filePath of validPaths) {
    const assetName = path.basename(filePath);
    const publicUrl = `https://github.com/${repo}/releases/download/${tag}/${encodeURIComponent(assetName)}`;
    await verifyPublicUrl(publicUrl);
    urls[assetName] = publicUrl;
  }
  return urls;
}

function deleteAssetsFromGitHubRelease(repo, tag, assetNames) {
  for (const name of assetNames) {
    if (!name) continue;
    try {
      runGh(["release", "delete-asset", tag, name, "--repo", repo, "--yes"]);
      console.log(`🧹 [GitHub] Cleaned up release asset: ${name}`);
    } catch (err) {
      console.warn(`⚠️  [GitHub] Could not delete release asset ${name}: ${err.message}`);
    }
  }
}

function buildFullCaption(post) {
  const baseCaption = String(post.caption || post.description || "").trim();
  const hashtags = Array.isArray(post.hashtags)
    ? post.hashtags
        .map((h) => String(h).trim().toLowerCase())
        .filter(Boolean)
        .map((h) => (h.startsWith("#") ? h : `#${h}`))
        .join(" ")
    : String(post.hashtags || "").trim().toLowerCase();

  if (!hashtags) return baseCaption;
  if (baseCaption.toLowerCase().includes(hashtags)) return baseCaption;
  return `${baseCaption}\n\n${hashtags}`.trim();
}

function buildYouTubeDescription(post) {
  const caption = buildFullCaption(post);
  const keywords = Array.isArray(post.keywords)
    ? post.keywords.join(", ")
    : Array.isArray(post.tags)
      ? post.tags.join(", ")
      : "";

  const parts = [caption];
  if (keywords && !caption.toLowerCase().includes("topics:")) {
    parts.push(`Topics: ${keywords}`);
  }
  return parts.filter(Boolean).join("\n\n").trim();
}

function findSortedChunkFiles(files) {
  return files
    .filter((f) => /\.mp4\.part\d+$/i.test(f.name))
    .sort((a, b) => {
      const na = parseInt(a.name.match(/\.part(\d+)$/i)[1], 10);
      const nb = parseInt(b.name.match(/\.part(\d+)$/i)[1], 10);
      return na - nb;
    });
}

async function processReelFolder(drive, folder, queueFolderId, publishedFolderId) {
  console.log(`\n============================================================`);
  console.log(`🚀 Processing queued reel folder: ${folder.name}`);
  console.log(`============================================================`);

  const files = await listFolderChildren(drive, folder.id, false);
  const mp4File = files.find((f) => f.name.toLowerCase().endsWith(".mp4"));
  const chunkFiles = findSortedChunkFiles(files);
  const postFile = files.find((f) => f.name.toLowerCase() === "post.json");
  const coverFile =
    files.find((f) => /cover.*\.(jpg|jpeg|png)$/i.test(f.name)) ||
    files.find((f) => /\.(jpg|jpeg|png)$/i.test(f.name));
  const statusFile = files.find((f) => f.name.toLowerCase() === "publish-status.json");

  if ((!mp4File && chunkFiles.length === 0) || !postFile) {
    console.log(
      `⏭️  Skipping "${folder.name}" — waiting for required files (mp4=${Boolean(mp4File)}, chunks=${chunkFiles.length}, post.json=${Boolean(postFile)}).`
    );
    return { skipped: true };
  }

  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "twgz-reel-"));
  const localPost = path.join(workDir, "post.json");
  const localCover = coverFile ? path.join(workDir, coverFile.name) : null;
  const localStatus = path.join(workDir, "publish-status.json");

  try {
    // Download post.json first to verify chunk count & schedule gate before heavy video download
    await downloadDriveFile(drive, postFile.id, localPost);
    const post = JSON.parse(fs.readFileSync(localPost, "utf8"));
    const isBreaking = post.priority === "breaking" || /^breaking-/i.test(folder.name);
    if (isBreaking) {
      console.log(`⚡ FAST-LANE BREAKING REEL DETECTED: "${folder.name}" — publishing with top priority!`);
    }

    if (!mp4File && post.videoChunkCount && chunkFiles.length < Number(post.videoChunkCount)) {
      console.log(
        `⏭️  Skipping "${folder.name}" — waiting for all chunks (${chunkFiles.length}/${post.videoChunkCount} uploaded so far).`
      );
      return { skipped: true };
    }

    if (post.publishAfterIso && Date.parse(post.publishAfterIso) > Date.now()) {
      console.log(`⏰ Deferring "${folder.name}" until ${post.publishAfterIso}`);
      return { deferred: true };
    }

    const assembledName = mp4File
      ? mp4File.name
      : chunkFiles[0].name.replace(/\.part\d+$/i, "");
    const localVideo = path.join(workDir, assembledName);

    const fullCaption = buildFullCaption(post);
    const ytDescription = buildYouTubeDescription(post);
    const ytTags = Array.isArray(post.tags)
      ? post.tags
      : Array.isArray(post.keywords)
        ? post.keywords
        : [];

    const wantYT = ENABLED_PLATFORMS.has("youtube") && post.platforms?.youtube !== false;
    const wantFB = ENABLED_PLATFORMS.has("facebook") && post.platforms?.facebook !== false;
    const wantIG = ENABLED_PLATFORMS.has("instagram") && post.platforms?.instagram !== false;

    if (DRY_RUN) {
      console.log(`🧪 [DRY_RUN] Would publish "${post.title || folder.name}":`);
      console.log(
        `   - Video: ${mp4File ? mp4File.name : `${assembledName} (${chunkFiles.length} chunks)`} | Cover: ${coverFile?.name || "none"}`
      );
      console.log(`   - Targets: YT=${wantYT}, FB=${wantFB}, IG=${wantIG}`);
      console.log(`   - Pinned comment: ${post.pinnedComment ? "yes" : "none"}`);
      console.log(`   - Caption preview: ${fullCaption.slice(0, 120)}...`);
      return { dryRun: true };
    }

    // Download video (either single .mp4 or auto-join chunks) + cover thumbnail
    if (mp4File) {
      console.log(`⬇️  Downloading ${mp4File.name}${coverFile ? ` + ${coverFile.name}` : ""}...`);
      await downloadDriveFile(drive, mp4File.id, localVideo);
    } else {
      console.log(
        `⬇️  Downloading & joining ${chunkFiles.length} chunks into ${assembledName}${coverFile ? ` + ${coverFile.name}` : ""}...`
      );
      await downloadAndJoinChunks(drive, chunkFiles, workDir, localVideo);
    }

    if (coverFile && localCover) {
      await downloadDriveFile(drive, coverFile.id, localCover);
    }

    let status = {
      slug: post.slug || folder.name,
      youtube: { done: false },
      facebook: { done: false },
      instagram: { done: false },
    };

    if (statusFile) {
      await downloadDriveFile(drive, statusFile.id, localStatus);
      status = { ...status, ...JSON.parse(fs.readFileSync(localStatus, "utf8")) };
    }

    let statusFileId = statusFile?.id || null;
    const errors = [];

    // 1. YouTube Shorts
    if (wantYT && !status.youtube?.done) {
      try {
        const ytRes = await publishYouTubeShort({
          videoPath: localVideo,
          coverPath: localCover,
          title: post.title || folder.name,
          description: ytDescription,
          tags: ytTags,
          categoryId: post.youtubeCategoryId || "28",
          containsSyntheticMedia: post.containsSyntheticMedia !== false,
          publishAtIso: post.youtubePublishAtIso || null,
          pinnedComment: post.pinnedComment || null,
        });
        status.youtube = { done: true, ...ytRes, publishedAt: new Date().toISOString() };
        statusFileId = await upsertDriveJson(drive, folder.id, "publish-status.json", status, statusFileId);
      } catch (err) {
        console.error(`❌ [YouTube] Failed for ${folder.name}: ${err.message}`);
        status.youtube = { done: false, error: err.message, failedAt: new Date().toISOString() };
        errors.push(`YouTube: ${err.message}`);
      }
    }

    // 2. Facebook Reels (with custom thumbnail + auto first comment)
    if (wantFB && !status.facebook?.done) {
      try {
        const fbRes = await publishFacebookReel({
          videoPath: localVideo,
          coverPath: localCover,
          caption: fullCaption,
          publishAtUnix: post.facebookPublishAtUnix || null,
          pinnedComment: post.pinnedComment || null,
        });
        status.facebook = { done: true, ...fbRes, publishedAt: new Date().toISOString() };
        statusFileId = await upsertDriveJson(drive, folder.id, "publish-status.json", status, statusFileId);
      } catch (err) {
        console.error(`❌ [Facebook] Failed for ${folder.name}: ${err.message}`);
        status.facebook = { done: false, error: err.message, failedAt: new Date().toISOString() };
        errors.push(`Facebook: ${err.message}`);
      }
    }

    // 3. Instagram Reels (via GitHub Release public URLs + cover_url + auto first comment)
    if (wantIG && !status.instagram?.done) {
      const repo = getRequiredEnv("GITHUB_REPOSITORY");
      const uploadedAssetNames = [];
      try {
        const urls = await uploadAssetsToGitHubRelease(repo, RELEASE_TAG, [
          localVideo,
          localCover,
        ]);
        const videoAssetName = path.basename(localVideo);
        const coverAssetName = localCover ? path.basename(localCover) : null;
        uploadedAssetNames.push(videoAssetName);
        if (coverAssetName) uploadedAssetNames.push(coverAssetName);

        const igRes = await publishInstagramReel({
          videoUrl: urls[videoAssetName],
          coverUrl: coverAssetName ? urls[coverAssetName] : null,
          caption: fullCaption,
          shareToFeed: post.shareToFeed !== false,
          pinnedComment: post.pinnedComment || null,
        });
        status.instagram = { done: true, ...igRes, publishedAt: new Date().toISOString() };
        statusFileId = await upsertDriveJson(drive, folder.id, "publish-status.json", status, statusFileId);

        if (CLEANUP_RELEASE_ASSETS) {
          deleteAssetsFromGitHubRelease(repo, RELEASE_TAG, uploadedAssetNames);
        }
      } catch (err) {
        console.error(`❌ [Instagram] Failed for ${folder.name}: ${err.message}`);
        status.instagram = { done: false, error: err.message, failedAt: new Date().toISOString() };
        errors.push(`Instagram: ${err.message}`);
      }
    }

    statusFileId = await upsertDriveJson(drive, folder.id, "publish-status.json", status, statusFileId);

    const allDone =
      (!wantYT || status.youtube?.done) &&
      (!wantFB || status.facebook?.done) &&
      (!wantIG || status.instagram?.done);

    if (allDone) {
      await moveDriveFolder(drive, folder.id, queueFolderId, publishedFolderId);
      console.log(`🎉 Moved "${folder.name}" from Queue -> Published!`);
      return { published: true, status };
    }

    console.warn(`⚠️  "${folder.name}" kept in Queue for retry on next run. Errors: ${errors.join(" | ")}`);
    return { partial: true, errors };
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

async function main() {
  const queueFolderId = getRequiredEnv("GDRIVE_QUEUE_FOLDER_ID");
  const publishedFolderId = getRequiredEnv("GDRIVE_PUBLISHED_FOLDER_ID");

  await checkMetaTokenHealth();

  const drive = getDriveClient();
  const queuedFolders = await listFolderChildren(drive, queueFolderId, true);

  // Fast-Lane Priority Sort: breaking-* folders jump straight to #1 in the queue
  queuedFolders.sort((a, b) => {
    const aBreaking = /^breaking-/i.test(a.name) ? 0 : 1;
    const bBreaking = /^breaking-/i.test(b.name) ? 0 : 1;
    if (aBreaking !== bBreaking) return aBreaking - bBreaking;
    return a.name.localeCompare(b.name);
  });

  if (queuedFolders.length === 0) {
    console.log("✨ Google Drive Queue is empty. Nothing to publish.");
    return;
  }

  console.log(`📂 Found ${queuedFolders.length} queued reel folder(s). Enabled platforms: ${[...ENABLED_PLATFORMS].join(", ")}`);

  let hadFailure = false;
  const maxPerRun = Number(process.env.MAX_REELS_PER_RUN || 1);
  for (const folder of queuedFolders.slice(0, maxPerRun)) {
    const result = await processReelFolder(drive, folder, queueFolderId, publishedFolderId);
    if (result?.partial) {
      hadFailure = true;
    }
  }

  if (hadFailure) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("💥 Fatal publisher error:", err);
  process.exit(1);
});