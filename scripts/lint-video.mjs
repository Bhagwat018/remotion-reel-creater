#!/usr/bin/env node
// Usage: node scripts/lint-video.mjs out/<slug>.mp4 [--dump 6]   (needs ffmpeg on PATH)
// Rendered-frame lint: samples 2 frames/sec, finds "foreground" (refstyle palette colours = cards, text,
// stamps, pills) and fails the reel when the screen is empty, static, or content leaks into the UI zones.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
const file = process.argv[2];
if (!file) { console.error("usage: lint-video.mjs <mp4> [--dump <frameIdx>]"); process.exit(2); }
const dumpIdx = process.argv.includes("--dump") ? Number(process.argv[process.argv.indexOf("--dump") + 1]) : -1;

const W = 216, H = 384, S = H / 1920, FPS = 2;
const SAFE = { top: Math.round(270 * S), bottom: Math.round(1250 * S) };
const T = { minFill: 0.70, maxGapPx: 220, maxStaticRunSec: 1.5, minAreaFill: 0.30, maxOutsideShare: 0.02 };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const PALETTE = ["#D64028","#E8623E","#1C2E82","#1E6E3C","#222222","#ECE5D1","#F6CAC0","#C6E2C0","#CED8F2","#FADF70","#FAF8F0","#F8F5EC","#E0A62A","#F7D66C","#B27C12","#144F2A"].map(hex);
const TOL2 = 11 * 11;

const probe = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" });
const dur = Number(probe.stdout);
const r = spawnSync("ffmpeg", ["-v", "error", "-i", file, "-vf", `fps=${FPS},scale=${W}:${H}:flags=area`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 30 });
if (r.status !== 0) { console.error(String(r.stderr)); process.exit(2); }
const buf = r.stdout, FB = W * H * 3, N = Math.floor(buf.length / FB);

const frames = [];
let prev = null;
for (let f = 0; f < N; f++) {
  const o = f * FB, fg = new Uint8Array(W * H);
  let motion = 0;
  for (let i = 0; i < W * H; i++) {
    const R = buf[o + 3*i], G = buf[o + 3*i + 1], B = buf[o + 3*i + 2];
    for (const p of PALETTE) { const d = (R-p[0])**2 + (G-p[1])**2 + (B-p[2])**2; if (d < TOL2) { fg[i] = 1; break; } }
    if (prev) motion += Math.abs(R - prev[3*i]) + Math.abs(G - prev[3*i+1]) + Math.abs(B - prev[3*i+2]);
  }
  motion = prev ? motion / (3 * W * H) : 99;
  prev = buf.subarray(o, o + FB);
  // row occupancy inside safe canvas, area, leaks
  let occRows = 0, run = 0, maxRun = 0, area = 0, outside = 0, all = 0;
  for (let y = 0; y < H; y++) {
    let c = 0, first = -1, last = -1; for (let x = 0; x < W; x++) if (fg[y*W + x]) { c++; if (first < 0) first = x; last = x; }
    all += c;
    if (y >= SAFE.top && y < SAFE.bottom) {
      area += first < 0 ? 0 : (last - first + 1);
      if (c / W >= 0.04) { occRows++; run = 0; } else { run++; maxRun = Math.max(maxRun, run); }
    } else outside += c;
  }
  const rows = SAFE.bottom - SAFE.top;
  frames.push({ t: f / FPS, fill: occRows / rows, gapPx: Math.round(maxRun / S), area: area / (rows * W), outside: all ? outside / all : 0, motion, fg });
}
// static runs (consecutive samples with ~no change)
let run = 0, maxStatic = 0, staticSamples = 0;
for (const f of frames.slice(1)) { if (f.motion <= 1.0) { run++; staticSamples++; maxStatic = Math.max(maxStatic, run); } else run = 0; }
const bad = (pred) => frames.filter(pred).length;
const m = {
  file, duration: Math.round(dur * 10) / 10, samples: N,
  meanFill: +(frames.reduce((a, f) => a + f.fill, 0) / N).toFixed(2),
  meanAreaFill: +(frames.reduce((a, f) => a + f.area, 0) / N).toFixed(2),
  framesUnderFill: bad((f) => f.fill < T.minFill),
  framesWithVoid: bad((f) => f.gapPx > T.maxGapPx),
  worstGapPx: Math.max(...frames.map((f) => f.gapPx)),
  framesLeakingToUiZone: bad((f) => f.outside > T.maxOutsideShare),
  staticSharePct: Math.round(100 * staticSamples / Math.max(N - 1, 1)),
  longestStaticSec: +(maxStatic / FPS).toFixed(1),
};
const fails = [];
if (m.meanFill < T.minFill) fails.push(`mean vertical fill ${m.meanFill} < ${T.minFill}`);
if (m.framesWithVoid > N * 0.15) fails.push(`${m.framesWithVoid}/${N} frames have an empty band taller than ${T.maxGapPx}px (worst ${m.worstGapPx}px)`);
if (m.meanAreaFill < T.minAreaFill) fails.push(`mean content area ${m.meanAreaFill} < ${T.minAreaFill}`);
if (m.framesLeakingToUiZone > N * 0.1) fails.push(`${m.framesLeakingToUiZone}/${N} frames put content in the top/bottom Instagram UI zones`);
if (m.longestStaticSec > T.maxStaticRunSec) fails.push(`screen static for ${m.longestStaticSec}s (max ${T.maxStaticRunSec}s)`);
console.log(JSON.stringify(m, null, 2));
console.log(fails.length ? "\nFAIL\n - " + fails.join("\n - ") : "\nPASS");
if (dumpIdx >= 0 && frames[dumpIdx]) {
  const f = frames[dumpIdx]; const out = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W*H; i++) { const v = f.fg[i] ? 20 : 235; out[3*i]=v; out[3*i+1]=v; out[3*i+2]=v; }
  for (const y of [SAFE.top, SAFE.bottom]) for (let x = 0; x < W; x++) { const k = 3*(y*W+x); out[k]=220; out[k+1]=40; out[k+2]=40; }
  fs.writeFileSync("/tmp/mask.ppm", Buffer.concat([Buffer.from(`P6\n${W} ${H}\n255\n`), out]));
  console.log(`mask of sample ${dumpIdx} (t=${f.t}s) -> /tmp/mask.ppm`);
}
process.exit(fails.length ? 1 : 0);
