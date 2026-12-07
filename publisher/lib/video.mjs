import { execFileSync } from "child_process";
import path from "path";

export function checkVideoFile(filePath) {
  const warnings = [];
  if (path.extname(filePath).toLowerCase() !== ".mp4") {
    warnings.push("File .mp4 format mein nahi hai.");
  }

  try {
    const out = execFileSync(
      "ffprobe",
      ["-v", "error", "-show_entries", "stream=width,height:format=duration", "-of", "json", filePath],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    );
    const info = JSON.parse(out);
    const stream = (info.streams || []).find((s) => s.width && s.height);
    if (stream && stream.height <= stream.width) {
      warnings.push(`Video vertical nahi hai (${stream.width}x${stream.height}). Shorts ke liye 9:16 chahiye.`);
    }
    const dur = parseFloat(info.format?.duration || "0");
    if (dur > 180) {
      warnings.push(`Video duration ${Math.round(dur)}s hai (>180s). Shorts ke liye 60s–180s ke andar rakho.`);
    }
  } catch {
    // ffprobe optional; skip silently if missing
  }

  return { warnings };
}
