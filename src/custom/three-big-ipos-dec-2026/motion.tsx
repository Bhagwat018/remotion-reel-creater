import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { measureText } from "@remotion/layout-utils";

export function useWordTrigger(shotStart: number, triggerFrame: number, instantOnFrame0 = false) {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = shotStart + localFrame;
  const elapsed = globalFrame - triggerFrame;
  const visible = elapsed >= 0;

  const spr = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? spring({ frame: elapsed + 4, fps, config: { damping: 12, stiffness: 155 } })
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

export function useCountUpValue(
  elapsed: number,
  fromVal: number,
  toVal: number,
  durationFrames = 24
) {
  if (elapsed <= 0) return fromVal;
  const raw = interpolate(elapsed, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - raw, 3);
  return Math.round(fromVal + (toVal - fromVal) * eased);
}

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

export const SfxAt: React.FC<{
  shotStart: number;
  triggerFrame: number;
  file: string;
  volume?: number;
}> = ({ shotStart, triggerFrame, file, volume = 0.14 }) => {
  if (!file || file === "none") return null;
  const fromFrame = Math.max(0, triggerFrame - shotStart);
  return (
    <Sequence from={fromFrame} layout="none">
      <Audio src={staticFile(`sfx/${file}`)} volume={volume} />
    </Sequence>
  );
};

// Custom Venetian Split transition
const VenetianSplitPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const pct = presentationProgress * 100;
  const clipPath = isEntering
    ? `inset(0 ${Math.max(0, 50 - pct / 2)}% 0 ${Math.max(0, 50 - pct / 2)}%)`
    : undefined;
  const opacity = isEntering
    ? 1
    : interpolate(presentationProgress, [0.4, 1], [1, 0.8], { extrapolateLeft: "clamp" });

  return <AbsoluteFill style={{ clipPath, opacity }}>{children}</AbsoluteFill>;
};

export function venetianSplit(): TransitionPresentation<Record<string, unknown>> {
  return { component: VenetianSplitPresentation, props: {} };
}

// Custom Scale-Skew Pop transition
const ScaleSkewPopPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const scale = isEntering
    ? interpolate(presentationProgress, [0, 1], [0.9, 1], { extrapolateRight: "clamp" })
    : interpolate(presentationProgress, [0, 1], [1, 1.05], { extrapolateRight: "clamp" });
  const opacity = isEntering
    ? interpolate(presentationProgress, [0, 0.5], [0, 1], { extrapolateRight: "clamp" })
    : interpolate(presentationProgress, [0.5, 1], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, opacity }}>
      {children}
    </AbsoluteFill>
  );
};

export function scaleSkewPop(): TransitionPresentation<Record<string, unknown>> {
  return { component: ScaleSkewPopPresentation, props: {} };
}
