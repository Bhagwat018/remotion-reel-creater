import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { interpolate, spring } from "remotion";

const outfit = loadOutfit();
const jakarta = loadJakarta();

export const PALETTE = {
  bgBase: "#F4F7F5",
  bgTint1: "#E6F4F1",
  bgTint2: "#EEF2FF",
  cardBg: "#FFFFFF",
  cardBorder: "#0F172A",
  ink: "#0F172A",
  inkMuted: "#475569",
  indigo: "#3730A3",
  indigoLight: "#E0E7FF",
  teal: "#0D9488",
  tealLight: "#CCFBF1",
  amber: "#EA580C",
  amberLight: "#FFEDD5",
  emerald: "#059669",
  emeraldLight: "#D1FAE5",
  crimson: "#DC2626",
  crimsonLight: "#FEE2E2",
};

export const FONTS = {
  heading: outfit.fontFamily,
  body: jakarta.fontFamily,
};

export function popSpring(frame: number, fps: number, triggerFrame: number) {
  const local = frame - triggerFrame;
  if (local < 0) return 0;
  return spring({
    frame: local,
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.8 },
  });
}

export function floatY(frame: number, speed = 0.08, amp = 8, phase = 0) {
  return Math.sin(frame * speed + phase) * amp;
}

export function countUp(frame: number, startFrame: number, durationFrames: number, target: number) {
  const t = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Ease out cubic
  const eased = 1 - Math.pow(1 - t, 3);
  return Math.round(eased * target);
}
