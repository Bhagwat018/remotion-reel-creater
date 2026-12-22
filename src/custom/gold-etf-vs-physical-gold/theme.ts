import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadDmSans } from "@remotion/google-fonts/DmSans";

const outfit = loadOutfit("normal", { weights: ["700"], subsets: ["latin"] });
const dmSans = loadDmSans("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });

export const FONT_HEADING = outfit.fontFamily;
export const FONT_BODY = dmSans.fontFamily;

export const PALETTE = {
  bgTop: "#F5F0E6",
  bgMid: "#FAF8F5",
  bgBot: "#EFE9DC",
  cardBg: "#FFFFFF",
  cardBorder: "#E2DDD2",
  ink: "#161B26",
  muted: "#525B6C",
  emerald: "#0D7A5F",
  emeraldSoft: "#E6F4EF",
  crimson: "#D9383A",
  crimsonSoft: "#FCECEC",
  amber: "#C98A1A",
  amberSoft: "#FDF5E6",
} as const;

export const SAFE = {
  top: 300,
  bottom: 220,
  left: 48,
  right: 48,
  captionTop: 1420,
} as const;
