import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { staticFile } from "remotion";
import { BODY_FONT, HEADING_FONT, LAYOUT, PALETTE } from "../theme";
import timelineData from "../../../../reel-work/atomberg-ipo/timeline.json";

export interface TimelineWord {
  index: number;
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

export const TIMELINE: TimelineWord[] = timelineData as TimelineWord[];

export const LightAnimatedBg: React.FC<{
  accent?: string;
  tint?: string;
}> = ({ accent = PALETTE.teal, tint = PALETTE.bgMint }) => {
  const frame = useCurrentFrame();
  const audioData = useAudioData(staticFile("reels/atomberg-ipo/voice.mp3"));

  let voiceEnergy = 0;
  if (audioData) {
    const wave = visualizeAudioWaveform({
      fps: 30,
      frame,
      audioData,
      numberOfSamples: 32,
      windowInSeconds: 0.05,
    });
    const sum = wave.reduce((acc, v) => acc + Math.abs(v), 0);
    voiceEnergy = Math.min(1, (sum / wave.length) * 3.5);
  }

  const blob1X = Math.sin(frame * 0.025) * 60;
  const blob1Y = Math.cos(frame * 0.02) * 50;
  const blob2X = Math.cos(frame * 0.022) * 70;
  const blob2Y = Math.sin(frame * 0.018) * 60;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${PALETTE.bgBase} 0%, ${tint} 55%, ${PALETTE.bgBase} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle drifting pastel blobs */}
      <div
        style={{
          position: "absolute",
          top: 120 + blob1Y,
          left: -120 + blob1X,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: accent,
          opacity: 0.09 + voiceEnergy * 0.05,
          filter: "blur(90px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 180 + blob2Y,
          right: -140 + blob2X,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: PALETTE.amber,
          opacity: 0.08 + voiceEnergy * 0.04,
          filter: "blur(100px)",
        }}
      />
      {/* Subtle dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${PALETTE.ink}14 1.5px, transparent 1.5px)`,
          backgroundSize: "36px 36px",
          backgroundPosition: `${(frame * 0.4) % 36}px ${(frame * 0.25) % 36}px`,
          opacity: 0.55,
        }}
      />
    </AbsoluteFill>
  );
};

export const PopIn: React.FC<{
  triggerFrame: number;
  localStart?: number;
  fromX?: number;
  fromY?: number;
  rotateDeg?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  triggerFrame,
  fromX = 0,
  fromY = 24,
  rotateDeg = 0,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < triggerFrame) {
    return null;
  }

  const prog = spring({
    frame: frame - triggerFrame,
    fps,
    config: { damping: 13, stiffness: 180, mass: 0.8 },
  });

  const scale = interpolate(prog, [0, 1], [0.78, 1]);
  const tx = interpolate(prog, [0, 1], [fromX, 0]);
  const ty = interpolate(prog, [0, 1], [fromY, 0]);
  const rot = interpolate(prog, [0, 1], [rotateDeg, 0]);
  const idleY = Math.sin((frame - triggerFrame) * 0.08) * 5;

  return (
    <div
      style={{
        opacity: Math.min(1, prog * 1.4),
        transform: `translate(${tx}px, ${ty + idleY}px) scale(${scale}) rotate(${rot}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const CountUpNumber: React.FC<{
  triggerFrame: number;
  from?: number;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationFrames?: number;
  style?: React.CSSProperties;
}> = ({
  triggerFrame,
  from = 0,
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  durationFrames = 24,
  style,
}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - triggerFrame);
  const t = Math.min(1, elapsed / durationFrames);
  const eased = 1 - Math.pow(1 - t, 3);
  const val = from + (to - from) * eased;

  const formatted =
    decimals > 0
      ? val.toLocaleString("en-IN", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.round(val).toLocaleString("en-IN");

  return (
    <span
      style={{
        fontFamily: HEADING_FONT,
        fontVariantNumeric: "tabular-nums",
        ...style,
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export const CaptionBar: React.FC = () => {
  const frame = useCurrentFrame();
  const currentSec = frame / 30;

  // Find active word
  let activeIdx = TIMELINE.findIndex(
    (w) => currentSec >= w.start && currentSec <= w.end + 0.15
  );
  if (activeIdx === -1) {
    activeIdx = TIMELINE.findIndex((w) => w.start > currentSec) - 1;
  }
  if (activeIdx < 0) activeIdx = 0;

  const windowStart = Math.floor(activeIdx / 5) * 5;
  const chunk = TIMELINE.slice(windowStart, windowStart + 5);

  return (
    <div
      style={{
        position: "absolute",
        top: LAYOUT.captionTop,
        left: LAYOUT.sidePad,
        right: LAYOUT.sidePad,
        height: LAYOUT.captionHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "10px 14px",
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      {chunk.map((w) => {
        const isActive = w.index === activeIdx;
        return (
          <span
            key={w.index}
            style={{
              fontFamily: BODY_FONT,
              fontWeight: 700,
              fontSize: 48,
              lineHeight: 1.18,
              color: isActive ? "#FFFFFF" : PALETTE.ink,
              backgroundColor: isActive ? PALETTE.teal : "rgba(255,255,255,0.88)",
              padding: "6px 14px",
              borderRadius: 14,
              border: `2px solid ${isActive ? PALETTE.teal : PALETTE.border}`,
              boxShadow: isActive
                ? "0 8px 20px rgba(13,148,136,0.28)"
                : "0 4px 12px rgba(15,23,42,0.08)",
              transform: isActive ? "scale(1.08)" : "scale(1)",
              transition: "transform 80ms ease-out",
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
