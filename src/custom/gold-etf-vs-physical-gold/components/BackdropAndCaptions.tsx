import React from "react";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { FONT_BODY, PALETTE, SAFE } from "../theme";
import timelineData from "../timeline.json";

export interface WordEntry {
  index: number;
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

const words = timelineData as WordEntry[];

export const IvoryGridBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(
    staticFile("reels/gold-etf-vs-physical-gold/voice.mp3")
  );

  let voiceEnergy = 0;
  if (audioData) {
    const wave = visualizeAudioWaveform({
      fps,
      frame,
      audioData,
      numberOfSamples: 32,
      windowInSeconds: 0.05,
    });
    const avg = wave.reduce((a, b) => a + Math.abs(b), 0) / wave.length;
    voiceEnergy = Math.min(1, avg * 3.5);
  }

  const driftX = Math.sin(frame * 0.02) * 18;
  const driftY = Math.cos(frame * 0.015) * 14;
  const ringScale = 1 + voiceEnergy * 0.14;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${PALETTE.bgTop} 0%, ${PALETTE.bgMid} 52%, ${PALETTE.bgBot} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle drifting dot grid */}
      <div
        style={{
          position: "absolute",
          inset: -60,
          transform: `translate(${driftX}px, ${driftY}px)`,
          backgroundImage: `radial-gradient(${PALETTE.amber}22 2px, transparent 2px)`,
          backgroundSize: "44px 44px",
        }}
      />
      {/* Voice-reactive subtle ambient ring */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 860,
          width: 780,
          height: 780,
          marginLeft: -390,
          marginTop: -390,
          borderRadius: "50%",
          border: `3px solid ${PALETTE.amber}24`,
          transform: `scale(${ringScale})`,
          boxShadow: `0 0 80px ${PALETTE.amber}14`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const KineticWordCaptions: React.FC = () => {
  const frame = useCurrentFrame();

  // Group words into chunks of 4
  const activeIdx = words.findIndex(
    (w) => frame >= w.startFrame && frame <= w.endFrame + 4
  );
  const resolvedIdx =
    activeIdx >= 0
      ? activeIdx
      : words.findIndex((w) => w.startFrame > frame) - 1;
  const safeIdx = Math.max(0, Math.min(words.length - 1, resolvedIdx));
  const chunkStart = Math.floor(safeIdx / 4) * 4;
  const chunk = words.slice(chunkStart, chunkStart + 4);

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE.captionTop,
        left: SAFE.left,
        right: SAFE.right,
        height: 180,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px 14px",
          backgroundColor: "rgba(255, 255, 255, 0.88)",
          border: `2px solid ${PALETTE.cardBorder}`,
          borderRadius: 24,
          padding: "18px 28px",
          boxShadow: "0 12px 32px rgba(22, 27, 38, 0.08)",
        }}
      >
        {chunk.map((w) => {
          const isCurrent = frame >= w.startFrame && frame <= w.endFrame + 2;
          const scale = isCurrent
            ? interpolate(
                frame,
                [w.startFrame, w.startFrame + 3],
                [1, 1.08],
                { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
              )
            : 1;
          return (
            <span
              key={w.index}
              style={{
                fontFamily: FONT_BODY,
                fontSize: 46,
                fontWeight: 700,
                lineHeight: 1.15,
                color: isCurrent ? PALETTE.crimson : PALETTE.ink,
                transform: `scale(${scale})`,
                display: "inline-block",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
