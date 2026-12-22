import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE, TYPE_SCALE } from "../theme";
import { ScheduledSfx, useWordTrigger } from "../motion";

export const RuleOneSummaryChip: React.FC<{ shotStart?: number; triggerFrame?: number }> = ({
  shotStart = 687,
  triggerFrame = 698,
}) => {
  const { visible, spr } = useWordTrigger(shotStart, triggerFrame);
  if (!visible) return null;

  return (
    <div
      data-el="RuleOneSummaryChip"
      style={{
        position: "absolute",
        top: 1038,
        left: 0,
        right: 0,
        height: 266,
        backgroundColor: PALETTE.cardBg,
        border: `4px solid ${PALETTE.borderDark}`,
        borderRadius: 28,
        padding: 40,
        boxSizing: "border-box",
        transform: `translateY(${interpolate(spr, [0, 1], [80, 0])}px)`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <ScheduledSfx shotStart={shotStart} triggerFrame={triggerFrame} file="click.mp3" />
      <div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.cerulean, letterSpacing: TYPE_SCALE.tracking }}>
          SCENARIO #1 CHECKLIST
        </div>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 40, fontWeight: 800, color: PALETTE.ink, marginTop: 8 }}>
          85% / ₹25k • ≤₹50k • 5 Din • 1 Baar
        </div>
      </div>
      <div style={{ fontFamily: FONT_HEADING, fontSize: 42, fontWeight: 800, color: PALETTE.tangerine }}>
        ✓
      </div>
    </div>
  );
};
