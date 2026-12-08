import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";

const outfit = loadOutfit("normal", { weights: ["700"] });
const manrope = loadManrope("normal", { weights: ["500", "600", "700"] });

export const HEADING_FONT = outfit.fontFamily;
export const BODY_FONT = manrope.fontFamily;

export const PALETTE = {
  bg: "#F7F5F0",
  bgAlt: "#EFECE4",
  surface: "#FFFFFF",
  ink: "#18181B",
  muted: "#52525B",
  teal: "#0F766E",
  tealLight: "#CCFBF1",
  crimson: "#E11D48",
  crimsonLight: "#FFE4E6",
  amber: "#D97706",
  amberLight: "#FEF3C7",
  border: "#18181B",
};

export const SAFE = {
  top: 300,
  bottom: 220,
  side: 48,
  captionTop: 1410,
  width: 1080,
  height: 1920,
};
