import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const PlotTwistShockwave: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 10, stiffness: 180 } });
  const rot = Math.sin(frame * 0.2) * 3;

  return (
    <StickerCard
      name="PlotTwistShockwave"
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
        transform: `scale(${0.8 + s * 0.2}) rotate(${rot * 0.3}deg)`,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 120, lineHeight: 0.95, color: PALETTE.ink }}>
          PLOT
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 120, lineHeight: 0.95, color: PALETTE.crimson }}>
          TWIST!
        </div>
        <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 58, color: PALETTE.cobalt, marginTop: 18 }}>
          AB JO HUA HAI
        </div>
      </div>
      <svg width="310" height="310" viewBox="0 0 310 310">
        <polygon
          points="155,15 190,105 285,80 220,155 290,225 195,215 160,295 120,215 25,235 85,155 20,85 115,105"
          fill={PALETTE.crimson}
          stroke={PALETTE.ink}
          strokeWidth="8"
        />
        <text x="155" y="178" textAnchor="middle" fill={PALETTE.cream} fontSize="84" fontWeight="900" fontFamily={DISPLAY_FONT}>
          !
        </text>
      </svg>
    </StickerCard>
  );
};
