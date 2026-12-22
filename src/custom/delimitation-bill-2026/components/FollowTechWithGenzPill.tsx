import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const FollowTechWithGenzPill: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.03;

  return (
    <div
      data-el="FollowTechWithGenzPill"
      style={{
        position: "absolute",
        top: 415,
        left: 0,
        width: 984,
        height: 295,
        backgroundColor: PALETTE.forest,
        color: PALETTE.surface,
        borderRadius: 32,
        border: `4px solid ${PALETTE.borderDark}`,
        boxShadow: `10px 10px 0px ${PALETTE.marigold}`,
        padding: 40,
        transform: `scale(${spr * pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      <SfxHit file="ding.mp3" volume={0.16} />

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.marigoldSoft }}>
          ROZ AASAAN EXPLAINERS
        </span>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 700, lineHeight: 1.1 }}>
          Follow Tech With GenZ
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.forestSoft }}>
          Desh aur economy ke har bade badlav ki seedhi jankari
        </div>
      </div>

      <div
        style={{
          backgroundColor: PALETTE.marigoldSoft,
          color: PALETTE.ink,
          border: `4px solid ${PALETTE.borderDark}`,
          borderRadius: 999,
          padding: "20px 32px",
          fontFamily: FONT_HEADING,
          fontSize: 34,
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        FOLLOW +
      </div>
    </div>
  );
};
