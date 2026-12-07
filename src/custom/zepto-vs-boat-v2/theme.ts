import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

export const { fontFamily: HEADING_FONT } = loadBricolage("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: BODY_FONT } = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const PALETTE = {
  bgBase: "#FAF7F2",
  bgWarm: "#F3EDE2",
  ink: "#18181B",
  inkMuted: "#52525B",
  zepto: "#7C3AED",
  zeptoSoft: "#EDE9FE",
  boat: "#DC2626",
  boatSoft: "#FEE2E2",
  sebi: "#0D9488",
  sebiSoft: "#CCFBF1",
  accent: "#EA580C",
  accentSoft: "#FFEDD5",
  gold: "#D97706",
  goldSoft: "#FEF3C7",
  white: "#FFFFFF",
};

export interface WordToken {
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}
