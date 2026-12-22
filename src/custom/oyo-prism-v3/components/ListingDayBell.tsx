import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const ListingDayBell: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 170 } });
  const swing = Math.sin(frame * 0.3) * 10;

  return (
    <StickerCard
      name="ListingDayBell"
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
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${0.85 + s * 0.15})`,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 56, color: PALETTE.cobalt }}>
          ASLI TEST
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 112, lineHeight: 0.95, color: PALETTE.ink }}>
          LISTING
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 112, lineHeight: 0.95, color: PALETTE.crimson }}>
          DAY!
        </div>
      </div>
      <svg width="300" height="320" viewBox="0 0 300 320">
        <g transform={`rotate(${swing}, 150, 40)`}>
          <path d="M150 40 C95 40 65 95 65 165 L45 225 H255 L235 165 C235 95 205 40 150 40 Z" fill={PALETTE.fields.butter.panel} stroke={PALETTE.ink} strokeWidth="8" />
          <circle cx="150" cy="245" r="24" fill={PALETTE.crimson} stroke={PALETTE.ink} strokeWidth="7" />
        </g>
      </svg>
    </StickerCard>
  );
};
