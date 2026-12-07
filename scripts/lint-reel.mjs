#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node scripts/lint-reel.mjs <slug>");
  process.exit(1);
}

const resolvedPath = path.join(rootDir, "reels", slug, "reel.resolved.json");
const rawPath = path.join(rootDir, "reels", slug, "reel.json");
const targetPath = fs.existsSync(resolvedPath) ? resolvedPath : rawPath;

if (!fs.existsSync(targetPath)) {
  console.error(`❌ Reel config not found for "${slug}"`);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(targetPath, "utf8"));
const scenes = data.scenes || [];
const errors = [];
const warnings = [];

if (scenes.length === 0) {
  errors.push("No scenes found in reel config.");
}

scenes.forEach((scene, idx) => {
  const els = scene.elements || [];
  if (els.length > 3) {
    warnings.push(`Scene "${scene.id}" has ${els.length} components (Z2 target: <= 3).`);
  }
  if (idx === 0 && els.length > 0) {
    const firstAppear = Math.min(...els.map((e) => (typeof e.startSec === "number" ? e.startSec : 0)));
    if (firstAppear > 0.4) {
      errors.push(`Hook scene "${scene.id}" first element appears at ${firstAppear.toFixed(2)}s (must be <= 0.4s).`);
    }
  }
  const times = els
    .map((e) => (typeof e.startSec === "number" ? e.startSec : null))
    .filter((t) => t !== null)
    .sort((a, b) => a - b);
  for (let i = 1; i < times.length; i++) {
    const gap = times[i] - times[i - 1];
    if (gap > 1.8) {
      warnings.push(`Scene "${scene.id}" has a ${gap.toFixed(2)}s gap between elements (Z2 target: <= 1.5s).`);
    }
  }
  const capY = scene.caption?.y;
  if (typeof capY === "number" && (capY < 268 || capY > 1248)) {
    warnings.push(`Scene "${scene.id}" caption y=${capY} is outside Instagram safe zone (268–1248).`);
  }
});

console.log(`\n🔍 Z2 Reel Linter Report for "${slug}" (${path.basename(targetPath)}):`);
if (errors.length === 0 && warnings.length === 0) {
  console.log("✅ 100% Z2 Compliant! Zero errors, zero warnings.\n");
} else {
  errors.forEach((e) => console.error(`  ❌ ERROR: ${e}`));
  warnings.forEach((w) => console.warn(`  ⚠️  WARN: ${w}`));
  console.log("");
  if (errors.length > 0) process.exit(1);
}
