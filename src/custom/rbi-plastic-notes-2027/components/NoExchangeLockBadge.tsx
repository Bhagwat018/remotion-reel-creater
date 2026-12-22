import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { SfxTrigger, useWordCue } from "../motion";

export const NoExchangeLockBadge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordCue(shotStart, triggerFrame);
  if (!visible) return null;

  const wiggle = Math.sin(elapsed * 0.25) * 3;

  return (
    <div
      data-el="NoExchangeLockBadge"
      style={{
        position: "absolute",
        top: 816,
        left: 0,
        width: 984,
        height: 188,
        backgroundColor: PALETTE.card,
        borderRadius: 28,
        border: `4px solid ${PALETTE.darkBorder}`,
        boxShadow: `8px 8px 0px ${PALETTE.jade}`,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transform: `scale(${spr}) rotate(${wiggle * 0.2}deg)`,
        opacity: spr,
      }}
    >
      <SfxTrigger file="pop.mp3" volume={0.14} />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: PALETTE.jade }}>
          SMART STEP #1
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink }}>
          Note Badalne Bank Ya Agent Paas Mat Jayein
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800, backgroundColor: PALETTE.jadeSoft, color: PALETTE.jade, border: `3px solid ${PALETTE.jade}`, padding: "12px 24px", borderRadius: 16 }}>
        LOCKED
      </div>
    </div>
  );
};
