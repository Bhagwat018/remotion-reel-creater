import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const GrowthCoinFunnel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const barGrow = interpolate(frame, [0, 35], [0.2, 1], { extrapolateRight: "clamp" });

  return (
    <StickerCard
      name="GrowthCoinFunnel"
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
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 150, lineHeight: 0.9, color: PALETTE.emerald }}>
          100%
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 96, lineHeight: 1, color: PALETTE.ink }}>
          GROWTH
        </div>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 56, color: PALETTE.cobalt, marginTop: 14 }}>
          POORA PAISA EXPANSION
        </div>
      </div>
      <svg width="280" height="320" viewBox="0 0 280 320">
        <rect x="30" y={280 - 110 * barGrow} width="55" height={110 * barGrow} rx="8" fill={PALETTE.fields.mint.panel} stroke={PALETTE.ink} strokeWidth="6" />
        <rect x="110" y={280 - 180 * barGrow} width="55" height={180 * barGrow} rx="8" fill={PALETTE.emerald} stroke={PALETTE.ink} strokeWidth="6" />
        <rect x="190" y={280 - 250 * barGrow} width="55" height={250 * barGrow} rx="8" fill={PALETTE.cobalt} stroke={PALETTE.ink} strokeWidth="6" />
      </svg>
    </StickerCard>
  );
};
