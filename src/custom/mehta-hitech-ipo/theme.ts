import { loadFont as loadHeading } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadBody } from "@remotion/google-fonts/Manrope";

const heading = loadHeading("normal", { weights: ["700", "800"], subsets: ["latin"] });
const body = loadBody("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });

export const FONT_HEADING = heading.fontFamily;
export const FONT_BODY = body.fontFamily;

export const PALETTE = {
  bgBase: "#FAF8F5",
  bgTintA: "#EEF2FF",
  bgTintB: "#FFF1F2",
  bgTintC: "#F0FDFA",
  cardBg: "#FFFFFF",
  ink: "#111827",
  inkMuted: "#4B5563",
  indigo: "#4F46E5",
  indigoSoft: "#E0E7FF",
  teal: "#0D9488",
  tealSoft: "#CCFBF1",
  coral: "#E11D48",
  coralSoft: "#FFE4E6",
  amber: "#D97706",
  amberSoft: "#FEF3C7",
  border: "#E5E7EB",
};

export const LAYOUT = {
  width: 1080,
  height: 1920,
  fps: 30,
  safeTop: 300,
  safeBottom: 1400,
  sidePad: 48,
  captionTop: 1430,
};
