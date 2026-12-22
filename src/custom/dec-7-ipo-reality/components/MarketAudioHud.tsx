import React from "react";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { FONT_BODY, PALETTE, SAFE } from "../theme";

export const MarketAudioHud: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const audioSrc = staticFile("reels/dec-7-ipo-reality/voice.mp3");
  const audioData = useAudioData(audioSrc);

  const pct = Math.min(100, Math.max(0, (frame / Math.max(1, durationInFrames)) * 100));
  const bars = audioData
    ? visualizeAudioWaveform({
        fps,
        frame,
        audioData,
        numberOfSamples: 16,
        windowInSeconds: 0.08,
      }).slice(0, 9)
    : new Array(9).fill(0.14);

  return (
    <div
      data-el="MarketAudioHud"
      data-role="hud"
      style={{
        position: "absolute",
        top: SAFE.hudTop,
        left: SAFE.left,
        right: SAFE.right,
        height: 42,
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
          color: PALETTE.indigo,
          letterSpacing: "0.01em",
          whiteSpace: "nowrap",
        }}
      >
        TECH WITH GENZ
      </div>

      <div
        style={{
          flex: 1,
          height: 11,
          borderRadius: 999,
          backgroundColor: PALETTE.surface,
          border: `2px solid ${PALETTE.border}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${PALETTE.indigo}, ${PALETTE.vermilion}, ${PALETTE.jade})`,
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
          backgroundColor: PALETTE.surface,
          border: `2px solid ${PALETTE.border}`,
        }}
      >
        {bars.map((v, i) => (
          <div
            key={i}
            style={{
              width: 4,
              height: Math.max(6, Math.min(24, Math.abs(v) * 68 + 6)),
              borderRadius: 3,
              backgroundColor: i % 2 === 0 ? PALETTE.indigo : PALETTE.jade,
            }}
          />
        ))}
      </div>
    </div>
  );
};
