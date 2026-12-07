import http from "http";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { lintMetadata } from "./lib/lint.mjs";
import { loadJobs, saveJob } from "./lib/jobs.mjs";
import { checkVideoFile } from "./lib/video.mjs";
import {
  buildAuthUrl,
  exchangeCodeForTokens,
  getClientConfig,
  getValidAccessToken,
  loadTokens,
  saveTokens,
  setCustomThumbnail,
  uploadScheduledShort,
  waitForVideoProcessed
} from "./lib/youtube.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config = JSON.parse(fs.readFileSync(path.join(__dirname, "config.json"), "utf8"));
const PORT = Number(process.env.PORT || config.port || 3055);
const REELS_DIR = path.resolve(__dirname, config.reelsDir || "../out");
const SOCIAL_DIR = path.resolve(__dirname, config.socialDir || "../reels");
const UPLOADS_DIR = path.join(__dirname, "uploads");
const DATA_DIR = path.join(__dirname, "data");
const CREDENTIALS_DIR = path.join(__dirname, "credentials");
const PUBLIC_DIR = path.join(__dirname, "public");

fs.mkdirSync(UPLOADS_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

function isMockMode() {
  return process.env.MOCK === "1" || !getClientConfig(CREDENTIALS_DIR);
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function readBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (c) => {
      total += c.length;
      if (total > maxBytes) {
        reject(new Error("Payload bahut bada hai."));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function safeResolveVideo(fileParam) {
  if (!fileParam || typeof fileParam !== "string") return null;
  if (fileParam.includes("..") || path.isAbsolute(fileParam)) return null;

  let baseDir = REELS_DIR;
  let rel = fileParam;
  if (fileParam.startsWith("uploads/")) {
    baseDir = UPLOADS_DIR;
    rel = fileParam.slice("uploads/".length);
  }
  if (!rel || rel.includes("/") || rel.includes("\\")) return null;
  const resolved = path.resolve(baseDir, rel);
  if (!resolved.startsWith(baseDir + path.sep)) return null;
  if (!fs.existsSync(resolved)) return null;
  return resolved;
}

function parseIstDateTime(localStr) {
  if (!localStr || typeof localStr !== "string") return null;
  const trimmed = localStr.trim();
  const withSec = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(trimmed) ? `${trimmed}:00` : trimmed;
  const isoIst = withSec.includes("+") || withSec.endsWith("Z") ? withSec : `${withSec}+05:30`;
  const ms = Date.parse(isoIst);
  if (Number.isNaN(ms)) return null;
  return { isoIst, ms };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
  const pathname = url.pathname;

  if (req.method === "POST" && req.headers["x-publisher"] !== "1") {
    return sendJson(res, 403, { error: "Forbidden: X-Publisher: 1 header zaroori hai." });
  }

  try {
    if (req.method === "GET" && pathname === "/") {
      const html = fs.readFileSync(path.join(PUBLIC_DIR, "index.html"), "utf8");
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(html);
    }

    if (req.method === "GET" && pathname === "/api/status") {
      const tokens = loadTokens(CREDENTIALS_DIR);
      return sendJson(res, 200, {
        mock: isMockMode(),
        authorized: Boolean(tokens?.refresh_token || tokens?.access_token),
        config: {
          port: PORT,
          minLeadMinutes: config.minLeadMinutes || 20,
          defaultCategoryId: config.defaultCategoryId || "27",
          defaultTags: config.defaultTags || []
        }
      });
    }

    if (req.method === "GET" && pathname === "/api/reels") {
      const items = [];
      const scan = (dir, prefix) => {
        if (!fs.existsSync(dir)) return;
        for (const name of fs.readdirSync(dir)) {
          if (!name.toLowerCase().endsWith(".mp4")) continue;
          const full = path.join(dir, name);
          const st = fs.statSync(full);
          if (!st.isFile()) continue;
          const videoCheck = checkVideoFile(full);
          items.push({
            id: `${prefix}${name}`,
            name,
            source: prefix ? "uploads" : "out",
            sizeMB: Number((st.size / (1024 * 1024)).toFixed(2)),
            modified: st.mtime.toISOString(),
            warnings: videoCheck.warnings
          });
        }
      };
      scan(REELS_DIR, "");
      scan(UPLOADS_DIR, "uploads/");
      items.sort((a, b) => b.modified.localeCompare(a.modified));
      return sendJson(res, 200, { reels: items });
    }

    if (req.method === "GET" && pathname === "/api/social") {
      const name = url.searchParams.get("name") || "";
      const base = path.basename(name, path.extname(name)).replace(/[^a-zA-Z0-9_-]/g, "");
      if (!base) return sendJson(res, 200, {});
      const socialPath = path.join(SOCIAL_DIR, base, "social.json");
      if (!fs.existsSync(socialPath)) return sendJson(res, 200, {});
      const data = JSON.parse(fs.readFileSync(socialPath, "utf8"));
      return sendJson(res, 200, data);
    }

    if (req.method === "POST" && pathname === "/api/lint") {
      const body = JSON.parse((await readBody(req)).toString("utf8") || "{}");
      return sendJson(res, 200, lintMetadata(body));
    }

    if (req.method === "POST" && pathname === "/api/upload") {
      const rawName = url.searchParams.get("name") || "reel.mp4";
      const safeName = path.basename(rawName).replace(/[^a-zA-Z0-9._-]/g, "_");
      if (!safeName.toLowerCase().endsWith(".mp4")) {
        return sendJson(res, 400, { error: "Sirf .mp4 file upload kar sakte ho." });
      }
      const buf = await readBody(req, 260 * 1024 * 1024);
      const dest = path.join(UPLOADS_DIR, safeName);
      fs.writeFileSync(dest, buf);
      return sendJson(res, 200, { ok: true, id: `uploads/${safeName}`, name: safeName });
    }

    if (req.method === "POST" && pathname === "/api/upload-thumb") {
      const rawName = url.searchParams.get("name") || "thumb.jpg";
      const safeName = path.basename(rawName).replace(/[^a-zA-Z0-9._-]/g, "_");
      if (!/\.(jpg|jpeg|png)$/i.test(safeName)) {
        return sendJson(res, 400, { error: "Sirf .jpg, .jpeg, ya .png thumbnail upload kar sakte ho." });
      }
      const buf = await readBody(req, 10 * 1024 * 1024);
      const dest = path.join(UPLOADS_DIR, safeName);
      fs.writeFileSync(dest, buf);
      return sendJson(res, 200, { ok: true, id: `uploads/${safeName}`, name: safeName });
    }

    if (req.method === "GET" && pathname === "/api/jobs") {
      return sendJson(res, 200, { jobs: loadJobs(DATA_DIR) });
    }

    if (req.method === "GET" && pathname === "/auth/start") {
      const clientCfg = getClientConfig(CREDENTIALS_DIR);
      if (!clientCfg) {
        return sendJson(res, 400, { error: "credentials/client_secret.json missing hai (MOCK MODE active)." });
      }
      const authUrl = buildAuthUrl(clientCfg, PORT);
      res.writeHead(302, { Location: authUrl });
      return res.end();
    }

    if (req.method === "GET" && pathname === "/auth/callback") {
      const clientCfg = getClientConfig(CREDENTIALS_DIR);
      if (!clientCfg) return sendJson(res, 400, { error: "client_secret.json missing hai." });
      const code = url.searchParams.get("code");
      const state = url.searchParams.get("state");
      if (!code) return sendJson(res, 400, { error: "Google ne authorization code nahi diya." });
      const tokens = await exchangeCodeForTokens(clientCfg, PORT, code, state);
      saveTokens(CREDENTIALS_DIR, tokens);
      res.writeHead(302, { Location: "/?connected=1" });
      return res.end();
    }

    if (req.method === "POST" && pathname === "/api/schedule") {
      const body = JSON.parse((await readBody(req)).toString("utf8") || "{}");
      const { file, title = "", description = "", tags = [], publishAtLocal, mode = "schedule", containsSyntheticMedia = true, thumbnail = "" } = body;
      const isDirectPublish = mode === "now";

      const resolvedFile = safeResolveVideo(file);
      if (!resolvedFile) {
        return sendJson(res, 400, { error: "Invalid ya missing video file path." });
      }

      const lint = lintMetadata({ title, description, tags });
      if (!lint.ok) {
        return sendJson(res, 400, { error: lint.errors[0], lint });
      }

      let parsedTime = null;
      if (!isDirectPublish) {
        parsedTime = parseIstDateTime(publishAtLocal);
        const minLeadMs = (config.minLeadMinutes || 20) * 60_000;
        if (!parsedTime || parsedTime.ms < Date.now() + minLeadMs) {
          return sendJson(res, 400, {
            error: `Publish time abhi se kam se kam ${config.minLeadMinutes || 20} minute aage ka hona chahiye (IST).`
          });
        }
      }

      const jobId = crypto.randomBytes(6).toString("hex");
      const baseJob = {
        id: jobId,
        createdAt: new Date().toISOString(),
        file,
        title: title.trim(),
        publishAtIst: isDirectPublish ? "Direct Public (Now)" : parsedTime.isoIst,
        status: "pending",
        videoId: null,
        studioUrl: null,
        error: null
      };

      if (isMockMode()) {
        await new Promise((r) => setTimeout(r, 2000));
        const fakeId = `mock_${crypto.randomBytes(4).toString("hex")}`;
        const job = {
          ...baseJob,
          status: isDirectPublish ? "mock-published" : "mock-scheduled",
          videoId: fakeId,
          studioUrl: `https://studio.youtube.com/video/${fakeId}/edit`
        };
        saveJob(DATA_DIR, job);
        return sendJson(res, 200, {
          ok: true,
          mock: true,
          message: isDirectPublish
            ? "MOCK MODE: Direct publish ho gaya (asli upload nahi hua)."
            : "MOCK MODE: Schedule ho gaya (asli upload nahi hua).",
          job
        });
      }

      try {
        const clientCfg = getClientConfig(CREDENTIALS_DIR);
        const accessToken = await getValidAccessToken(CREDENTIALS_DIR, clientCfg);
        const cleanTags = Array.isArray(tags)
          ? tags.map((t) => String(t).replace(/^#/, "").trim()).filter(Boolean)
          : String(tags || "")
              .split(",")
              .map((t) => t.replace(/^#/, "").trim())
              .filter(Boolean);

        const uploaded = await uploadScheduledShort({
          accessToken,
          filePath: resolvedFile,
          title: title.trim(),
          description,
          tags: cleanTags.length ? cleanTags : config.defaultTags,
          publishAtIso: isDirectPublish ? null : parsedTime.isoIst,
          categoryId: config.defaultCategoryId || "27",
          containsSyntheticMedia
        });

        let thumbNote = "";
        const resolvedThumb = thumbnail ? safeResolveVideo(thumbnail) : null;
        if (resolvedThumb) {
          const processed = await waitForVideoProcessed(accessToken, uploaded.videoId);
          if (processed) {
            await setCustomThumbnail(accessToken, uploaded.videoId, resolvedThumb);
            thumbNote = " + Custom Thumbnail set!";
          } else {
            thumbNote = " (Thumbnail skipped: video still processing)";
          }
        }

        const job = {
          ...baseJob,
          status: isDirectPublish ? "published" : "scheduled",
          videoId: uploaded.videoId,
          studioUrl: uploaded.studioUrl
        };
        saveJob(DATA_DIR, job);
        return sendJson(res, 200, {
          ok: true,
          mock: false,
          message: (isDirectPublish
            ? "Direct Publish ho gaya! Video ab YouTube par Public hai."
            : "Schedule ho gaya. Ab computer band kar sakte ho, YouTube khud publish karega.") + thumbNote,
          job
        });
      } catch (err) {
        const job = { ...baseJob, status: "failed", error: err.message };
        saveJob(DATA_DIR, job);
        return sendJson(res, 400, { error: err.message, job });
      }
    }

    sendJson(res, 404, { error: "Route not found" });
  } catch (err) {
    sendJson(res, 500, { error: err.message || "Internal server error" });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`🚀 Tech With GenZ YouTube Publisher running at http://127.0.0.1:${PORT}`);
  if (isMockMode()) {
    console.log("⚠️  MOCK MODE active (credentials/client_secret.json missing ya MOCK=1)");
  }
});
