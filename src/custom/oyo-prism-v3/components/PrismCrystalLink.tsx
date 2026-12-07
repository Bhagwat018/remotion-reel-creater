import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const PrismCrystalLink: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const floatY = Math.sin(frame * 0.14) * 10;

  return (
    <StickerCard
      name="PrismCrystalLink"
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
        transform: `scale(${0.85 + s * 0.15}) translateY(${floatY}px)`,
      }}
    >
      <svg width="320" height="340" viewBox="0 0 320 340">
        <polygon points="160,20 290,140 160,310 30,140" fill={PALETTE.purple} stroke={PALETTE.ink} strokeWidth="8" />
        <polygon points="160,20 290,140 160,180" fill={PALETTE.fields.lilac.panel} stroke={PALETTE.ink} strokeWidth="6" />
        <polygon points="160,20 30,140 160,180" fill={PALETTE.fields.sky.panel} stroke={PALETTE.ink} strokeWidth="6" />
      </svg>
      <div style={{ flex: 1, paddingLeft: 28 }}>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 56, color: PALETTE.purple }}>
          PARENT CO.
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 130, lineHeight: 0.95, color: PALETTE.ink }}>
          PRISM
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 78, color: PALETTE.crimson, marginTop: 10 }}>
          → OYO
        </div>
      </div>
    </StickerCard>
  );
};
