import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const CatchLimitPill: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 438,
  triggerFrame = 438,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.25) * 0.025;

  return (
    <div
      data-el="CatchLimitPill"
      style={{
        position: "absolute",
        top: 370,
        left: 0,
        right: 0,
        backgroundColor: PALETTE.tangerine,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 24,
        padding: "24px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: `8px 8px 0px ${PALETTE.ink}`,
        transform: `translateX(${interpolate(spr, [0, 1], [140, 0])}px) scale(${pulse})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="switch.wav" />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: "#FFFFFF", letterSpacing: TYPE_SCALE.tracking }}>
        PAR EK HARD LIMIT HAI
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.tangerineSoft }}>
        MAX PAYOUT CAP
      </span>
    </div>
  );
};
