import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const LateReportPassBadge: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 735,
  triggerFrame = 778,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const floatY = Math.sin(elapsed * 0.12) * 4;

  return (
    <div
      data-el="LateReportPassBadge"
      style={{
        position: "absolute",
        top: 1064,
        left: 0,
        right: 0,
        height: 256,
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 28,
        padding: 40,
        boxSizing: "border-box",
        transform: `translateY(${interpolate(spr, [0, 1], [80, 0]) + floatY}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.jade, letterSpacing: TYPE_SCALE.tracking }}>
          NO 5-DAY PENALTY HERE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.ink, marginTop: 8 }}>
          Der Se Report Par Bhi 100%
        </div>
      </div>

      <div style={{ backgroundColor: PALETTE.jade, color: "#FFFFFF", borderRadius: 20, padding: "18px 28px", fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800 }}>
        SAFE ✓
      </div>
    </div>
  );
};
