import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadDmSans } from "@remotion/google-fonts/DMSans";

const outfit = loadOutfit("normal", { weights: ["700", "800"], subsets: ["latin"] });
const dmSans = loadDmSans("normal", { weights: ["500", "700"], subsets: ["latin"] });

export const THEME = {
  bgBase: "#FFFBF2",
  bgWarm: "#FEF3C7",
  bgTealTint: "#F0FDFA",
  ink: "#111827",
  inkMuted: "#4B5563",
  amber: "#D97706",
  amberBright: "#F59E0B",
  teal: "#0F766E",
  tealBright: "#14B8A6",
  crimson: "#DC2626",
  cardBg: "#FFFFFF",
  border: "#111827",
  fontHeading: outfit.fontFamily,
  fontBody: dmSans.fontFamily,
};
