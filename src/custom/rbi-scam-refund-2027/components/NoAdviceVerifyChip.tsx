import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, PALETTE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const NoAdviceVerifyChip: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 1113,
  triggerFrame = 1123,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="NoAdviceVerifyChip"
      style={{
        position: "absolute",
        top: 1068,
        left: 0,
        right: 0,
        height: 230,
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 26,
        padding: 40,
        boxSizing: "border-box",
        transform: `translateY(${interpolate(spr, [0, 1], [60, 0])}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="click.mp3" />
      <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.inkMuted }}>
        Sirf educational. SEBI-registered adviser nahi. Investment advice nahi.
      </div>
    </div>
  );
};
