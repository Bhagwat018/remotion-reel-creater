import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { continueRender, delayRender } from "remotion";

const montserrat = loadMontserrat("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const poppins = loadPoppins("normal", {
  weights: ["500", "600", "700"],
  subsets: ["devanagari", "latin"],
});

const fontHandle = delayRender("Loading Montserrat & Poppins fonts for rbi-plastic-notes-2027");
Promise.all([montserrat.waitUntilDone(), poppins.waitUntilDone()])
  .then(() => continueRender(fontHandle))
  .catch(() => continueRender(fontHandle));

// Include Poppins fallback on heading font so ₹ (U+20B9) renders identically in headings
export const FONT_HEADING = `${montserrat.fontFamily}, ${poppins.fontFamily}, sans-serif`;
export const FONT_BODY = `${poppins.fontFamily}, sans-serif`;

// Fresh Warm Alabaster-Sand + Royal Sapphire + Signal Vermilion + Jade-Pine palette
// Verified distinct from all 18 previous reels in banned.json
export const PALETTE = {
  bgBase: "#ECEAE4",
  bgPearl: "#E7E4DC",
  bgSand: "#E1DDD3",
  card: "#FFFFFF",
  cardAlt: "#F7F5F0",
  ink: "#141820",
  muted: "#4E5666",
  stoneBorder: "#C5BEB0",
  darkBorder: "#1C2434",

  sapphire: "#1E40AF",
  sapphireSoft: "#E6EEFF",
  vermilion: "#C8321A",
  vermilionSoft: "#FCEAE6",
  jade: "#057A55",
  jadeSoft: "#E2F5EC",
  ochre: "#B45309",
  ochreSoft: "#FEF0D8",
} as const;

export const SAFE = {
  width: 1080,
  height: 1920,
  fps: 30,
  top: 300,
  railTop: 306,
  contentTop: 356,
  contentBottom: 1368,
  left: 48,
  right: 48,
  contentWidth: 984,
  captionTop: 1412,
  captionBottom: 1604,
  bottomMargin: 220,
} as const;
