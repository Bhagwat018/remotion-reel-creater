import React from "react";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { FONT_BODY, PALETTE } from "../theme";

/**
 * Subtle voice-reactive waveform bar positioned cleanly below the caption zone (y=1634..1684)
 * and above the 220px bottom Instagram UI band.
 */
export const VoiceReactivePulse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(staticFile("reels/fibe-ipo/voice.mp3"));

  const bars = audioData
    ? visualizeAudioWaveform({
        fps,
        frame,
        audioData,
        numberOfSamples: 20,
        windowInSeconds: 0.08,
      })
    : new Array(20).fill(0.12);

  return (
    <div
      data-role="audio-reactive"
      style={{
        position: "absolute",
        top: 1634,
        left: 260,
        width: 560,
        height: 48,
        borderRadius: 999,
        backgroundColor: "rgba(255,255,255,0.78)",
        border: `2px solid ${PALETTE.border}`,
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        boxSizing: "border-box",
      }}
    >
      <span
        style={{
          fontFamily: FONT_BODY,
          fontSize: 24,
          fontWeight: 700,
          color: PALETTE.royal,
          letterSpacing: "0.01em",
          whiteSpace: "nowrap",
        }}
      >
        Tech With GenZ
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: 4, height: 26 }}>
        {bars.slice(0, 14).map((v, idx) => {
          const h = Math.max(5, Math.min(24, Math.abs(v) * 65 + 5));
          return (
            <div
              key={idx}
              style={{
                width: 5,
                height: h,
                borderRadius: 4,
                backgroundColor: idx % 2 === 0 ? PALETTE.royal : PALETTE.emerald,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
