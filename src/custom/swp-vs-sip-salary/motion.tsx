import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { measureText } from "@remotion/layout-utils";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { SAFE } from "./theme";

export function useWordTrigger(
  shotStart: number,
  triggerFrame: number,
  instantOnFrame0 = false,
  shotEndFrame?: number
) {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = shotStart + localFrame;
  const elapsed = globalFrame - triggerFrame;
  const visible = elapsed >= 0;

  const spr = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? spring({ frame: elapsed + 6, fps, config: { damping: 12, stiffness: 170 } })
      : spring({ frame: elapsed, fps, config: { damping: 11, stiffness: 185 } });

  const settleScale = !visible
    ? 0
    : instantOnFrame0 && triggerFrame === 0
      ? interpolate(spr, [0, 1], [0.93, 1])
      : spr;

  // Gentle exit micro-tuck right at the end of non-final shots
  let exitScale = 1;
  let exitOpacity = 1;
  if (shotEndFrame && shotEndFrame < SAFE.totalFrames - 2) {
    const rem = shotEndFrame - globalFrame;
    if (rem <= 5 && rem >= 0) {
      exitScale = interpolate(rem, [0, 5], [0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      exitOpacity = interpolate(rem, [0, 5], [0.78, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    }
  }

  return {
    visible,
    elapsed,
    localFrame,
    globalFrame,
    spr,
    settleScale: settleScale * exitScale,
    exitOpacity,
  };
}

export function useCountUp(
  elapsed: number,
  fromVal: number,
  toVal: number,
  durationFrames = 26,
  decimals = 0
): number {
  if (elapsed <= 0) return fromVal;
  const raw = interpolate(elapsed, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - raw, 3);
  const v = fromVal + (toVal - fromVal) * eased;
  const pow = Math.pow(10, decimals);
  return Math.round(v * pow) / pow;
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

export function useVoiceWaveform(samplesCount = 16): number[] {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(staticFile("reels/swp-vs-sip-salary/voice.mp3"));
  if (!audioData) {
    return new Array(samplesCount).fill(0.15);
  }
  try {
    const wave = visualizeAudioWaveform({
      fps,
      frame,
      audioData,
      numberOfSamples: samplesCount,
      windowInSeconds: 0.12,
    });
    return wave.map((v) => Math.min(1, Math.abs(v) * 2.4));
  } catch {
    return new Array(samplesCount).fill(0.15);
  }
}

export const SfxCue: React.FC<{
  file: string;
  triggerLocalFrame: number;
  volume?: number;
}> = ({ file, triggerLocalFrame, volume = 0.14 }) => {
  const frame = useCurrentFrame();
  if (!file || file === "none") return null;
  if (frame < Math.max(0, triggerLocalFrame)) return null;
  return <Audio src={staticFile(`sfx/${file}`)} volume={volume} />;
};

// Custom Transition 1: Diagonal Fold Curtain
const DiagonalFoldComp: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const pct = presentationProgress * 145;
  const clipPath = isEntering
    ? `polygon(0 0, ${pct}% 0, ${Math.max(0, pct - 45)}% 100%, 0 100%)`
    : undefined;
  const scale = isEntering
    ? interpolate(presentationProgress, [0, 1], [1.04, 1])
    : interpolate(presentationProgress, [0, 1], [1, 0.96]);

  return (
    <AbsoluteFill style={{ clipPath, transform: `scale(${scale})` }}>
      {children}
    </AbsoluteFill>
  );
};

export function diagonalFold(): TransitionPresentation<Record<string, unknown>> {
  return { component: DiagonalFoldComp, props: {} };
}

// Custom Transition 2: Circular Iris Reveal
const IrisRevealComp: React.FC<
  TransitionPresentationComponentProps<Record<string, unknown>>
> = ({ children, presentationDirection, presentationProgress }) => {
  const isEntering = presentationDirection === "entering";
  const radius = interpolate(presentationProgress, [0, 1], [0, 130]);
  const clipPath = isEntering ? `circle(${radius}% at 50% 48%)` : undefined;
  return <AbsoluteFill style={{ clipPath }}>{children}</AbsoluteFill>;
};

export function irisReveal(): TransitionPresentation<Record<string, unknown>> {
  return { component: IrisRevealComp, props: {} };
}

export const ShotStage: React.FC<{
  durFrames: number;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
  children: React.ReactNode;
}> = ({
  durFrames,
  zoomFrom = 1.0,
  zoomTo = 1.055,
  panX = 0,
  panY = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durFrames)));
  const eased = 1 - Math.pow(1 - progress, 1.5);
  const scale = interpolate(eased, [0, 1], [zoomFrom, zoomTo]);
  const tx = interpolate(eased, [0, 1], [0, panX]);
  const ty = interpolate(eased, [0, 1], [0, panY]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: SAFE.fgTop,
          left: SAFE.left,
          width: SAFE.contentWidth,
          height: SAFE.fgBottom - SAFE.fgTop,
          transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
          transformOrigin: "50% 45%",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
