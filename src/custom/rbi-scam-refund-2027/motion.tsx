import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { fitText, fitTextOnNLines } from "@remotion/layout-utils";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "./theme";

export function useWordTrigger(shotStart: number, triggerFrame: number, instantOnFrame0 = false) {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = shotStart + localFrame;
  const elapsed = globalFrame - triggerFrame;
  const visible = elapsed >= 0;

  const spr = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? spring({ frame: elapsed + 5, fps, config: { damping: 12, stiffness: 155 } })
      : spring({ frame: elapsed, fps, config: { damping: 12, stiffness: 170 } });

  const settleScale = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? interpolate(spr, [0, 1], [0.94, 1])
      : spr;

  return { visible, elapsed, localFrame, globalFrame, spr, settleScale };
}

export function useCountUp(elapsed: number, fromVal: number, toVal: number, durationFrames = 24) {
  if (elapsed <= 0) return fromVal;
  const t = interpolate(elapsed, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - t, 3);
  return Math.round(fromVal + (toVal - fromVal) * eased);
}

export function fitSingleLine(
  text: string,
  withinWidth: number,
  maxSize: number,
  minSize = 24,
  isHeading = true,
  fontWeight: number | string = 700
): number {
  try {
    const { fontSize } = fitText({
      text,
      withinWidth,
      fontFamily: isHeading ? FONT_HEADING : FONT_BODY,
      fontWeight,
      letterSpacing: TYPE_SCALE.tracking,
    });
    return Math.max(minSize, Math.min(maxSize, Math.floor(fontSize)));
  } catch {
    return maxSize;
  }
}

export function fitHeadlineLines(
  text: string,
  maxBoxWidth: number,
  maxLines = 2,
  maxFontSize = TYPE_SCALE.headlineMax,
  minFontSize = 44
): { fontSize: number; lines: string[] } {
  try {
    const res = fitTextOnNLines({
      text,
      maxLines,
      maxBoxWidth,
      fontFamily: FONT_HEADING,
      fontWeight: 800,
      letterSpacing: TYPE_SCALE.tracking,
      maxFontSize,
    });
    return {
      fontSize: Math.max(minFontSize, Math.min(maxFontSize, Math.floor(res.fontSize))),
      lines: res.lines,
    };
  } catch {
    return { fontSize: maxFontSize, lines: [text] };
  }
}

export const ScheduledSfx: React.FC<{
  shotStart: number;
  triggerFrame: number;
  file: string;
  volume?: number;
}> = ({ shotStart, triggerFrame, file, volume = 0.14 }) => {
  if (!file || file === "none") return null;
  const from = Math.max(0, triggerFrame - shotStart);
  return (
    <Sequence from={from} durationInFrames={22} layout="none">
      <Audio src={staticFile(`sfx/${file}`)} volume={volume} />
    </Sequence>
  );
};

// Reusable chamfered card frame ensuring >= 40px inner padding & rich contrast
export const ShieldCardFrame: React.FC<{
  children: React.ReactNode;
  accent?: string;
  bg?: string;
  style?: React.CSSProperties;
  shadowOffset?: number;
}> = ({ children, accent = PALETTE.cerulean, bg = PALETTE.cardBg, style, shadowOffset = 8 }) => (
  <div
    style={{
      backgroundColor: bg,
      border: `4px solid ${PALETTE.borderDark}`,
      borderRadius: 28,
      padding: 40,
      boxShadow: `${shadowOffset}px ${shadowOffset}px 0px ${accent}`,
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </div>
);

// Custom Transition 1: Hexagonal Shield Shutter Wipe
const ShieldHexShutterPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const r = presentationProgress * 150;
  const clipPath = isEntering
    ? `polygon(50% ${50 - r}%, ${50 + r * 0.9}% ${50 - r * 0.45}%, ${50 + r * 0.9}% ${50 + r * 0.45}%, 50% ${50 + r}%, ${50 - r * 0.9}% ${50 + r * 0.45}%, ${50 - r * 0.9}% ${50 - r * 0.45}%)`
    : undefined;
  return (
    <AbsoluteFill style={{ clipPath }}>
      {children}
    </AbsoluteFill>
  );
};

export function shieldHexShutter(): TransitionPresentation<Record<string, unknown>> {
  return { component: ShieldHexShutterPresentation, props: {} };
}

// Custom Transition 2: Split Vault Door Reveal
const SplitDoorRevealPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const half = presentationProgress * 55;
  const clipPath = isEntering
    ? `inset(0% ${Math.max(0, 50 - half)}% 0% ${Math.max(0, 50 - half)}%)`
    : undefined;
  const scale = isEntering ? interpolate(presentationProgress, [0, 1], [1.05, 1]) : 1;
  return (
    <AbsoluteFill style={{ clipPath, transform: `scale(${scale})` }}>
      {children}
    </AbsoluteFill>
  );
};

export function splitDoorReveal(): TransitionPresentation<Record<string, unknown>> {
  return { component: SplitDoorRevealPresentation, props: {} };
}

// Custom Transition 3: Skewed Parallax Cut
const SkewParallaxCutPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const tx = isEntering
    ? interpolate(presentationProgress, [0, 1], [1080, 0])
    : interpolate(presentationProgress, [0, 1], [0, -340]);
  const skew = isEntering ? interpolate(presentationProgress, [0, 1], [-8, 0]) : 0;
  return (
    <AbsoluteFill style={{ transform: `translateX(${tx}px) skewX(${skew}deg)` }}>
      {children}
    </AbsoluteFill>
  );
};

export function skewParallaxCut(): TransitionPresentation<Record<string, unknown>> {
  return { component: SkewParallaxCutPresentation, props: {} };
}

// Custom Transition 4: Vault Zoom Swap
const VaultZoomSwapPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const scale = isEntering
    ? interpolate(presentationProgress, [0, 1], [0.84, 1])
    : interpolate(presentationProgress, [0, 1], [1, 1.12]);
  const opacity = isEntering
    ? interpolate(presentationProgress, [0, 0.35, 1], [0, 1, 1])
    : interpolate(presentationProgress, [0, 0.7, 1], [1, 0.4, 0]);
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, opacity }}>
      {children}
    </AbsoluteFill>
  );
};

export function vaultZoomSwap(): TransitionPresentation<Record<string, unknown>> {
  return { component: VaultZoomSwapPresentation, props: {} };
}
