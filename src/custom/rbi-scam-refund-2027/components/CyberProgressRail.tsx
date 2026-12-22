import React from "react";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudioWaveform } from "@remotion/media-utils";
import { FONT_BODY, FONT_HEADING, PALETTE, SAFE } from "../theme";

const AUDIO_SRC = staticFile("reels/rbi-scam-refund-2027/voice.mp3");

export const CyberProgressRail: React.FC<{ totalFrames?: number }> = ({
  totalFrames = 1290,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(AUDIO_SRC);

  const progress = Math.min(1, Math.max(0, frame / totalFrames));
  const bars = audioData
    ? visualizeAudioWaveform({
        audioData,
        frame,
        fps,
        windowInSeconds: 0.08,
        numberOfSamples: 14,
        normalize: true,
      })
    : Array.from({ length: 14 }, (_, i) => 0.25 + 0.15 * Math.sin(frame * 0.25 + i));

  return (
    <div
      data-el="CyberProgressRail"
      style={{
        position: "absolute",
        top: SAFE.railTop,
        left: SAFE.left,
        right: SAFE.right,
        height: 44,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        pointerEvents: "none",
      }}
    >
      {/* Left: Hex shield brand badge (strictly >= 300px y, no @ handle) */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: PALETTE.cardBg,
          border: `3px solid ${PALETTE.borderDark}`,
          borderRadius: 999,
          padding: "5px 16px",
          flexShrink: 0,
        }}
      >
        <svg width={20} height={22} viewBox="0 0 24 26">
          <polygon
            points="12,1 23,7 23,19 12,25 1,19 1,7"
            fill={PALETTE.cerulean}
            stroke={PALETTE.borderDark}
            strokeWidth={2}
          />
          <text
            x="12"
            y="17"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="800"
            fontFamily={FONT_HEADING}
          >
            ₹
          </text>
        </svg>
        <span
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 24,
            fontWeight: 800,
            color: PALETTE.ink,
            letterSpacing: "-0.01em",
          }}
        >
          Tech With GenZ
        </span>
      </div>

      {/* Center: Continuous reel progress track */}
      <div
        style={{
          flex: 1,
          height: 12,
          borderRadius: 999,
          backgroundColor: PALETTE.borderSoft,
          border: `2px solid ${PALETTE.borderDark}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${Math.round(progress * 1000) / 10}%`,
            height: "100%",
            backgroundColor: PALETTE.cerulean,
            borderRadius: 999,
          }}
        />
      </div>

      {/* Right: Voice-reactive waveform strip */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 3,
          height: 30,
          padding: "0 12px",
          backgroundColor: PALETTE.cardBg,
          border: `2px solid ${PALETTE.borderDark}`,
          borderRadius: 999,
          flexShrink: 0,
        }}
      >
        {bars.slice(0, 10).map((val, idx) => {
          const h = Math.max(6, Math.min(22, Math.round(6 + Math.abs(val) * 20)));
          return (
            <div
              key={idx}
              style={{
                width: 4,
                height: h,
                borderRadius: 4,
                backgroundColor: idx % 2 === 0 ? PALETTE.cerulean : PALETTE.jade,
              }}
            />
          );
        })}
        <span
          style={{
            fontFamily: FONT_BODY,
            fontSize: 24,
            fontWeight: 700,
            color: PALETTE.inkMuted,
            marginLeft: 4,
          }}
        >
          RBI
        </span>
      </div>
    </div>
  );
};
