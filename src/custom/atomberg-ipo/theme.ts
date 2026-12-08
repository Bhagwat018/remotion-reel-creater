import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadDmSans } from "@remotion/google-fonts/DMSans";

const spaceGrotesk = loadSpaceGrotesk("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

const dmSans = loadDmSans("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export const HEADING_FONT = spaceGrotesk.fontFamily;
export const BODY_FONT = dmSans.fontFamily;

export const PALETTE = {
  bgBase: "#F7FAF8",
  bgMint: "#E8F5F0",
  bgWarm: "#FEF6E6",
  bgRose: "#FEF2F2",
  cardBg: "rgba(255, 255, 255, 0.94)",
  ink: "#0F172A",
  inkMuted: "#475569",
  teal: "#0D9488",
  tealLight: "#CCFBF1",
  amber: "#D97706",
  amberLight: "#FEF3C7",
  crimson: "#DC2626",
  crimsonLight: "#FEE2E2",
  border: "#CBD5E1",
};

export const LAYOUT = {
  width: 1080,
  height: 1920,
  topSafe: 300,
  bottomSafe: 220,
  sidePad: 48,
  captionTop: 1430,
  captionHeight: 170,
};
