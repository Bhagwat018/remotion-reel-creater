import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const LossThresholdHeadline: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 504,
  triggerFrame = 504,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="LossThresholdHeadline"
      style={{
        position: "absolute",
        top: 370,
        left: 0,
        right: 0,
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 26,
        padding: "28px 40px",
        boxShadow: `8px 8px 0px ${PALETTE.cerulean}`,
        transform: `translateY(${interpolate(spr, [0, 1], [-70, 0])}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" />
      <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 800, color: PALETTE.ink, letterSpacing: TYPE_SCALE.tracking }}>
        Nuksaan Ki Hadh: ₹50,000
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.cerulean }}>
        GROSS LOSS
      </div>
    </div>
  );
};
