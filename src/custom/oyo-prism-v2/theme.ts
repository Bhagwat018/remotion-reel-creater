import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

const outfit = loadOutfit("normal", { weights: ["700", "800", "900"], subsets: ["latin"] });
const jakarta = loadJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });

export const FONT_HEADING = outfit.fontFamily;
export const FONT_BODY = jakarta.fontFamily;

export const PALETTE = {
  bgBase: "#F8FAFC",
  bgWarm: "#FFFDF9",
  bgSoft: "#EEF2FF",
  ink: "#0F172A",
  inkMuted: "#475569",
  indigo: "#4F46E5",
  indigoSoft: "#E0E7FF",
  coral: "#EF4444",
  coralSoft: "#FEE2E2",
  emerald: "#10B981",
  emeraldSoft: "#D1FAE5",
  amber: "#F59E0B",
  amberSoft: "#FEF3C7",
  white: "#FFFFFF",
  border: "#CBD5E1",
};

export const SPRING_POP = { damping: 12, stiffness: 180, mass: 0.8 };
export const SPRING_SLAM = { damping: 10, stiffness: 260, mass: 0.7 };
export const SPRING_SMOOTH = { damping: 18, stiffness: 120, mass: 1.0 };

export const SHOT_TIMINGS = [
  { id: "s01-hook", start: 0, end: 54, accent: PALETTE.coral },
  { id: "s02-myth", start: 54, end: 114, accent: PALETTE.coral },
  { id: "s03-twist", start: 114, end: 222, accent: PALETTE.amber },
  { id: "s04-prism", start: 222, end: 306, accent: PALETTE.indigo },
  { id: "s05-sebi", start: 306, end: 396, accent: PALETTE.emerald },
  { id: "s06-smart", start: 396, end: 471, accent: PALETTE.indigo },
  { id: "s07-old-size", start: 471, end: 546, accent: PALETTE.coral },
  { id: "s08-half-cut", start: 546, end: 660, accent: PALETTE.emerald },
  { id: "s09-aha-ofs", start: 660, end: 726, accent: PALETTE.amber },
  { id: "s10-promoters", start: 726, end: 807, accent: PALETTE.indigo },
  { id: "s11-growth", start: 807, end: 861, accent: PALETTE.emerald },
  { id: "s12-turnaround", start: 861, end: 915, accent: PALETTE.emerald },
  { id: "s13-listing", start: 915, end: 984, accent: PALETTE.amber },
  { id: "s14-poll", start: 984, end: 1065, accent: PALETTE.indigo },
  { id: "s15-cta", start: 1065, end: 1145, accent: PALETTE.indigo },
] as const;
