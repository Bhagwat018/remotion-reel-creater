import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useSmoothCount, useWordPop } from "../motion";

export const Target2PctBaseline: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const pctVal = useSmoothCount(elapsed, 0, 3.8, 22, 1);

  return (
    <div
      data-el="Target2PctBaseline"
      style={{
        position: "absolute",
        top: 164,
        left: 492,
        width: 492,
        height: 452,
        backgroundColor: FED_PALETTE.rubySoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.ruby}`,
        boxShadow: `10px 10px 0px ${FED_PALETTE.lineBold}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * 44}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="ding.mp3" volume={0.14} />

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.ruby }}>
        ANNUAL US INFLATION
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 94, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 0.95, fontVariantNumeric: "tabular-nums" }}>
        {pctVal}%
      </div>

      <div
        style={{
          backgroundColor: FED_PALETTE.cardWhite,
          borderRadius: 18,
          border: `3px solid ${FED_PALETTE.lineBold}`,
          padding: "14px 20px",
          display: "flex",
          justifyContent: "space-between",
          fontFamily: FONT_BODY,
          fontSize: 26,
          fontWeight: 700,
        }}
      >
        <span style={{ color: FED_PALETTE.mint }}>Fed Goal: 2.0%</span>
        <span style={{ color: FED_PALETTE.ruby }}>+1.8% Gap</span>
      </div>
    </div>
  );
};
