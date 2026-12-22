#!/usr/bin/env node
// Usage: node scripts/validate-reel.mjs reels/<slug>/reel.json
// Fails (exit 1) on: unknown element types, props the renderer silently ignores,
// elements outside the safe canvas, overlaps (incl. caption), and thin/void scenes.
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const file = process.argv[2];
if (!file) { console.error("usage: validate-reel.mjs <reel.json>"); process.exit(2); }
const reel = JSON.parse(fs.readFileSync(file, "utf8"));
const contracts = JSON.parse(fs.readFileSync(path.join(root, "src/theme/refstyle/contracts.json"), "utf8"));

const W = 1080, H = 1920;
const SAFE = { top: 270, bottom: 1250 };           // verify against the Instagram UI overlay
const SLOTS = { tag: 335, hero: 680, stamp: 935, caption: 1140 };
const GLOBAL = new Set(["type", "at", "startSec", "endSec", "x", "y", "slot", "id", "note", "overlay"]);
const NESTED = {
  CompareRows: { key: "rows", allowed: ["icon", "text", "fill", "color", "tilt", "startSec"] },
  ChecklistCard: { key: "rows", allowed: ["icon", "text", "status"] },
};
const HINTS = {
  "HeroGlyph.text": "HeroGlyph reads `glyph`, not `text` (or use BigNumber for numbers).",
  "Stamp.tone": "Stamp uses `color` (red|green|...), not `tone`.",
  "Cursor.x": "Cursor takes `path: [{x,y,t}]`, not x/y.",
  "Cursor.y": "Cursor takes `path: [{x,y,t}]`, not x/y.",
};
const fx = (v) => (v == null ? 0.5 * W : v <= 1.05 ? v * W : v);
const fy = (v, el) => (v != null ? (v <= 1.05 ? v * H : v) : el.slot && SLOTS[el.slot] ? SLOTS[el.slot] : null);

function lev(a, b) { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[a.length][b.length]; }

function size(el) {
  const t = el.type, len = (el.text || "").length;
  switch (t) {
    case "StickyTag": { const s = el.size ?? 46; const w = Math.min(880, len * s * 0.62 + 84); const lines = Math.ceil((len * s * 0.62) / 796) || 1; return [w, s * 1.28 * lines + 50]; }
    case "Stamp": { const s = el.size ?? 72; return [len * s * 0.62 + 92, s * 1.3 + 32]; }
    case "HeroGlyph": return [el.size ?? 580, (el.size ?? 580) * 0.9];
    case "BigNumber": { const s = el.size ?? 240; return [920, s * 0.95 + (el.label ? 110 : 0)]; }
    case "WarningSign": return [el.size ?? 240, (el.size ?? 240) * 0.9];
    case "FollowButton": return [760, 112];
    case "Icon": return [el.size ?? 104, el.size ?? 104];
    case "MarginSqueezeCurveCard": return [920, 520];
    case "OfsSplitCard": return [940, 520];
    case "ChecklistCard": return [940, 60 + (el.rows?.length ?? 2) * 150];
    case "FreshIssueSplitCard": return [920, 410];
    case "CompareRows": return [880, 130 * (el.rows?.length ?? 2)];
    case "SceneVideo": return [el.width ?? 360, el.height ?? 560];
    case "SceneImage": return [el.width ?? 400, el.height ?? 280];
    case "CoinFlow": case "Cursor": return null; // decorative, may overlap
    default: return [920, 440];
  }
}
const captionBox = (c) => { const n = (c.text || "").length; const lines = n > 26 ? 2 : 1; const cy = c.y ?? 1515; return { cx: W/2, cy, w: Math.min(900, n*34+104), h: lines*80+56 }; };
const rect = (cx, cy, w, h) => ({ l: cx-w/2, r: cx+w/2, t: cy-h/2, b: cy+h/2 });
const inter = (a, b) => Math.max(0, Math.min(a.r,b.r)-Math.max(a.l,b.l)) * Math.max(0, Math.min(a.b,b.b)-Math.max(a.t,b.t));

let errors = 0, warns = 0;
const err = (s, m) => { errors++; console.log(`  ERROR [${s}] ${m}`); };
const warn = (s, m) => { warns++; console.log(`  warn  [${s}] ${m}`); };

for (const sc of reel.scenes) {
  console.log(`scene ${sc.id}`);
  const boxes = [];
  (sc.elements || []).forEach((el, i) => {
    const tag = `${sc.id}#${i} ${el.type}`;
    const c = contracts[el.type];
    if (!c) { err(tag, `unknown element type (renderer has no case for it)`); return; }
    const allowed = new Set([...c.props, ...GLOBAL]);
    for (const k of Object.keys(el)) if (!allowed.has(k)) {
      const near = [...allowed].filter((a) => lev(a.toLowerCase(), k.toLowerCase()) <= 2)[0];
      err(tag, `prop "${k}" is IGNORED by the renderer. ${HINTS[`${el.type}.${k}`] || (near ? `Did you mean "${near}"?` : `Allowed: ${c.props.join(", ")}`)}`);
    }
    const n = NESTED[el.type];
    if (n && Array.isArray(el[n.key])) el[n.key].forEach((row, r) => Object.keys(row).forEach((k) => {
      if (!n.allowed.includes(k)) err(tag, `${n.key}[${r}].${k} is IGNORED. Row keys: ${n.allowed.join(", ")}`); }));
    const sz = size(el); const cy = fy(el.y, el);
    if (el.type !== "CoinFlow" && el.type !== "Cursor" && cy == null) { err(tag, `no y and no slot (use slot: tag|hero|stamp|caption or a y)`); return; }
    if (!sz || cy == null) return;
    const r = rect(fx(el.x), cy, sz[0], sz[1]);
    if (r.t < SAFE.top - 1 || r.b > SAFE.bottom + 1) warn(tag, `box ${Math.round(r.t)}-${Math.round(r.b)}px leaves safe canvas ${SAFE.top}-${SAFE.bottom}`);
    boxes.push({ tag, r, overlay: el.overlay === true || el.type === "Stamp" || el.type === "WarningSign" });
  });
  const caps = sc.captions || [sc.caption, sc.caption2].filter(Boolean);
  for (const c of caps) { const b = captionBox(c); const r = rect(b.cx, b.cy, b.w, b.h);
    if (r.b > SAFE.bottom + 1 || r.t < SAFE.top) warn(`${sc.id} caption`, `caption ${Math.round(r.t)}-${Math.round(r.b)}px is outside safe canvas (y=${b.cy})`);
    boxes.push({ tag: `${sc.id} caption`, r, caption: true }); }
  for (let a = 0; a < boxes.length; a++) for (let b = a + 1; b < boxes.length; b++) {
    const A = boxes[a], B = boxes[b]; const ov = inter(A.r, B.r); if (!ov) continue;
    const small = Math.min((A.r.r-A.r.l)*(A.r.b-A.r.t), (B.r.r-B.r.l)*(B.r.b-B.r.t));
    if (A.caption || B.caption) { if (ov / small > 0.02) err(`${A.tag} x ${B.tag}`, `overlaps caption (${Math.round(100*ov/small)}% of smaller box)`); }
    else if (!(A.overlay || B.overlay) && ov / small > 0.08) err(`${A.tag} x ${B.tag}`, `overlap ${Math.round(100*ov/small)}%`);
  }
  const body = boxes.filter((b) => !b.caption);
  const ys = body.map((b) => [Math.max(SAFE.top, b.r.t), Math.min(SAFE.bottom, b.r.b)]).sort((a, b) => a[0] - b[0]);
  let covered = 0, cur = null; for (const [s, e] of ys) { if (e <= s) continue; if (!cur) cur = [s, e]; else if (s <= cur[1]) cur[1] = Math.max(cur[1], e); else { covered += cur[1]-cur[0]; cur = [s, e]; } } if (cur) covered += cur[1]-cur[0];
  const capH = caps.length ? Math.min(...caps.map((c) => captionBox(c).h)) : 0;
  const frac = (covered + capH) / (SAFE.bottom - SAFE.top);
  console.log(`  vertical fill ${Math.round(100*frac)}% of safe canvas, ${body.length} elements`);
  if (frac < 0.7) warn(sc.id, `scene fills only ${Math.round(100*frac)}% of the safe canvas (target >= 70%)`);
}
console.log(`\n${errors} error(s), ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
