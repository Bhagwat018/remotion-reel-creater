import { loadFont as loadSora } from "@remotion/google-fonts/Sora";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { continueRender, delayRender } from "remotion";

const sora = loadSora("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

// Ensure both Google Fonts finish loading before Remotion renders frame 0
const fontHandle = delayRender("Loading Sora & Inter fonts for delimitation-bill-2026");
Promise.all([sora.waitUntilDone(), inter.waitUntilDone()])
  .then(() => continueRender(fontHandle))
  .catch(() => continueRender(fontHandle));

export const FONT_HEADING = sora.fontFamily;
export const FONT_BODY = inter.fontFamily;

// Fresh Sage-Chalk & Civic-Emerald palette (completely distinct from all banned.json reels)
export const PALETTE = {
  bgBase: "#EFF5EF",
  bgAlt: "#E3EDE4",
  bgMint: "#E6F2EC",
  surface: "#FCFEFB",
  surfaceTint: "#F1F7F2",
  ink: "#11221B",
  muted: "#445A50",
  border: "#B5C9BD",
  borderDark: "#1B3329",

  forest: "#0A7B56",
  forestSoft: "#DDF4EA",
  terracotta: "#D9482B",
  terracottaSoft: "#FDEBE7",
  marigold: "#C47F00",
  marigoldSoft: "#FEF3D6",
  civicBlue: "#2653B5",
  civicBlueSoft: "#E4ECFA",
} as const;

export const SAFE = {
  width: 1080,
  height: 1920,
  fps: 30,
  top: 300,
  railTop: 306,
  contentTop: 354,
  contentBottom: 1362,
  left: 48,
  right: 48,
  contentWidth: 984,
  captionTop: 1418,
  captionBottom: 1598,
  bottomMargin: 220,
} as const;
