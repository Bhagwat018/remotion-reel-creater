import React from "react";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { CANVAS_SAFE, FED_PALETTE, FONT_BODY } from "../theme";

export const FedProgressHeader: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const audioSrc = staticFile("reels/fed-gold-decision-2026/voice.mp3");
  const audioData = useAudioData(audioSrc);

  const progressPct = Math.min(100, Math.max(0, (frame / durationInFrames) * 100));
  const bars = audioData
    ? visualizeAudioWaveform({
        fps,
        frame,
        audioData,
        numberOfSamples: 16,
        windowInSeconds: 0.08,
      }).slice(0, 10)
    : new Array(10).fill(0.18);

  return (
    <div
      data-el="FedProgressHeader"
      data-role="hud"
      style={{
        position: "absolute",
        top: CANVAS_SAFE.hudTop,
        left: CANVAS_SAFE.sidePad,
        right: CANVAS_SAFE.sidePad,
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 24,
          fontWeight: 700,
          color: FED_PALETTE.cobalt,
          letterSpacing: "0.01em",
          whiteSpace: "nowrap",
        }}
      >
        TECH WITH GENZ
      </div>

      <div
        style={{
          flex: 1,
          height: 12,
          borderRadius: 999,
          backgroundColor: FED_PALETTE.cardWhite,
          border: `2px solid ${FED_PALETTE.lineSoft}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${FED_PALETTE.cobalt}, ${FED_PALETTE.bullionBright})`,
            borderRadius: 999,
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          height: 36,
          padding: "0 12px",
          borderRadius: 999,
          backgroundColor: FED_PALETTE.cardWhite,
          border: `2px solid ${FED_PALETTE.lineSoft}`,
        }}
      >
        {bars.map((v, idx) => (
          <div
            key={idx}
            style={{
              width: 4,
              height: Math.max(6, Math.min(24, Math.abs(v) * 68 + 6)),
              borderRadius: 3,
              backgroundColor: idx % 2 === 0 ? FED_PALETTE.cobalt : FED_PALETTE.bullion,
            }}
          />
        ))}
      </div>
    </div>
  );
};
