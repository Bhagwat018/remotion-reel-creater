import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const TearProofSealBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.025;

  return (
    <div
      data-el="TearProofSealBadge"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.jade,
        color: PALETTE.card,
        borderRadius: 28,
        border: `4px solid ${PALETTE.darkBorder}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="ding.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.jadeSoft }}>
          DURABILITY RESULT
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800 }}>
          Jaldi Fatega Nahi • Pocket Friendly
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, backgroundColor: PALETTE.card, color: PALETTE.jade, padding: "14px 26px", borderRadius: 18 }}>
        TOUGH
      </div>
    </div>
  );
};
