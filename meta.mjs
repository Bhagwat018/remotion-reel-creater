import fs from "node:fs";
import path from "node:path";

const GRAPH_VERSION = process.env.META_GRAPH_VERSION || "v21.0";
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;
const RUPLOAD_BASE = `https://rupload.facebook.com/video-upload/${GRAPH_VERSION}`;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getRequiredEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function parseJsonResponse(res, context) {
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }
  if (!res.ok || data?.error) {
    const msg = data?.error?.message || data?.raw || `HTTP ${res.status}`;
    const code = data?.error?.code ? ` (code ${data.error.code})` : "";
    const subcode = data?.error?.error_subcode ? ` [subcode ${data.error.error_subcode}]` : "";
    throw new Error(`${context} failed${code}${subcode}: ${msg}`);
  }
  return data;
}

/**
 * Optional check for Meta token validity & upcoming expiry (~60-day token lifecycle).
 * Never blocks publishing if META_APP_ID / META_APP_SECRET are not provided.
 */
export async function checkMetaTokenHealth() {
  const accessToken = process.env.META_ACCESS_TOKEN?.trim();
  if (!accessToken) return;

  const appId = process.env.META_APP_ID?.trim();
  const appSecret = process.env.META_APP_SECRET?.trim();
  if (!appId || !appSecret) {
    return;
  }

  try {
    const params = new URLSearchParams({
      input_token: accessToken,
      access_token: `${appId}|${appSecret}`,
    });
    const res = await fetch(`${GRAPH_BASE}/debug_token?${params.toString()}`);
    const json = await parseJsonResponse(res, "Meta debug_token");
    const info = json?.data;
    if (!info) return;

    if (info.is_valid === false) {
      console.warn("⚠️  [Meta] Access token is marked INVALID. Refresh META_ACCESS_TOKEN in GitHub Secrets.");
      return;
    }

    if (info.expires_at && info.expires_at > 0) {
      const daysLeft = Math.floor((info.expires_at * 1000 - Date.now()) / (1000 * 60 * 60 * 24));
      if (daysLeft <= 7) {
        console.warn(`⚠️  [Meta] Access token expires in ${daysLeft} day(s)! Renew META_ACCESS_TOKEN soon.`);
      } else {
        console.log(`ℹ️  [Meta] Token healthy (~${daysLeft} days remaining).`);
      }
    }
  } catch (err) {
    console.warn(`⚠️  [Meta] Token health check skipped: ${err.message}`);
  }
}

/**
 * Posts a best-effort first/debate comment on a published Facebook Reel or Instagram Reel.
 * Non-fatal: logs a warning instead of failing the reel publish if comment permissions are missing.
 */
async function postMetaFirstComment({ platformLabel, targetId, comment, accessToken }) {
  const message = String(comment || "").trim();
  if (!message || !targetId) return false;

  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    await sleep(attempt === 1 ? 4000 : 5000);
    try {
      const params = new URLSearchParams({
        message,
        access_token: accessToken,
      });
      const res = await fetch(`${GRAPH_BASE}/${targetId}/comments`, {
        method: "POST",
        body: params,
      });
      const data = await parseJsonResponse(res, `${platformLabel} first comment`);
      console.log(`💬 [${platformLabel}] First comment posted (comment_id=${data.id || "ok"})`);
      return true;
    } catch (err) {
      if (attempt < maxAttempts) {
        console.log(`⏳ [${platformLabel}] First comment attempt ${attempt}/${maxAttempts} retrying (${err.message})`);
      } else {
        console.warn(`⚠️  [${platformLabel}] First comment skipped (non-fatal): ${err.message}`);
      }
    }
  }
  return false;
}

/**
 * Publishes or schedules a Facebook Page Reel with optional custom cover thumbnail and first comment.
 *
 * @param {object} opts
 * @param {string} opts.videoPath - Local path to .mp4 file
 * @param {string} [opts.coverPath] - Local path to cover .jpg/.png thumbnail
 * @param {string} opts.caption - Reel description including hashtags
 * @param {number|null} [opts.publishAtUnix] - Optional Unix timestamp (seconds) to schedule instead of publishing live
 * @param {string|null} [opts.pinnedComment] - Optional debate/CTA first comment posted right after publish
 */
export async function publishFacebookReel({
  videoPath,
  coverPath = null,
  caption,
  publishAtUnix = null,
  pinnedComment = null,
}) {
  const accessToken = getRequiredEnv("META_ACCESS_TOKEN");
  const pageId = getRequiredEnv("META_PAGE_ID");

  if (!fs.existsSync(videoPath)) {
    throw new Error(`Facebook video file not found: ${videoPath}`);
  }

  const stat = fs.statSync(videoPath);
  console.log(`📘 [Facebook] Starting Reel upload (${(stat.size / (1024 * 1024)).toFixed(2)} MB)...`);

  // Step 1: Initialize upload session
  const startParams = new URLSearchParams({
    upload_phase: "start",
    access_token: accessToken,
  });
  const startRes = await fetch(`${GRAPH_BASE}/${pageId}/video_reels`, {
    method: "POST",
    body: startParams,
  });
  const startData = await parseJsonResponse(startRes, "FB Reels start");
  const videoId = startData.video_id;
  const uploadUrl = startData.upload_url || `${RUPLOAD_BASE}/${videoId}`;

  if (!videoId) {
    throw new Error("FB Reels start response did not return video_id");
  }

  // Step 2: Upload binary video bytes
  const videoBuffer = fs.readFileSync(videoPath);
  const uploadRes = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      Authorization: `OAuth ${accessToken}`,
      offset: "0",
      file_size: String(videoBuffer.length),
      "Content-Type": "application/octet-stream",
    },
    body: videoBuffer,
  });
  await parseJsonResponse(uploadRes, "FB Reels binary upload");

  // Step 3: Finish and publish (or schedule)
  const isScheduled = Boolean(publishAtUnix && Number(publishAtUnix) > Math.floor(Date.now() / 1000) + 600);
  const finishParams = new URLSearchParams({
    access_token: accessToken,
    video_id: videoId,
    upload_phase: "finish",
    description: caption,
  });

  if (isScheduled) {
    finishParams.set("video_state", "SCHEDULED");
    finishParams.set("scheduled_publish_time", String(Math.floor(publishAtUnix)));
  } else {
    finishParams.set("video_state", "PUBLISHED");
  }

  const finishRes = await fetch(`${GRAPH_BASE}/${pageId}/video_reels`, {
    method: "POST",
    body: finishParams,
  });
  const finishData = await parseJsonResponse(finishRes, "FB Reels finish");
  console.log(`✅ [Facebook] Reel submitted (video_id=${videoId}, success=${finishData.success ?? true})`);

  // Step 4: Attach custom cover thumbnail if provided
  let thumbnailApplied = false;
  if (coverPath && fs.existsSync(coverPath)) {
    thumbnailApplied = await setFacebookThumbnail({ videoId, coverPath, accessToken });
  }

  // Step 5: Post first debate/CTA comment (only for live-published reels)
  let commentPosted = false;
  if (!isScheduled && pinnedComment) {
    commentPosted = await postMetaFirstComment({
      platformLabel: "Facebook",
      targetId: videoId,
      comment: pinnedComment,
      accessToken,
    });
  }

  return {
    platform: "facebook",
    videoId,
    thumbnailApplied,
    commentPosted,
    scheduled: isScheduled,
  };
}

async function setFacebookThumbnail({ videoId, coverPath, accessToken }) {
  const maxAttempts = 5;
  const ext = path.extname(coverPath).toLowerCase();
  const mime = ext === ".png" ? "image/png" : "image/jpeg";
  const imageBytes = fs.readFileSync(coverPath);

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    await sleep(attempt === 1 ? 5000 : 6000);

    try {
      const form = new FormData();
      form.append("access_token", accessToken);
      form.append("is_preferred", "true");
      form.append(
        "source",
        new Blob([imageBytes], { type: mime }),
        path.basename(coverPath)
      );

      const res = await fetch(`${GRAPH_BASE}/${videoId}/thumbnails`, {
        method: "POST",
        body: form,
      });
      await parseJsonResponse(res, "FB Reels set thumbnail");
      console.log(`🖼️  [Facebook] Custom cover thumbnail applied to video_id=${videoId}`);
      return true;
    } catch (err) {
      if (attempt < maxAttempts) {
        console.log(`⏳ [Facebook] Thumbnail attempt ${attempt}/${maxAttempts} waiting (${err.message})`);
      } else {
        console.warn(`⚠️  [Facebook] Could not apply custom thumbnail after ${maxAttempts} tries: ${err.message}`);
      }
    }
  }
  return false;
}

/**
 * Publishes an Instagram Reel with public video_url, optional custom cover_url, and optional first comment.
 *
 * @param {object} opts
 * @param {string} opts.videoUrl - Public HTTPS URL to .mp4 (e.g., GitHub Release asset)
 * @param {string|null} [opts.coverUrl] - Public HTTPS URL to cover .jpg (e.g., GitHub Release asset)
 * @param {string} opts.caption - Reel caption including hashtags
 * @param {boolean} [opts.shareToFeed=true] - Show reel on main profile grid
 * @param {string|null} [opts.pinnedComment] - Optional debate/CTA first comment posted right after publish
 */
export async function publishInstagramReel({
  videoUrl,
  coverUrl = null,
  caption,
  shareToFeed = true,
  pinnedComment = null,
}) {
  const accessToken = getRequiredEnv("META_ACCESS_TOKEN");
  const igUserId = getRequiredEnv("META_IG_USER_ID");

  console.log(`📸 [Instagram] Creating Reel container...`);

  // Step 1: Create IG Reel media container (with cover_url if available)
  const createParams = new URLSearchParams({
    media_type: "REELS",
    video_url: videoUrl,
    caption,
    share_to_feed: shareToFeed ? "true" : "false",
    access_token: accessToken,
  });

  if (coverUrl) {
    createParams.set("cover_url", coverUrl);
  }

  const createRes = await fetch(`${GRAPH_BASE}/${igUserId}/media`, {
    method: "POST",
    body: createParams,
  });
  const createData = await parseJsonResponse(createRes, "IG create media container");
  const creationId = createData.id;

  if (!creationId) {
    throw new Error("IG create media container did not return creation id");
  }

  // Step 2: Poll container status until FINISHED
  const maxPolls = 36; // ~6 minutes max (10s interval)
  for (let i = 1; i <= maxPolls; i++) {
    await sleep(10000);
    const statusParams = new URLSearchParams({
      fields: "status_code,status",
      access_token: accessToken,
    });
    const statusRes = await fetch(`${GRAPH_BASE}/${creationId}?${statusParams.toString()}`);
    const statusData = await parseJsonResponse(statusRes, "IG poll container status");
    const statusCode = statusData.status_code;

    console.log(`⏳ [Instagram] Container ${creationId} status (${i}/${maxPolls}): ${statusCode}`);

    if (statusCode === "FINISHED") {
      break;
    }
    if (statusCode === "ERROR" || statusCode === "EXPIRED") {
      throw new Error(`IG container failed with status=${statusCode}: ${JSON.stringify(statusData)}`);
    }
    if (i === maxPolls) {
      throw new Error(`IG container timed out after ${maxPolls * 10}s (last status: ${statusCode})`);
    }
  }

  // Step 3: Publish container live
  const publishParams = new URLSearchParams({
    creation_id: creationId,
    access_token: accessToken,
  });
  const publishRes = await fetch(`${GRAPH_BASE}/${igUserId}/media_publish`, {
    method: "POST",
    body: publishParams,
  });
  const publishData = await parseJsonResponse(publishRes, "IG media_publish");
  const mediaId = publishData.id;
  console.log(`✅ [Instagram] Reel published live (media_id=${mediaId}, customCover=${Boolean(coverUrl)})`);

  // Step 4: Post first debate/CTA comment
  let commentPosted = false;
  if (pinnedComment && mediaId) {
    commentPosted = await postMetaFirstComment({
      platformLabel: "Instagram",
      targetId: mediaId,
      comment: pinnedComment,
      accessToken,
    });
  }

  return {
    platform: "instagram",
    mediaId,
    creationId,
    coverApplied: Boolean(coverUrl),
    commentPosted,
  };
}