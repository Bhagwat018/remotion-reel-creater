import React from "react";
import { FED_PALETTE, FONT_DISPLAY } from "../theme";
import { FedSfx, useWordPop } from "../motion";

export const NoAdviceStampSeal: React.FC<{ shotStart: number; triggerFrame: number }> = ({
  shotStart,
  triggerFrame,
}) => {
  const { visible, spr } = useWordPop(shotStart, triggerFrame, false, 1);
  if (!visible) return null;

  return (
    <div
      data-el="NoAdviceStampSeal"
      style={{
        position: "absolute",
        top: 506,
        left: 0,
        width: 984,
        height: 234,
        backgroundColor: FED_PALETTE.mintSoft,
        borderRadius: 30,
        border: `4px solid ${FED_PALETTE.mint}`,
        padding: "0 40px",
        transform: `rotate(${(1 - spr) * -4 - 1.2}deg) scale(${spr})`,
        opacity: spr,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <FedSfx file="switch.wav" volume={0.13} />
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: 52, fontWeight: 800, color: FED_PALETTE.mint, textAlign: "center" }}>
        100% EDUCATIONAL • NO ADVICE
      </div>
    </div>
  );
};
