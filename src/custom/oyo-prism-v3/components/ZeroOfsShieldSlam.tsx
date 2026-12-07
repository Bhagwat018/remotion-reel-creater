import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const ZeroOfsShieldSlam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 10, stiffness: 200 } });
  const scale = interpolate(s, [0, 1], [1.35, 1]);

  return (
    <StickerCard
      name="ZeroOfsShieldSlam"
      role="hero"
      bg={PALETTE.fields.mint.bg}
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
        transform: `scale(${scale})`,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 160, lineHeight: 0.9, color: PALETTE.emerald }}>
          0% OFS
        </div>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 58, color: PALETTE.ink, marginTop: 18 }}>
          PROMOTERS HOLDING
        </div>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 56, color: PALETTE.crimson }}>
          0 SHARES SOLD
        </div>
      </div>
      <svg width="280" height="320" viewBox="0 0 280 320">
        <path d="M140 20 L250 65 V155 C250 230 140 295 140 295 C140 295 30 230 30 155 V65 Z" fill={PALETTE.emerald} stroke={PALETTE.ink} strokeWidth="8" />
        <rect x="95" y="135" width="90" height="80" rx="14" fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth="7" />
        <path d="M112 135 V110 A28 28 0 0 1 168 110 V135" fill="none" stroke={PALETTE.cream} strokeWidth="12" />
      </svg>
    </StickerCard>
  );
};
