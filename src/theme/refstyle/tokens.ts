import { fontFamilies } from "../fonts";

export const REF_CANVAS = {
  width: 1080,
  height: 1920,
  fps: 30,
  safeBottomPx: 260,
  captionCenterY: 1515,
  handleY: 75,
} as const;

// Safe canvas for content (Instagram UI covers the top ~14% and bottom ~35% - verify with an overlay test).
export const REF_SAFE = { top: 270, bottom: 1250 } as const;
// Vertical anchors (px, element CENTER). Use `slot` in reel.json instead of hand-tuned y values.
export const REF_SLOTS = { tag: 335, hero: 680, stamp: 935, caption: 1140 } as const;
export type RefSlot = keyof typeof REF_SLOTS;

export const REF_COLORS = {
  red: "#D64028",
  orange: "#E8623E",
  navy: "#1C2E82",
  green: "#1E6E3C",
  ink: "#222222",
  cream: "#ECE5D1",
  ppink: "#F6CAC0",
  pgreen: "#C6E2C0",
  pblue: "#CED8F2",
  pyellow: "#FADF70",
  yellow: "#FADF70",
  offwhite: "#FAF8F0",
  chartcard: "#F8F5EC",
  handle: "#687472",
  bgTop: "#C0CDC9",
  bgMid: "#E2E6E0",
  bgBot: "#CCD5D0",
  silverPillBg: "#DCE1E5",
  silverPillText: "#4A525B",
  goldPillText: "#7B5300",
  divider: "#DED7C6",
  gridLine: "#E4DED0",
} as const;

export const INGOT_METALS = {
  gold: {
    front: "#E0A62A",
    top: "#F7D66C",
    side: "#B27C12",
    text: "#5A3C00",
  },
  silver: {
    front: "#B8BFC6",
    top: "#E4E8EB",
    side: "#868E96",
    text: "#343B42",
  },
} as const;

export const REF_FONT = fontFamilies.poppins;

export const VALID_PALETTE_HEX = new Set<string>([
  "#C0CDC9",
  "#E2E6E0",
  "#CCD5D0",
  "#687472",
  "#D64028",
  "#E8623E",
  "#1C2E82",
  "#1E6E3C",
  "#222222",
  "#ECE5D1",
  "#F6CAC0",
  "#C6E2C0",
  "#CED8F2",
  "#FADF70",
  "#FAF8F0",
  "#F8F5EC",
  "#E0A62A",
  "#F7D66C",
  "#B27C12",
  "#B8BFC6",
  "#E4E8EB",
  "#868E96",
]);

const ALIAS_TO_HEX: Record<string, string> = {
  red: REF_COLORS.red,
  orange: REF_COLORS.orange,
  navy: REF_COLORS.navy,
  green: REF_COLORS.green,
  ink: REF_COLORS.ink,
  cream: REF_COLORS.cream,
  ppink: REF_COLORS.ppink,
  pastelpink: REF_COLORS.ppink,
  pgreen: REF_COLORS.pgreen,
  pastelgreen: REF_COLORS.pgreen,
  pblue: REF_COLORS.pblue,
  pastelblue: REF_COLORS.pblue,
  pyellow: REF_COLORS.pyellow,
  yellow: REF_COLORS.yellow,
  pastelyellow: REF_COLORS.pyellow,
  offwhite: REF_COLORS.offwhite,
  chartcard: REF_COLORS.chartcard,
};

export function resolveRefColor(input?: string, fallback: string = REF_COLORS.ink): string {
  if (!input) return fallback;
  const trimmed = input.trim();
  if (trimmed.startsWith("#")) return trimmed;
  const key = trimmed.toLowerCase().replace(/[\s_-]/g, "");
  return ALIAS_TO_HEX[key] || fallback;
}

export function resolveFracX(x: number): number {
  return x <= 1.05 ? x * REF_CANVAS.width : x;
}

export function resolveFracY(y: number): number {
  return y <= 1.05 ? y * REF_CANVAS.height : y;
}
