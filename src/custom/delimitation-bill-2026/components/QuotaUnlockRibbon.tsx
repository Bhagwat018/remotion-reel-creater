import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxHit, useWordTrigger } from "../motion";

export const QuotaUnlockRibbon: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const shimmer = 1 + Math.sin(elapsed * 0.14) * 0.02;

  return (
    <div
      data-el="QuotaUnlockRibbon"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 984,
        height: 430,
        backgroundColor: PALETTE.forestSoft,
        borderRadius: 30,
        border: `4px solid ${PALETTE.forest}`,
        padding: 40,
        transform: `translateY(${(1 - spr) * 32}px) scale(${shimmer})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <SfxHit file="pop.mp3" volume={0.14} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.forest }}>
          NARI SHAKTI VANDAN
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.surface, backgroundColor: PALETTE.forest, padding: "8px 20px", borderRadius: 999 }}>
          UNLOCKED ✓
        </span>
      </div>

      <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 700, color: PALETTE.ink, lineHeight: 1.15 }}>
        Mahilaon Ko 33% Seats Milengi
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 600, color: PALETTE.muted }}>
        Lok Sabha aur Rajya Vidhan Sabha dono mein 1/3 aarakshan
      </div>
    </div>
  );
};
