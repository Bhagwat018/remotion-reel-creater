import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";

const spaceGrotesk = loadSpaceGrotesk("normal", { weights: ["700"], subsets: ["latin"] });
const manrope = loadManrope("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });

export const FONT_HEADING = spaceGrotesk.fontFamily;
export const FONT_BODY = manrope.fontFamily;

export const PALETTE = {
  bgTop: "#E6EEF6",
  bgMid: "#F8FAFC",
  bgBot: "#DCE7F3",
  cardBg: "#FFFFFF",
  cardBorder: "#CBD5E1",
  ink: "#141824",
  muted: "#475569",
  indigo: "#2B4C7E",
  indigoSoft: "#E8EFF8",
  saffron: "#D96B27",
  saffronSoft: "#FDF0E7",
  teal: "#0E7C7B",
  tealSoft: "#E6F4F4",
} as const;

export const SAFE = {
  top: 300,
  bottom: 220,
  left: 48,
  right: 48,
  captionTop: 1420,
} as const;
