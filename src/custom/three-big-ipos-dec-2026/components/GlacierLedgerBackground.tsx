import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { PALETTE } from "../theme";

export const GlacierLedgerBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const audioData = useAudioData(staticFile("reels/three-big-ipos-dec-2026/voice.mp3"));

  const driftX = Math.sin(frame * 0.025) * 40;
  const driftY = Math.cos(frame * 0.02) * 35;

  const wave = audioData
    ? visualizeAudioWaveform({
        fps: 30,
        frame,
        audioData,
        numberOfSamples: 32,
        windowInSeconds: 0.08,
      })
    : new Array(32).fill(0.08);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${PALETTE.bgBase} 0%, ${PALETTE.bgMid} 52%, ${PALETTE.bgAlt} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Soft drifting pastel blobs */}
      <div
        style={{
          position: "absolute",
          top: -80 + driftY,
          left: -120 + driftX,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(29,78,216,0.10) 0%, rgba(29,78,216,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 120 - driftY,
          right: -140 - driftX,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(126,34,206,0.09) 0%, rgba(126,34,206,0) 70%)",
        }}
      />

      {/* Subtle architectural ledger grid */}
      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, opacity: 0.28 }}
      >
        <defs>
          <pattern id="ledgerGrid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M 72 0 L 0 0 0 72" fill="none" stroke="#B7C8DF" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#ledgerGrid)" />
      </svg>

      {/* Voice-reactive waveform strip in bottom safe margin (y=1720..1820) */}
      <div
        style={{
          position: "absolute",
          bottom: 92,
          left: 140,
          right: 140,
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
          opacity: 0.42,
        }}
      >
        {wave.map((v, idx) => {
          const h = Math.max(8, Math.min(58, Math.abs(v) * 190 + 10));
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                height: h,
                borderRadius: 99,
                backgroundColor: idx % 3 === 0 ? PALETTE.cobalt : idx % 3 === 1 ? PALETTE.violet : PALETTE.vermilion,
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
