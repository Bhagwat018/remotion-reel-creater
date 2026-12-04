#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { z } from "zod";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const args = process.argv.slice(2).filter((arg) => arg !== "--");
const inputSlug = args[0];

if (!inputSlug) {
  console.error("❌ Error: Please specify a reel slug to validate.");
  console.error("Usage: npm run validate -- <slug>");
  console.error("Example: npm run validate -- demo-hallucination");
  process.exit(1);
}

// Support either full path or slug name
let jsonPath = inputSlug;
if (!inputSlug.endsWith(".json")) {
  const rootReelJson = path.join(rootDir, "reels", inputSlug, "reel.json");
  const publicReelJson = path.join(rootDir, "public", "reels", inputSlug, "reel.json");

  // Sync if user edited public/reels/<slug>/reel.json
  if (fs.existsSync(publicReelJson)) {
    if (!fs.existsSync(rootReelJson)) {
      fs.mkdirSync(path.dirname(rootReelJson), { recursive: true });
      fs.copyFileSync(publicReelJson, rootReelJson);
      console.log(`ℹ️ Copied public/reels/${inputSlug}/reel.json to reels/${inputSlug}/reel.json`);
    } else {
      const publicStat = fs.statSync(publicReelJson);
      const rootStat = fs.statSync(rootReelJson);
      if (publicStat.mtimeMs > rootStat.mtimeMs || publicStat.size > rootStat.size + 100) {
        fs.copyFileSync(publicReelJson, rootReelJson);
        console.log(`ℹ️ Synced updated public/reels/${inputSlug}/reel.json to reels/${inputSlug}/reel.json`);
      }
    }
  }

  jsonPath = rootReelJson;
} else if (!path.isAbsolute(inputSlug)) {
  jsonPath = path.resolve(rootDir, inputSlug);
}

if (!fs.existsSync(jsonPath)) {
  console.error(`❌ reel.json not found at: ${jsonPath}`);
  process.exit(1);
}

let rawData;
try {
  rawData = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
} catch (e) {
  console.error(`❌ Failed to parse JSON at ${jsonPath}:`, e.message);
  process.exit(1);
}

// Normalize shorthand Sec. 6 refstyle schema when meta wrapper is omitted
if (!rawData.meta && (rawData.slug || rawData.theme === "refstyle")) {
  rawData.meta = {
    slug: rawData.slug || inputSlug,
    handle: rawData.handle || "@techwith.genz",
    theme: rawData.theme || "refstyle",
    avatar: rawData.avatar || { enabled: false },
    broll: rawData.broll || { enabled: false },
    voiceover: rawData.voiceover,
  };
}
if (rawData.meta && !rawData.meta.theme && rawData.theme) {
  rawData.meta.theme = rawData.theme;
}
if (rawData.meta && !rawData.meta.voiceover && rawData.voiceover) {
  rawData.meta.voiceover = rawData.voiceover;
}

export const VALID_SCENE_TYPES = [
  "title",
  "pills",
  "card",
  "code",
  "grid",
  "orbit",
  "stamp",
  "compare",
  "stat",
  "steps",
  "quote",
  "cta",
  "diagram",
  "terminal",
  "chart",
  "bot",
  "knobs",
  "stacked",
  "flow",
  "gmp-gauge",
  "subscription-xray",
  "valuation-battle",
  "evidence",
  "visual-broll",
  "refstyle",
];

const baseSceneSchema = z.object({
  id: z.string().min(1, "Scene id is required"),
  startSec: z.number().min(0).optional(),
  endSec: z.number().min(0).optional(),
  voice: z.string().min(1, "Scene voice line is required").optional(),
  leadIn: z.string().optional(),
  subtitle: z.string().optional(),
  evidence: z.any().optional(),
});

const sceneTypeMap = {
  title: baseSceneSchema.extend({
    type: z.literal("title"),
    headline: z.string().min(1, "Headline is required for title scene"),
  }),
  pills: baseSceneSchema.extend({
    type: z.literal("pills"),
    headline: z.string().min(1, "Headline is required for pills scene"),
    items: z.array(z.string()).optional(),
    pills: z.array(z.string()).optional(),
  }).refine((d) => (d.items && d.items.length > 0) || (d.pills && d.pills.length > 0), {
    message: "At least one pill item is required (in 'items' or 'pills')",
  }),
  card: baseSceneSchema.extend({
    type: z.literal("card"),
    headline: z.string().optional(),
    cardText: z.string().optional(),
    body: z.string().optional(),
    chip: z.string().optional(),
    badge: z.string().optional(),
    bullets: z.array(z.string()).optional(),
  }),
  code: baseSceneSchema.extend({
    type: z.literal("code"),
    headline: z.string().min(1, "Headline is required for code scene"),
    filename: z.string().min(1, "filename is required for code scene"),
    lines: z.array(z.string()).min(1, "At least one line required for code scene"),
    highlightLines: z.array(z.number()).optional(),
  }),
  grid: baseSceneSchema.extend({
    type: z.literal("grid"),
    headline: z.string().min(1, "Headline is required for grid scene"),
    cells: z.array(z.string()).min(2, "At least 2 cells required for grid scene"),
    savedIndex: z.number().int().min(0).optional(),
  }),
  orbit: baseSceneSchema.extend({
    type: z.literal("orbit"),
    headline: z.string().min(1, "Headline is required for orbit scene"),
    nodes: z.array(z.string()).optional(),
    orbiting: z.array(z.string()).optional(),
    center: z.string().optional(),
  }).refine(
    (d) => {
      const arr = d.nodes || d.orbiting;
      return arr && arr.length >= 3 && arr.length <= 5;
    },
    { message: "Orbit nodes must have between 3 and 5 items (in 'nodes' or 'orbiting')" }
  ),
  stamp: baseSceneSchema.extend({
    type: z.literal("stamp"),
    headline: z.string().min(1, "Headline is required for stamp scene"),
    stampText: z.string().min(1, "stampText is required for stamp scene"),
  }),
  compare: baseSceneSchema.extend({
    type: z.literal("compare"),
    headline: z.string().min(1, "Headline is required for compare scene"),
    left: z.object({ label: z.string().optional(), title: z.string().optional(), items: z.array(z.string()).optional(), points: z.array(z.string()).optional(), badge: z.string().optional() }).optional(),
    right: z.object({ label: z.string().optional(), title: z.string().optional(), items: z.array(z.string()).optional(), points: z.array(z.string()).optional(), badge: z.string().optional() }).optional(),
    leftLabel: z.string().optional(),
    rightLabel: z.string().optional(),
    leftTitle: z.string().optional(),
    rightTitle: z.string().optional(),
    leftItems: z.array(z.string()).optional(),
    rightItems: z.array(z.string()).optional(),
    leftBadge: z.string().optional(),
    rightBadge: z.string().optional(),
  }),
  stat: baseSceneSchema.extend({
    type: z.literal("stat"),
    headline: z.string().optional(),
    value: z.union([z.number(), z.string()]).optional(),
    statNumber: z.union([z.number(), z.string()]).optional(),
    label: z.string().optional(),
    statLabel: z.string().optional(),
    subtext: z.string().optional(),
    badge: z.string().optional(),
    pills: z.array(z.string()).optional(),
    items: z.array(z.string()).optional(),
  }),
  steps: baseSceneSchema.extend({
    type: z.literal("steps"),
    headline: z.string().min(1, "Headline is required for steps scene"),
    items: z.array(z.string()).optional(),
    steps: z.array(z.string()).optional(),
  }).refine((d) => (d.items && d.items.length > 0) || (d.steps && d.steps.length > 0), {
    message: "At least one step item is required (in 'items' or 'steps')",
  }),
  quote: baseSceneSchema.extend({
    type: z.literal("quote"),
    headline: z.string().optional(),
    text: z.string().min(1, "Quote text is required"),
    author: z.string().optional(),
  }),
  cta: baseSceneSchema.extend({
    type: z.literal("cta"),
    headline: z.string().min(1, "Headline is required for cta scene"),
    buttonText: z.string().optional(),
    callToAction: z.string().optional(),
    handle: z.string().optional(),
    badgeText: z.string().optional(),
    badgeSubtext: z.string().optional(),
  }).refine((d) => Boolean(d.buttonText || d.callToAction || d.handle), {
    message: "buttonText, callToAction, or handle is required for cta scene",
  }),
  diagram: baseSceneSchema.extend({
    type: z.literal("diagram"),
    headline: z.string().min(1, "Headline is required for diagram scene"),
    flow: z.string().optional(),
    sourceLabel: z.string().optional(),
    middleLabel: z.string().optional(),
    targetLabels: z.array(z.string()).optional(),
    steps: z.array(z.string()).optional(),
  }),
  terminal: baseSceneSchema.extend({
    type: z.literal("terminal"),
    headline: z.string().optional(),
    subheadline: z.string().optional(),
    command: z.string().optional(),
    path: z.string().optional(),
    branch: z.string().optional(),
    output: z.array(z.any()).optional(),
    lines: z.array(z.any()).optional(),
  }),
  chart: baseSceneSchema.extend({
    type: z.literal("chart"),
    headline: z.string().optional(),
    subheadline: z.string().optional(),
    chartType: z.enum(["bar", "metric"]).optional(),
    maxValue: z.number().optional(),
    items: z.array(z.any()).optional(),
    metricValue: z.string().optional(),
    metricLabel: z.string().optional(),
    metricComparison: z.string().optional(),
    metricIcon: z.string().optional(),
  }),
  bot: baseSceneSchema.extend({
    type: z.literal("bot"),
    headline: z.string().optional(),
    strikes: z.array(z.string()).optional(),
    confirmText: z.string().optional(),
    expression: z.enum(["happy", "winking", "curious"]).optional(),
  }),
  knobs: baseSceneSchema.extend({
    type: z.literal("knobs"),
    headline: z.string().optional(),
    mode: z.enum(["knobs", "weights"]).optional(),
    title: z.string().optional(),
    pill1: z.string().optional(),
    pill2: z.string().optional(),
  }),
  stacked: baseSceneSchema.extend({
    type: z.literal("stacked"),
    headline: z.string().optional(),
    cards: z.array(z.any()).optional(),
    isPipeline: z.boolean().optional(),
  }),
  flow: baseSceneSchema.extend({
    type: z.literal("flow"),
    headline: z.string().optional(),
    nodes: z.array(z.any()).optional(),
    steps: z.array(z.any()).optional(),
    flow: z.array(z.any()).optional(),
    brand: z.string().optional(),
  }),
  "gmp-gauge": baseSceneSchema.extend({
    type: z.literal("gmp-gauge"),
    headline: z.string().optional(),
    gmpPercent: z.union([z.number(), z.string()]).optional(),
    gmpPrice: z.union([z.number(), z.string()]).optional(),
    issuePrice: z.union([z.number(), z.string()]).optional(),
    expectedListingPrice: z.union([z.number(), z.string()]).optional(),
    lotSize: z.union([z.number(), z.string()]).optional(),
    profitPerLot: z.union([z.number(), z.string()]).optional(),
    sentiment: z.string().optional(),
  }),
  "subscription-xray": baseSceneSchema.extend({
    type: z.literal("subscription-xray"),
    headline: z.string().optional(),
    totalMultiple: z.union([z.number(), z.string()]).optional(),
    qibMultiple: z.union([z.number(), z.string()]).optional(),
    niiMultiple: z.union([z.number(), z.string()]).optional(),
    retailMultiple: z.union([z.number(), z.string()]).optional(),
    verdict: z.string().optional(),
  }),
  "valuation-battle": baseSceneSchema.extend({
    type: z.literal("valuation-battle"),
    headline: z.string().optional(),
    companyName: z.string().optional(),
    companyPe: z.union([z.number(), z.string()]).optional(),
    peerName: z.string().optional(),
    peerPe: z.union([z.number(), z.string()]).optional(),
    verdictBadge: z.string().optional(),
    points: z.array(z.string()).optional(),
  }),
  evidence: baseSceneSchema.extend({
    type: z.literal("evidence"),
    headline: z.string().optional(),
    evidence: z.any().optional(),
  }),
  "visual-broll": baseSceneSchema.extend({
    type: z.literal("visual-broll"),
    headline: z.string().min(1, "Headline is required for visual-broll scene"),
    italicAccent: z.string().optional(),
    brollVideo: z.string().optional(),
    heroImage: z.string().optional(),
    pillText: z.string().optional(),
    pillColor: z.string().optional(),
    glowColor: z.string().optional(),
  }),
  refstyle: baseSceneSchema.extend({
    type: z.literal("refstyle"),
    voice: z.string().optional(),
    caption: z.any().optional(),
    caption2: z.any().optional(),
    captions: z.array(z.any()).optional(),
    elements: z.array(z.record(z.string(), z.any())).min(1, "At least 1 element is required"),
  }),
};

const metaSchema = z.object({
  slug: z.string().min(1),
  title: z.string().optional(),
  topic: z.string().optional(),
  handle: z.string().min(1),
  voiceFile: z.string().optional(),
  wordsFile: z.string().nullable().optional(),
  loop: z.boolean().default(true),
  accentOverride: z.string().nullable().optional(),
  captions: z.boolean().default(true),
  avatar: z
    .object({
      enabled: z.boolean().optional(),
      position: z.enum(["left", "right"]).optional(),
    })
    .optional(),
  audience: z.string().optional(),
  lengthSec: z.number().optional(),
  language: z.string().optional(),
});

console.log(`\n🔍 Validating reel: ${jsonPath}`);
let hasErrors = false;
const warnings = [];

// Validate Meta
const metaResult = metaSchema.safeParse(rawData.meta);
if (!metaResult.success) {
  hasErrors = true;
  console.error("\n❌ Meta validation failed:");
  metaResult.error.issues.forEach((issue) => {
    console.error(`   - [meta.${issue.path.join(".")}] ${issue.message}`);
  });
}

// Check Voice File
const voiceFilePath = rawData.meta?.voiceFile || `reels/${rawData.meta?.slug || inputSlug}/voice.mp3`;
const voiceFullPath = path.join(rootDir, "public", voiceFilePath);

if (!fs.existsSync(voiceFullPath)) {
  const possiblePaths = [
    path.join(rootDir, "reels", inputSlug, "voice.mp3"),
    rawData.meta?.slug ? path.join(rootDir, "reels", rawData.meta.slug, "voice.mp3") : null,
    path.join(rootDir, "public", "reels", inputSlug, "voice.mp3"),
  ].filter(Boolean);

  let found = false;
  for (const altPath of possiblePaths) {
    if (fs.existsSync(altPath)) {
      fs.mkdirSync(path.dirname(voiceFullPath), { recursive: true });
      fs.copyFileSync(altPath, voiceFullPath);
      console.log(`ℹ️ Auto-copied voice file from ${altPath} to ${voiceFullPath}`);
      found = true;
      break;
    }
  }

  if (!found) {
    hasErrors = true;
    console.error(`❌ Voice file not found at: ${voiceFullPath}`);
    console.error(`   Please place your voice audio at public/${voiceFilePath}`);
  }
}

// Check & Auto-Heal BGM File
if (rawData.meta?.bgm) {
  if (typeof rawData.meta.bgm === "string") {
    const cleanBgm = rawData.meta.bgm.replace(/^\/?public\//, "").replace(/^\//, "");
    const bgmFullPath = path.join(rootDir, "public", cleanBgm);
    const bgmSubdirPath = path.join(rootDir, "public", "bgm", path.basename(cleanBgm));
    const fallbackPath = path.join(rootDir, "public", "bgm", "cyber-groove.mp3");

    if (!fs.existsSync(bgmFullPath)) {
      if (fs.existsSync(bgmSubdirPath)) {
        rawData.meta.bgm = `bgm/${path.basename(cleanBgm)}`;
        console.log(`ℹ️ Auto-resolved BGM to: ${rawData.meta.bgm}`);
      } else if (fs.existsSync(fallbackPath)) {
        console.log(`⚠️ Warning: BGM file "${cleanBgm}" not found. Auto-healed to "bgm/cyber-groove.mp3"`);
        rawData.meta.bgm = "bgm/cyber-groove.mp3";
      } else {
        warnings.push(`BGM file "${cleanBgm}" not found and no fallback available.`);
        rawData.meta.bgm = false;
      }

      // Write healed config back
      fs.writeFileSync(jsonPath, JSON.stringify(rawData, null, 2), "utf-8");
      const altReelJson = jsonPath.includes("/public/reels/")
        ? jsonPath.replace("/public/reels/", "/reels/")
        : jsonPath.replace("/reels/", "/public/reels/");
      if (fs.existsSync(path.dirname(altReelJson))) {
        fs.writeFileSync(altReelJson, JSON.stringify(rawData, null, 2), "utf-8");
      }
    }
  }
}

// Validate Scenes
if (!Array.isArray(rawData.scenes) || rawData.scenes.length === 0) {
  hasErrors = true;
  console.error("❌ Scenes validation failed: 'scenes' must be a non-empty array.");
} else {
  let modified = false;
  rawData.scenes = rawData.scenes.map((scene, idx) => {
    const s = { ...scene };
    if (!s.id) { s.id = `scene-${idx + 1}`; modified = true; }
    if (s.type === "card") {
      const text = s.cardText || s.body || (Array.isArray(s.bullets) ? s.bullets.join(" • ") : null) || s.text || s.content || s.desc || s.description || s.headline || "Key Takeaway";
      const chip = s.chip || s.badge || s.tag || s.leadIn || "KEY HIGHLIGHT";
      if (s.cardText !== text || s.chip !== chip) {
        s.cardText = text;
        s.chip = chip;
        modified = true;
      }
    }
    if (s.type === "pills") {
      if (!Array.isArray(s.items) && Array.isArray(s.pills)) { s.items = s.pills; modified = true; }
    }
    if (s.type === "cta") {
      if (!s.buttonText && s.callToAction) { s.buttonText = s.callToAction; modified = true; }
      if (!s.handle && s.subtitle?.startsWith("@")) { s.handle = s.subtitle; modified = true; }
      if (!s.buttonText && !s.handle && !s.callToAction) {
        s.buttonText = "FOLLOW NOW 🔥";
        s.handle = rawData.meta?.handle || "@techwith.genz";
        modified = true;
      }
    }
    return s;
  });

  if (modified) {
    fs.writeFileSync(jsonPath, JSON.stringify(rawData, null, 2), "utf-8");
    const altReelJson = jsonPath.includes("/public/reels/")
      ? jsonPath.replace("/public/reels/", "/reels/")
      : jsonPath.replace("/reels/", "/public/reels/");
    if (fs.existsSync(path.dirname(altReelJson))) {
      fs.writeFileSync(altReelJson, JSON.stringify(rawData, null, 2), "utf-8");
    }
  }

  rawData.scenes.forEach((scene, idx) => {
    const scenePrefix = `Scene #${idx + 1} (${scene.id || "no-id"})`;
    if (!scene.type) {
      hasErrors = true;
      console.error(`❌ ${scenePrefix}: Missing 'type'. Valid types: ${VALID_SCENE_TYPES.join(", ")}`);
      return;
    }

    if (!VALID_SCENE_TYPES.includes(scene.type)) {
      hasErrors = true;
      console.error(
        `❌ ${scenePrefix}: Unknown scene type "${scene.type}". Valid types are: ${VALID_SCENE_TYPES.join(", ")}`
      );
      return;
    }

    const schema = sceneTypeMap[scene.type];
    const res = schema.safeParse(scene);
    if (!res.success) {
      hasErrors = true;
      console.error(`❌ ${scenePrefix} [type: ${scene.type}] failed validation:`);
      res.error.issues.forEach((issue) => {
        console.error(`   - [${issue.path.join(".")}] ${issue.message}`);
      });
    }
  });
}

// Check Words File if specified
if (rawData.meta?.wordsFile) {
  const wordsFullPath = path.join(rootDir, "public", rawData.meta.wordsFile);
  if (!fs.existsSync(wordsFullPath)) {
    warnings.push(`wordsFile specified (${rawData.meta.wordsFile}) but not found. Fallback even-split will be used.`);
  }
}

// Check Timings & Overlaps
if (Array.isArray(rawData.scenes)) {
  for (let i = 0; i < rawData.scenes.length - 1; i++) {
    const s1 = rawData.scenes[i];
    const s2 = rawData.scenes[i + 1];
    if (typeof s1.endSec === "number" && typeof s2.startSec === "number") {
      if (s1.endSec > s2.startSec) {
        warnings.push(
          `Overlapping scene times: Scene ${s1.id} ends at ${s1.endSec}s but Scene ${s2.id} starts at ${s2.startSec}s.`
        );
      }
    }
  }

  // Check Total Duration (Optimal: 30-35s for dark reels, up to 45s for refstyle explainers)
  const isRefStyle =
    rawData.meta?.theme === "refstyle" ||
    rawData.scenes.some((s) => s.type === "refstyle");
  const lastScene = rawData.scenes[rawData.scenes.length - 1];
  const totalSec = lastScene?.endSec || rawData.meta?.durationSec || 0;
  const maxRecommendedSec = isRefStyle ? 45 : 35;
  if (totalSec > maxRecommendedSec) {
    warnings.push(
      `Total duration is ${totalSec}s (>${maxRecommendedSec}s). Consider tightening pacing for higher completion rate.`
    );
  }

  // Hybrid Plan Sec. 9.1 Strict Validation for RefStyle reels
  if (isRefStyle) {
    const VALID_REF_TOKENS = new Set([
      "red", "orange", "navy", "green", "ink", "cream",
      "ppink", "pastelpink", "pgreen", "pastelgreen", "pblue", "pastelblue",
      "pyellow", "yellow", "pastelyellow", "offwhite", "chartcard",
      "#C0CDC9", "#E2E6E0", "#CCD5D0", "#687472", "#D64028", "#E8623E",
      "#1C2E82", "#1E6E3C", "#222222", "#ECE5D1", "#F6CAC0", "#C6E2C0",
      "#CED8F2", "#FADF70", "#FAF8F0", "#F8F5EC", "#E0A62A", "#F7D66C",
      "#B27C12", "#B8BFC6", "#E4E8EB", "#868E96",
    ]);

    const checkPalette = (val, label) => {
      if (!val || typeof val !== "string") return;
      const norm = val.startsWith("#") ? val.toUpperCase() : val.toLowerCase().replace(/[\s_-]/g, "");
      if (!VALID_REF_TOKENS.has(norm)) {
        hasErrors = true;
        console.error(`❌ RefStyle Palette error (${label}): "${val}" is not in Section 3.2 RefStyle palette.`);
      }
    };

    if (rawData.meta?.avatar?.enabled === true) {
      hasErrors = true;
      console.error(`❌ RefStyle Rule 21: avatar.enabled must be false unless explicitly requested.`);
    }
    if (rawData.meta?.broll?.enabled === true) {
      if (rawData.meta?.broll?.explicit !== true) {
        hasErrors = true;
        console.error(`❌ RefStyle Rule 21: broll.enabled must be false unless explicitly requested (set broll.explicit: true).`);
      } else {
        rawData.scenes.forEach((sc, idx) => {
          if (!sc.brollVideo) {
            hasErrors = true;
            console.error(`❌ RefStyle Explicit B-Roll Scene #${idx + 1} (${sc.id}): missing brollVideo path.`);
          } else {
            const vp = path.join(rootDir, "public", sc.brollVideo.replace(/^\/?public\//, "").replace(/^\//, ""));
            if (!fs.existsSync(vp)) {
              hasErrors = true;
              console.error(`❌ RefStyle B-Roll missing file: ${vp}`);
            }
          }
        });
      }
    }

    const fullVo =
      rawData.meta?.voiceover?.text ||
      rawData.voiceover?.text ||
      rawData.scenes.map((s) => s.voice || "").join(" ");
    if (/@/.test(fullVo) || /[a-z0-9]\.[a-z]{2,}/i.test(fullVo)) {
      hasErrors = true;
      console.error(`❌ RefStyle Voice error: Voiceover text must NOT contain '@' or domain '.' (say "techwith genz").`);
    }

    const estimateBBox = (el) => {
      const cx = (el.x ?? 0.5) <= 1.05 ? (el.x ?? 0.5) * 1080 : el.x;
      const cy = (el.y ?? 0.4) <= 1.05 ? (el.y ?? 0.4) * 1920 : el.y;
      let w = 240;
      let h = 110;
      if (el.type === "StickyTag") {
        const lines = String(el.text || "").split("\n");
        const longest = Math.max(...lines.map((l) => l.length), 4);
        const fs = el.size || 46;
        w = Math.min(880, longest * fs * 0.56 + 84);
        h = lines.length * fs * 1.28 + 50;
      } else if (el.type === "Ingot") {
        w = 380 * (el.scaleFactor || 1);
        h = 195 * (el.scaleFactor || 1);
      } else if (el.type === "WarningSign") {
        w = el.size || 240;
        h = (el.size || 240) * 0.9;
      } else if (el.type === "PriceCard") {
        w = 890;
        h = 285;
      } else if (el.type === "ChartCard" || el.type === "LineChart") {
        w = el.w || 880;
        h = el.h || 450;
      } else if (el.type === "Stamp") {
        w = Math.max(320, String(el.text || "").length * 40 + 92);
        h = 116;
      } else if (el.type === "Arrow") {
        w = el.size || 155;
        h = (el.size || 155) * 0.68;
      } else if (el.type === "Icon" || el.type === "Coin") {
        w = el.size || 100;
        h = el.size || 100;
      } else if (el.type === "HeroGlyph") {
        w = 340;
        h = (el.size || 580) * 0.85;
      } else if (el.type === "FollowButton") {
        w = 640;
        h = 104;
      } else if (el.type === "CompareRows") {
        w = 820;
        h = Math.max(1, (el.rows || []).length) * ((el.rowGap || 0.09) * 1920);
      } else if (el.type === "PieBar3D") {
        w = 860;
        h = 410;
      } else if (el.type === "GaugeMeter") {
        w = 780;
        h = 360;
      } else if (el.type === "OrderBookTower") {
        w = 860;
        h = 460;
      } else if (el.type === "ClientGrid") {
        w = 880;
        h = 360;
      } else if (el.type === "MarginLadder") {
        w = 860;
        h = 440;
      } else if (el.type === "ConcentrationBar") {
        w = 860;
        h = 240;
      } else if (el.type === "PharmaMoatCard") {
        w = 920;
        h = 410;
      } else if (el.type === "MetricTrioCard") {
        w = 890;
        h = 360;
      } else if (el.type === "NetworkGearCard") {
        w = 920;
        h = 420;
      } else if (el.type === "RivalryRiskBoard") {
        w = 920;
        h = 460;
      } else if (el.type === "TinCanSupplyChainCard") {
        w = 920;
        h = 420;
      } else if (el.type === "MarginClientRiskCard") {
        w = 920;
        h = 450;
      } else if (el.type === "ProfitMultiplierCard") {
        w = 920;
        h = 430;
      } else if (el.type === "SingleClientTrapCard") {
        w = 920;
        h = 450;
      } else if (el.type === "FreshIssueSplitCard") {
        w = 920;
        h = 410;
      } else if (el.type === "YellowFlagMetalCard") {
        w = 920;
        h = 430;
      } else if (el.type === "RocketExpectationCard") {
        w = 920;
        h = 430;
      } else if (el.type === "MarginSqueezeCurveCard") {
        w = 920;
        h = 440;
      } else if (el.type === "OfsRuleBreakerCard") {
        w = 920;
        h = 430;
      } else if (el.type === "SmeLotJumpCard") {
        w = 920;
        h = 430;
      } else if (el.type === "CookingOilBrandsCard") {
        w = 920;
        h = 420;
      } else if (el.type === "RevenueVsProfitTrapCard") {
        w = 920;
        h = 430;
      } else if (el.type === "CrudeGmpRiskCard") {
        w = 920;
        h = 420;
      } else if (el.type === "SceneImage") {
        w = el.width || 400;
        h = el.height || 280;
      }
      return { x1: cx - w / 2, y1: cy - h / 2, x2: cx + w / 2, y2: cy + h / 2 };
    };

    const allowedOverlapPair = (a, b) => {
      const types = new Set([a.type, b.type]);
      if (types.has("ChartCard") && types.has("LineChart")) return true;
      if ((types.has("ChartCard") || types.has("LineChart")) && types.has("Stamp")) return true;
      if (types.has("PriceCard") && types.has("StickyTag")) return true; // Corner -30% delta badge
      if (types.has("Cursor") && (types.has("FollowButton") || types.has("StickyTag"))) return true;
      if (types.has("CoinFlow")) return true;
      if (types.has("Arrow") && types.has("StickyTag")) return true;
      return false;
    };

    rawData.scenes.forEach((sc, sIdx) => {
      const prefix = `RefStyle Scene #${sIdx + 1} (${sc.id})`;
      if (typeof sc.startSec === "number" && typeof sc.endSec === "number" && sc.endSec - sc.startSec < 0.35) {
        hasErrors = true;
        console.error(`❌ ${prefix}: Duration too short (${(sc.endSec - sc.startSec).toFixed(2)}s). Check timing snap.`);
      }
      const caps = Array.isArray(sc.captions)
        ? sc.captions
        : [sc.caption, sc.caption2].filter(Boolean);
      if (caps.length === 0) {
        hasErrors = true;
        console.error(`❌ ${prefix}: Missing caption object.`);
      }
      caps.forEach((c, cIdx) => {
        checkPalette(c.tone || "ink", `${prefix}.caption[${cIdx}].tone`);
        const capWords = String(c.text || "").trim().split(/\s+/).filter(Boolean).length;
        if (capWords > 8) {
          warnings.push(`${prefix}: caption[${cIdx}] has ${capWords} words (target <= 8 words).`);
        }
        const cy = c.y ?? 1515;
        if (cy + 135 > 1660) {
          hasErrors = true;
          console.error(`❌ ${prefix}: caption[${cIdx}] encroaches on bottom 260px safe zone (y=${cy}).`);
        }
      });

      const els = sc.elements || [];
      if (els.length === 0) {
        hasErrors = true;
        console.error(`❌ ${prefix}: Needs >= 1 visual element.`);
      }
      if (els.length > 8) {
        warnings.push(`${prefix}: Has ${els.length} elements (keep scenes focused <= 6 elements).`);
      }

      const boxes = [];
      els.forEach((el, eIdx) => {
        if (el.size && el.size < 36) {
          hasErrors = true;
          console.error(`❌ ${prefix} el[${eIdx}] (${el.type}): font size ${el.size}px < 36px minimum.`);
        }
        checkPalette(el.fill, `${prefix}.el[${eIdx}].fill`);
        checkPalette(el.color, `${prefix}.el[${eIdx}].color`);

        if (el.type === "CompareRows" && Array.isArray(el.rows)) {
          el.rows.forEach((r, rIdx) => {
            checkPalette(r.fill, `${prefix}.CompareRows[${rIdx}].fill`);
            checkPalette(r.color, `${prefix}.CompareRows[${rIdx}].color`);
          });
        }

        const box = estimateBBox(el);
        if (box.x1 < -15 || box.x2 > 1095 || box.y1 < 105 || box.y2 > 1660) {
          if (el.type !== "Cursor") {
            hasErrors = true;
            console.error(
              `❌ ${prefix} el[${eIdx}] (${el.type}) out of stage bounds/safe zone: x=[${Math.round(box.x1)},${Math.round(box.x2)}] y=[${Math.round(box.y1)},${Math.round(box.y2)}] (valid x:0..1080, y:105..1660).`
            );
          }
        }
        boxes.push({ el, box, idx: eIdx });
      });

      for (let a = 0; a < boxes.length; a++) {
        for (let b = a + 1; b < boxes.length; b++) {
          if (allowedOverlapPair(boxes[a].el, boxes[b].el)) continue;
          const B1 = boxes[a].box;
          const B2 = boxes[b].box;
          const ox = Math.min(B1.x2, B2.x2) - Math.max(B1.x1, B2.x1);
          const oy = Math.min(B1.y2, B2.y2) - Math.max(B1.y1, B2.y1);
          if (ox > 18 && oy > 18) {
            warnings.push(
              `${prefix}: Elements [${boxes[a].idx}:${boxes[a].el.type}] and [${boxes[b].idx}:${boxes[b].el.type}] estimated bounding boxes overlap by ${Math.round(ox)}x${Math.round(oy)}px.`
            );
          }
        }
      }
    });

    const lastRef = rawData.scenes[rawData.scenes.length - 1];
    const hasFollow = (lastRef?.elements || []).some((e) => e.type === "FollowButton");
    if (!hasFollow) {
      hasErrors = true;
      console.error(`❌ RefStyle Rule 21: Last scene (${lastRef?.id}) must include FollowButton.`);
    }
  }

  // Check Headline Lengths
  rawData.scenes.forEach((scene) => {
    if (scene.headline) {
      const cleanLen = scene.headline.replace(/\*/g, "").trim().length;
      if (cleanLen > 60) {
        warnings.push(
          `Scene ${scene.id} headline is very long (${cleanLen} chars). It will auto-shrink, but consider shortening.`
        );
      }
    }
  });

  // Check Loop Echo
  if (rawData.meta?.loop) {
    const firstScene = rawData.scenes[0];
    const lastScene = rawData.scenes[rawData.scenes.length - 1];
    if (firstScene?.headline && lastScene?.headline) {
      const norm1 = firstScene.headline.toLowerCase().replace(/[^\w]/g, "");
      const norm2 = lastScene.headline.toLowerCase().replace(/[^\w]/g, "");
      if (!norm2.includes(norm1) && !norm1.includes(norm2)) {
        warnings.push(
          `Missing loop echo: meta.loop is true, but final scene headline ("${lastScene.headline}") does not echo the first scene headline ("${firstScene.headline}").`
        );
      }
    }
  }
}

if (warnings.length > 0) {
  console.warn("\n⚠️ Warnings:");
  warnings.forEach((w) => console.warn(`   - ${w}`));
}

if (hasErrors) {
  console.error("\n💥 Validation failed. Please fix the errors listed above.\n");
  process.exit(1);
} else {
  console.log("\n✅ Validation passed successfully! Reel is ready for preview and rendering.\n");
  process.exit(0);
}
