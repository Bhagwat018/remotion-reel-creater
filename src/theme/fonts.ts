import { delayRender, continueRender } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";

// Load Google Fonts
const antonFont = loadAnton("normal", {
  subsets: ["latin"],
});
const interFont = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});
const monoFont = loadMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});
const devanagariFont = loadDevanagari("normal", {
  weights: ["700"],
  subsets: ["devanagari", "latin"],
  ignoreTooManyRequestsWarning: true,
});
const poppinsFont = loadPoppins("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

export const fontFamilies = {
  headline: `${antonFont.fontFamily}, 'Noto Sans Devanagari', -apple-system, sans-serif`,
  leadIn: `${interFont.fontFamily}, 'Noto Sans Devanagari', -apple-system, sans-serif`,
  ui: `${interFont.fontFamily}, 'Noto Sans Devanagari', -apple-system, sans-serif`,
  mono: `${monoFont.fontFamily}, monospace`,
  devanagari: `${devanagariFont.fontFamily}, sans-serif`,
  poppins: `${poppinsFont.fontFamily}, 'Inter', 'Noto Sans Devanagari', sans-serif`,
};

// Regex to detect Devanagari Unicode characters (Hindi, Marathi, Nepali, Sanskrit, etc.) and Rupee symbol \u20B9
const DEVANAGARI_REGEX = /[\u0900-\u097F\u20B9]/;

/**
 * Returns true if text contains Devanagari characters.
 */
export const hasDevanagari = (text?: string | null): boolean => {
  if (!text) return false;
  return DEVANAGARI_REGEX.test(text);
};

/**
 * Automatically resolves font family, picking Noto Sans Devanagari if Devanagari script is detected.
 */
export const resolveFontFamily = (
  text: string | undefined | null,
  fallbackFamily: string
): string => {
  if (hasDevanagari(text)) {
    return `${fontFamilies.devanagari}, sans-serif`;
  }
  return fallbackFamily;
};

let fontLoadPromise: Promise<void> | null = null;

/**
 * Ensures all fonts are loaded before Remotion continues rendering.
 * Safe to call at root or scene level.
 */
export const ensureFontsLoaded = (): void => {
  if (typeof window === "undefined") {
    return;
  }

  if (!fontLoadPromise) {
    const handle = delayRender("Loading fonts via @remotion/google-fonts");
    fontLoadPromise = Promise.all([
      antonFont.waitUntilDone(),
      interFont.waitUntilDone(),
      monoFont.waitUntilDone(),
      devanagariFont.waitUntilDone(),
      poppinsFont.waitUntilDone(),
    ])
      .then(() => {
        continueRender(handle);
      })
      .catch((err) => {
        console.warn("Font loading error:", err);
        continueRender(handle);
      });
  }
};
