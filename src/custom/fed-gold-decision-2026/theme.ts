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

const fontHandle = delayRender("Loading Montserrat & Poppins for fed-gold-decision-2026");
Promise.all([montserrat.waitUntilDone(), poppins.waitUntilDone()])
  .then(() => continueRender(fontHandle))
  .catch(() => continueRender(fontHandle));

export const FONT_DISPLAY = montserrat.fontFamily;
export const FONT_BODY = poppins.fontFamily;

// Porcelain Sky, Federal Cobalt & Burnished Bullion palette (zero overlap with banned.json)
export const FED_PALETTE = {
  bgIce: "#F4F7FB",
  bgMist: "#E8EEF7",
  bgChampagne: "#FBF6EC",
  cardWhite: "#FFFFFF",
  cardFrost: "#F8FAFD",
  inkDeep: "#0C192C",
  inkSlate: "#42546D",
  lineSoft: "#C5D2E3",
  lineBold: "#10233F",

  cobalt: "#163A70",
  cobaltSoft: "#E6EFFA",
  bullion: "#C97A00",
  bullionBright: "#E69B19",
  bullionSoft: "#FEF5DF",
  ruby: "#C81E3A",
  rubySoft: "#FDE8EC",
  mint: "#047857",
  mintSoft: "#E2F6EE",
} as const;

export const CANVAS_SAFE = {
  width: 1080,
  height: 1920,
  fps: 30,
  topBand: 300,
  hudTop: 308,
  stageTop: 356,
  stageBottom: 1372,
  sidePad: 48,
  stageWidth: 984,
  captionTop: 1416,
  captionBottom: 1612,
  bottomMargin: 220,
} as const;
