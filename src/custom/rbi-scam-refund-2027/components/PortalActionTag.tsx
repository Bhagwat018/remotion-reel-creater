import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const PortalActionTag: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 621,
  triggerFrame = 650,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="PortalActionTag"
      style={{
        position: "absolute",
        top: 1052,
        left: 0,
        right: 0,
        height: 256,
        backgroundColor: PALETTE.cerulean,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 28,
        padding: 40,
        boxSizing: "border-box",
        transform: `translateY(${interpolate(spr, [0, 1], [90, 0])}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="pop.mp3" />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ceruleanSoft, letterSpacing: TYPE_SCALE.tracking }}>
          DOUBLE REPORTING RULE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: "#FFFFFF", marginTop: 8 }}>
          Bank + 1930 Dono Zaroori
        </div>
      </div>

      <div style={{ backgroundColor: "#FFFFFF", color: PALETTE.cerulean, borderRadius: 20, padding: "16px 26px", fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800 }}>
        1 + 1
      </div>
    </div>
  );
};
