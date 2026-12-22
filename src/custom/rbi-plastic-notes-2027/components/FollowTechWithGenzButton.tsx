import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const FollowTechWithGenzButton: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.03;

  return (
    <div
      data-el="FollowTechWithGenzButton"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.sapphire,
        color: PALETTE.card,
        borderRadius: 30,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `8px 8px 0px ${PALETTE.ochre}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="ding.mp3" volume={0.16} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 600, color: PALETTE.sapphireSoft }}>
          ROZ AASAAN EXPLAINERS
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800 }}>
          Follow Tech With GenZ
        </div>
      </div>
      <div style={{ backgroundColor: PALETTE.ochreSoft, color: PALETTE.ink, border: `3.5px solid ${PALETTE.darkBorder}`, borderRadius: 999, padding: "16px 34px", fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800 }}>
        FOLLOW +
      </div>
    </div>
  );
};
