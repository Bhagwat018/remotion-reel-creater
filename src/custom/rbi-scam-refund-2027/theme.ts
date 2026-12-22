import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";
import { continueRender, delayRender } from "remotion";

const montserrat = loadMontserrat("normal", {
  weights: ["700", "800"],
  subsets: ["latin", "latin-ext"],
});

const dmSans = loadDMSans("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "latin-ext"],
});

const fontHandle = delayRender("Loading Montserrat & DM Sans fonts for rbi-scam-refund-2027");
Promise.all([montserrat.waitUntilDone(), dmSans.waitUntilDone()])
  .then(() => continueRender(fontHandle))
  .catch(() => continueRender(fontHandle));

export const FONT_HEADING = montserrat.fontFamily;
export const FONT_BODY = dmSans.fontFamily;

// Warm Porcelain-Cream + Cerulean Shield + Signal Vermilion + Jade Trust + Tangerine Spark
export const PALETTE = {
  bgPorcelain: "#FAF8F3",
  bgPeriwinkle: "#EEF3FB",
  bgMint: "#EBF7F4",
  bgApricot: "#FFF4EB",
  cardBg: "#FFFFFF",
  cardTint: "#F5F8FD",

  ink: "#0D1B2A",
  inkMuted: "#415A77",
  borderSoft: "#CBD8EB",
  borderDark: "#14263D",

  cerulean: "#1459D9",
  ceruleanSoft: "#DCE8FF",
  vermilion: "#DC3522",
  vermilionSoft: "#FFE4E0",
  jade: "#0F8B5F",
  jadeSoft: "#D7F5EA",
  tangerine: "#E06D06",
  tangerineSoft: "#FFF0D6",
} as const;

export const SAFE = {
  width: 1080,
  height: 1920,
  fps: 30,
  top: 300,
  railTop: 304,
  contentTop: 356,
  contentBottom: 1372,
  left: 48,
  right: 48,
  contentWidth: 984,
  captionTop: 1414,
  captionBottom: 1598,
  bottomMargin: 220,
} as const;

export const TYPE_SCALE = {
  headlineMax: 70,
  headlineMin: 48,
  heroNumMax: 92,
  labelSize: 30,
  pillSize: 26,
  captionBase: 46,
  disclaimerSize: 26,
  tracking: "-0.01em",
} as const;
