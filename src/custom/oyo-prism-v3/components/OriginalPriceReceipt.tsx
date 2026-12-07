import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const OriginalPriceReceipt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const val = Math.round(interpolate(frame, [0, 35], [0, 6650], { extrapolateRight: "clamp" }));

  return (
    <StickerCard
      name="OriginalPriceReceipt"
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
          PEHLE TARGET
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 152, lineHeight: 0.95, color: PALETTE.ink }}>
          ₹{val.toLocaleString("en-IN")}
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 80, color: PALETTE.crimson }}>
          CRORE
        </div>
      </div>
      <svg width="260" height="340" viewBox="0 0 260 340">
        <rect x="20" y="20" width="220" height="300" rx="18" fill={PALETTE.fields.sky.bg} stroke={PALETTE.ink} strokeWidth="8" />
        <line x1="50" y1="80" x2="210" y2="80" stroke={PALETTE.ink} strokeWidth="8" />
        <line x1="50" y1="130" x2="180" y2="130" stroke={PALETTE.ink} strokeWidth="8" />
        <line x1="50" y1="180" x2="200" y2="180" stroke={PALETTE.ink} strokeWidth="8" />
        <rect x="50" y="230" width="160" height="50" rx="10" fill={PALETTE.crimson} stroke={PALETTE.ink} strokeWidth="5" />
      </svg>
    </StickerCard>
  );
};
