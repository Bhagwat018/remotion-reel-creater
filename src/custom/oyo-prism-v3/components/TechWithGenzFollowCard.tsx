import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, BODY_FONT, PALETTE } from "../tokens";
import { StickerCard } from "./StickerCard";

export const TechWithGenzFollowCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 160 } });
  const pulse = 1 + Math.sin(frame * 0.25) * 0.04;

  return (
    <StickerCard
      name="TechWithGenzFollowCard"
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
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${0.85 + s * 0.15})`,
      }}
    >
      <div style={{ fontFamily: BODY_FONT, fontWeight: 800, fontSize: 58, color: PALETTE.cobalt }}>
        FOLLOW FOR MORE
      </div>
      <div style={{ fontFamily: DISPLAY_FONT, fontWeight: 800, fontSize: 96, color: PALETTE.ink }}>
        @techwith.genz
      </div>
      <div
        style={{
          backgroundColor: PALETTE.crimson,
          color: PALETTE.cream,
          border: `5px solid ${PALETTE.ink}`,
          borderRadius: 24,
          padding: "20px 64px",
          fontFamily: DISPLAY_FONT,
          fontWeight: 800,
          fontSize: 64,
          transform: `scale(${pulse})`,
          boxShadow: `6px 6px 0px ${PALETTE.ink}`,
        }}
      >
        FOLLOW +
      </div>
    </StickerCard>
  );
};
