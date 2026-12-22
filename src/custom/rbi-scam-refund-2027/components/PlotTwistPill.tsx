import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const PlotTwistPill: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 363,
  triggerFrame = 363,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.02;

  return (
    <div
      data-el="PlotTwistPill"
      style={{
        position: "absolute",
        top: 370,
        left: 0,
        right: 0,
        backgroundColor: PALETTE.jade,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 24,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: `8px 8px 0px ${PALETTE.ink}`,
        transform: `scale(${spr * pulse})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: "#FFFFFF", letterSpacing: TYPE_SCALE.tracking }}>
        PHIR BHI BADA RELIEF
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.jadeSoft }}>
        NET LOSS RECOVERY
      </span>
    </div>
  );
};
