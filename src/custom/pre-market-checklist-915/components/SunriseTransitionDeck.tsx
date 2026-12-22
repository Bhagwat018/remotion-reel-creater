import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";

// Custom transition #1: Corner Unfold
const CornerUnfoldPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const r = interpolate(presentationProgress, [0, 1], [0, 145], { extrapolateLeft: "clamp" });
  const clipPath = isEntering ? `circle(${r}% at 100% 0%)` : undefined;
  const opacity = isEntering ? 1 : interpolate(presentationProgress, [0.45, 1], [1, 0.85], { extrapolateLeft: "clamp" });
  return <AbsoluteFill style={{ clipPath, opacity }}>{children}</AbsoluteFill>;
};

export function cornerUnfold(): TransitionPresentation<Record<string, unknown>> {
  return { component: CornerUnfoldPresentation, props: {} };
}

// Custom transition #2: Sunrise Louvers (4-band crisp diagonal reveal)
const SunriseLouversPresentation: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const p = interpolate(presentationProgress, [0, 1], [0, 100], { extrapolateLeft: "clamp" });
  const clipPath = isEntering
    ? `polygon(0 ${50 - p * 0.5}%, 100% ${50 - p * 0.5}%, 100% ${50 + p * 0.5}%, 0 ${50 + p * 0.5}%)`
    : undefined;
  return <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>;
};

export function sunriseLouvers(): TransitionPresentation<Record<string, unknown>> {
  return { component: SunriseLouversPresentation, props: {} };
}

// Continuous camera drift wrapper per shot (varying pan direction so no shot looks static)
export const ShotCameraRig: React.FC<{
  children: React.ReactNode;
  shotId: number;
  durationInFrames: number;
}> = ({ children, shotId, durationInFrames }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.055], {
    extrapolateRight: "clamp",
  });
  const dir = shotId % 4;
  const dx = dir === 0 ? interpolate(frame, [0, durationInFrames], [0, -8]) : dir === 1 ? interpolate(frame, [0, durationInFrames], [-6, 6]) : 0;
  const dy = dir === 2 ? interpolate(frame, [0, durationInFrames], [0, -8]) : dir === 3 ? interpolate(frame, [0, durationInFrames], [6, -4]) : 0;

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${dx}px, ${dy}px) scale(${scale})`,
        transformOrigin: "50% 48%",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
