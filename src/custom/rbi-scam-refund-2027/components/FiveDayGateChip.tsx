import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { ScheduledSfx, ShieldCardFrame, useWordTrigger } from "../motion";

export const FiveDayGateChip: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 882,
  triggerFrame = 882,
}) => {
  const { visible, elapsed, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  const pulse = 1 + Math.sin(elapsed * 0.2) * 0.02;

  return (
    <div
      data-el="FiveDayGateChip"
      style={{
        position: "absolute",
        top: 420,
        left: 0,
        width: 420,
        transform: `translateX(${interpolate(spr, [0, 1], [-100, 0])}px) scale(${pulse})`,
        opacity: spr,
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="click.mp3" />
      <ShieldCardFrame accent={PALETTE.cerulean} style={{ height: 640, display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", textAlign: "center" }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean }}>
          REPORTING GATE
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 90, fontWeight: 800, color: PALETTE.ink, fontVariantNumeric: "tabular-nums" }}>
          ≤ 5
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 800, color: PALETTE.cerulean }}>
          DIN MEIN
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: PALETTE.inkMuted }}>
          Bank ko batana zaroori
        </div>
      </ShieldCardFrame>
    </div>
  );
};
