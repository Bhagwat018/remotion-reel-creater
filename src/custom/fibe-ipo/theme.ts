import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { continueRender, delayRender } from "remotion";

const montserrat = loadMontserrat("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const poppins = loadPoppins("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "devanagari"],
});

const fontHandle = delayRender("Loading Montserrat & Poppins fonts for fibe-ipo");
Promise.all([montserrat.waitUntilDone(), poppins.waitUntilDone()])
  .then(() => continueRender(fontHandle))
  .catch(() => continueRender(fontHandle));

// Include Poppins as fallback on heading stack so ₹ (U+20B9) renders identically in every number
export const FONT_HEADING = `${montserrat.fontFamily}, ${poppins.fontFamily}, sans-serif`;
export const FONT_BODY = `${poppins.fontFamily}, sans-serif`;

// Fresh Alabaster-Ice & Fintech-Royal-Orange Palette (zero overlap with banned.json)
export const PALETTE = {
  bgBase: "#F7F8FC",
  bgTint: "#ECEFF9",
  bgSky: "#E8F1FD",
  surface: "#FFFFFF",
  surfaceWarm: "#FFF7EB",
  ink: "#121829",
  muted: "#4E5A75",
  border: "#CBD5E1",
  borderInk: "#1A2238",

  royal: "#1E40AF",
  royalSoft: "#DBEAFE",
  emerald: "#047857",
  emeraldSoft: "#D1FAE5",
  flame: "#C2410C",
  flameSoft: "#FFEDD5",
  ochre: "#B45309",
  ochreSoft: "#FEF3C7",
} as const;

export const SAFE = {
  width: 1080,
  height: 1920,
  fps: 30,
  top: 300,
  bottom: 1390,
  left: 48,
  right: 48,
  captionTop: 1410,
  captionBottom: 1620,
} as const;
