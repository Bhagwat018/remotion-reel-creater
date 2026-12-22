import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const HawkVsDoveHeader: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  return (
    <div
      data-el="HawkVsDoveHeader"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 144,
        backgroundColor: FED_PALETTE.inkDeep,
        color: FED_PALETTE.cardWhite,
        borderRadius: 28,
        border: `4px solid ${FED_PALETTE.bullionBright}`,
        padding: "0 40px",
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="switch.wav" volume={0.14} />
      <span style={{ fontFamily: FONT_DISPLAY, fontSize: 46, fontWeight: 800 }}>
        DO SCENARIOS • TONIGHT
      </span>
      <span style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.bullionBright }}>
        SAKHT VS NARAM
      </span>
    </div>
  );
};
