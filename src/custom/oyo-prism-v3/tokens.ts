import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";

const bricolage = loadBricolage("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const manrope = loadManrope("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

export const DISPLAY_FONT = bricolage.fontFamily;
export const BODY_FONT = manrope.fontFamily;

export const PALETTE = {
  ink: "#11131A",
  cream: "#FFFDF7",
  crimson: "#E62E4D",
  cobalt: "#1D4ED8",
  emerald: "#059669",
  amber: "#D97706",
  purple: "#7C3AED",
  fields: {
    butter: { bg: "#FFE8A3", panel: "#FFD25A", accent: "#E62E4D" },
    peach: { bg: "#FFD4C2", panel: "#FFAE8F", accent: "#1D4ED8" },
    sky: { bg: "#C7E7FF", panel: "#92D0FF", accent: "#E62E4D" },
    lilac: { bg: "#DFD2FF", panel: "#C3AEFF", accent: "#059669" },
    mint: { bg: "#BFF5DF", panel: "#8CEAC4", accent: "#1D4ED8" },
  },
} as const;

export type FieldKey = keyof typeof PALETTE.fields;

export const SAFE_RECT = {
  x: 72,
  y: 210,
  width: 868, // 940 - 72
  height: 1410, // 1620 - 210
  heroTop: 230,
  heroBottom: 1300,
  captionTop: 1330,
  captionBottom: 1600,
};
