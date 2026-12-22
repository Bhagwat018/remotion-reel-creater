import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const SmartMoveBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 170 } });

  return (
    <StickerCard
      name="SmartMoveBoard"
      role="hero"
      bg={PALETTE.fields.butter.bg}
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
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 120, lineHeight: 0.95, color: PALETTE.ink }}>
          SMART
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 120, lineHeight: 0.95, color: PALETTE.cobalt }}>
          MOVE!
        </div>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 56, color: PALETTE.crimson, marginTop: 18 }}>
          MASTERSTROKE
        </div>
      </div>
      <svg width="300" height="310" viewBox="0 0 300 310">
        <circle cx="130" cy="130" r="95" fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth="10" />
        <circle cx="130" cy="130" r="62" fill={PALETTE.fields.sky.bg} stroke={PALETTE.cobalt} strokeWidth="6" />
        <line x1="200" y1="200" x2="275" y2="275" stroke={PALETTE.ink} strokeWidth="24" strokeLinecap="round" />
      </svg>
    </StickerCard>
  );
};
