import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const FollowTechGenzBanner: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1224,
  triggerFrame = 1224,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.025;

  return (
    <div
      data-el="FollowTechGenzBanner"
      style={{
        position: "absolute",
        top: 440,
        left: 0,
        right: 0,
        height: 360,
        backgroundColor: PALETTE.cerulean,
        color: "#FFFFFF",
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 34,
        padding: 44,
        boxShadow: `12px 12px 0px ${PALETTE.tangerine}`,
        boxSizing: "border-box",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="ding.mp3" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.tangerineSoft, letterSpacing: TYPE_SCALE.tracking }}>
          DAILY AASAAN FINANCE EXPLAINERS
        </span>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 54, fontWeight: 800, lineHeight: 1.1 }}>
          Follow Tech With GenZ
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.ceruleanSoft }}>
          Comment karo apna sawal
        </div>
      </div>

      <div style={{ backgroundColor: PALETTE.tangerineSoft, color: PALETTE.ink, border: `4px solid ${PALETTE.borderDark}`, borderRadius: 999, padding: "22px 34px", fontFamily: FONT_HEADING, fontSize: 34, fontWeight: 800, flexShrink: 0 }}>
        FOLLOW +
      </div>
    </div>
  );
};
