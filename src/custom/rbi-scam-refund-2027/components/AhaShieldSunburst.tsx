import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const AhaShieldSunburst: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 939,
  triggerFrame = 939,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.18) * 0.02;

  return (
    <div
      data-el="AhaShieldSunburst"
      style={{
        position: "absolute",
        top: 368,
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
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <span style={{ fontFamily: FONT_HEADING, fontSize: 46, fontWeight: 800, color: "#FFFFFF", letterSpacing: TYPE_SCALE.tracking }}>
        AHA! BADA BADLAV
      </span>
      <span style={{ backgroundColor: PALETTE.tangerineSoft, color: PALETTE.tangerine, borderRadius: 999, padding: "8px 22px", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700 }}>
        2027 SHIELD
      </span>
    </div>
  );
};
