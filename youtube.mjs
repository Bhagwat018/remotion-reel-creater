import fs from "node:fs";
import path from "node:path";
import { google } from "googleapis";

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

function getYouTubeClient() {
  const clientId = getRequiredEnv("YT_CLIENT_ID");
  const clientSecret = getRequiredEnv("YT_CLIENT_SECRET");
  const refreshToken = getRequiredEnv("YT_REFRESH_TOKEN");

  const oauth2Client = new google.auth.OAuth2(clientId, clientSecret);
  oauth2Client.setCredentials({ refresh_token: refreshToken });

  return google.youtube({ version: "v3", auth: oauth2Client });
}

/**
 * Waits for YouTube video processing to finish (up to ~4 minutes) before setting thumbnail.
 */
async function waitForProcessing(youtube, videoId) {
  const maxPolls = 24;
  for (let i = 1; i <= maxPolls; i++) {
    await sleep(10000);
    try {
      const res = await youtube.videos.list({
        part: ["status", "processingDetails"],
        id: [videoId],
      });
      const item = res.data.items?.[0];
      const uploadStatus = item?.status?.uploadStatus;
      const processingStatus = item?.processingDetails?.processingStatus;

      console.log(
        `⏳ [YouTube] Video ${videoId} (${i}/${maxPolls}): upload=${uploadStatus || "unknown"}, processing=${processingStatus || "unknown"}`
      );

      if (uploadStatus === "processed" || processingStatus === "succeeded") {
        return true;
      }
      if (uploadStatus === "failed" || uploadStatus === "rejected") {
        throw new Error(`YouTube rejected video ${videoId}: ${item?.status?.rejectionReason || uploadStatus}`);
      }
    } catch (err) {
      if (err.message.includes("YouTube rejected")) throw err;
      console.warn(`⚠️  [YouTube] Poll error: ${err.message}`);
    }
  }
  return false;
}

/**
 * Sets a custom thumbnail on an uploaded YouTube Short.
 */
export async function setCustomThumbnail(youtube, videoId, coverPath) {
  if (!coverPath || !fs.existsSync(coverPath)) {
    return false;
  }

  const ext = path.extname(coverPath).toLowerCase();
  const mimeType = ext === ".png" ? "image/png" : "image/jpeg";

  try {
    await youtube.thumbnails.set({
      videoId,
      media: {
        mimeType,
        body: fs.createReadStream(coverPath),
      },
    });
    console.log(`🖼️  [YouTube] Custom cover thumbnail set for videoId=${videoId}`);
    return true;
  } catch (err) {
    console.warn(`⚠️  [YouTube] Custom thumbnail skipped/failed for ${videoId}: ${err.message}`);
    return false;
  }
}

/**
 * Uploads a YouTube Short with Title, Description, Tags, AI Synthetic Media disclosure,
 * optional scheduled publish time, custom cover thumbnail, and optional first comment.
 *
 * @param {object} opts
 * @param {string} opts.videoPath
 * @param {string|null} [opts.coverPath]
 * @param {string} opts.title
 * @param {string} opts.description
 * @param {string[]} [opts.tags]
 * @param {string} [opts.categoryId="28"] - 28 = Science & Technology
 * @param {string} [opts.defaultLanguage="en-IN"]
 * @param {string} [opts.defaultAudioLanguage="hi"]
 * @param {boolean} [opts.containsSyntheticMedia=true]
 * @param {string|null} [opts.publishAtIso=null] - ISO-8601 UTC timestamp for scheduling; null = immediate public
 * @param {string|null} [opts.pinnedComment=null]
 */
export async function publishYouTubeShort({
  videoPath,
  coverPath = null,
  title,
  description,
  tags = [],
  categoryId = "28",
  defaultLanguage = "en-IN",
  defaultAudioLanguage = "hi",
  containsSyntheticMedia = true,
  publishAtIso = null,
  pinnedComment = null,
}) {
  if (!fs.existsSync(videoPath)) {
    throw new Error(`YouTube video file not found: ${videoPath}`);
  }

  const youtube = getYouTubeClient();
  const stat = fs.statSync(videoPath);
  const safeTitle = String(title || "TechWithGenZ 3D Explainer").trim().slice(0, 100);
  const safeTags = Array.isArray(tags)
    ? tags.map((t) => String(t).replace(/^#/, "").trim()).filter(Boolean).slice(0, 30)
    : [];

  const isScheduled = Boolean(publishAtIso && Date.parse(publishAtIso) > Date.now() + 5 * 60 * 1000);
  const statusPayload = {
    privacyStatus: isScheduled ? "private" : "public",
    selfDeclaredMadeForKids: false,
    containsSyntheticMedia: Boolean(containsSyntheticMedia),
  };
  if (isScheduled) {
    statusPayload.publishAt = new Date(publishAtIso).toISOString();
  }

  console.log(
    `📺 [YouTube] Uploading "${safeTitle}" (${(stat.size / (1024 * 1024)).toFixed(2)} MB, AI-Label=${statusPayload.containsSyntheticMedia}, mode=${isScheduled ? `scheduled ${statusPayload.publishAt}` : "public"})...`
  );

  const insertRes = await youtube.videos.insert({
    part: ["snippet", "status"],
    requestBody: {
      snippet: {
        title: safeTitle,
        description: String(description || "")
          .replace(/[<>]/g, "")
          .trim()
          .slice(0, 4900),
        tags: safeTags,
        categoryId: String(categoryId),
        defaultLanguage,
        defaultAudioLanguage,
      },
      status: statusPayload,
    },
    media: {
      mimeType: "video/mp4",
      body: fs.createReadStream(videoPath),
    },
  });

  const videoId = insertRes.data.id;
  if (!videoId) {
    throw new Error("YouTube upload succeeded without returning a video ID");
  }

  console.log(`✅ [YouTube] Uploaded: https://youtube.com/shorts/${videoId}`);

  // Wait for processing, then apply custom cover thumbnail
  await waitForProcessing(youtube, videoId);
  const thumbnailApplied = await setCustomThumbnail(youtube, videoId, coverPath);

  // Best-effort first comment (requires youtube.force-ssl scope; won't fail publish if unavailable)
  let commentPosted = false;
  if (pinnedComment && String(pinnedComment).trim()) {
    try {
      await youtube.commentThreads.insert({
        part: ["snippet"],
        requestBody: {
          snippet: {
            videoId,
            topLevelComment: {
              snippet: {
                textOriginal: String(pinnedComment).trim(),
              },
            },
          },
        },
      });
      commentPosted = true;
      console.log(`💬 [YouTube] First comment posted on ${videoId}`);
    } catch (err) {
      console.warn(`⚠️  [YouTube] Could not post first comment (non-fatal): ${err.message}`);
    }
  }

  return {
    platform: "youtube",
    videoId,
    url: `https://youtube.com/shorts/${videoId}`,
    thumbnailApplied,
    commentPosted,
    scheduled: isScheduled,
  };
}
