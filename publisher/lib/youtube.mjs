import fs from "fs";
import path from "path";
import crypto from "crypto";

const SCOPE = "https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.force-ssl";
const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const UPLOAD_URL = "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status";
const THUMB_URL = "https://youtube.googleapis.com/upload/youtube/v3/thumbnails/set";
const VIDEOS_URL = "https://www.googleapis.com/youtube/v3/videos";

const pendingStates = new Set();

export function getClientConfig(credentialsDir) {
  const secretPath = path.join(credentialsDir, "client_secret.json");
  if (!fs.existsSync(secretPath)) return null;
  const raw = JSON.parse(fs.readFileSync(secretPath, "utf8"));
  const cfg = raw.installed || raw.web;
  if (!cfg?.client_id || !cfg?.client_secret) return null;
  return cfg;
}

export function loadTokens(credentialsDir) {
  const tokenPath = path.join(credentialsDir, "tokens.json");
  if (!fs.existsSync(tokenPath)) return null;
  try {
    return JSON.parse(fs.readFileSync(tokenPath, "utf8"));
  } catch {
    return null;
  }
}

export function saveTokens(credentialsDir, tokens) {
  fs.mkdirSync(credentialsDir, { recursive: true });
  const tokenPath = path.join(credentialsDir, "tokens.json");
  fs.writeFileSync(tokenPath, JSON.stringify(tokens, null, 2), { mode: 0o600 });
  fs.chmodSync(tokenPath, 0o600);
}

export function buildAuthUrl(clientCfg, port) {
  const state = crypto.randomBytes(16).toString("hex");
  pendingStates.add(state);
  const redirectUri = `http://127.0.0.1:${port}/auth/callback`;
  const params = new URLSearchParams({
    client_id: clientCfg.client_id,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: SCOPE,
    access_type: "offline",
    prompt: "consent",
    state
  });
  return `${AUTH_URL}?${params.toString()}`;
}

export async function exchangeCodeForTokens(clientCfg, port, code, state) {
  if (!state || !pendingStates.has(state)) {
    throw new Error("Invalid OAuth state. Dobara 'Google se connect karo' dabao.");
  }
  pendingStates.delete(state);
  const redirectUri = `http://127.0.0.1:${port}/auth/callback`;
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientCfg.client_id,
      client_secret: clientCfg.client_secret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code"
    })
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error_description || data.error || "OAuth token exchange fail hua.");
  }
  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expiry_date: Date.now() + (data.expires_in || 3600) * 1000
  };
}

export async function getValidAccessToken(credentialsDir, clientCfg) {
  const tokens = loadTokens(credentialsDir);
  if (!tokens?.refresh_token && !tokens?.access_token) {
    throw new Error("Google account connected nahi hai. Pehle 'Google se connect karo' dabao.");
  }
  if (tokens.access_token && tokens.expiry_date && Date.now() < tokens.expiry_date - 60_000) {
    return tokens.access_token;
  }
  if (!tokens.refresh_token) {
    throw new Error("Google login expire ho gaya, dobara 'Google se connect karo' dabao.");
  }
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientCfg.client_id,
      client_secret: clientCfg.client_secret,
      refresh_token: tokens.refresh_token,
      grant_type: "refresh_token"
    })
  });
  const data = await res.json();
  if (!res.ok) {
    if (data.error === "invalid_grant") {
      throw new Error("Google login expire ho gaya, dobara 'Google se connect karo' dabao.");
    }
    throw new Error(data.error_description || data.error || "Token refresh fail hua.");
  }
  const updated = {
    access_token: data.access_token,
    refresh_token: data.refresh_token || tokens.refresh_token,
    expiry_date: Date.now() + (data.expires_in || 3600) * 1000
  };
  saveTokens(credentialsDir, updated);
  return updated.access_token;
}

export function mapGoogleError(status, bodyText) {
  try {
    const json = JSON.parse(bodyText);
    const reason = json?.error?.errors?.[0]?.reason || "";
    const msg = json?.error?.message || bodyText;
    if (reason === "quotaExceeded") return "YouTube API daily quota khatam ho gaya (lagbhag 100 uploads/day limit). Kal try karo.";
    if (reason === "uploadLimitExceeded") return "Channel ki daily upload limit poori ho gayi hai. Thodi der baad try karo.";
    if (reason === "invalidPublishAt") return "Schedule time valid nahi hai. Future ka sahi IST time chuno.";
    if (reason === "forbidden" || status === 403) return `Permission denied: ${msg}`;
    if (reason === "authError" || status === 401) return "Google login expire ho gaya, dobara 'Google se connect karo' dabao.";
    return `YouTube API Error (${status}): ${msg}`;
  } catch {
    return `YouTube API Error (${status}): ${bodyText.slice(0, 200)}`;
  }
}

async function fetchWithRetry(url, options, maxRetries = 3) {
  let lastErr;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const res = await fetch(url, options);
      if (res.status < 500) return res;
      lastErr = new Error(`Server error ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt)));
  }
  throw lastErr;
}

export async function uploadScheduledShort({ accessToken, filePath, title, description, tags, publishAtIso, categoryId = "27", containsSyntheticMedia = true }) {
  const fileBuffer = fs.readFileSync(filePath);
  const metadata = {
    snippet: {
      title,
      description,
      tags,
      categoryId,
      defaultLanguage: "hi",
      defaultAudioLanguage: "hi"
    },
    status: publishAtIso
      ? {
          privacyStatus: "private",
          publishAt: publishAtIso,
          selfDeclaredMadeForKids: false,
          containsSyntheticMedia: Boolean(containsSyntheticMedia)
        }
      : {
          privacyStatus: "public",
          selfDeclaredMadeForKids: false,
          containsSyntheticMedia: Boolean(containsSyntheticMedia)
        }
  };

  const initRes = await fetchWithRetry(UPLOAD_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json; charset=UTF-8",
      "X-Upload-Content-Length": String(fileBuffer.length),
      "X-Upload-Content-Type": "video/mp4"
    },
    body: JSON.stringify(metadata)
  });

  if (!initRes.ok) {
    const errText = await initRes.text();
    throw new Error(mapGoogleError(initRes.status, errText));
  }

  const uploadLocation = initRes.headers.get("location");
  if (!uploadLocation) {
    throw new Error("YouTube ne upload Location header nahi diya.");
  }

  const putRes = await fetchWithRetry(uploadLocation, {
    method: "PUT",
    headers: {
      "Content-Length": String(fileBuffer.length),
      "Content-Type": "video/mp4"
    },
    body: fileBuffer
  });

  const putText = await putRes.text();
  if (!putRes.ok) {
    throw new Error(mapGoogleError(putRes.status, putText));
  }

  const result = JSON.parse(putText);
  return {
    videoId: result.id,
    studioUrl: `https://studio.youtube.com/video/${result.id}/edit`
  };
}

export async function waitForVideoProcessed(accessToken, videoId, maxWaitMs = 45000) {
  const start = Date.now();
  while (Date.now() - start < maxWaitMs) {
    const res = await fetch(`${VIDEOS_URL}?part=processingDetails&id=${encodeURIComponent(videoId)}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (res.ok) {
      const data = await res.json();
      const status = data?.items?.[0]?.processingDetails?.processingStatus;
      if (status === "succeeded") return true;
      if (status === "failed" || status === "terminated") return false;
    }
    await new Promise((r) => setTimeout(r, 3000));
  }
  return false;
}

export async function setCustomThumbnail(accessToken, videoId, thumbPath) {
  const buf = fs.readFileSync(thumbPath);
  const ext = path.extname(thumbPath).toLowerCase();
  const mime = ext === ".png" ? "image/png" : "image/jpeg";
  const res = await fetchWithRetry(`${THUMB_URL}?videoId=${encodeURIComponent(videoId)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": mime,
      "Content-Length": String(buf.length)
    },
    body: buf
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(mapGoogleError(res.status, errText));
  }
  return res.json();
}
