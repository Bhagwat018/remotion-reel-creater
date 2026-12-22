import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { fitText } from "@remotion/layout-utils";

export function useWordPop(
  shotStart: number,
  triggerFrame: number,
  instantOnFrame0 = false,
  phase = 0
) {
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
      ? interpolate(spr, [0, 1], [0.92, 1])
      : spr;

  const floatY = visible ? Math.sin((elapsed + phase * 11) * 0.11) * 6 : 0;
  const rotSettle = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? 0
      : interpolate(spr, [0, 1], [phase % 2 === 0 ? -3.2 : 3.2, 0]);

  return {
    visible,
    elapsed,
    localFrame,
    globalFrame,
    spr,
    settleScale,
    floatY,
    rotSettle,
  };
}

export function useSmoothCount(
  elapsed: number,
  fromVal: number,
  toVal: number,
  durationFrames = 24,
  decimals = 0
): string {
  const raw =
    elapsed <= 0
      ? 0
      : interpolate(elapsed, [0, durationFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const eased = 1 - Math.pow(1 - raw, 3);
  const val = fromVal + (toVal - fromVal) * eased;
  return decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-US");
}

/**
 * Clamps @remotion/layout-utils fitText within [minSize, ceilingSize] so typography
 * never clips or exceeds MP4.md size ceilings (headline <=72, hero number <=96).
 */
export function fitCappedText(
  text: string,
  withinWidth: number,
  fontFamily: string,
  fontWeight: "500" | "600" | "700" | "800",
  ceilingSize: number,
  minSize = 24
): number {
  try {
    const fitted = fitText({
      text,
      withinWidth,
      fontFamily,
      fontWeight,
    });
    return Math.max(minSize, Math.min(ceilingSize, Math.floor(fitted.fontSize)));
  } catch {
    return ceilingSize;
  }
}

export const FedSfx: React.FC<{ file: string; volume?: number }> = ({ file, volume = 0.14 }) => {
  if (!file || file === "none") return null;
  return <Audio src={staticFile(`sfx/${file}`)} volume={volume} />;
};

const VerticalCurtainPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const pct = interpolate(presentationProgress, [0, 1], [50, 0]);
  const clipPath = isEntering ? `inset(${pct}% 0 ${pct}% 0)` : undefined;
  const opacity = isEntering
    ? 1
    : interpolate(presentationProgress, [0.45, 1], [1, 0.85], { extrapolateLeft: "clamp" });
  return <AbsoluteFill style={{ clipPath, opacity }}>{children}</AbsoluteFill>;
};

export function verticalCurtainReveal(): TransitionPresentation<Record<string, unknown>> {
  return { component: VerticalCurtainPresentation, props: {} };
}

const RadialIrisPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const radius = interpolate(presentationProgress, [0, 1], [0, 130]);
  const clipPath = isEntering ? `circle(${radius}% at 50% 48%)` : undefined;
  const opacity = isEntering
    ? 1
    : interpolate(presentationProgress, [0.5, 1], [1, 0.88], { extrapolateLeft: "clamp" });
  return <AbsoluteFill style={{ clipPath, opacity }}>{children}</AbsoluteFill>;
};

export function radialIrisReveal(): TransitionPresentation<Record<string, unknown>> {
  return { component: RadialIrisPresentation, props: {} };
}
