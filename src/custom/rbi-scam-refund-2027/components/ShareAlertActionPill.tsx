import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const ShareAlertActionPill: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1035,
  triggerFrame = 1057,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.22) * 0.025;

  return (
    <div
      data-el="ShareAlertActionPill"
      style={{
        position: "absolute",
        top: 1094,
        left: 0,
        right: 0,
        height: 220,
        backgroundColor: PALETTE.cerulean,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 28,
        padding: 40,
        boxSizing: "border-box",
        transform: `scale(${spr * pulse})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="click.mp3" />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ceruleanSoft, letterSpacing: TYPE_SCALE.tracking }}>
          FAMILY &amp; FRIENDS SAFETY
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: "#FFFFFF", marginTop: 8 }}>
          Abhi Forward Karein
        </div>
      </div>

      <div style={{ backgroundColor: "#FFFFFF", color: PALETTE.cerulean, borderRadius: 20, padding: "16px 28px", fontFamily: FONT_HEADING, fontSize: 32, fontWeight: 800 }}>
        SHARE ↗
      </div>
    </div>
  );
};
