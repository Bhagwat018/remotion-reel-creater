import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadDmSans } from "@remotion/google-fonts/DMSans";
import { continueRender, delayRender } from "remotion";

const jakarta = loadPlusJakartaSans("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const dmSans = loadDmSans("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const fontHandle = delayRender("Loading Plus Jakarta Sans & DM Sans for three-big-ipos-dec-2026");
Promise.all([jakarta.waitUntilDone(), dmSans.waitUntilDone()])
  .then(() => continueRender(fontHandle))
  .catch(() => continueRender(fontHandle));

export const FONT_HEADING = jakarta.fontFamily;
export const FONT_BODY = dmSans.fontFamily;

// Glacier Mist & Warm Pearl Light Palette (strictly distinct from banned.json)
export const PALETTE = {
  bgBase: "#EDF3FA",
  bgMid: "#F5F7FA",
  bgAlt: "#E6EEF8",
  surface: "#FFFFFF",
  surfaceTint: "#F7FAFE",
  ink: "#0E1A33",
  muted: "#475569",
  border: "#C4D3E6",
  borderDark: "#0E1A33",

  cobalt: "#1D4ED8",
  cobaltSoft: "#E4ECFE",
  vermilion: "#E04619",
  vermilionSoft: "#FDECE6",
  violet: "#7E22CE",
  violetSoft: "#F1E8FE",
} as const;

export const SAFE = {
  width: 1080,
  height: 1920,
  fps: 30,
  topClip: 300,
  contentTop: 314,
  contentBottom: 1384,
  left: 48,
  right: 48,
  contentWidth: 984,
  captionTop: 1410,
  captionBottom: 1605,
  bottomMargin: 220,
} as const;
