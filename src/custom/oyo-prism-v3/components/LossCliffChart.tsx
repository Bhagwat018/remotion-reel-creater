import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const LossCliffChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const draw = interpolate(frame, [0, 35], [0, 1], { extrapolateRight: "clamp" });

  return (
    <StickerCard
      name="LossCliffChart"
      role="hero"
      bg={PALETTE.cream}
      style={{
        position: "absolute",
        left: 72,
        top: 235,
        width: 868,
        height: 540,
        padding: 36,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: `scale(${0.85 + s * 0.15})`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 110, color: PALETTE.crimson, lineHeight: 1 }}>
          NO PROFIT
        </div>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 56, color: PALETTE.ink }}>
          DOUBT ERA
        </div>
      </div>
      <svg width="790" height="310" viewBox="0 0 790 310">
        <line x1="30" y1="270" x2="760" y2="270" stroke={PALETTE.ink} strokeWidth="6" />
        <line x1="30" y1="30" x2="30" y2="270" stroke={PALETTE.ink} strokeWidth="6" />
        <path
          d="M 40 70 L 220 95 L 400 165 L 580 215 L 740 250"
          fill="none"
          stroke={PALETTE.crimson}
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="820"
          strokeDashoffset={820 * (1 - draw)}
        />
        <circle cx="740" cy="250" r="22" fill={PALETTE.crimson} stroke={PALETTE.ink} strokeWidth="6" opacity={draw} />
      </svg>
    </StickerCard>
  );
};
