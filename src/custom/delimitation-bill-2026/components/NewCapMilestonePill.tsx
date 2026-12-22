import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const NewCapMilestonePill: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const shimmer = 1 + Math.sin(elapsed * 0.16) * 0.02;

  return (
    <div
      data-el="NewCapMilestonePill"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 245,
        backgroundColor: PALETTE.marigoldSoft,
        borderRadius: 28,
        border: `4px solid ${PALETTE.marigold}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 32}px) scale(${shimmer})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="ding.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, color: PALETTE.ink }}>
          850 Ceiling • ~816 Active Seats
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.muted, marginTop: 8 }}>
          Naye Sansad bhavan mein itni seats ki gunjaish tayyar hai
        </div>
      </div>
      <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.surface, backgroundColor: PALETTE.forest, padding: "12px 24px", borderRadius: 999 }}>
        MAX CAP
      </span>
    </div>
  );
};
