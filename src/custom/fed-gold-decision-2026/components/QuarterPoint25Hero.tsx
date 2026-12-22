import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useSmoothCount, useWordPop } from "../motion";

export const QuarterPoint25Hero: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr, floatY } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  const val = useSmoothCount(elapsed, 0, 0.25, 20, 2);

  return (
    <div
      data-el="QuarterPoint25Hero"
      style={{
        position: "absolute",
        top: 446,
        left: 0,
        width: 516,
        height: 312,
        backgroundColor: FED_PALETTE.bullionSoft,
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

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullion }}>
        EXPECTED RATE HIKE
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 90, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
        +{val}%
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
        25 Basis Points
      </div>
    </div>
  );
};
