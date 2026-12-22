import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useAnimatedCounter } from "../motion";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const LoanBook10854Card: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="LoanBook10854Card"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="scale"
    sfx="ding.mp3"
    style={{ top: 234, left: 0, width: 984, height: 472 }}
  >
    {({ elapsed }) => {
      const val = Math.round(useAnimatedCounter(elapsed, 4064, 10854, 24));
      return (
        <EditorialCard accent={PALETTE.royal} shadowColor={PALETTE.royal} style={{ height: "100%", justifyContent: "space-between" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.muted }}>
            ASSETS UNDER MANAGEMENT (SEP 2026)
          </div>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 94, fontWeight: 800, color: PALETTE.royal, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
            ₹{val.toLocaleString("en-IN")} Cr
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.ink }}>
            <span>FY24: ₹4,064 Cr</span>
            <span style={{ color: PALETTE.emerald }}>Sep 2026: ₹10,854 Cr</span>
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
