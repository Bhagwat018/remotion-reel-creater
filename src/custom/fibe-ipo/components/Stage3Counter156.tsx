import React from "react";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { useAnimatedCounter } from "../motion";
import { EditorialCard, WordRevealBox } from "./MotionPrimitives";

export const Stage3Counter156: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="Stage3Counter156"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="left"
    sfx="ding.mp3"
    style={{ top: 260, left: 0, width: 570, height: 806 }}
  >
    {({ elapsed }) => {
      const val = useAnimatedCounter(elapsed, 1.2, 1.56, 22);
      return (
        <EditorialCard accent={PALETTE.flame} shadowColor={PALETTE.flame} style={{ height: "100%", justifyContent: "space-between" }}>
          <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 700, color: PALETTE.muted }}>
            90+ DAYS OVERDUE (SEP 2026)
          </div>

          <div style={{ fontFamily: FONT_HEADING, fontSize: 94, fontWeight: 800, color: PALETTE.flame, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
            {val.toFixed(2)}%
          </div>

          <div style={{ backgroundColor: PALETTE.bgTint, borderRadius: 20, padding: "24px 28px", border: `3px solid ${PALETTE.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink }}>
              <span>FY26 Stage 3</span>
              <span style={{ color: PALETTE.emerald }}>1.20%</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.ink, marginTop: 10 }}>
              <span>Sep 2026</span>
              <span style={{ color: PALETTE.flame }}>1.56%</span>
            </div>
          </div>

          <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: PALETTE.ink }}>
            Provision Coverage: 78.29%
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
