import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const RuleThreeHeaderPill: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 816,
  triggerFrame = 816,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="RuleThreeHeaderPill"
      style={{
        position: "absolute",
        top: 370,
        left: 0,
        right: 0,
        backgroundColor: PALETTE.cerulean,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 24,
        padding: "26px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: `8px 8px 0px ${PALETTE.ink}`,
        transform: `translateX(${interpolate(spr, [0, 1], [-120, 0])}px)`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="whoosh.mp3" />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 46, fontWeight: 800, color: "#FFFFFF", letterSpacing: TYPE_SCALE.tracking }}>
        #3 THIRD PARTY GALTI
      </span>
      <span style={{ backgroundColor: "#FFFFFF", color: PALETTE.cerulean, borderRadius: 999, padding: "8px 22px", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700 }}>
        APP / NETWORK
      </span>
    </div>
  );
};
