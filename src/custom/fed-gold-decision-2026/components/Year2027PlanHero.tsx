import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useSmoothCount, useWordPop } from "../motion";

export const Year2027PlanHero: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const yr = useSmoothCount(elapsed, 2024, 2027, 18).replace(/,/g, "");

  return (
    <div
      data-el="Year2027PlanHero"
      style={{
        position: "absolute",
        top: 196,
        left: 0,
        width: 460,
        height: 460,
        backgroundColor: FED_PALETTE.cobalt,
        color: FED_PALETTE.cardWhite,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.bullionBright}`,
        padding: 40,
        transform: `translateY(${floatY}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="ding.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullionSoft }}>
        FORWARD GUIDANCE
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 94, fontWeight: 800, color: FED_PALETTE.bullionBright, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
        {yr}
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800 }}>
        KA RATE PLAN
      </div>
    </div>
  );
};
