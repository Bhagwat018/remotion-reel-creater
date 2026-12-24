#!/usr/bin/env node
import { execSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const slug = process.argv[2] || "canal-lock-science";
const outPath = path.join(rootDir, "out", `${slug}.mp4`);

console.log(`🎬 Rendering 3D PBR Reel: ${slug} -> ${outPath}`);
execSync(
  `npx remotion render renderer-3d/Entry.tsx CanalLock3D "${outPath}" --gl=angle`,
  { cwd: rootDir, stdio: "inherit" }
);
console.log(`✅ Done: ${outPath}`);
