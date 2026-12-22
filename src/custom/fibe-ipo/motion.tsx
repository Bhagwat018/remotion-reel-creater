import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { measureText } from "@remotion/layout-utils";

/**
 * Computes global frame & trigger visibility for elements inside a TransitionSeries.Sequence.
 * Ensures components remain hidden before their triggerFrame (trigger-3 shows nothing).
 */
export function useWordCue(shotStart: number, triggerFrame: number, instantOnZero = false) {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = shotStart + localFrame;
  const elapsed = globalFrame - triggerFrame;
  const visible = elapsed >= 0;

  const spr = !visible
    ? 0
    : instantOnZero && triggerFrame === 0
      ? spring({ frame: elapsed + 4, fps, config: { damping: 12, stiffness: 155 } })
      : spring({ frame: elapsed, fps, config: { damping: 12, stiffness: 170 } });

  const settleScale = !visible
    ? 0
    : instantOnZero && triggerFrame === 0
      ? interpolate(spr, [0, 1], [0.95, 1])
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
 * Smooth cubic-out count-up interpolation with final overshoot clamp.
 */
export function useAnimatedCounter(
  elapsed: number,
  fromVal: number,
  toVal: number,
  durationFrames = 24
): number {
  if (elapsed <= 0) return fromVal;
  const t = interpolate(elapsed, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - t, 3);
  return fromVal + (toVal - fromVal) * eased;
}

/**
 * Auto-fits font size strictly below maxSize ceiling using @remotion/layout-utils.
 */
export function fitTextCeiling(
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
      const measured = measureText({
        text,
        fontFamily,
        fontWeight: String(fontWeight),
        fontSize: size,
      });
      if (measured.width <= maxWidth) return size;
    } catch {
      return size;
    }
    size -= 2;
  }
  return minSize;
}

export const SfxCue: React.FC<{ file: string; volume?: number }> = ({ file, volume = 0.14 }) => {
  if (!file || file === "none") return null;
  return <Audio src={staticFile(`sfx/${file}`)} volume={volume} />;
};

const IrisExpandPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const radius = isEntering ? presentationProgress * 125 : 125;
  const clipPath = isEntering ? `circle(${radius}% at 50% 45%)` : undefined;
  const opacity = isEntering ? 1 : interpolate(presentationProgress, [0.4, 1], [1, 0.85], { extrapolateLeft: "clamp" });

  return <AbsoluteFill style={{ clipPath, opacity }}>{children}</AbsoluteFill>;
};

export function irisExpand(): TransitionPresentation<Record<string, unknown>> {
  return {
    component: IrisExpandPresentation,
    props: {},
  };
}

const SplitShutterPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const half = isEntering ? presentationProgress * 55 : 55;
  const clipPath = isEntering
    ? `inset(${Math.max(0, 50 - half)}% 0% ${Math.max(0, 50 - half)}% 0%)`
    : undefined;
  const opacity = isEntering ? 1 : interpolate(presentationProgress, [0.35, 1], [1, 0.85], { extrapolateLeft: "clamp" });

  return <AbsoluteFill style={{ clipPath, opacity }}>{children}</AbsoluteFill>;
};

export function splitShutter(): TransitionPresentation<Record<string, unknown>> {
  return {
    component: SplitShutterPresentation,
    props: {},
  };
}
