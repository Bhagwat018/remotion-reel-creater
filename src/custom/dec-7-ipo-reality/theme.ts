import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { continueRender, delayRender } from "remotion";

const montserrat = loadMontserrat("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const poppins = loadPoppins("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const fontHandle = delayRender("Loading Montserrat & Poppins fonts for dec-7-ipo-reality");
Promise.all([montserrat.waitUntilDone(), poppins.waitUntilDone()])
  .then(() => continueRender(fontHandle))
  .catch(() => continueRender(fontHandle));

export const FONT_HEADING = montserrat.fontFamily;
export const FONT_BODY = poppins.fontFamily;

// Warm Alabaster & Market Indigo/Jade/Vermilion palette (completely fresh vs banned.json)
export const PALETTE = {
  bgBase: "#FAF7F2",
  bgSand: "#F2ECE1",
  bgSkyTint: "#EEF2FA",
  bgJadeTint: "#EAF5F0",
  bgCoralTint: "#FDF0ED",
  surface: "#FFFFFF",
  surfaceWarm: "#FFFDF9",
  ink: "#12172A",
  inkMuted: "#475069",
  border: "#D8D2C5",
  borderDark: "#1B223C",

  indigo: "#2B34B8",
  indigoSoft: "#E6E9FB",
  jade: "#0B8A5F",
  jadeSoft: "#DCF4EB",
  vermilion: "#E53E30",
  vermilionSoft: "#FDE8E6",
  saffron: "#D9820B",
  saffronSoft: "#FEF3DC",
  plum: "#6D28D9",
  plumSoft: "#EFE8FD",
} as const;

export const SAFE = {
  width: 1080,
  height: 1920,
  fps: 30,
  top: 300,
  hudTop: 304,
  contentTop: 356,
  contentBottom: 1368,
  left: 48,
  right: 48,
  contentWidth: 984,
  captionTop: 1412,
  captionBottom: 1604,
  bottomMargin: 220,
} as const;
