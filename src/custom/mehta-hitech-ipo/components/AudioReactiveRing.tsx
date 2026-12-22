import React from "react";
import { staticFile, useCurrentFrame } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { PALETTE } from "../theme";

export const AudioReactiveRing: React.FC<{ x?: number; y?: number; color?: string }> = ({
  x = 920,
  y = 350,
  color = PALETTE.indigo,
}) => {
  const frame = useCurrentFrame();
  const audioData = useAudioData(staticFile("reels/mehta-hitech-ipo/voice.mp3"));

  let amplitude = 0.2;
  if (audioData) {
    const waveform = visualizeAudioWaveform({
      fps: 30,
      frame,
      audioData,
      numberOfSamples: 16,
      windowInSeconds: 0.05,
    });
    const avg = waveform.reduce((s, v) => s + Math.abs(v), 0) / waveform.length;
    amplitude = Math.min(1, avg * 6);
  }

  const scale = 1 + amplitude * 0.35;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 72,
        height: 72,
        borderRadius: "50%",
        border: `3px solid ${color}44`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${scale})`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 24,
          height: 24,
          borderRadius: "50%",
          backgroundColor: color,
          opacity: 0.5 + amplitude * 0.5,
        }}
      />
    </div>
  );
};
