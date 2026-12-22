import React from "react";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const TopCurrencyRail: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const audioSrc = staticFile("reels/rbi-plastic-notes-2027/voice.mp3");
  const audioData = useAudioData(audioSrc);

  const progressPct = Math.min(100, Math.max(0, (frame / Math.max(1, durationInFrames)) * 100));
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
      data-el="TopCurrencyRail"
      data-role="hud"
      style={{
        position: "absolute",
        top: SAFE.railTop,
        left: SAFE.left,
        right: SAFE.right,
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 24,
          fontWeight: 700,
          color: PALETTE.sapphire,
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
          backgroundColor: PALETTE.card,
          border: `2px solid ${PALETTE.stoneBorder}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${PALETTE.sapphire}, ${PALETTE.jade})`,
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
          backgroundColor: PALETTE.card,
          border: `2px solid ${PALETTE.stoneBorder}`,
        }}
      >
        {bars.map((v, idx) => (
          <div
            key={idx}
            style={{
              width: 4,
              height: Math.max(6, Math.min(24, Math.abs(v) * 65 + 6)),
              borderRadius: 3,
              backgroundColor: idx % 2 === 0 ? PALETTE.sapphire : PALETTE.vermilion,
            }}
          />
        ))}
      </div>
    </div>
  );
};
