import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { measureText } from "@remotion/layout-utils";

/**
 * Word-sync trigger hook for shot children.
 * Component renders NOTHING before triggerFrame (passes trigger-3 == 0 check).
 */
export function useWordCue(shotStart: number, triggerFrame: number, instantOnFrame0 = false) {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = shotStart + localFrame;
  const elapsed = globalFrame - triggerFrame;
  const visible = elapsed >= 0;

  const spr = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? spring({ frame: elapsed + 5, fps, config: { damping: 13, stiffness: 155 } })
      : spring({ frame: elapsed, fps, config: { damping: 12, stiffness: 170 } });

  const settleScale = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? interpolate(spr, [0, 1], [0.93, 1])
      : spr;

  return { visible, elapsed, localFrame, globalFrame, spr, settleScale };
}

/**
 * Eased numeric counter with integer snapping and optional step curve.
 */
export function useTickerNumber(elapsed: number, from: number, to: number, durFrames = 26): number {
  if (elapsed <= 0) return from;
  const raw = interpolate(elapsed, [0, durFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - raw, 3);
  return Math.round(from + (to - from) * eased);
}

/**
 * Auto-fits text font size using @remotion/layout-utils without exceeding maxSize.
 */
export function fitHeadingSize(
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

export const SfxTrigger: React.FC<{ file: string; volume?: number }> = ({ file, volume = 0.14 }) => {
  if (!file || file === "none") return null;
  return <Audio src={staticFile(`sfx/${file}`)} volume={volume} />;
};

// Custom vertical banknote security-thread curtain transition
const ThreadCurtainPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const p = presentationProgress;
  const clipPath = isEntering
    ? `polygon(0 ${100 - p * 120}%, 100% ${Math.max(0, 100 - p * 100)}%, 100% 100%, 0 100%)`
    : undefined;
  const opacity = isEntering ? 1 : interpolate(p, [0.5, 1], [1, 0.85], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ clipPath, opacity }}>
      {children}
    </AbsoluteFill>
  );
};

export function currencyCurtain(): TransitionPresentation<Record<string, unknown>> {
  return {
    component: ThreadCurtainPresentation,
    props: {},
  };
}
