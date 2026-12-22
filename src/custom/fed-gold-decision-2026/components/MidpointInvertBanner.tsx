import React from "react";
import { FED_PALETTE, FONT_BODY, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const MidpointInvertBanner: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr } = useWordPop(shotStart, triggerFrame, false, 0);
  if (!visible) return null;

  return (
    <div
      data-el="MidpointInvertBanner"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 984,
        height: 150,
        backgroundColor: FED_PALETTE.ruby,
        color: FED_PALETTE.cardWhite,
        borderRadius: 28,
        border: `4px solid ${FED_PALETTE.lineBold}`,
        padding: "0 40px",
        transform: `scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <FedSfx file="switch.wav" volume={0.14} />

      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800 }}>
        PROOF: OCTOBER SURPRISE
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 26, fontWeight: 700, color: FED_PALETTE.rubySoft }}>
        OCT 28–29, 2026
      </div>
    </div>
  );
};
