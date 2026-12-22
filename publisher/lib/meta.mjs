/**
 * Official Meta Graph API publisher for Facebook Page Reels & Instagram Reels.
 *
 * Required env vars:
 *   META_ACCESS_TOKEN   Long-lived Page/User Access Token
 *   META_PAGE_ID        Facebook Page ID
 *   META_IG_USER_ID     Instagram Professional (Business/Creator) Account ID
 *   PUBLIC_VIDEO_BASE_URL  (For Instagram) Public HTTPS base URL serving `out/` (e.g. https://your-tunnel.trycloudflare.com)
 */

const GRAPH_VERSION = "v21.0";
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;

export function getMetaConfig() {
  return {
    accessToken: process.env.META_ACCESS_TOKEN || "",
    pageId: process.env.META_PAGE_ID || "",
    igUserId: process.env.META_IG_USER_ID || "",
    publicVideoBaseUrl: (process.env.PUBLIC_VIDEO_BASE_URL || "").replace(/\/+$/, ""),
  };
}

/**
 * Uploads and schedules (or publishes) a Facebook Page Reel using the official 3-step Reels API.
 */
export async function scheduleFacebookReel({ accessToken, pageId, fileBytes, description, publishAtIso }) {
  if (!accessToken || !pageId) {
    throw new Error("Missing META_ACCESS_TOKEN or META_PAGE_ID.");
  }

  // Step 1: Initialize upload session
  const startRes = await fetch(`${GRAPH_BASE}/${pageId}/video_reels`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ upload_phase: "start", access_token: accessToken }),
  });
  const startData = await startRes.json();
  if (!startRes.ok || !startData.video_id) {
    throw new Error(`FB Reel start failed: ${JSON.stringify(startData)}`);
  }

  const videoId = startData.video_id;

  // Step 2: Upload binary MP4
  const uploadRes = await fetch(`https://rupload.facebook.com/video-upload/${GRAPH_VERSION}/${videoId}`, {
    method: "POST",
    headers: {
      Authorization: `OAuth ${accessToken}`,
      offset: "0",
      file_size: String(fileBytes.length),
      "Content-Type": "application/octet-stream",
    },
    body: fileBytes,
  });
  const uploadData = await uploadRes.json();
  if (!uploadRes.ok || !uploadData.success) {
    throw new Error(`FB Reel upload failed: ${JSON.stringify(uploadData)}`);
  }

  // Step 3: Finish & schedule (or publish immediately if publishAtIso is omitted)
  const finishBody = {
    upload_phase: "finish",
    video_id: videoId,
    description: description || "",
    access_token: accessToken,
  };
  if (publishAtIso) {
    finishBody.video_state = "SCHEDULED";
    finishBody.scheduled_publish_time = Math.floor(new Date(publishAtIso).getTime() / 1000);
  } else {
    finishBody.video_state = "PUBLISHED";
  }

  const finishRes = await fetch(`${GRAPH_BASE}/${pageId}/video_reels`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(finishBody),
  });
  const finishData = await finishRes.json();
  if (!finishRes.ok || !finishData.success) {
    throw new Error(`FB Reel finish failed: ${JSON.stringify(finishData)}`);
  }

  return { videoId, scheduled: Boolean(publishAtIso) };
}

/**
 * Publishes an Instagram Reel via official IG Graph API (requires public HTTPS video_url).
 */
export async function publishInstagramReel({ accessToken, igUserId, videoUrl, caption }) {
  if (!accessToken || !igUserId) {
    throw new Error("Missing META_ACCESS_TOKEN or META_IG_USER_ID.");
  }
  if (!videoUrl || !videoUrl.startsWith("https://")) {
    throw new Error("Instagram Graph API requires a public https:// video_url (set PUBLIC_VIDEO_BASE_URL).");
  }

  // Step 1: Create media container
  const createRes = await fetch(`${GRAPH_BASE}/${igUserId}/media`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      media_type: "REELS",
      video_url: videoUrl,
      caption: caption || "",
      share_to_feed: true,
      access_token: accessToken,
    }),
  });
  const createData = await createRes.json();
  if (!createRes.ok || !createData.id) {
    throw new Error(`IG media container failed: ${JSON.stringify(createData)}`);
  }

  const containerId = createData.id;

  // Step 2: Poll until FINISHED
  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 4000));
    const statusRes = await fetch(
      `${GRAPH_BASE}/${containerId}?fields=status_code&access_token=${encodeURIComponent(accessToken)}`
    );
    const statusData = await statusRes.json();
    if (statusData.status_code === "FINISHED") break;
    if (statusData.status_code === "ERROR") {
      throw new Error(`IG media processing error: ${JSON.stringify(statusData)}`);
    }
  }

  // Step 3: Publish
  const pubRes = await fetch(`${GRAPH_BASE}/${igUserId}/media_publish`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ creation_id: containerId, access_token: accessToken }),
  });
  const pubData = await pubRes.json();
  if (!pubRes.ok || !pubData.id) {
    throw new Error(`IG media_publish failed: ${JSON.stringify(pubData)}`);
  }

  return { mediaId: pubData.id };
}
