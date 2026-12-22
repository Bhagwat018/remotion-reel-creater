import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const TargetRangeTag: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, elapsed, spr } = useWordPop(shotStart, triggerFrame, false, 2);
  if (!visible) return null;

  const blink = elapsed % 20 < 12 ? 1 : 0.4;

  return (
    <div
      data-el="TargetRangeTag"
      style={{
        position: "absolute",
        top: 446,
        left: 550,
        width: 434,
        height: 312,
        backgroundColor: FED_PALETTE.cobaltSoft,
        borderRadius: 34,
        border: `4px solid ${FED_PALETTE.cobalt}`,
        padding: 40,
        transform: `translateX(${(1 - spr) * 36}px) scale(${spr})`,
        opacity: spr,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="pop.mp3" volume={0.13} />

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: FED_PALETTE.cobalt, opacity: blink }} />
        <span style={{ fontFamily: FONT_BODY, fontSize: 25, fontWeight: 700, color: FED_PALETTE.cobalt }}>
          CONSENSUS
        </span>
      </div>

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 54, fontWeight: 800, color: FED_PALETTE.inkDeep, lineHeight: 1.05 }}>
        LAGBHAG TAY
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 600, color: FED_PALETTE.inkSlate }}>
        Market already priced it
      </div>
    </div>
  );
};
