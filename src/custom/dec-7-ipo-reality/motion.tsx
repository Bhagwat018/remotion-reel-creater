import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { measureText } from "@remotion/layout-utils";

/**
 * Computes global frame & trigger visibility for components inside a TransitionSeries.Sequence.
 * Guarantees component does NOT render before triggerFrame (so trigger-3 shows nothing).
 */
export function useWordTrigger(shotStart: number, triggerFrame: number, instantOnFrame0 = false) {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = shotStart + localFrame;
  const elapsed = globalFrame - triggerFrame;
  const visible = elapsed >= 0;

  const spr = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? spring({ frame: elapsed + 5, fps, config: { damping: 13, stiffness: 160 } })
      : spring({ frame: elapsed, fps, config: { damping: 12, stiffness: 170 } });

  const settleScale = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? interpolate(spr, [0, 1], [0.94, 1])
      : spr;

  return {
    visible,
    elapsed,
    localFrame,
    globalFrame,
    spr,
    settleScale,
  };
}

/**
 * Smooth eased counter with tabular stability.
 */
export function useCountUp(elapsed: number, fromVal: number, toVal: number, durationFrames = 24, decimals = 0) {
  if (elapsed <= 0) return fromVal;
  const raw = interpolate(elapsed, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - raw, 3);
  const v = fromVal + (toVal - fromVal) * eased;
  const p = Math.pow(10, decimals);
  return Math.round(v * p) / p;
}

/**
 * Shrinks font size via @remotion/layout-utils measureText so it never overflows maxWidth
 * and never exceeds maxSize (strictly obeys MP4.md size ceilings).
 */
export function fitFontSize(
  text: string,
  fontFamily: string,
  fontWeight: number | string,
  maxWidth: number,
  maxSize: number,
  minSize = 24
): number {
  let size = maxSize;
  while (size > minSize) {
    try {
      const m = measureText({
        text,
        fontFamily,
        fontWeight: String(fontWeight),
        fontSize: size,
      });
      if (m.width <= maxWidth) return size;
    } catch {
      return size;
    }
    size -= 2;
  }
  return minSize;
}

export const SfxHit: React.FC<{ file: string; volume?: number }> = ({ file, volume = 0.14 }) => {
  if (!file || file === "none") return null;
  return <Audio src={staticFile(`sfx/${file}`)} volume={volume} />;
};

// Custom vertical split-curtain transition (distinct from slide/wipe/flip/clockWipe)
const SplitGatePresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const half = presentationProgress * 55;
  const clipPath = isEntering
    ? `inset(0 ${Math.max(0, 50 - half)}% 0 ${Math.max(0, 50 - half)}%)`
    : undefined;
  const opacity = isEntering
    ? 1
    : interpolate(presentationProgress, [0.45, 1], [1, 0.85], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ clipPath, opacity }}>
      {children}
    </AbsoluteFill>
  );
};

export function splitGateCurtain(): TransitionPresentation<Record<string, unknown>> {
  return {
    component: SplitGatePresentation,
    props: {},
  };
}

// Custom diagonal sweep transition
const CornerDiagonalPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress * 200;
  const clipPath = isEntering
    ? `polygon(0 0, ${Math.min(100, p)}% 0, ${Math.min(100, Math.max(0, p - 45))}% 100%, 0 100%)`
    : undefined;
  return <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>;
};

export function cornerDiagonalWipe(): TransitionPresentation<Record<string, unknown>> {
  return {
    component: CornerDiagonalPresentation,
    props: {},
  };
}
