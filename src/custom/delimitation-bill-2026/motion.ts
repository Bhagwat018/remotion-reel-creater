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

  // For frame 0 mute-test hook, start immediately visible with motion from scale 0.94 -> 1.0
  const spr = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? spring({ frame: elapsed + 4, fps, config: { damping: 12, stiffness: 150 } })
      : spring({ frame: elapsed, fps, config: { damping: 12, stiffness: 165 } });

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
 * Animated count-up that interpolates cleanly with easing and tabular-nums stability.
 */
export function useCountUpValue(
  elapsed: number,
  fromVal: number,
  toVal: number,
  durationFrames = 26
) {
  if (elapsed <= 0) return fromVal;
  const raw = interpolate(elapsed, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - raw, 3);
  return Math.round(fromVal + (toVal - fromVal) * eased);
}

/**
 * Fits text font size using @remotion/layout-utils measureText so it never overflows maxWidth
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

// Custom diagonal shutter transition (distinct from slide/wipe/flip/clockWipe)
const DiagonalShutterPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const pct = presentationProgress * 140;
  const clipPath = isEntering
    ? `polygon(0 0, ${pct}% 0, ${Math.max(0, pct - 40)}% 100%, 0 100%)`
    : undefined;
  const opacity = isEntering ? 1 : interpolate(presentationProgress, [0.4, 1], [1, 0.85], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill
      style={{
        clipPath,
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export function diagonalCurtain(): TransitionPresentation<Record<string, unknown>> {
  return {
    component: DiagonalShutterPresentation,
    props: {},
  };
}
