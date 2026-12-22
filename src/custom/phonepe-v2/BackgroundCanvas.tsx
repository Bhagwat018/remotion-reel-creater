import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { noise2D } from "@remotion/noise";
import { PALETTE } from "./theme";

export const BackgroundCanvas: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const audioData = useAudioData(staticFile("reels/phonepe-ipo-pause/voice.mp3"));

  let voiceEnergy = 0;
  if (audioData) {
    const wave = visualizeAudioWaveform({
      fps,
      frame,
      audioData,
      numberOfSamples: 32,
      windowInSeconds: 1 / fps,
    });
    const sum = wave.reduce((acc, v) => acc + Math.abs(v), 0);
    voiceEnergy = Math.min(1, (sum / wave.length) * 3.5);
  }

  const dx1 = noise2D("blob1x", frame * 0.008, 0) * 80;
  const dy1 = noise2D("blob1y", 0, frame * 0.008) * 80;
  const dx2 = noise2D("blob2x", frame * 0.006, 10) * 90;
  const dy2 = noise2D("blob2y", 10, frame * 0.006) * 90;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bgBase, overflow: "hidden" }}>
      {/* Soft drifting pastel blobs */}
      <div
        style={{
          position: "absolute",
          left: -140 + dx1,
          top: -120 + dy1,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${PALETTE.bgTint2} 0%, transparent 70%)`,
          transform: `scale(${1 + voiceEnergy * 0.08})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -160 + dx2,
          bottom: 120 + dy2,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${PALETTE.bgTint1} 0%, transparent 70%)`,
          transform: `scale(${1 + voiceEnergy * 0.06})`,
        }}
      />

      {/* Subtle geometric dot grid */}
      <svg width={width} height={height} style={{ position: "absolute", opacity: 0.22 }}>
        <defs>
          <pattern id="dotGridV2" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="2.2" fill={PALETTE.indigo} />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#dotGridV2)" />
      </svg>

      {/* Voice-reactive subtle corner ring */}
      <div
        style={{
          position: "absolute",
          right: -90,
          top: 260,
          width: 260,
          height: 260,
          borderRadius: "50%",
          border: `3px dashed ${PALETTE.teal}`,
          opacity: 0.18 + voiceEnergy * 0.25,
          transform: `rotate(${frame * 0.6}deg) scale(${0.95 + voiceEnergy * 0.15})`,
        }}
      />
    </AbsoluteFill>
  );
};
