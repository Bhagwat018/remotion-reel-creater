import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { continueRender, delayRender } from "remotion";

const montserrat = loadMontserrat("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const poppins = loadPoppins("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const fontHandle = delayRender("Loading Montserrat & Poppins fonts for pre-market-checklist-915");
Promise.all([montserrat.waitUntilDone(), poppins.waitUntilDone()])
  .then(() => continueRender(fontHandle))
  .catch(() => continueRender(fontHandle));

export const FONT_HEADING = montserrat.fontFamily;
export const FONT_BODY = poppins.fontFamily;

// Morning Sunrise Editorial Palette — warm cream-butter daylight + cerulean & jade market tones
// Completely distinct from all 18 previous reels in banned.json
export const PALETTE = {
  bgWarm: "#FFFBF2",
  bgButter: "#FFF3D9",
  bgSky: "#F0F7FF",
  bgMint: "#ECFDF5",

  surface: "#FFFFFF",
  surfaceWarm: "#FFFDF8",
  ink: "#141B2D",
  inkSoft: "#2D3748",
  muted: "#4A5568",
  border: "#E2D5BE",
  borderStrong: "#1E293B",

  tangerine: "#EA580C",
  tangerineSoft: "#FFEDD5",
  cerulean: "#0284C7",
  ceruleanSoft: "#E0F2FE",
  jade: "#059669",
  jadeSoft: "#D1FAE5",
  berry: "#BE185D",
  berrySoft: "#FCE7F3",
  amber: "#D97706",
  amberSoft: "#FEF3C7",
} as const;

export const SAFE = {
  width: 1080,
  height: 1920,
  fps: 30,
  topSafe: 300,
  railTop: 306,
  contentTop: 358,
  contentBottom: 1384,
  left: 48,
  right: 48,
  contentWidth: 984,
  captionTop: 1412,
  captionBottom: 1598,
  bottomMargin: 220,
} as const;
