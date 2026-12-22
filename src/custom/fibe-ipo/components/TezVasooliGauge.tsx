import React from "react";
import { interpolate } from "remotion";
import { FONT_BODY, FONT_HEADING, PALETTE } from "../theme";
import { EditorialCard, PillTag, WordRevealBox } from "./MotionPrimitives";

export const TezVasooliGauge: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => (
  <WordRevealBox
    name="TezVasooliGauge"
    shotStart={shotStart}
    triggerFrame={triggerFrame}
    from="scale"
    sfx="ding.mp3"
    style={{ top: 12, left: 0, width: 984, height: 446 }}
  >
    {({ elapsed }) => {
      const pct = interpolate(elapsed, [0, 22], [65, 99.4], { extrapolateRight: "clamp" });
      return (
        <EditorialCard accent={PALETTE.emerald} shadowColor={PALETTE.emerald} style={{ height: "100%", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <PillTag text="AHA PAYOFF • TEZ VASOOLI" bg={PALETTE.emeraldSoft} color={PALETTE.emerald} />
            <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: PALETTE.muted }}>AI Underwriting</span>
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 92, fontWeight: 800, color: PALETTE.emerald, fontVariantNumeric: "tabular-nums" }}>
              {pct.toFixed(1)}%
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 30, fontWeight: 700, color: PALETTE.ink }}>
              Collections Efficiency
            </div>
          </div>

          <div style={{ height: 26, borderRadius: 999, backgroundColor: PALETTE.bgTint, border: `3px solid ${PALETTE.borderInk}`, overflow: "hidden" }}>
            <div style={{ width: `${pct}%`, height: "100%", backgroundColor: PALETTE.emerald }} />
          </div>
        </EditorialCard>
      );
    }}
  </WordRevealBox>
);
