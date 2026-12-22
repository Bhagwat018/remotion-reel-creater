import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const RuleOneHeaderPill: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 282,
  triggerFrame = 282,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="RuleOneHeaderPill"
      style={{
        position: "absolute",
        top: 368,
        left: 0,
        right: 0,
        backgroundColor: PALETTE.vermilion,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 24,
        padding: "26px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: `8px 8px 0px ${PALETTE.ink}`,
        transform: `translateY(${interpolate(spr, [0, 1], [-60, 0])}px) scale(${spr})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <div
        style={{
          fontFamily: FONT_HEADING,
          fontSize: 48,
          fontWeight: 800,
          color: "#FFFFFF",
          letterSpacing: TYPE_SCALE.tracking,
        }}
      >
        #1 AAPKI GALTI
      </div>
      <div
        style={{
          backgroundColor: "#FFFFFF",
          color: PALETTE.vermilion,
          borderRadius: 999,
          padding: "8px 22px",
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 700,
        }}
      >
        CUSTOMER FAULT
      </div>
    </div>
  );
};
