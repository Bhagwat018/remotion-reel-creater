import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { continueRender, delayRender } from "remotion";

const montserrat = loadMontserrat("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const fontHandle = delayRender("Loading Montserrat & Inter fonts for swp-vs-sip-salary");
Promise.all([montserrat.waitUntilDone(), inter.waitUntilDone()])
  .then(() => continueRender(fontHandle))
  .catch(() => continueRender(fontHandle));

export const FONT_HEADING = montserrat.fontFamily;
export const FONT_BODY = inter.fontFamily;

// Fresh Lavender-Alabaster & Royal-Ultramarine / Jade / Burnt-Coral Light Palette
// Strictly distinct from every hex palette in banned.json
export const PALETTE = {
  bgBase: "#ECEDF6",
  bgWash: "#E1E4F2",
  bgWarm: "#F4EFEA",
  bgMint: "#E4F3EC",
  bgAlert: "#FAECE6",

  surface: "#FAFBFF",
  surfaceElevated: "#FFFFFF",
  surfaceSubtle: "#F2F3FA",

  ink: "#1B1C30",
  inkMuted: "#4C5070",
  border: "#C4C8E2",
  borderStrong: "#1B1C30",

  ultramarine: "#2B3AE0",
  ultramarineSoft: "#E6E8FC",

  jade: "#00875A",
  jadeSoft: "#DFF5EC",

  coral: "#D84315",
  coralSoft: "#FDEAE4",

  copper: "#B8620A",
  copperSoft: "#FCEFDF",
} as const;

export const SAFE = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalFrames: 1466,
  topBoundary: 300,
  fgTop: 312,
  fgBottom: 1372,
  left: 48,
  right: 48,
  contentWidth: 984,
  captionTop: 1404,
  captionBottom: 1612,
  bottomMargin: 220,
} as const;

export const TYPE_CEILING = {
  headlineMax: 70,
  heroNumMax: 92,
  labelMax: 32,
  pillMax: 28,
  captionSize: 48,
  disclaimerMin: 26,
} as const;
